# Ayush Chowdhury — Portfolio

Personal site of **Ayush Chowdhury**, full-stack developer from Darjeeling, India.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion

## Run it

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm run check    # lint + typecheck + production build
```

## Deploy

Built for Vercel: import the repo, and the framework (Next.js) and package manager (pnpm) are detected automatically.

Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) once you add a custom domain. Without it, Vercel's production URL is used for canonical links, Open Graph images, `robots.txt` and `sitemap.xml`.

## Where things live

- `src/components/sites/ayush/data.ts` — all text content: projects, experience, links
- `src/components/sites/ayush/` — page sections (hero, nav, sections, footer)
- `src/lib/site.ts` — site name, description, keywords and URL used for SEO
- `src/app/` — layout, metadata, icons, share image, robots, sitemap, manifest
- `public/sites/ayush/` — project covers, hero cards, avatar
- `docs/image-prompts.md` — prompts used to generate the project covers

## Credits

Layout adapted from the NOVAK Framer template, rebuilt with [ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) (MIT).
