import { CATEGORY_DEFS } from "../src/shared/categories.ts"

/** Minimal YAML frontmatter reader: top-level scalars, folded/literal blocks, and one level of nesting. */
export function parseFrontmatter(text: string): Record<string, string> {
  const match = /^---\s*\r?\n([\s\S]*?)\r?\n---/.exec(text)
  if (!match) return {}
  const lines = match[1].split(/\r?\n/)
  const data: Record<string, string> = {}
  let parent: string | null = null

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const top = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line)
    const nested = /^\s+([A-Za-z0-9_-]+):\s*(.*)$/.exec(line)
    let key: string
    let raw: string
    if (top) {
      key = top[1]
      raw = top[2].trim()
    } else if (nested && parent) {
      key = `${parent}.${nested[1]}`
      raw = nested[2].trim()
    } else {
      continue
    }
    if (top) parent = null

    if (/^[>|][+-]?$/.test(raw)) {
      const block: string[] = []
      while (i + 1 < lines.length && (/^\s/.test(lines[i + 1]) || lines[i + 1].trim() === "")) {
        block.push(lines[++i].trim())
      }
      data[key] = block.filter(Boolean).join(" ")
    } else if (raw === "" && top) {
      parent = key // e.g. `metadata:` followed by indented keys
    } else {
      data[key] = unquote(raw)
    }
  }
  return data
}

function unquote(value: string) {
  if (value.length >= 2 && value[0] === value.at(-1)) {
    if (value[0] === '"') return value.slice(1, -1).replace(/\\"/g, '"').replace(/\\n/g, " ")
    if (value[0] === "'") return value.slice(1, -1).replace(/''/g, "'")
  }
  return value
}

export function splitSentences(text: string) {
  return text
    .replace(/\*\*/g, "")
    .split(/(?<=[.!?]["”])\s+(?=[A-Z])|(?<=[.!?])\s+(?=[A-Z])/)
    .map((s) => s.trim())
    .filter(Boolean)
}

const BOILERPLATE = /^(MANDATORY|Always use|You MUST|NEVER|This skill is required)/

/** The first sentence that says what the skill does, skipping "you must load this" boilerplate. */
export function summarise(name: string, description: string) {
  let sentences = splitSentences(description)
  if (sentences.length === 0) return "No description provided."
  if (name.startsWith("principle-") && sentences.length > 1 && sentences[0].startsWith("Apply")) {
    sentences = sentences.slice(1)
  }
  return sentences.find((s) => !BOILERPLATE.test(s)) ?? sentences[0]
}

/** Score every category by keyword hits; the skill's name counts triple. */
export function classify(name: string, description: string) {
  const prefixed = CATEGORY_DEFS.find((def) => def.prefixes?.some((p) => name.startsWith(p)))
  if (prefixed) return prefixed.name
  const nameText = ` ${name.replace(/[-_]/g, " ").toLowerCase()} `
  const descText = ` ${description.toLowerCase()} `
  let best = { name: "Other", score: 0 }

  for (const def of CATEGORY_DEFS) {
    let score = 0
    for (const kw of def.keywords) {
      // Whole words only (plurals allowed), so "pr" doesn't match "product".
      const re = new RegExp(`(^|[^a-z])${kw.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}(e?s)?(?![a-z])`, "g")
      score += (nameText.match(re)?.length ?? 0) * 3
      score += Math.min(descText.match(re)?.length ?? 0, 3)
    }
    if (score > best.score) best = { name: def.name, score }
  }
  return best.name
}

const TRIGGER = /^(Use|Apply|Trigger|Invoke|Load|Run)\b/i

/** The description's own "Use when…" sentence, if it has one. */
function triggerSentence(description: string) {
  return splitSentences(description).find(
    (s) => TRIGGER.test(s) && /\b(when|whenever|for|before|after|if|during|to)\b/i.test(s.slice(0, 40)),
  )
}

/** An everyday "when" line, taken from the description's own trigger sentence when it has one. */
export function deriveWhen(description: string, summary: string) {
  const trigger = triggerSentence(description)
  if (trigger) return clip(rephraseTrigger(trigger))
  return clip(fromSummary(summary))
}

function rephraseTrigger(sentence: string) {
  // "the user" → "someone" keeps the verbs that follow grammatical ("someone asks", "someone drags").
  let s = sentence
    .replace(/^(Use|Apply|Trigger|Invoke|Load|Run)( this( skill)?| it| me)?\s+/i, "")
    .replace(/\bthe user's\b/gi, "their")
    .replace(/\b(the |a )?user\b/gi, "someone")
  if (/^to\b/i.test(s)) s = `When you want ${s}`
  else if (/^for\b/i.test(s)) s = `Useful ${s.replace(/\/[\w:-]+,?\s*/g, "").replace(/^for\s+(or\s+)?/i, "for ")}`
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function fromSummary(summary: string) {
  const [first, ...rest] = summary.split(" ")
  if (/^(The|A|An|This|It|Your|My)$/i.test(first) || !/^[A-Z][a-z]+$/.test(first)) {
    return `When you need this: ${summary.charAt(0).toLowerCase()}${summary.slice(1)}`
  }
  // "Builds and checks colour systems…" → "When you want to build and check colour systems…"
  const words = [first.toLowerCase(), ...rest]
  words[0] = baseForm(words[0])
  for (let i = 1; i < Math.min(words.length - 1, 8); i++) {
    if (/^(and|or)$/.test(words[i]) && /^[a-z]+s$/.test(words[i + 1])) words[i + 1] = baseForm(words[i + 1])
  }
  return `When you want to ${words.join(" ")}`
}

function baseForm(verb: string) {
  return verb.replace(/ies$/, "y").replace(/(sh|ch|x|ss)es$/, "$1").replace(/([^s])s$/, "$1")
}

function clip(text: string, max = 200) {
  const t = text.replace(/\s+/g, " ").trim()
  if (t.length <= max) return t
  return `${t.slice(0, t.lastIndexOf(" ", max)).replace(/[,;:—-]+$/, "")}…`
}

/** Something you could type: a quoted request from the trigger sentence, or the command itself. */
export function derivePrompt(description: string, command: string, invocation: "auto" | "manual") {
  const trigger = triggerSentence(description)
  if (invocation === "manual" || !trigger) return command
  const quoted = [...trigger.matchAll(/["“]([^"”]{6,80})["”]|(?:^|[\s(])'([^']{6,80})'(?=[\s,.)]|$)/g)]
    .map((m) => (m[1] ?? m[2]).replace(/[,.]$/, "").trim())
    .find((q) => q.includes(" ") && !q.startsWith("/") && !/^[A-Z_]+$/.test(q))
  return quoted ? quoted.charAt(0).toUpperCase() + quoted.slice(1) : command
}
