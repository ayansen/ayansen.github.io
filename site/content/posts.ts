export type Post = {
  title: string
  url: string
  /** YYYY-MM-DD */
  date: string
  summary: string
}

// Posts shown on the home page. Each one links straight to obtainable.ai.
export const posts: Post[] = [
  {
    title: "AI Alignment in Reinforcement Learning Systems",
    url: "https://obtainable.ai/blog/ai-alignment-in-reinforcement-learning-systems",
    date: "2026-12-31",
    summary:
      "Reinforcement learning systems pursue the objective they're given, and only that objective. So the real risk sits with the people who deploy them.",
  },
  {
    title: "What does software look like when code is easy?",
    url: "https://obtainable.ai/blog/what-does-software-look-like-when-code-is-easy",
    date: "2026-12-31",
    summary:
      "As AI makes code easier to create, software could split into soloware, agent-powered SaaS and specialized services. Writing code gets easier; engineering gets harder.",
  },
  {
    title: "Why Obtainable?",
    url: "https://obtainable.ai/blog/why-obtainable",
    date: "2026-10-01",
    summary:
      "Could I build something serious with a tiny team? Could it actually help people think better? The questions that led to building Obtainable.",
  },
]
