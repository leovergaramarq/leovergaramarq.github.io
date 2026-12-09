# Final review

Definition of done for the v1 rebuild of Leonardo Vergara’s portfolio. Planning docs remain the contract; this file records what actually shipped and what was verified on 2026-09-08.

## What was implemented

Astro 7 static site (`astro@7.3.1`) with Tailwind 4 via `@tailwindcss/vite`, TypeScript 6.0.3, pnpm, and no React.

Routes (English unprefixed, Spanish under `/es`):

- Home `/` — identity, bio, portrait, LinkedIn/GitHub/Instagram, English CV
- About `/about` — bio, both CVs, education, experience (LatinHire **Current**), always-visible skills
- Projects `/projects` — 26 public cards, `?tag=` filter, GitHub “More”, research list
- Project detail `/projects/[slug]`
- Contact `/contact` — mailto `leovergaramarq@gmail.com` and four socials; **no form**
- `404`

Client JavaScript is limited to:

- Theme bootstrap in `<head>` (`localStorage` then `prefers-color-scheme`)
- Theme toggle
- Legacy hash mapper on English home (`#about` → `/about`, `#portfolio` → `/projects`, `#contact` → `/contact`)

`sharp@0.35.4` is a direct dependency because Astro’s `<Image />` pipeline requires it at build time. No Font Awesome, Google Fonts CDN, SMTP.js, analytics, or service worker.

## What was migrated

From the legacy repo (content and assets only):

- Home / about / contact copy (English)
- 27 projects (26 public; **My Portfolio** `draft: true`)
- 5 research items (4 public; Spanish Eyeland paper `draft: true`)
- 3 jobs, 1 education record, 29 skills
- Portrait, org logos, project screenshots, skill SVGs, both CV PDFs, favicon
- OG placeholder at `/og/default.png`

Mechanical typo fixes only (e.g. JavaScript). No invented jobs, metrics, or Spanish body copy. Second Gmail and Twitter/X profile were not carried forward.

## Tests executed

| Gate      | Command         | Result                                      |
| --------- | --------------- | ------------------------------------------- |
| Format    | `pnpm format`   | Pass                                        |
| Lint      | `pnpm lint`     | Pass                                        |
| Typecheck | `pnpm check`    | 0 errors / 0 warnings / 0 hints             |
| Unit      | `pnpm test`     | 12 passed (4 files)                         |
| E2E       | `pnpm test:e2e` | 22 passed (Chromium)                        |
| Build     | `pnpm build`    | 61 HTML pages, 0 `dist/_astro/*.js` bundles |

Unit coverage: draft/locale/tag contracts, i18n key parity, hash map, metadata (no `twitter:site`), catalog counts, LatinHire Current.

E2E coverage: home identity/CV/socials, hash redirect, primary nav + project detail, locale round-trip, contact mailto + no form, theme persist, tag filter + draft 404, skip link, home overflow at 320/375/768/1024/1440/1920, SEO tags + robots/sitemap, banned third-party strings, axe serious/critical on eight URLs.

CI: `.github/workflows/ci.yml` runs lint, check, unit, build, Playwright Chromium.

## Accessibility results

Automated axe (`wcag2a`, `wcag2aa`, `wcag22aa`) on `/`, `/about`, `/projects`, `/contact` and the Spanish mirrors: **0 serious / 0 critical**.

Fixes applied during QA:

- Filled buttons and selected tags use `--cta` / `--on-cta` so light and dark fills meet 4.5:1 (legacy green `#37b768` on light text did not).
- Unlayered `a { color: inherit }` moved into `@layer base` so utility colors apply.
- Default links are underlined so in-text links (footer, research URLs) are not color-only.
- Project card images are decorative (`alt=""`); the title is the only detail link (unnamed image links failed link-name).
- `main` has `tabindex="-1"` for the skip link. Mobile nav is a named `<nav>` + `<details>`.

Keyboard: skip link is the first Tab stop; theme and locale are operable without a pointer. Reduced motion disables card hover lift.

**Exception — moderate axe:** not a CI gate. Remaining moderate findings (if any) were not dumped into this review; re-run axe locally if a full inventory is needed.

**Exception — interactive browser pass:** no browser automation MCP was available in this session. Journeys, viewports, and axe were verified with Playwright against `astro preview`, not a manual DevTools session.

## SEO results

Verified by E2E and build output:

- `title`, `description`, canonical, `robots`, Open Graph, `twitter:card` (`summary_large_image`)
- No `twitter:site`, keywords, Dublin Core, or `X-UA-Compatible`
- `hreflang` `en` / `es` / `x-default` (x-default → English)
- Person + WebSite JSON-LD on every page; CreativeWork on project details
- `public/robots.txt` points at `sitemap-index.xml`
- Sitemap: **60** URLs (all public HTML except 404); omits `my-portfolio` and `/404`

Spanish canonicals are `/es/...`. Home canonical is `https://leovergaramarq.github.io` (`trailingSlash: "never"`).

## Performance findings

- **JS budget:** no hashed client bundles in `dist/_astro`. Theme + hash mapper are inline.
- **Third parties:** built home HTML has no `cdnjs.cloudflare.com`, `fonts.googleapis.com`, or `smtpjs.com`. Fonts are `@fontsource` (Rubik, Baloo 2).
- **Images:** Astro `<Image />` + Sharp for portrait, project shots, and org logos. Cards lazy-load after the first two. Portrait uses `fetchpriority="high"`. Width/height reserved.
- **CLS:** circular portrait and card frames have explicit dimensions.
- **LCP / Lighthouse:** not measured (no DevTools/Lighthouse run). Treat as informational until a post-deploy capture.

## Known limitations

- Project and about **bodies are English only**; Spanish routes fall back with a notice. UI chrome is translated.
- Project MDX bodies currently repeat the short description (legacy data had no long-form write-ups).
- OG image is a placeholder, not a dedicated social card design.
- `eslint-plugin-jsx-a11y@6` declares a peer of ESLint 3–9; the project uses ESLint 10 (required by `eslint-plugin-astro`). Install warns; lint still runs.
- Playwright is Chromium-only.
- Intended live host is GitHub Pages at `https://leovergaramarq.github.io`; this repository has not been deployed as part of this review.
- Outbound project/social URLs were migrated verbatim and not HEAD-checked against the live third-party sites.

## Remaining TODOs

- Deploy static `dist/` to GitHub Pages (or the chosen host) and confirm live canonicals.
- Optional: write real Spanish entries under `src/content/**/es.md(x)` without inventing facts.
- Replace `/og/default.png` with a current desktop capture after deploy.
- Optional Lighthouse / WebPageTest on the live URL.
- Optional: inventory axe **moderate** issues.

## Recommended future improvements

- Longer project write-ups where the author actually has more to say (do not fabricate).
- A purpose-made OG image (name + role, not a raw screenshot).
- Visual regression snapshots if layout churn increases.
- Firefox/WebKit Playwright projects if that audience matters.
- Drop unused Rubik/Baloo weights if a font subset pass shows unused files.

## Scope check

Not shipped (by design): contact form, SMTP/Elastic Email, React, Twitter/X profile or `twitter:site`, hover-only skills/projects, second Gmail, new jobs or credentials.
