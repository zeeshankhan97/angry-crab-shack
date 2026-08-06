# Drop your assets here

This is your drop-zone. Put your own photos, logos, and icons in the matching
subfolder and tell me what you added — I'll wire them into the site.

| Folder | What goes in it | Examples |
| --- | --- | --- |
| `photos/` | Photographs (JPG, PNG, WebP) | food shots, restaurant/interior, guest photos |
| `logos/` | Brand logos & wordmarks | ACS logo variants, partner logos |
| `icons/` | Small icons / glyphs (prefer SVG) | social icons, UI glyphs |
| `misc/` | Anything else | textures, patterns, backgrounds, PDFs |

## Tips for best results

- **Filenames:** use lowercase with hyphens, no spaces — `king-crab-boil.jpg`, not `King Crab Boil.JPG`. Descriptive names help me place them correctly.
- **Photos:** biggest impact on load time. If you can, keep them under ~2 MB and
  no wider than ~2000px. If not, drop them anyway — I can compress/resize.
- **Cutouts (food on transparent background):** use PNG or WebP with transparency.
- **Logos/icons:** SVG is ideal (scales perfectly); PNG with transparency is fine too.

## How assets get used

Files in this folder are imported by components (Vite hashes them for caching),
so I reference them via `import` in code — you don't need to touch anything.

> If instead you want an image reachable at a fixed URL (e.g. a favicon,
> a downloadable PDF, an Open Graph share image), that goes in the top-level
> `public/` folder instead — just say so and I'll set it up.
