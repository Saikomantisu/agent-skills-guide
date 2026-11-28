export type Moment = {
  title: string
  when: string
  steps: string[] // skill names, in the order you'd use them
  prompt: string
}

export type MomentArea = {
  area: string
  hue: number
  moments: Moment[]
}

export const MOMENTS: MomentArea[] = [
  {
    area: "Your workday",
    hue: 250,
    moments: [
      {
        title: "Starting the day",
        when: "Morning, or after a weekend or holiday, when you've lost the thread.",
        steps: ["recall", "ketchup"],
        prompt: "/recall what I was working on last week",
      },
      {
        title: "Stepping away from the keyboard",
        when: "Lunch, a meeting, or the end of the day. Let agents keep working.",
        steps: ["afk", "show-me-your-work", "full-stop", "swarm"],
        prompt: "/afk",
      },
      {
        title: "End of the week: improve your setup",
        when: "Friday afternoon, to turn the week's frustrations into automation.",
        steps: ["reflect", "upskill", "correct", "automate-me"],
        prompt: "/upskill",
      },
      {
        title: "Making sense of something",
        when: "When an answer, codebase or website is confusing.",
        steps: ["bro", "how", "why", "teach", "explain-interface"],
        prompt: "/teach me how [feature or system] works",
      },
    ],
  },
  {
    area: "Building software",
    hue: 160,
    moments: [
      {
        title: "Before starting a feature",
        when: "You have an idea or a ticket but no code yet.",
        steps: ["in-your-own-words", "sharpen", "architect", "principle-foundational-thinking"],
        prompt: "/architect [the feature]",
      },
      {
        title: "Big or risky change",
        when: "A migration, rewrite or anything you'd hate to get wrong.",
        steps: ["figure-it-out", "arena", "principle-sequence-verifiable-units", "show-me-your-work"],
        prompt: "/figure-it-out [the migration or big change]",
      },
      {
        title: "Fixing a bug",
        when: "Something's broken and you want it fixed properly.",
        steps: ["tdd", "principle-fix-root-causes", "why", "principle-attack-the-premise"],
        prompt: "/tdd [the bug and how to reproduce it]",
      },
      {
        title: "Before opening a PR",
        when: "The code works on your machine. Now check what it could break.",
        steps: ["blast-radius", "interrogate", "principle-prove-it-works", "council"],
        prompt: "/blast-radius of this change",
      },
      {
        title: "Getting a PR merged",
        when: "Opening the PR and getting it through review and CI.",
        steps: ["file-pr", "sol-loop", "babysit-pr", "leaving-pr-comments"],
        prompt: "File a PR, then babysit it",
      },
      {
        title: "Picking up old or someone else's work",
        when: "A stale PR or a teammate's half-finished branch.",
        steps: ["takeover", "modernize", "recall"],
        prompt: "Modernize PR #[number]",
      },
      {
        title: "Testing in a real browser",
        when: "You want proof a flow works the way a user would use it.",
        steps: ["playwright-cli", "create-verification-skill", "break-ui"],
        prompt: "[Do the flow] on [URL] and screenshot each step",
      },
    ],
  },
  {
    area: "Design & UI",
    hue: 330,
    moments: [
      {
        title: "Building from a design",
        when: "Someone hands you a Figma file or a screenshot.",
        steps: ["figma-design-to-code", "build-design", "figma-implement-motion"],
        prompt: "Build this Figma frame: [link]",
      },
      {
        title: "Starting a new screen",
        when: "Blank page. You want a few strong directions to choose from.",
        steps: ["frontend-design", "prototype", "variant", "pick-ui-library"],
        prompt: "/prototype [the screen]",
      },
      {
        title: "It looks generic or AI-made",
        when: "The UI works but looks like every other template.",
        steps: ["unslop", "baseline-ui", "impeccable", "emil-design-eng"],
        prompt: "Unslop [the page]",
      },
      {
        title: "Final polish before launch",
        when: "The last pass for type, colour, spacing, copy and accessibility.",
        steps: ["better-interface", "better-typography", "better-accessibility", "better-writing", "interface-review"],
        prompt: "Review [the screen] and fix the top issues",
      },
      {
        title: "Adding motion",
        when: "The app feels static, or the animations feel off.",
        steps: ["find-animation-opportunities", "animate", "choreograph", "review-animations"],
        prompt: "What could be animated here? Then build the best two",
      },
      {
        title: "Stress-testing a component",
        when: "Before shipping a card, list or form to real users and real data.",
        steps: ["break-ui", "state-machine", "break"],
        prompt: "Try to break [the component] with worst-case data",
      },
      {
        title: "Making it feel good on a phone",
        when: "Your web app or Expo app needs to feel native.",
        steps: ["mobile-native", "gestures", "apple-design", "animate-expo"],
        prompt: "Make this web app feel native on [iPhone or Android]",
      },
    ],
  },
  {
    area: "Social media",
    hue: 45,
    moments: [
      {
        title: "One-time setup",
        when: "Before anything else, so every post sounds like you.",
        steps: ["brand-profile", "voice-builder", "content-pillars", "social-strategy"],
        prompt: "Set up my brand profile, then build my voice from these posts: [paste posts]",
      },
      {
        title: "Planning the week",
        when: "Sunday evening or Monday morning.",
        steps: ["idea-generation-and-ideation", "batch-content-plan", "content-calendar"],
        prompt: "Plan next week's posts for [platforms]",
      },
      {
        title: "Writing today's post",
        when: "You have something to say and 20 minutes.",
        steps: ["hook-writer", "linkedin-post-writer", "caption-writer", "humanizer"],
        prompt: "Write a LinkedIn post about [topic], with 5 hook options",
      },
      {
        title: "Making a short video",
        when: "A Reel, TikTok or Short, from idea to upload.",
        steps: ["short-form-video-script", "talking-head-and-piece-to-camera", "capcut", "platform-specs-and-validation"],
        prompt: "Script a [length] Reel on [topic]",
      },
      {
        title: "Turning long content into many posts",
        when: "You just published a podcast, webinar, blog post or video.",
        steps: ["opus-clip", "podcast-and-audiograms", "cross-platform-repurposing", "carousel-writer"],
        prompt: "Turn [the post, episode or video] into a thread, a carousel and 3 short posts",
      },
      {
        title: "Needing a visual",
        when: "A post needs an image, thumbnail or graphic.",
        steps: ["image-prompt", "nano-banana", "canva", "thumbnail-design"],
        prompt: "I need a hero image for a post about [topic]",
      },
      {
        title: "Replying and engaging",
        when: "A daily 15–20 minute block for comments and DMs.",
        steps: ["engagement-routine", "reply-and-comment-writer", "social-selling-and-dm"],
        prompt: "Help me reply to these comments: [paste comments]",
      },
      {
        title: "Monthly review",
        when: "End of the month: what worked, what to stop, what to test.",
        steps: ["analytics-and-reporting", "content-audit", "experimentation-and-ab-testing", "content-recycling"],
        prompt: "Here are this month's numbers: [paste stats] — what should I change?",
      },
      {
        title: "Something went wrong",
        when: "A pile-on, an angry customer post or misinformation about you.",
        steps: ["crisis-and-moderation", "reply-and-comment-writer"],
        prompt: "[Describe what happened] — what do I do?",
      },
    ],
  },
  {
    area: "Website & writing",
    hue: 180,
    moments: [
      {
        title: "Website health check",
        when: "Quarterly, before a launch, or when traffic drops.",
        steps: ["seo-audit", "technical-seo", "broken-links", "internal-linking"],
        prompt: "Run an SEO audit on [your site]",
      },
      {
        title: "Publishing a page or article",
        when: "Before a new page goes live.",
        steps: ["content-brief", "on-page-seo", "schema-markup", "ai-visibility"],
        prompt: "Optimise [the page] for [keyword] and add schema",
      },
      {
        title: "Writing docs, emails or READMEs",
        when: "Any writing that should be clear and not sound like AI.",
        steps: ["technical-writing", "humanizer", "better-writing"],
        prompt: "Humanize this: [paste text]",
      },
    ],
  },
]
