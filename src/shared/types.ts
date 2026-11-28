// Shape of the data the discovery plugin hands to the app. Shared by Node and browser code.

export type Install = "skills.sh" | "Claude plugin" | "Skills folder"

export type Skill = {
  name: string
  command: string
  summary: string
  description: string
  when: string
  prompt: string
  creator: string
  creatorUrl: string
  pack: string
  install: Install
  agents: string[] // which agents' folders the skill was found in
  path: string
  category: string
  invocation: "auto" | "manual"
}

export type Discovery = {
  skills: Skill[]
  sources: { label: string; path: string }[] // locations that exist on this machine and were scanned
  scannedAt: string
}
