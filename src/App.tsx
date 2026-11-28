import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react"
import { ExternalLinkIcon, MessageSquareIcon, SearchIcon, SquareSlashIcon, XIcon } from "lucide-react"

import { MomentsView, momentMatches } from "@/components/moments-view"
import { SkillCard } from "@/components/skill-card"
import { SkillDialog } from "@/components/skill-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { availableMoments } from "@/lib/moments"
import { cn } from "@/lib/utils"
import {
  CATEGORIES,
  byCategory,
  byCreator,
  creatorOrder,
  hueColor,
  matches,
  skills,
  sources,
  type Group,
  type Skill,
} from "@/lib/skills"

type View = "moments" | "category" | "creator"
type NavItem = { key: string | null; label: string; hue: number | null; count: number }

const manualCount = skills.filter((s) => s.invocation === "manual").length

export default function App() {
  const [view, setView] = useState<View>("moments")
  const [active, setActive] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState<Skill | null>(null)
  const deferredQuery = useDeferredValue(query.trim())
  const searchRef = useRef<HTMLInputElement>(null)

  // "/" jumps to search, like most docs sites.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(target.tagName)) {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const filtered = useMemo(() => skills.filter((s) => matches(s, deferredQuery)), [deferredQuery])
  const groups = useMemo(() => (view === "creator" ? byCreator(filtered) : byCategory(filtered)), [view, filtered])
  const visibleGroups = groups.filter((g) => g.skills.length > 0 && (active === null || g.key === active))

  const areas = useMemo(
    () => availableMoments.map((a) => ({ ...a, moments: a.moments.filter((m) => momentMatches(m, deferredQuery)) })),
    [deferredQuery],
  )
  const visibleAreas = areas.filter((a) => a.moments.length > 0 && (active === null || a.area === active))

  const navItems: NavItem[] =
    view === "moments"
      ? [
          { key: null, label: "All moments", hue: null, count: areas.reduce((n, a) => n + a.moments.length, 0) },
          ...areas.map((a) => ({ key: a.area, label: a.area, hue: a.hue, count: a.moments.length })),
        ]
      : [
          { key: null, label: "All", hue: null, count: filtered.length },
          ...groups.map((g) => ({ key: g.key, label: g.label, hue: g.hue, count: g.skills.length })),
        ]
  const nothingFound = view === "moments" ? visibleAreas.length === 0 : visibleGroups.length === 0

  function switchView(next: string) {
    setView(next as View)
    setActive(null)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="min-h-svh bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-6 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-pretty text-muted-foreground">
            Found in {sources.map((s) => s.path).join(" · ") || "no skill folders"}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Agent skills guide</h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-pretty text-muted-foreground">
            Every agent skill on this machine: when to reach for it, how to start it, and who made it. Start
            with <span className="text-foreground">Everyday moments</span> to see which skills fit the situation
            you're in.
          </p>
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            <Stat label="Skills" value={skills.length} />
            <Stat label="Categories" value={Object.keys(CATEGORIES).length} />
            <Stat label="Creators" value={creatorOrder.length} />
          </dl>
          <div className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
            <HowTo
              icon={<MessageSquareIcon className="size-4" />}
              title="Just ask"
              count={skills.length - manualCount}
            >
              Describe the task in plain words in Claude Code, like “write a LinkedIn post about my launch”. Claude
              picks the matching skill on its own.
            </HowTo>
            <HowTo icon={<SquareSlashIcon className="size-4" />} title="Type the command" count={manualCount}>
              Start your message with the skill's command, like <code className="font-mono">/recall</code>. These
              only run when called by name, and any skill can be forced this way.
            </HowTo>
          </div>
        </div>
      </header>

      <div className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <Tabs value={view} onValueChange={switchView}>
            <TabsList>
              <TabsTrigger value="moments" className="px-3">Everyday moments</TabsTrigger>
              <TabsTrigger value="category" className="px-3">By category</TabsTrigger>
              <TabsTrigger value="creator" className="px-3">By creator</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="relative sm:ml-auto sm:w-80">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={view === "moments" ? "Search moments or skills" : "Search skills"}
              aria-label="Search skills"
              className="pr-14 pl-8"
            />
            {query ? (
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-1.5 -translate-y-1/2"
              >
                <XIcon />
              </Button>
            ) : (
              <kbd className="pointer-events-none absolute hidden sm:block top-1/2 right-2 -translate-y-1/2 rounded border bg-muted px-1.5 font-mono text-[11px] text-muted-foreground">
                /
              </kbd>
            )}
          </div>
        </div>
        <div className="flex gap-1.5 overflow-x-auto px-4 pb-3 lg:hidden">
          <GroupNav items={navItems} active={active} onSelect={setActive} compact />
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl gap-10 px-4 py-8 sm:px-6 lg:px-8">
        <aside className="hidden w-64 shrink-0 lg:block">
          <nav className="sticky top-20 flex max-h-[calc(100svh-6rem)] flex-col gap-0.5 overflow-y-auto pb-4">
            <GroupNav items={navItems} active={active} onSelect={setActive} />
          </nav>
        </aside>

        <main className="min-w-0 flex-1">
          {nothingFound ? (
            <div className="rounded-xl border border-dashed px-6 py-16 text-center">
              {skills.length === 0 ? (
                <>
                  <p className="font-medium">No skills found on this machine</p>
                  <p className="mx-auto mt-1 max-w-md text-sm text-pretty text-muted-foreground">
                    Looked in each agent's skills folder and in Claude Code plugins. Point at other folders with{" "}
                    <code className="font-mono">SKILL_DIRS=~/my-skills pnpm dev</code>.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-medium">Nothing matches “{deferredQuery}”</p>
                  <p className="mt-1 text-sm text-muted-foreground">Try a shorter word, or a creator's name.</p>
                </>
              )}
              <Button variant="outline" size="sm" className="mt-4" onClick={() => { setQuery(""); setActive(null) }}>
                Clear filters
              </Button>
            </div>
          ) : view === "moments" ? (
            <MomentsView areas={visibleAreas} onOpen={setOpen} />
          ) : (
            <div className="flex flex-col gap-12">
              {visibleGroups.map((group) => (
                <GroupSection key={group.key} group={group} view={view === "creator" ? "creator" : "category"} onOpen={setOpen} />
              ))}
            </div>
          )}
        </main>
      </div>

      <SkillDialog skill={open} onOpenChange={(o) => !o && setOpen(null)} />
    </div>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-baseline gap-2">
      <dd className="text-2xl font-semibold tabular-nums tracking-tight">{value}</dd>
      <dt className="text-sm text-muted-foreground">{label}</dt>
    </div>
  )
}

