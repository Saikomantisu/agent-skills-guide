import { MessageSquareIcon, SquareSlashIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CATEGORIES, creatorHue, hueColor, type Skill } from "@/lib/skills"

type Props = {
  skill: Skill
  view: "category" | "creator"
  onOpen: (skill: Skill) => void
}

export function SkillCard({ skill, view, onOpen }: Props) {
  // Show the dimension the current view isn't already grouping by.
  const tag = view === "category" ? skill.creator : skill.category
  const hue = view === "category" ? creatorHue(skill.creator) : CATEGORIES[skill.category].hue

  return (
    <button
      type="button"
      onClick={() => onOpen(skill)}
      className="group h-full rounded-xl text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <Card className="h-full gap-3 py-4 transition-[box-shadow,translate] duration-150 ease-out group-hover:-translate-y-px group-hover:shadow-md group-hover:ring-foreground/15 group-active:translate-y-0">
        <CardHeader className="gap-1.5 px-4">
          <CardTitle className="font-mono text-[13px] font-medium tracking-tight">{skill.name}</CardTitle>
          <p className="line-clamp-3 text-[13px] leading-relaxed text-pretty text-foreground">
            <span className="font-medium">When: </span>
            {skill.when}
          </p>
          <CardDescription className="line-clamp-2 text-[12.5px] leading-relaxed text-pretty">
            {skill.summary}
          </CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto flex-wrap justify-between gap-2 border-t-0 bg-transparent px-4 pt-0 pb-4">
          <Badge variant="outline" className="min-w-0 gap-1.5 font-normal text-muted-foreground">
            <span className="size-1.5 shrink-0 rounded-full" style={{ background: hueColor(hue) }} />
            <span className="truncate">{tag}</span>
          </Badge>
          <InvocationLabel invocation={skill.invocation} />
        </CardFooter>
      </Card>
    </button>
  )
}

export function InvocationLabel({ invocation }: { invocation: Skill["invocation"] }) {
  return invocation === "manual" ? (
    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
      <SquareSlashIcon className="size-3.5" />
      Type the command
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
      <MessageSquareIcon className="size-3.5" />
      Just ask
    </span>
  )
}
