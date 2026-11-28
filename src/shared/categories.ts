// Categories, in display order. `keywords` drive automatic classification of skills the app
// hasn't seen before; matches in the skill's name count three times as much as in its description.

export type CategoryDef = {
  name: string
  hue: number
  blurb: string
  keywords: string[]
  prefixes?: string[] // a skill whose name starts with one of these always lands here
}

export const CATEGORY_DEFS: CategoryDef[] = [
  {
    name: "Planning & Understanding",
    hue: 250,
    blurb: "Explain code, restate goals and sketch a design before building.",
    keywords: ["explain", "understand", "walkthrough", "plan", "planning", "architecture", "architect", "design doc", "restate", "catch up", "brief", "onboard", "rationale"],
  },
  {
    name: "Engineering Principles",
    hue: 265,
    blurb: "Short rules an agent applies at the right moment while coding.",
    keywords: ["principle", "apply when", "rule of thumb", "guideline"],
    prefixes: ["principle-"],
  },
  {
    name: "Code Quality & Languages",
    hue: 220,
    blurb: "Language guidance and checks that keep code clean.",
    keywords: ["typescript", "javascript", "python", "rust", "golang", "swift", "kotlin", "java", "lint", "refactor", "code style", "best practices", "idiomatic", "type-safe", "comments", "code quality"],
  },
  {
    name: "Testing & Verification",
    hue: 160,
    blurb: "Prove a change works and find what it could break.",
    keywords: ["test", "tests", "testing", "tdd", "verify", "verification", "benchmark", "regression", "formal", "stress test", "adversarial", "qa", "coverage", "e2e"],
  },
  {
    name: "Git & Pull Requests",
    hue: 30,
    blurb: "File, review, babysit and land pull requests.",
    keywords: ["pull request", "pr", "prs", "git", "github", "commit", "merge", "rebase", "branch", "code review", "review comments", "ci"],
  },
  {
    name: "Agent Workflows",
    hue: 290,
    blurb: "Run agents in parallel, unattended, or in your own working style.",
    keywords: ["subagent", "subagents", "parallel", "agents", "autonomous", "unattended", "while you're away", "orchestrate", "orchestration", "workflow", "automation", "hooks", "session", "mode", "skill"],
  },
  {
    name: "Browser & Site Ops",
    hue: 200,
    blurb: "Drive a browser, scrape pages or operate a live site.",
    keywords: ["browser", "playwright", "puppeteer", "selenium", "chrome", "scrape", "crawl", "wordpress", "cms", "screenshot", "web page"],
  },
  {
    name: "UI Design & Polish",
    hue: 330,
    blurb: "Review and refine interfaces: type, colour, layout, accessibility.",
    keywords: ["ui", "interface", "typography", "color", "colour", "contrast", "palette", "accessibility", "wcag", "aria", "layout", "spacing", "polish", "visual design", "design system", "frontend", "front-end", "landing page", "css", "tailwind"],
  },
  {
    name: "UI Building & Prototyping",
    hue: 350,
    blurb: "Build variants, states and stress tests for components.",
    keywords: ["prototype", "variant", "variants", "component", "components", "mock data", "states", "react", "library"],
  },
  {
    name: "Animation & Motion",
    hue: 10,
    blurb: "Decide what should move and make it feel right.",
    keywords: ["animation", "animations", "animate", "motion", "easing", "spring", "transition", "transitions", "gesture", "gestures", "stagger", "keyframe", "framer"],
  },
  {
    name: "Figma",
    hue: 140,
    blurb: "Read, write and generate Figma files, specs and diagrams.",
    keywords: ["figma", "figjam"],
    prefixes: ["figma-", "figjam-"],
  },
  {
    name: "Writing & Communication",
    hue: 60,
    blurb: "Clear technical prose, docs and interface copy.",
    keywords: ["writing", "prose", "docs", "documentation", "readme", "copy", "copywriting", "email", "rewrite", "tone", "humanize", "editing"],
  },
  {
    name: "Documents & Data",
    hue: 95,
    blurb: "Create and edit documents, spreadsheets, slides and PDFs.",
    keywords: ["docx", "pdf", "pptx", "xlsx", "spreadsheet", "excel", "word document", "slides", "presentation", "csv", "chart", "dashboard", "data"],
  },
  {
    name: "SEO & Search",
    hue: 180,
    blurb: "Audits, keywords, schema and visibility in AI answers.",
    keywords: ["seo", "keyword", "keywords", "schema", "json-ld", "search engine", "serp", "backlink", "internal links", "broken links", "ai visibility", "geo"],
  },
  {
    name: "Social Strategy & Research",
    hue: 85,
    blurb: "Brand, audience, pillars and the content plan.",
    keywords: ["social media strategy", "brand", "audience", "pillars", "content calendar", "competitor", "trend", "ideas", "campaign", "launch", "voice"],
  },
  {
    name: "Social Content Writing",
    hue: 45,
    blurb: "Hooks, captions, threads, scripts and content angles.",
    keywords: ["caption", "hook", "post", "thread", "carousel", "script", "story", "newsletter", "storytelling", "listicle", "content type"],
  },
  {
    name: "Platform Playbooks",
    hue: 235,
    blurb: "Growth playbooks for each social platform.",
    keywords: ["instagram", "tiktok", "linkedin", "youtube", "pinterest", "facebook", "threads", "x/twitter", "twitter", "reddit", "bluesky", "growth"],
  },
  {
    name: "Visual & AI Media",
    hue: 310,
    blurb: "Graphics, thumbnails and AI image, video, voice and music tools.",
    keywords: ["image", "images", "video", "thumbnail", "graphic", "graphics", "voiceover", "voice-over", "music", "audio", "avatar", "canva", "midjourney", "generate images", "photo"],
  },
  {
    name: "Growth, Community & Analytics",
    hue: 120,
    blurb: "Distribution, community, publishing and measurement.",
    keywords: ["analytics", "metrics", "community", "engagement", "monetization", "monetisation", "funnel", "lead", "schedule", "scheduling", "publish", "a/b", "experiment", "repurpose", "repurposing"],
  },
  {
    name: "DevOps & Infrastructure",
    hue: 205,
    blurb: "Deploys, containers, cloud and keeping services healthy.",
    keywords: ["kubernetes", "k8s", "docker", "container", "terraform", "aws", "gcp", "azure", "deploy", "deployment", "infrastructure", "infra", "pods", "logs", "monitoring", "incident", "ci/cd", "pipeline", "server", "cloud", "helm", "nginx", "oom"],
  },
  {
    name: "Databases & Backend",
    hue: 175,
    blurb: "Queries, schemas, APIs and the services behind the app.",
    keywords: ["sql", "database", "databases", "postgres", "postgresql", "mysql", "sqlite", "mongodb", "redis", "query", "queries", "index", "indexes", "orm", "prisma", "api", "apis", "backend", "endpoint", "graphql", "rest"],
  },
  {
    name: "Security",
    hue: 15,
    blurb: "Find and fix vulnerabilities, secrets and auth problems.",
    keywords: ["security", "vulnerability", "vulnerabilities", "cve", "secrets", "auth", "authentication", "authorization", "owasp", "xss", "csrf", "injection", "pentest", "threat model"],
  },
  {
    name: "Other",
    hue: 0,
    blurb: "Skills that don't fit the other categories.",
    keywords: [],
  },
]
