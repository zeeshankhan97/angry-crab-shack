# Angry Crab Shack — project instructions

- **No git**: this project is intentionally local-only. Do not init/commit/stage anything.
- Read `docs/DESIGN-SYSTEM.md` and `docs/ARCHITECTURE.md` before building UI — tokens, motion vocabulary, and conventions are defined there and must be reused, not re-invented.
- All design tokens live in `src/styles/global.css` (`@theme`). Never hard-code hex colors or font names in components.
- All copy lives in `src/data/site.ts`.
- Dev server: `npm run dev`, port 5180 (launch config "angry-crab"). Verify visual work in the browser against the Figma (file key `uDC3hi7qKVeZnK8ppGEDg9`, Home node `150:2366`).
- Figma assets are already downloaded to `src/assets/` with semantic names — check there before re-exporting.
- Gotcha: CSS `url()` values built from Vite asset imports must be quoted (`url("${asset}")`) — small SVGs inline as data: URIs.
