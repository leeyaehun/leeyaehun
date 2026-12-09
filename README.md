# leeyaehun

Personal website for [leeyaehun.com](https://leeyaehun.com).

The site is a static Astro project built as a minimal monochrome desktop OS. Custom monochrome folders can be dragged freely across the screen (positions persist in `localStorage`) and open directly into macOS-style draggable, expandable windows for **Chef Lee** (monochrome culinary contact sheet & lightbox) and **Games** (Finder-style directory launching **Journey Black**). It is intentionally lightweight and deploys as a static site from `dist`.

## Commands

- `npm run dev` starts the local development server.
- `npm run build` builds the static site into `dist/`.
- `npm run check` runs the Astro build and TypeScript check.
- `npm run preview` previews the production build locally.

## Structure

- `src/pages/` contains Astro routes (`/`, `/food`, `/games`, `/games/journey-black`).
- `src/layouts/` contains the desktop canvas (`Desktop.astro`) and OS window shell (`Page.astro`).
- `src/components/` contains the custom 3-layer monochrome folder icon (`FolderIcon.astro`) and shared head (`BaseHead.astro`).
- `src/data/folders.ts` defines desktop folders, Chef Lee photos, and the Games catalog.
- `public/` contains static assets (`photos/chef-lee/`, `play/journey-black/`, fonts, favicon).
