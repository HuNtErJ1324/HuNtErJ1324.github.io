# Development

What the site is built with, where it's hosted, and how to preview it on your own machine.

## Tech

- **Framework**: [Astro 7](https://astro.build) static site with MDX (rendered through the unified/remark pipeline for its plugins); hand-written CSS and vanilla JS (`public/home.css`, `public/script.js`) with a Rosé Pine terminal aesthetic and vim-style keyboard navigation (`hjkl`, `gg`/`G`, `:` commands, `/` search, `?` for help)
- **Hosting**: GitHub Pages via GitHub Actions (`withastro/action`) with a custom domain (`CNAME`)

## Local preview

- `npm install` (Node 22.12+), then `npm run dev` for a hot-reloading dev server
- `npm run build && npm run preview` to check the production build in `dist/` (after deleting posts, build with `npx astro build --force` so Astro's content cache doesn't bring them back)

A fresh clone has no `drafts/` folder (see [Writing a blog post](writing.md)), so the dev server warns that it doesn't exist. That warning, and the build's note that the `drafts` collection is empty (no draft is shared), are harmless. Comments only load on `justin-chae.org` itself: Comentario refuses other origins, including `localhost`.
