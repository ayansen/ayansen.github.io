# Ayan Sen's Personal Website

A static site built with Next.js (App Router, static export) and Tailwind CSS, deployed to GitHub Pages.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export in out/
```

## Editing content

- **Writing**: edit `content/posts.ts` to choose the posts on the home page. They link straight to obtainable.ai; there is no blog page here.
- **Home, experience, principles**: edit `content/profile.ts`, `content/experience.ts` and `content/principles.ts`.
- **Images**: add WebP files to `public/images`, at most 1200px wide, for example `cwebp -q 80 -resize 1200 0 in.png -o out.webp`.
- **Type and colors**: the shared type scale and theme colors are in `app/globals.css`.

## For AI agents

Every page has a Markdown version built from the same content files (`lib/markdown.ts`): `/index.md`, `/experience.md` and `/principles.md`. `/llms.txt` lists them and `/llms-full.txt` has everything in one file. Pages also include schema.org JSON-LD, and the site has `sitemap.xml` and `robots.txt`.

## Analytics

Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` to enable Google Analytics. Without it, no analytics script is loaded.

## Deployment

Pushing to `main` runs `.github/workflows/github-actions-workflow.yml`, which builds the site and publishes `out/`.
