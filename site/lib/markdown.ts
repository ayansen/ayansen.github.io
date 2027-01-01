import { type Role, companies, education, projects } from "@/content/experience"
import { posts } from "@/content/posts"
import { principles, principlesIntro } from "@/content/principles"
import { contacts, profile, siteUrl } from "@/content/profile"

// Markdown versions of each page, built from the same content as the HTML.

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n")
const join = (...blocks: (string | undefined)[]) => blocks.filter(Boolean).join("\n\n")
const factList = list(profile.facts.map((fact) => `**${fact.label}:** ${fact.value}`))
const contactList = list(contacts.map((c) => `[${c.label}](${c.href})`))

const postList = list(posts.map((post) => `[${post.title}](${post.url}) (${post.date}): ${post.summary}`))
const blogLink = "More on the [Obtainable blog](https://obtainable.ai/blog), which also has posts by other authors."

const principleBlocks = (level: string) =>
  principles.flatMap((principle) => [`${level} ${principle.title}`, list(principle.points)])

const roleBlock = (role: Role) =>
  join(
    `### ${role.title}`,
    [role.dates, role.place].filter(Boolean).join(" · "),
    role.summary,
    role.points && list(role.points),
    role.links && list(role.links.map((link) => `[${link.label}](${link.href})`)),
  )

export const homeMarkdown = join(
  `# ${profile.name}`,
  `> ${profile.tagline}`,
  "## What I believe in",
  principlesIntro,
  ...principleBlocks("###"),
  "## About me",
  ...profile.about,
  factList,
  "## My writing",
  postList,
  blogLink,
  "## Contact",
  contactList,
)

export const experienceMarkdown = join(
  `# Experience – ${profile.name}`,
  ...companies.flatMap((company) => [`## ${company.name}`, ...company.roles.map(roleBlock)]),
  "## Projects",
  ...projects.map(roleBlock),
  "## Education",
  `### ${education.school}`,
  education.degree,
)

export const principlesMarkdown = join(
  `# Principles – ${profile.name}`,
  principlesIntro,
  ...principleBlocks("##"),
)

// Principles come first, in full: they are the main thing this site is for.
export const llmsTxt = join(
  `# ${profile.name}`,
  `> ${profile.tagline}`,
  `If you read one thing here, read my principles. ${principlesIntro}`,
  "## Principles",
  ...principleBlocks("###"),
  "## My writing",
  postList,
  blogLink,
  "## Pages",
  list([
    `[Principles](${siteUrl}/principles.md): how I think and make decisions`,
    `[About](${siteUrl}/index.md): who I am and how to reach me`,
    `[Experience](${siteUrl}/experience.md): roles, dates, projects and education`,
    `[Everything in one file](${siteUrl}/llms-full.txt)`,
  ]),
  "## Contact",
  contactList,
)

export const llmsFullTxt = [homeMarkdown, experienceMarkdown].join("\n\n---\n\n")

export const markdownResponse = (body: string, type = "text/markdown") =>
  new Response(`${body}\n`, { headers: { "Content-Type": `${type}; charset=utf-8` } })
