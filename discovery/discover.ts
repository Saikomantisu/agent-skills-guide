import { execFileSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"

import type { Discovery, Install, Skill } from "../src/shared/types.ts"
import { CREATOR_NAMES, KNOWN_CATEGORIES, KNOWN_SUMMARIES } from "./known.ts"
import { USAGE } from "./known-usage.ts"
import { classify, deriveWhen, derivePrompt, parseFrontmatter, summarise } from "./text.ts"

type Origin = {
  install: Install
  creator: string
  creatorUrl: string
  pack: string
  plugin?: string // plugin skills are invoked as /plugin:skill
}

const home = os.homedir()
const claudeDir = process.env.CLAUDE_CONFIG_DIR || path.join(home, ".claude")

/** Folders where agents look for personal skills. Missing ones are skipped. */
export function skillRoots() {
  const roots = [
    { label: "Claude Code", dir: path.join(claudeDir, "skills") },
    { label: "Shared (.agents)", dir: path.join(home, ".agents", "skills") },
    { label: "Codex", dir: path.join(process.env.CODEX_HOME || path.join(home, ".codex"), "skills") },
    { label: "Cursor", dir: path.join(home, ".cursor", "skills") },
    { label: "Gemini", dir: path.join(home, ".gemini", "skills") },
    { label: "OpenCode", dir: path.join(home, ".config", "opencode", "skills") },
  ]
  // Extra folders, separated like PATH: SKILL_DIRS=~/work/skills:~/more-skills
  for (const dir of (process.env.SKILL_DIRS ?? "").split(path.delimiter).filter(Boolean)) {
    roots.push({ label: "Custom", dir: dir.replace(/^~(?=$|[/\\])/, home) })
  }
  return roots.filter((r) => isDir(r.dir))
}

export function pluginRoots() {
  return [path.join(claudeDir, "plugins", "installed_plugins.json"), path.join(claudeDir, "plugins", "synced")].filter(
    (p) => fs.existsSync(p),
  )
}

export function discoverSkills(): Discovery {
  const found = new Map<string, Skill>() // keyed by the skill folder's real path, so symlinked copies merge
  const lock = readJson(path.join(home, ".agents", ".skill-lock.json"))?.skills ?? {}
  const sources: Discovery["sources"] = []

  // 1. Personal skill folders for each agent
  for (const root of skillRoots()) {
    sources.push({ label: root.label, path: tilde(root.dir) })
    for (const entry of listDirs(root.dir)) {
      const dir = path.join(root.dir, entry)
      const real = realpath(dir)
      const existing = found.get(real)
      if (existing) {
        if (!existing.agents.includes(root.label)) existing.agents.push(root.label)
        continue
      }
      const skillMd = path.join(dir, "SKILL.md")
      if (!fs.existsSync(skillMd)) continue
      const skill = buildSkill(skillMd, real, originForFolder(entry, real, lock), root.label)
      if (!skill) continue
      // The same skill can be copied (not linked) into several agents' folders.
      const twin = [...found.values()].find((s) => s.name === skill.name && s.pack === skill.pack)
      if (twin) {
        if (!twin.agents.includes(root.label)) twin.agents.push(root.label)
        found.set(real, twin)
        continue
      }
      found.set(real, skill)
    }
  }

  // 2. Claude Code plugins: installed from marketplaces, and synced from claude.ai
  const installed = readJson(path.join(claudeDir, "plugins", "installed_plugins.json"))?.plugins ?? {}
  const pluginDirs: string[] = []
  for (const entries of Object.values(installed) as { installPath?: string; lastUpdated?: string }[][]) {
    const latest = [...entries].sort((a, b) => String(b.lastUpdated).localeCompare(String(a.lastUpdated)))[0]
    if (latest?.installPath) pluginDirs.push(latest.installPath)
  }
  const synced = path.join(claudeDir, "plugins", "synced")
  for (const bucket of listDirs(synced)) {
    for (const plugin of listDirs(path.join(synced, bucket))) pluginDirs.push(path.join(synced, bucket, plugin))
  }
  if (pluginDirs.length) sources.push({ label: "Claude plugins", path: tilde(path.join(claudeDir, "plugins")) })

  for (const pluginDir of pluginDirs) {
    const manifest =
      readJson(path.join(pluginDir, ".claude-plugin", "plugin.json")) ?? readJson(path.join(pluginDir, "plugin.json"))
    if (!manifest?.name) continue
    const author = typeof manifest.author === "string" ? manifest.author : manifest.author?.name
    const origin: Origin = {
      install: "Claude plugin",
      creator: CREATOR_NAMES[author] ?? author ?? manifest.name,
      creatorUrl: manifest.homepage || repoUrl(manifest.repository) || manifest.author?.url || "",
      pack: `${manifest.name} plugin`,
      plugin: manifest.name,
    }
    for (const skillMd of pluginSkillFiles(pluginDir, manifest.skills)) {
      const real = realpath(path.dirname(skillMd))
      if (found.has(real)) continue
      const skill = buildSkill(skillMd, real, origin, "Claude Code")
      if (skill) found.set(real, skill)
    }
  }

  const skills = [...new Set(found.values())].sort((a, b) => a.name.localeCompare(b.name))
  return { skills, sources, scannedAt: new Date().toISOString() }
}

function buildSkill(skillMd: string, realDir: string, origin: Origin, agent: string): Skill | null {
  let text: string
  try {
    text = fs.readFileSync(skillMd, "utf8")
  } catch {
    return null
  }
  const fm = parseFrontmatter(text)
  const name = fm.name || path.basename(realDir)
  const description = (fm.description ?? "").replace(/\s+/g, " ").trim()
  const summary = KNOWN_SUMMARIES[name] ?? summarise(name, description)
  const command = origin.plugin ? `/${origin.plugin}:${name}` : `/${name}`
  // "manual" skills only run when their command is typed; the rest the agent can pick up on its own.
  const invocation: Skill["invocation"] =
    fm["disable-model-invocation"] === "true" || /only runs when explicitly invoked/i.test(description) ? "manual" : "auto"
  const [when, prompt] = USAGE[name] ?? [deriveWhen(description, summary), derivePrompt(description, command, invocation)]

  // A skill can name its own author in frontmatter; that beats folder-based guesses.
  const fmAuthor = fm.author || fm["metadata.author"]
  const creator = origin.install === "Skills folder" && fmAuthor ? fmAuthor : origin.creator

  return {
    name,
    command,
    summary,
    description: description || summary,
    when,
    prompt,
    creator,
    creatorUrl: origin.creatorUrl,
    pack: origin.pack,
    install: origin.install,
    agents: [agent],
    path: tilde(realDir),
    category: KNOWN_CATEGORIES[name] ?? classify(name, description),
    invocation,
  }
}

type LockEntry = { source?: string; sourceUrl?: string }

/** Who made a skill found in a personal folder: the skills.sh lock file, then git, then "you". */
function originForFolder(name: string, realDir: string, lock: Record<string, LockEntry>): Origin {
  const entry = lock[name]
  if (entry?.source) {
    if (path.isAbsolute(entry.source)) {
      // Installed from a local package (e.g. a CLI that ships its own skill)
      const pkg = readJson(path.join(entry.source, "package.json"))
      const author = typeof pkg?.author === "string" ? pkg.author : pkg?.author?.name
      const scope = /^@([^/]+)\//.exec(pkg?.name ?? "")?.[1]
      const id = author ?? scope ?? path.basename(entry.source)
      return {
        install: "skills.sh",
        creator: CREATOR_NAMES[id] ?? id,
        creatorUrl: pkg?.homepage ?? "",
        pack: pkg?.name ?? tilde(entry.source),
      }
    }
    const owner = entry.source.split("/")[0]
    return {
      install: "skills.sh",
      creator: CREATOR_NAMES[entry.source] ?? CREATOR_NAMES[owner] ?? owner,
      creatorUrl: entry.sourceUrl?.replace(/\.git$/, "") ?? `https://github.com/${entry.source}`,
      pack: entry.source,
    }
  }

  const remote = gitRemote(realDir)
  if (remote) {
    return {
      install: "Skills folder",
      creator: CREATOR_NAMES[remote.slug] ?? CREATOR_NAMES[remote.owner] ?? remote.owner,
      creatorUrl: remote.url,
      pack: remote.slug,
    }
  }
  return { install: "Skills folder", creator: "You (local)", creatorUrl: "", pack: tilde(path.dirname(realDir)) }
}

const remoteCache = new Map<string, { owner: string; slug: string; url: string } | null>()

function gitRemote(dir: string) {
  const key = path.dirname(dir)
  if (remoteCache.has(key)) return remoteCache.get(key)!
  let result = null
  try {
    const raw = execFileSync("git", ["-C", dir, "config", "--get", "remote.origin.url"], {
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 2000,
    })
      .toString()
      .trim()
    const m = /[:/]([^/:]+)\/([^/]+?)(\.git)?$/.exec(raw)
    if (m) {
      const host = /github\.com|gitlab\.com|bitbucket\.org/.exec(raw)?.[0] ?? "github.com"
      result = { owner: m[1], slug: `${m[1]}/${m[2]}`, url: `https://${host}/${m[1]}/${m[2]}` }
    }
  } catch {
    // Not a git checkout, or git isn't installed.
  }
  remoteCache.set(key, result)
  return result
}

function pluginSkillFiles(pluginDir: string, declared: unknown): string[] {
  const dirs = [path.join(pluginDir, "skills")]
  for (const p of Array.isArray(declared) ? declared : typeof declared === "string" ? [declared] : []) {
    if (typeof p === "string") dirs.push(path.resolve(pluginDir, p))
  }
  const files = new Set<string>()
  for (const dir of dirs) {
    if (fs.existsSync(path.join(dir, "SKILL.md"))) files.add(path.join(dir, "SKILL.md"))
    for (const sub of listDirs(dir)) {
      const f = path.join(dir, sub, "SKILL.md")
      if (fs.existsSync(f)) files.add(f)
    }
  }
  return [...files]
}

function repoUrl(repository: unknown) {
  const url = typeof repository === "string" ? repository : (repository as { url?: string } | undefined)?.url
  return url?.replace(/^git\+/, "").replace(/\.git$/, "") ?? ""
}

function listDirs(dir: string) {
  try {
    return fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((e) => !e.name.startsWith(".") && (e.isDirectory() || e.isSymbolicLink()))
      .map((e) => e.name)
  } catch {
    return []
  }
}

function isDir(p: string) {
  try {
    return fs.statSync(p).isDirectory()
  } catch {
    return false
  }
}

function realpath(p: string) {
  try {
    return fs.realpathSync(p)
  } catch {
    return p
  }
}

function readJson(file: string): any {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"))
  } catch {
    return null
  }
}

function tilde(p: string) {
  return p.startsWith(home) ? `~${p.slice(home.length)}` : p
}
