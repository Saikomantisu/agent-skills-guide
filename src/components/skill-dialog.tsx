import { ExternalLinkIcon } from "lucide-react"

import { CopyPrompt } from "@/components/copy-prompt"
import { InvocationLabel } from "@/components/skill-card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { CATEGORIES, creatorHue, hueColor, type Skill } from "@/lib/skills"

type Props = {
  skill: Skill | null
  onOpenChange: (open: boolean) => void
}

export function SkillDialog({ skill, onOpenChange }: Props) {
  return (
    <Dialog open={skill !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-lg">
        {skill && <SkillDetails skill={skill} />}
      </DialogContent>
    </Dialog>
  )
}

function SkillDetails({ skill }: { skill: Skill }) {
  // The summary is usually the description's first sentence; show only what it adds.
  // Name the agent the skill lives in; the shared folder alone doesn't say which agent reads it.
  const agent = skill.agents.find((a) => !["Shared (.agents)", "Custom"].includes(a)) ?? "your agent"
  const details = skill.description.startsWith(skill.summary)
    ? skill.description.slice(skill.summary.length).trim()
    : skill.description.replace(/\*\*/g, "")

  return (
    <>
      <DialogHeader>
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="outline" className="gap-1.5 font-normal">
            <span className="size-1.5 rounded-full" style={{ background: hueColor(CATEGORIES[skill.category].hue) }} />
            {skill.category}
          </Badge>
          <Badge variant="outline" className="gap-1.5 font-normal">
            <span className="size-1.5 rounded-full" style={{ background: hueColor(creatorHue(skill.creator)) }} />
            {skill.creator}
          </Badge>
        </div>
        <DialogTitle className="pt-2 font-mono text-lg font-medium tracking-tight">{skill.command}</DialogTitle>
        <DialogDescription className="text-[15px] leading-relaxed text-foreground">{skill.summary}</DialogDescription>
      </DialogHeader>

      <Section title="When to use it">
        <p className="text-[14px] leading-relaxed text-pretty">{skill.when}</p>
      </Section>

      <Section title="How to use it" aside={<InvocationLabel invocation={skill.invocation} />}>
        <p className="text-[13px] leading-relaxed text-pretty text-muted-foreground">
          {skill.invocation === "manual" ? (
            <>
              In {agent}, type <code className="font-mono text-foreground">{skill.command}</code> followed by what
              you want. This skill only runs when you call it by name.
            </>
          ) : (
            <>
              In {agent}, describe what you want in plain words and it picks this skill up when it fits. To be
              sure it's used, start with <code className="font-mono text-foreground">{skill.command}</code>.
            </>
          )}
        </p>
        <CopyPrompt text={skill.prompt} className="mt-3" />
      </Section>

      {details && (
        <Section title="Full description">
          <div className="max-h-40 overflow-y-auto rounded-lg bg-muted/60 p-3 text-[13px] leading-relaxed text-muted-foreground">
            {details}
          </div>
        </Section>
      )}

      <Separator />

      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[13px]">
        <dt className="text-muted-foreground">Source</dt>
        <dd className="min-w-0 truncate">
          {skill.creatorUrl ? (
            <a
              href={skill.creatorUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
            >
              {skill.pack}
              <ExternalLinkIcon className="size-3 text-muted-foreground" />
            </a>
          ) : (
            skill.pack
          )}
        </dd>
        <dt className="text-muted-foreground">Installed via</dt>
        <dd>{skill.install}</dd>
        <dt className="text-muted-foreground">Found in</dt>
        <dd>{skill.agents.join(", ")}</dd>
        <dt className="text-muted-foreground">Location</dt>
        <dd className="min-w-0 font-mono text-xs break-all text-muted-foreground">{skill.path}</dd>
      </dl>
    </>
  )
}

function Section({ title, aside, children }: { title: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">{title}</h3>
        {aside}
      </div>
      {children}
    </section>
  )
}
