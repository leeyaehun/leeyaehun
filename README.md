# Yaehun Lee

Personal website for [leeyaehun.com](https://leeyaehun.com).

The site is a static Astro project for documenting learning, projects, food, music, and writing. It is intentionally lightweight and can be deployed to Cloudflare Pages by building to `dist`.

## Commands

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local dev server |
| `npm run build` | Build the static site to `dist` |
| `npm run preview` | Preview the built site locally |
| `npm run check` | Build and run TypeScript checks |

## Structure

- `src/pages/` contains Astro routes.
- `src/content/blog/` contains Markdown and MDX posts.
- `src/components/` contains shared layout and navigation pieces.
- `public/` contains static assets.
