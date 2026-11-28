// Prints what discovery finds on this machine. `pnpm scan` for a summary, `pnpm scan --json` for everything.
import { discoverSkills } from "../discovery/discover.ts"

const data = discoverSkills()

if (process.argv.includes("--json")) {
  console.log(JSON.stringify(data, null, 2))
} else {
  const count = (key: "creator" | "category" | "install") =>
    Object.entries(Object.groupBy(data.skills, (s) => s[key]))
      .map(([k, v]) => [k, v?.length ?? 0] as const)
      .sort((a, b) => b[1] - a[1])
      .map(([k, n]) => `  ${String(n).padStart(4)}  ${k}`)
      .join("\n")

  console.log(`${data.skills.length} skills\n`)
  console.log(`Scanned:\n${data.sources.map((s) => `  ${s.label.padEnd(18)} ${s.path}`).join("\n")}\n`)
  console.log(`By category:\n${count("category")}\n`)
  console.log(`By creator:\n${count("creator")}\n`)
  console.log(`By install:\n${count("install")}`)
}
