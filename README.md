# leeyaehun

Personal website for [leeyaehun.com](https://leeyaehun.com).

The site is a static Astro project built as a minimal monochrome desktop OS. Custom monochrome icons can be dragged freely across the screen (positions persist in `localStorage`) and open directly into macOS-style draggable, expandable windows for **Games** (Finder-style directory launching **Journey Black**) and **Messages** (monochrome Open lounge & Direct private messaging backed by Supabase).

## Commands

- `npm run dev` starts the local development server.
- `npm run build` builds the static site into `dist/`.
- `npm run check` runs the Astro build and TypeScript check.
- `npm run preview` previews the production build locally.

## Structure

- `src/pages/` contains Astro routes (`/`, `/games`, `/games/journey-black`, `/messages`).
- `src/layouts/` contains the desktop canvas (`Desktop.astro`) and OS window shell (`Page.astro`).
- `src/components/` contains the monochrome folder & app icons (`FolderIcon.astro`) and shared head (`BaseHead.astro`).
- `src/data/folders.ts` defines desktop items and the Games catalog.
- `supabase/messages.sql` contains the Supabase schema and RPC functions for Messages.
- `public/` contains static assets (`play/journey-black/`, fonts, favicon).
