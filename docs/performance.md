# Performance

Astro static HTML should be the default experience. Optimize real user metrics (LCP, INP, CLS), not a Lighthouse vanity score.

---

## Budget

| Item                | v1 target                                                                                             |
| ------------------- | ----------------------------------------------------------------------------------------------------- |
| Client JS           | Theme init + toggle (+ optional hash mapper on `/` only). No React, no FA, no SMTP, no analytics.     |
| Third-party runtime | **None.**                                                                                             |
| Fonts               | Self-hosted Rubik + Baloo 2; subset/weights actually used.                                            |
| Images              | Astro `<Image />`; width/height; AVIF/WebP where the pipeline provides them.                          |
| CLS                 | Reserve image dimensions; no late webfont swap that reflows headings if avoidable.                    |
| LCP                 | Home: heading + portrait or heading; preload **at most** one font file if measurements show it helps. |
| INP                 | Almost no JS; buttons must be cheap.                                                                  |

---

## JavaScript

- Theme script: inline in `<head>`, blocking by necessity but tiny (feature-detect `localStorage` / `matchMedia`).
- No `smtpjs.com`, no cdnjs Font Awesome, no Google Fonts CSS.
- No client router.
- Tag filters and locale switch are `<a>` — zero JS.
- Prefer `<details>` for mobile nav to avoid a menu JS bundle.

If a hash mapper is added, it runs only when `location.hash` is a known legacy value, then `location.replace` — do not poll.

---

## CSS

- One global Tailwind-generated stylesheet.
- Avoid huge unused icon CSS (that was Font Awesome).
- `content-visibility` is optional; do not apply it in a way that breaks in-page anchors.

---

## Fonts

- `@fontsource/rubik` and `@fontsource/baloo-2` imported from `global.css` or the layout.
- Weights: Rubik 300, 400, 600/700 as used; Baloo 2 400, 500, 600. Do not load 500 unused italics.
- `font-display: swap`.
- Preload: only the home LCP face (likely Baloo 2 latin woff2) if LCP is font-bound. Measure before adding more preloads.

---

## Images

- Store sources in `src/assets`; let Astro emit responsive `srcset`.
- Portrait: explicit sizes matching the circular box (e.g. 320–600 wide). Legacy file is `pic_320.png` — still set width/height.
- Project cards: consistent aspect ratio box so CLS is zero before decode; `loading="lazy"` below the fold; **eager** for the first row on `/projects` if they are LCP (usually not; home portrait is LCP).
- Org logos: small, raster as-is or SVG if available.
- OG image is not in the LCP path.

Do not ship unused `screenshot-mobile.png` in the critical path. Unused skill/nav SVGs stay out of the build.

---

## Caching and hosting

Static files: long-cache hashed assets from Astro; HTML shorter cache. GitHub Pages defaults are acceptable. No service worker in v1 (extra complexity, easy to stale).

---

## What not to do

- Import a UI framework “for one toggle”.
- Load three Google font families “because the old site did” (Signika is dropped).
- Animate `margin-left` on the whole main column.
- Unoptimized 3000px PNG project screenshots without `<Image />`.
- Fake Lighthouse CI that fails the build on a 1-point drop. Optional Lighthouse later; **required** gates are JS budget (no unexpected chunks) and CLS-safe images.

---

## Verification

- `astro build` client bundles: only what we expect. Inspect `dist/` for extra `.js`.
- Playwright: pages render without needing network to CDNs (block cdnjs/google fonts/smtpjs in a test if useful).
- Final QA: DevTools network on Home — no Font Awesome, no smtpjs, no fonts.googleapis.com.
- Spot-check LCP/CLS in DevTools on Home and Projects at 375 and 1440.

Document numbers in `docs/final-review.md` when implementation finishes.
