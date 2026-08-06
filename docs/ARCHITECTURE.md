# Architecture & Information Architecture

## Stack

- **Vite 7 + React 19 + TypeScript (strict)** — fast local iteration; this project is currently local-only (no git).
- **Tailwind CSS v4** — tokens live in CSS `@theme`, no config file.
- **framer-motion** — entrances + micro-interactions.
- **gsap / @gsap/react** — ScrollTrigger for ScrollFloat headings only.
- **react-router-dom v7** — client routing.

## Routes (IA)

| Route | Status | Notes |
| --- | --- | --- |
| `/` | ✅ Built | Home (hero → promo → order lanes → reviews → collage → events → footer) |
| `/menu` | Stub | "Start Your Order" — lanes become anchor targets (`#seafood-boil`, `#bowls`, `#lil-ones`, `#appetizers`) |
| `/locations` | Stub | Location finder; navbar chip will deep-link here |
| `/catering` | Stub | |
| `/gift-cards` | Stub | |
| `/franchise` | Stub | Footer CTA target |
| `/about` | Stub | "Our Story"; About Us nav dropdown will also host Blog/Press/Partners/FAQs |
| `/events` | Stub | Social + corporate events ("Got A Crowd?" CTA target) |
| `*` | ✅ | 404 with mascot |

Stubs render `pages/Placeholder.tsx` so the IA is navigable end-to-end.

## Page composition pattern

Pages assemble **sections**; sections consume **ui primitives** + **data**:

```
pages/Home.tsx
  └── components/home/*   (sections, own their layout + motion)
        └── components/ui/* (Button, TornCard, SectionHeading, …)
        └── data/site.ts    (all copy)
```

Adding a page: create `components/<page>/` sections, assemble in `pages/<Page>.tsx`,
register the route in `App.tsx`, add nav/footer links in `data/site.ts`.

## Conventions

- All copy in `data/site.ts` — components receive content, never own it.
- Assets are imported (hashed by Vite); nothing referenced by string path except fonts/favicon in `public/`.
- Figma is source of truth for visuals: file "Angry Crab Shack", Home node `150:2366`.
- Dev server: `npm run dev` → port **5180** (`.claude/launch.json` config "angry-crab").

## Known gotchas

- **Quoted mask URLs**: Vite inlines sub-4KB SVGs as `data:` URIs → any CSS `url()` built from an imported asset must wrap it in quotes.
- **Marquee seamlessness**: the track is exactly 2× one half; the inter-half gap lives as `paddingRight` inside each half.
- **Position utilities**: never pass `absolute`/`relative` overrides into a component that sets its own position class — wrap it instead (cascade order is not class order).
- `html { scroll-behavior: smooth }` — programmatic scroll reads must wait for the animation.
