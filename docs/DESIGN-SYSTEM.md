# Angry Crab Shack — Design System

Single source of truth: [`src/styles/global.css`](../src/styles/global.css) (`@theme` block).
Never hard-code hex values, font names, or easings in components — use tokens.

## 1. Color

| Token | Hex | Use |
| --- | --- | --- |
| `brand` | `#DF271B` | Primary CTAs, accents, links on light |
| `brand-deep` | `#A62418` | Section backgrounds (the "red canvas") |
| `brand-card` | `#861D13` | Cards/blobs sitting on `brand-deep` |
| `brand-hover` | `#C2200F` | Primary button hover |
| `sunny` | `#F9C312` | Stars, badges, focus rings, hover text on red |
| `wave` | `#FAD60A` | Wave divider crest |
| `parchment` | `#FFE5CD` | Torn-paper card fill |
| `parchment-shadow` | `#FBB165` | Torn-paper offset shadow |
| `mist` | `#ECECEC` | Page gutters around the red canvas |
| `ink` | `#2F2A26` | Headings/body on light surfaces |
| `ink-soft` | `#737373` | Secondary body text (matches Figma) |

Contrast rules:

- White or `sunny` text on `brand-deep` / `brand-card` only.
- `ink` / `ink-soft` text on `parchment`, white, `mist`.
- Never place `brand` text on `brand-deep` (fails contrast).

## 2. Typography

- **Display — Hobo Std** (single weight). Headings, card titles, prices, the brand voice. Always sentence-scale tracking (`letter-spacing: 0.01em` baked into base styles).
- **Body — Century Gothic Pro** (400/700). Everything else. UI labels are `font-bold uppercase tracking-wide`.

Fluid display sizes (use utilities, not raw sizes):

| Utility | Clamp | Use |
| --- | --- | --- |
| `text-display-xl` | 44→68px | Hero |
| `text-display-lg` | 32→56px | Section headings |
| `text-display-md` | 24→36px | Card titles |
| `text-display-sm` | 20→27px | Small display accents |

Fonts load via `@font-face` from `public/fonts/` with `local()` fallbacks.
Fallback stack degrades to Chalkboard/Comic (display) and Futura/Avenir (body).

## 3. Surfaces

- **TornCard** (`components/ui/TornCard`) — parchment torn-paper card. The Figma vector is applied as a CSS mask over two layers (offset `parchment-shadow` + `parchment` fill). Shapes: `card` (wide) and `photo` (square-ish, for images).
  ⚠️ Vite inlines small SVGs as `data:` URIs — mask URLs **must be quoted**: `url("${svg}")`.
- **Blob lane** — `assets/svg/blob-lane.svg` (`brand-card` fill) behind menu-category cutouts.
- **WaveDivider** (`components/layout/WaveDivider`) — red→white section transition with `wave` yellow crest and the crawling crab.
- Lower page sections sit inside a red canvas inset on `mist` (`md:rounded-t-[2.5rem]`, gutters via `md:px-8` on Home).

## 4. Motion

Library: **Framer Motion** for entrances/micro-interactions, **GSAP ScrollTrigger** only for ScrollFloat headings (ReactBits).

Vocabulary (`src/motion/variants.ts`):

- `fadeUp` + `staggerChildren` — default section entrance (once, `viewport amount 0.25`).
- `popIn` (`springCrab`, overshoot) — playful items: badges, mascots, food cutouts.
- `tossIn` — parchment cards drift in with a slight tilt.
- Hover: buttons scale 1.045/press 0.955; food cutouts lift + tilt; polaroids straighten and lift.

Primitives:

- `<Reveal>` — whileInView wrapper, renders static under `prefers-reduced-motion`.
- `<ScrollFloat>` — per-character scroll-scrubbed heading (section titles only — one per section max).
- `<Marquee>` — CSS-driven infinite loop, pauses on hover, duplicated half is `aria-hidden`, disabled under reduced motion (falls back to native scroll).

Rules:

1. Animate `transform`/`opacity` only. No layout-affecting properties.
2. Entrances happen **once** — never re-trigger on scroll-up.
3. Looping motion is limited to the marquees and the PriceBurst rock.
4. Everything must degrade gracefully under `prefers-reduced-motion` (global CSS kill-switch + per-component checks).

## 5. Accessibility

- Focus: 3px `sunny` outline, 3px offset (global).
- Skip link to `#main` in Navbar.
- Marquee duplicates are `aria-hidden`; star ratings use `role="img"` + label.
- Decorative images (`alt=""`); meaningful photos get real alt text.
- Text on photos always sits over a scrim (hero uses black/35 + gradients).

## 6. Naming & file organization

```
src/
  assets/        images/ (photos, cutouts)  svg/ (shapes, icons)
  components/
    ui/          Reusable primitives (Button, TornCard, PriceBurst, …)
    layout/      Navbar, Footer, WaveDivider
    home/        Page-specific sections (Hero, OrderLanes, …)
  data/site.ts   All copy + nav/footer content — no strings in components
  motion/        Motion primitives + shared variants
  pages/         Route components
  styles/        global.css (tokens + base + utilities)
  lib/           Helpers (cn)
```

- Components: PascalCase, one per file, named exports (pages default-export).
- Sections are `<section>` with an `aria-label` or heading.
- New page sections for other routes go in `components/<page>/`.
