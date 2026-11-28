import { MOMENTS, type MomentArea } from "@/data/moments"
import { skillByName } from "@/lib/skills"

// Keep only steps whose skills are installed here; drop moments and areas left with none.
export const availableMoments: MomentArea[] = MOMENTS.map((area) => ({
  ...area,
  moments: area.moments
    .map((moment) => {
      const steps = moment.steps.filter((name) => skillByName.has(name))
      if (steps.length === 0) return null
      // The example prompt may call a skill that isn't installed; fall back to the first one that is.
      const command = /^\/([\w:-]+)/.exec(moment.prompt)?.[1]
      const prompt = command && !skillByName.has(command) ? skillByName.get(steps[0])!.prompt : moment.prompt
      return { ...moment, steps, prompt }
    })
    .filter((m) => m !== null),
})).filter((area) => area.moments.length > 0)
