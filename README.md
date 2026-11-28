# Agent skills guide

A small Vite + React app (shadcn/ui, Tailwind CSS v4, Geist) that finds every agent skill on the machine it runs on and shows when to reach for each one, how to start it, and who made it. Three views: everyday moments, by category, and by creator.

```sh
pnpm install
pnpm dev        # scans this machine; the page reloads when skills are added or removed
pnpm scan       # print what discovery finds (add --json for everything)
pnpm build      # static build with a snapshot of this machine's skills
```

## Where it looks

- Personal skill folders: `~/.claude/skills` (or `$CLAUDE_CONFIG_DIR/skills`), `~/.agents/skills`, `~/.codex/skills` (or `$CODEX_HOME`), `~/.cursor/skills`, `~/.gemini/skills`, `~/.config/opencode/skills`
- Claude Code plugins: `installed_plugins.json` and plugins synced from claude.ai
- Anything else: `SKILL_DIRS=~/work/skills:~/more-skills pnpm dev`

The same skill linked or copied into several agents' folders is shown once, with every agent it was found in.

## How each skill is described

| Field | Source, in order of preference |
| --- | --- |
| Creator | skills.sh lock file → plugin manifest → `author` in SKILL.md → the folder's git remote → "You (local)" |
| Category | `discovery/known.ts` → name prefix (`figma-`, `principle-`) → keyword scoring in `src/shared/categories.ts` |
| When / example prompt | `discovery/known-usage.ts` → the description's own "Use when…" sentence and quoted examples |
| How it runs | `disable-model-invocation: true` in SKILL.md means command only; otherwise the agent can pick it up on its own |

Hand-written entries in `discovery/known*.ts` improve the wording for popular skills, but nothing depends on them. Everyday moments (`src/data/moments.ts`) only show the skills that are installed.
