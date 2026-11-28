import discovery from "virtual:installed-skills"

import { CATEGORY_DEFS } from "@/shared/categories"
import type { Skill } from "@/shared/types"

export type { Skill }

export type Group = {
  key: string
  label: string
  blurb: string
  hue: number
  url?: string
  skills: Skill[]
}

// Scanned from this machine by discovery/vite-plugin.ts when the app is served or built.
export const skills: Skill[] = discovery.skills
export const sources = discovery.sources
export const skillByName = new Map(skills.map((s) => [s.name, s]))

// Only the categories that something on this machine falls into, in their display order.
export const CATEGORIES: Record<string, { hue: number; blurb: string }> = Object.fromEntries(
  CATEGORY_DEFS.filter((def) => skills.some((s) => s.category === def.name)).map((def) => [
    def.name,
    { hue: def.hue, blurb: def.blurb },
  ]),
)

export function hueColor(hue: number, l = 0.62, c = 0.13) {
  return `oklch(${l} ${c} ${hue})`
}

export function byCategory(list: Skill[]): Group[] {
  return Object.entries(CATEGORIES).map(([label, meta]) => ({
    key: label,
    label,
    blurb: meta.blurb,
    hue: meta.hue,
    skills: list.filter((s) => s.category === label),
  }))
}

const CREATOR_HUES = [250, 30, 160, 330, 200, 85, 290, 10, 140, 60, 220, 350, 180, 120, 310]

export const creatorOrder = (() => {
  const counts = new Map<string, number>()
  for (const s of skills) counts.set(s.creator, (counts.get(s.creator) ?? 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([c]) => c)
})()

export function creatorHue(creator: string) {
  return CREATOR_HUES[creatorOrder.indexOf(creator) % CREATOR_HUES.length]
}

export function byCreator(list: Skill[]): Group[] {
  return creatorOrder.map((creator) => {
    const all = skills.filter((s) => s.creator === creator)
    const packs = [...new Set(all.map((s) => s.pack))]
    const installs = [...new Set(all.map((s) => s.install))]
    return {
      key: creator,
      label: creator,
      blurb: `${packs.slice(0, 3).join(", ")}${packs.length > 3 ? ` and ${packs.length - 3} more` : ""} · via ${installs.join(", ")}`,
      hue: creatorHue(creator),
      url: all.find((s) => s.creatorUrl)?.creatorUrl,
      skills: list.filter((s) => s.creator === creator),
    }
  })
}

export function matches(skill: Skill, query: string) {
  if (!query) return true
  const q = query.toLowerCase()
  return [skill.command, skill.description, skill.summary, skill.when, skill.prompt, skill.creator, skill.category].some(
    (field) => field.toLowerCase().includes(q),
  )
}
