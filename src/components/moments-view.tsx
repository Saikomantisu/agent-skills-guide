import { ArrowRightIcon } from "lucide-react"

import { CopyPrompt } from "@/components/copy-prompt"
import { Card } from "@/components/ui/card"
import type { Moment, MomentArea } from "@/data/moments"
import { hueColor, skillByName, type Skill } from "@/lib/skills"

export function momentMatches(moment: Moment, query: string) {
  if (!query) return true
  const q = query.toLowerCase()
  return (
    moment.title.toLowerCase().includes(q) ||
    moment.when.toLowerCase().includes(q) ||
    moment.prompt.toLowerCase().includes(q) ||
    moment.steps.some((s) => s.includes(q))
  )
}

export function MomentsView({ areas, onOpen }: { areas: MomentArea[]; onOpen: (s: Skill) => void }) {
  return (
    <div className="flex flex-col gap-12">
      {areas.map((area) => (
        <section key={area.area} aria-labelledby={`m-${area.area}`}>
          <div className="mb-4 border-b pb-3">
            <h2 id={`m-${area.area}`} className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
              <span className="size-2.5 rounded-full" style={{ background: hueColor(area.hue) }} />
              {area.area}
              <span className="font-mono text-sm font-normal text-muted-foreground tabular-nums">
                {area.moments.length}
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
            {area.moments.map((moment) => (
              <MomentCard key={moment.title} moment={moment} onOpen={onOpen} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

function MomentCard({ moment, onOpen }: { moment: Moment; onOpen: (s: Skill) => void }) {
  return (
    <Card className="gap-4 px-4 py-4">
      <div>
        <h3 className="text-[15px] font-semibold tracking-tight">{moment.title}</h3>
        <p className="mt-0.5 text-[13px] leading-relaxed text-pretty text-muted-foreground">{moment.when}</p>
      </div>

      <ol className="flex flex-wrap items-center gap-1.5" aria-label="Skills to use, in order">
        {moment.steps.map((name, i) => {
          const skill = skillByName.get(name)
          if (!skill) return null
          return (
            <li key={name} className="flex items-center gap-1.5">
              {i > 0 && <ArrowRightIcon className="size-3 text-muted-foreground/70" aria-hidden />}
              <button
                type="button"
                onClick={() => onOpen(skill)}
                title={skill.when}
                className="inline-flex items-center gap-1.5 rounded-md border bg-secondary/50 px-2 py-1 font-mono text-[12px] transition-colors duration-100 hover:border-foreground/20 hover:bg-secondary focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <span className="font-sans text-[11px] text-muted-foreground tabular-nums">{i + 1}</span>
                {name}
              </button>
            </li>
          )
        })}
      </ol>

      <CopyPrompt text={moment.prompt} className="mt-auto" />
    </Card>
  )
}