function HowTo({
  icon,
  title,
  count,
  children,
}: {
  icon: React.ReactNode
  title: string
  count: number
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl border bg-background p-3.5">
      <p className="flex items-center gap-2 text-sm font-medium">
        <span className="text-muted-foreground">{icon}</span>
        {title}
        <span className="ml-auto font-mono text-xs font-normal text-muted-foreground tabular-nums">
          {count} skills
        </span>
      </p>
      <p className="mt-1.5 text-[13px] leading-relaxed text-pretty text-muted-foreground">{children}</p>
    </div>
  )
}

function GroupNav({
  items,
  active,
  onSelect,
  compact = false,
}: {
  items: NavItem[]
  active: string | null
  onSelect: (key: string | null) => void
  compact?: boolean
}) {
  return items.map((item) => {
    const selected = active === item.key
    return (
      <button
        key={item.label}
        type="button"
        disabled={item.count === 0}
        aria-pressed={selected}
        onClick={() => {
          onSelect(selected ? null : item.key)
          window.scrollTo({ top: 0 })
        }}
        className={cn(
          "flex items-center gap-2.5 rounded-md text-left text-sm transition-colors duration-100 disabled:opacity-40",
          compact
            ? "shrink-0 border px-2.5 py-1 whitespace-nowrap"
            : "px-2.5 py-1.5",
          selected
            ? "bg-secondary font-medium text-foreground"
            : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
          compact && selected && "border-foreground/15",
        )}
      >
        {item.hue !== null && (
          <span className="size-2 shrink-0 rounded-full" style={{ background: hueColor(item.hue) }} />
        )}
        <span className={cn(!compact && "flex-1 truncate")}>{item.label}</span>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">{item.count}</span>
      </button>
    )
  })
}

function GroupSection({
  group,
  view,
  onOpen,
}: {
  group: Group
  view: "category" | "creator"
  onOpen: (s: Skill) => void
}) {
  return (
    <section aria-labelledby={`g-${group.key}`} className="scroll-mt-24">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-b pb-3">
        <div className="min-w-0">
          <h2 id={`g-${group.key}`} className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
            <span className="size-2.5 rounded-full" style={{ background: hueColor(group.hue) }} />
            {group.label}
            <span className="font-mono text-sm font-normal text-muted-foreground tabular-nums">
              {group.skills.length}
            </span>
          </h2>
          <p className="mt-0.5 text-sm text-pretty text-muted-foreground">{group.blurb}</p>
        </div>
        {group.url && (
          <a
            href={group.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Source
            <ExternalLinkIcon className="size-3.5" />
          </a>
        )}
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {group.skills.map((skill) => (
          <SkillCard key={skill.path} skill={skill} view={view} onOpen={onOpen} />
        ))}
      </div>
    </section>
  )
}
