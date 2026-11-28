// Hand-curated knowledge about popular skills. Discovery works without any of this; when a
// discovered skill matches an entry here, the curated value wins over the automatic guess.

// Friendlier names for creators, keyed by GitHub owner, "owner/repo", or plugin author.
export const CREATOR_NAMES: Record<string, string> = {
  "cursor/plugins": "poteto (pstack)",
  emilkowalski: "Emil Kowalski",
  jakubkrehel: "Jakub Krehel",
  t3dotgg: "Theo (t3dotgg)",
  microsoft: "Microsoft",
  anthropics: "Anthropic",
  pbakaus: "Paul Bakaus",
  novamira: "Novamira",
  vercel: "Vercel",
  "vercel-labs": "Vercel",
  openai: "OpenAI",
  google: "Google",
}

// Clearer one-liners for skills whose own description is only a trigger phrase.
export const KNOWN_SUMMARIES: Record<string, string> = {
  council: "Brings in three strong models from different providers to review your work in parallel, then summarises their findings, disagreements and next steps.",
  "full-send": "Takes the work end-to-end on its own, from current state through tests, review and CI to a merged PR, while you aren't watching.",
  "full-stop": "Same autonomous workflow as full-send, but stops with the PR ready for you to merge. Never merges.",
  "sol-loop": "Runs your changes through repeated review rounds with a GPT Sol reviewer and makes the minimal fixes, before or after filing a PR.",
  modernize: "Brings an old PR up to date: rebases it on the latest main and checks the idea still belongs in the product.",
  "make-bot-ui": "Builds a custom page or dashboard whose buttons wake a Grok Bot over a webhook, keeping the sender key on the server.",
  "remove-animations": "Strips animations out of a UI that don't earn their place.",
  takeover: "Takes over an existing PR, branch or agent thread and carries the work forward.",
  "setup-pstack": "Configures which models pstack uses for each role and at what reasoning budget.",
  "leaving-pr-comments": "Formats every comment the agent leaves on GitHub with a clear attribution note, and checks it for secrets first.",
  "figma-create-new-file": "Creates a new Figma Design, FigJam or Slides file.",
  "figma-design-to-code": "Implements a Figma design as production code, step by step, from the design context.",
  "figma-generate-diagram": "Draws flowcharts, architecture, sequence, ER, state and gantt diagrams in Figma, including from Mermaid.",
  "figma-generative-plugins": "Authors and edits reusable generative Figma plugins.",
  "figma-shaders": "Creates and iterates on shader effects, custom fills and procedural shaders in Figma.",
  "figma-spec": "Creates, reads, edits and reviews Figma specs such as PRDs, briefs and RFCs.",
  "figma-use": "Runs write actions in a Figma file: creating nodes, variables, components, variants and auto-layout.",
  "principle-model-the-domain": "Encode the real domain in a data structure (state machine, typed model, lookup table) instead of scattering it across conditionals.",
  "principle-never-block-on-the-human": "Make reasonable decisions on reversible work and proceed, letting the human course-correct afterwards; confirm only irreversible actions.",
  "principle-redesign-from-first-principles": "Redesign as if a new requirement had been a foundational assumption from the start, instead of bolting it onto the existing design.",
}

const MEMBERS: Record<string, string> = {
  "Animation & Motion": "animate animate-expo animation-performance animation-vocabulary choreograph find-animation-opportunities gestures improve-animations remove-animations review-animations better-motion micro-interactions",
  "UI Design & Polish": "apple-design baseline-ui better-accessibility better-colors better-interface better-layout better-typography better-ui emil-design-eng frontend-design impeccable unslop interface-review explain-interface mobile-native",
  "UI Building & Prototyping": "prototype variant state-machine break break-ui build-design make-bot-ui ask-sonner pick-ui-library",
  "Planning & Understanding": "architect figure-it-out sharpen in-your-own-words how why teach bro ketchup ketchup-video recall",
  "Code Quality & Languages": "typescript-best-practices write-swift no-comments correct",
  "Testing & Verification": "tdd statechart benchmark-checklist blast-radius interrogate create-verification-skill create-formal-verification-skill maintain-verification-skill maintain-formal-verification-skill",
  "Git & Pull Requests": "babysit-pr file-pr leaving-pr-comments modernize takeover full-send full-stop sol-loop",
  "Agent Workflows": "afk arena swarm council automate-me reflect upskill show-me-your-work poteto-mode poteto-help setup-pstack",
  "Writing & Communication": "humanizer technical-writing better-writing",
  "Browser & Site Ops": "playwright-cli novamira",
  "Documents & Data": "docx pdf pptx xlsx",
  "SEO & Search": "ai-visibility broken-links content-brief content-strategy content-translation internal-linking keyword-clustering on-page-seo schema-markup seo-audit technical-seo ai-search-optimization social-seo",
  "Social Strategy & Research": "brand-profile voice-builder writing-style-and-tone audience-research social-strategy content-pillars goals-and-kpis profile-optimization idea-generation-and-ideation content-research-and-sourcing competitor-analysis viral-reverse-engineering content-calendar batch-content-plan campaign-and-launch-planning seasonal-and-moment-marketing trend-jacking data-and-original-research",
  "Social Content Writing": "hook-writer caption-writer linkedin-post-writer thread-writer threads-post text-post-and-microblog carousel-writer story-writer short-form-video-script reels-script tiktok-script scripting-and-storyboarding reply-and-comment-writer educational-content-and-how-to storytelling-and-narrative contrarian-and-opinion behind-the-scenes-and-founder before-after-and-transformation social-proof-and-testimonials listicle-and-roundup meme-and-culture interactive-content livestream-and-realtime podcast-and-audiograms email-and-newsletter",
  "Platform Playbooks": "instagram-growth instagram-seo instagram-reels-publishing tiktok-growth tiktok-photo-mode tiktok-video-publishing linkedin-growth linkedin-company-pages x-growth threads-growth facebook-strategy facebook-groups pinterest-growth pinterest-seo youtube-long-form youtube-shorts youtube-publishing-and-metadata reddit-marketing",
  "Visual & AI Media": "design-and-templates thumbnail-design pinterest-pin-design quote-cards-and-text-graphics infographic-and-data-viz image-prompt nano-banana ideogram flux ai-image-editing ai-video veo-3 kling luma runway heygen synthesia ai-voiceover suno ai-music-and-sound capcut descript opus-clip captions-and-clipping canva talking-head-and-piece-to-camera",
  "Growth, Community & Analytics": "hashtag-strategy cross-platform-repurposing content-recycling link-in-bio-and-traffic lead-magnets-and-funnels social-selling-and-dm collabs-and-cross-promotion ugc-and-influencer creator-monetization engagement-routine community-management crisis-and-moderation scheduling-and-queue platform-specs-and-validation analytics-and-reporting content-audit experimentation-and-ab-testing",
}

export const KNOWN_CATEGORIES: Record<string, string> = Object.fromEntries(
  Object.entries(MEMBERS).flatMap(([category, names]) => names.split(" ").map((n) => [n, category])),
)
