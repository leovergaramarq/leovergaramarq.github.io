# Implementation plan

Incremental, agent-executable rebuild. Follow this document in order. **Do not skip phases. Do not implement the entire website in one operation.**

Companion specs: [`legacy-site-audit.md`](legacy-site-audit.md), [`architecture.md`](architecture.md), [`information-architecture.md`](information-architecture.md), [`design-system.md`](design-system.md), [`i18n.md`](i18n.md), [`accessibility.md`](accessibility.md), [`seo.md`](seo.md), [`testing.md`](testing.md), [`performance.md`](performance.md).

Legacy repo (content only): `/home/leo/activity/projects/01-portfolio/task/repos/leovergaramarq.github.io`.

## Global rules

- TDD where a helper or route contract exists: RED → GREEN → REFACTOR.
- After every phase that changes code: format, lint, typecheck, relevant tests. Fix failures before proceeding.
- Strict TypeScript. No `any` without a justification comment.
- No React in v1. No contact form. No SMTP. No Font Awesome / Google Fonts CDN.
- Do not invent personal data. Mechanical typo fixes only (JavaScript, Machine learning, Discord, Tailwind CSS).
- LatinHire remains **Current**. Email is `leovergaramarq@gmail.com` only.
- Pin versions from [`architecture.md`](architecture.md) (Astro 7.3.x, Tailwind 4.3.x via `@tailwindcss/vite`, TypeScript **6.0.x not 7**, ESLint 10, etc.). Re-run `npm view` if this document is stale.

## Scripts (establish in phases 1–2)

```bash
pnpm format          # prettier --write .
pnpm lint            # eslint .
pnpm check           # astro check
pnpm test            # vitest run
pnpm test:e2e        # playwright test
pnpm build           # astro build
pnpm preview         # astro preview
```

---

## Phase 1 — Repository / project foundation

**Depends on:** nothing (planning docs exist).

**Objective:** Runnable Astro 7 static app with pnpm, TypeScript 6, `site` set. No pages of substance yet.

**Files / directories:** `package.json`, `pnpm-lock.yaml`, `astro.config.ts`, `tsconfig.json`, `src/pages/index.astro` (stub), `src/env.d.ts`, `.gitignore`, `.nvmrc` or `package.json` `engines.node: >=22.12.0`.

**Tests to write first:** none required (scaffold). Optional: a unit test file that will fail until `src/lib/site.ts` exists — skip until phase 3.

**Implementation tasks:**

1. `pnpm init` / `pnpm create astro` with TypeScript, minimal template (not blog, not React).
2. Add `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/check`.
3. Add `tailwindcss` and `@tailwindcss/vite`. Wire Vite plugin. `src/styles/global.css` with `@import "tailwindcss";` only.
4. `site: "https://leovergaramarq.github.io"`. `output` static. i18n config stub from [`i18n.md`](i18n.md).
5. Ignore `dist/`, `node_modules/`, Playwright artifacts, `.env`.

**Expected result:** `pnpm astro build` succeeds. `dist/index.html` exists.

**Verification:**

```bash
pnpm astro build
```

**Acceptance:**

- Node engine documented ≥22.12.0.
- No `@astrojs/react`, no `@astrojs/tailwind`, no TypeScript 7.
- Build warning-free.

---

## Phase 2 — Tooling and quality gates

**Depends on:** phase 1.

**Objective:** ESLint 10, Prettier, Vitest, Playwright, axe helper, CI scripts.

**Files:** `eslint.config.js`, `prettier.config.js`, `.prettierignore`, `vitest.config.ts`, `playwright.config.ts`, `tests/unit/.gitkeep` or first dummy removed by real tests, `tests/e2e/smoke.spec.ts`, `.github/workflows/ci.yml`.

**Tests to write first:** Playwright smoke: `page.goto('/')` expects 200 and `<html>`. Will pass against the stub.

**Implementation tasks:**

1. ESLint flat config: `eslint-plugin-astro`, `typescript-eslint`, `eslint-plugin-jsx-a11y`, `eslint-config-prettier`, `globals`.
2. Prettier + `prettier-plugin-astro`.
3. Vitest with Vite resolve aliases matching Astro if any.
4. Playwright: `webServer` starts `astro preview` (or `dev`) after build; Chromium only.
5. npm scripts listed above. CI: pnpm install --frozen-lockfile, lint, check, test, build, test:e2e (install Chromium).

**Expected result:** `pnpm lint && pnpm check && pnpm test && pnpm test:e2e` pass on the stub.

**Verification:**

```bash
pnpm format
pnpm lint
pnpm check
pnpm test
pnpm test:e2e
```

**Acceptance:**

- CI workflow file present.
- `astro check` clean.
- No Prettier/ESLint fight (config-prettier last).

---

## Phase 3 — Content model

**Depends on:** phase 2.

**Objective:** Typed collections and `src/lib` query helpers. **No UI yet** beyond stub.

**Files:** `src/content.config.ts`, `src/lib/content.ts`, `src/lib/site.ts`, `src/lib/projects.ts`, fixture entries (minimal: one `pages/home.en.md`, one project, one skill, etc.) **or** start helpers with in-memory fixtures in tests only until phase 9. Prefer: schemas + one tiny fixture per collection so `getCollection` works.

**Tests to write first (RED):**

- `getPublicProjects('en')` excludes `draft: true`.
- `getLocalizedEntry(..., 'es')` falls back to `en`.
- `filterProjectsByTag(list, 'ReactJS')` filters; empty tag returns all; unknown tag returns `[]`.
- `site.email === 'leovergaramarq@gmail.com'` and `site.socials` has no twitter id.

**Implementation tasks:**

1. Zod schemas per [`architecture.md`](architecture.md).
2. Implement helpers to satisfy tests.
3. `site.ts` constants (email, socials, CV paths, githubReposUrl).
4. Do **not** migrate the full catalog yet (phase 9).

**Expected result:** Unit tests green; `astro check` green.

**Verification:**

```bash
pnpm test
pnpm check
pnpm lint
```

**Acceptance:**

- Draft/locale/tag contracts locked.
- No SMTP, no second email in `site.ts`.

---

## Phase 4 — i18n foundation

**Depends on:** phase 3.

**Objective:** Locale dictionaries, URL helpers, language switcher data.

**Files:** `src/i18n/config.ts`, `src/i18n/en.ts`, `src/i18n/es.ts`, `src/lib/i18n.ts` (if needed), `tests/unit/i18n.test.ts`, `tests/unit/hash-map.test.ts`.

**Tests to write first:**

- Recursive key equality `en` vs `es`.
- `getRelativeLocaleUrl` / wrapper: `about` + `es` → `/es/about`; `about` + `en` → `/about`.
- Hash map function: `#portfolio` → `/projects`.

**Implementation tasks:**

1. Fill UI strings listed in [`i18n.md`](i18n.md) (Spanish chrome, not bios).
2. Confirm `astro.config.ts` i18n block.
3. Export `mapLegacyHash(hash: string): string | null`.

**Expected result:** i18n unit tests pass.

**Verification:**

```bash
pnpm test
pnpm check
```

**Acceptance:**

- No missing keys.
- Hash mapper has no dependency on `window` (pure).

---

## Phase 5 — Design tokens

**Depends on:** phase 1 (can overlap 3–4). **Gate:** after 4 before visual components.

**Objective:** `@theme` semantic colors, fonts imported, focus ring, reduced-motion rule.

**Files:** `src/styles/global.css`, font imports, maybe `src/assets` empty.

**Tests to write first:** none. Visual tokens are not unit-tested. Optional: grep/build that `global.css` is imported from the layout in phase 6.

**Implementation tasks:**

1. Palette + semantic tokens from [`design-system.md`](design-system.md).
2. Import Rubik + Baloo 2 (weights as specified).
3. `prefers-reduced-motion` rule.
4. Base `html`/`body` background and text using semantic tokens.

**Expected result:** Stub page uses token background (dark default class or data-theme on html in later phase; for now CSS variables with dark as default on `:root`).

**Verification:**

```bash
pnpm build
pnpm lint
```

**Acceptance:**

- No Google Fonts `<link>`.
- Signika not imported.
- Light/dark semantic pairs defined even if toggle is phase 6.

---

## Phase 6 — Core layouts and theme

**Depends on:** phases 4–5.

**Objective:** `BaseLayout` with skip link, landmarks, head metadata slots, theme script, `data-theme`.

**Files:** `src/layouts/BaseLayout.astro`, `src/layouts/PageLayout.astro`, `src/components/navigation/ThemeToggle.astro`, `src/lib/metadata.ts`, `tests/unit/metadata.test.ts`, `tests/e2e/theme.spec.ts` (after toggle exists).

**Tests to write first:**

- `buildMetadata` returns title, description, canonical, `twitter:card`, **no** `twitter:site`.
- E2E after implementation: toggle + reload persists theme.

**Implementation tasks:**

1. Head script: localStorage → `prefers-color-scheme` → dark.
2. Theme `<button>` with accessible name.
3. Import `global.css`. Landmark structure from [`accessibility.md`](accessibility.md).
4. Default meta tags from [`seo.md`](seo.md) (hreflang can be completed in phase 13; include stubs if easy).
5. Apply `lang` from locale prop.

**Expected result:** Stub home uses BaseLayout; theme toggle works without React.

**Verification:**

```bash
pnpm test
pnpm test:e2e
pnpm check
```

**Acceptance:**

- No FOUC if possible (script in head).
- Button, not span.
- `html[lang]` set.

---

## Phase 7 — Accessible UI primitives

**Depends on:** phase 6.

**Objective:** Small component set used by later pages.

**Files:** `src/components/ui/{SkipLink,Button,Badge,Card,Heading,Icon,Container}.astro`, `src/components/layout/{Header,Footer,Section}.astro`.

**Tests to write first:** E2E already has skip-link journey once Header includes SkipLink (or add `tests/e2e/a11y-nav.spec.ts` in phase 8). Unit tests not required for presentational Astro.

**Implementation tasks:**

1. Implement primitives per design system. `Button` is `<a>` or `<button>`, never both nested.
2. Footer credit string from i18n + GitHub profile link.
3. Focus-visible styles on interactive primitives.

**Expected result:** Stub page can render a Card, Badge, Heading without errors.

**Verification:**

```bash
pnpm check
pnpm lint
pnpm build
```

**Acceptance:**

- No Font Awesome.
- Skip link component exists and is used in the layout.

---

## Phase 8 — Navigation

**Depends on:** phases 4, 7.

**Objective:** Primary nav + mobile named disclosure + locale switch.

**Files:** `src/components/navigation/{SiteNav,MobileNav,LocaleSwitch}.astro`, Header composition, `tests/e2e/nav.spec.ts`.

**Tests to write first:**

- E2E: links to `/about`, `/projects`, `/contact` (may 404 until those pages exist — **either** add placeholder pages here **or** delay this E2E to phase 12). **Decision:** add placeholder `about.astro`, `projects/index.astro`, `contact.astro` (and `es/` copies) that only render `PageLayout` + `h1` from i18n so nav E2E can pass now.

**Implementation tasks:**

1. Placeholder routes for en + es.
2. `aria-current="page"`.
3. LocaleSwitch preserves path.
4. MobileNav: `<details>` or button + `aria-expanded`; visible names.

**Expected result:** Clicking nav reaches placeholder pages. Locale switch flips prefix.

**Verification:**

```bash
pnpm test:e2e
pnpm check
```

**Acceptance:**

- No icon-only unlabeled footer nav.
- Placeholders are not the final content (phase 10–12 replace them).

---

## Phase 9 — Content migration

**Depends on:** phase 3.

**Objective:** Full catalog + assets in the new tree. Pages still placeholders.

**Files:** all collection entries, `src/assets/**`, `public/cv/*.pdf`, `public/favicon.ico`, brand SVGs. Source: legacy `js/contents/*.contents.js` and `assets/`.

**Tests to write first:**

- Unit: public project count is **26** (27 minus one draft).
- Public research count is **4**.
- LatinHire `periodEnd` is `Current`.
- Experience companies include LatinHire, Universidad del Norte, Eyeland.
- Education details include GPA `4.1/5.0`.
- Draft slugs exist for the hidden project and hidden paper.

**Implementation tasks:**

1. Copy PDFs, portrait, org logos, project PNGs, used skill/social icons, favicon, `logo.png`, `lv.svg`.
2. Port every project/research/experience/education/skill. Map `hide` → `draft`. Preserve `order`. Preserve three URL fields. Preserve authorship strings.
3. Pages collection: home/about/contact **English** markdown from legacy copy (home + about bios verbatim). Contact page body: short chrome, not a new bio.
4. Do not copy `contact.js`, SMTP token, unused icons, `screenshot-mobile` into the critical path (OG placeholder may copy desktop screenshot into `public/og/default.png`).
5. Mechanical typos only.

**Expected result:** Collections complete; unit counts pass; still no designed homepage.

**Verification:**

```bash
pnpm test
pnpm check
```

**Acceptance:**

- No `leonardo11vergara11@gmail.com` anywhere in `src/` or `public/` except if it appeared inside a PDF (do not edit PDFs).
- Hidden items not in public helpers.

---

## Phase 10 — Homepage

**Depends on:** phases 6–9.

**Objective:** Real home per IA.

**Files:** `src/pages/index.astro`, `src/pages/es/index.astro`, home-specific components if needed, hash-mapper script on English `/` only, `tests/e2e/home.spec.ts`.

**Tests to write first:**

- E2E: name, role, bio excerpt, portrait alt, LinkedIn/GitHub/Instagram, CV EN href, **no** ResearchGate on home, **no** form.
- Hash: `/#about` ends on `/about` (mapper).

**Implementation tasks:**

1. Compose home from `pages` collection + portrait + SocialLinks variant home + CV EN.
2. Spanish home: Spanish chrome; English bio fallback + notice if no `home.es`.
3. Hash mapper inline, tiny.

**Expected result:** Home matches IA contract.

**Verification:**

```bash
pnpm test
pnpm test:e2e
pnpm build
```

**Acceptance:**

- One `h1`.
- Responsive stack vs side-by-side per design system.
- axe on `/` and `/es/` (or `/es`) in this or phase 14; at least no obvious unlabeled icons.

---

## Phase 11 — Project pages

**Depends on:** phases 8–9.

**Objective:** Index + detail.

**Files:** `src/pages/projects/index.astro`, `src/pages/projects/[slug].astro`, `src/pages/es/projects/...`, `src/components/projects/{ProjectCard,ProjectGrid,ResearchList}.astro`, `tests/e2e/projects.spec.ts`.

**Tests to write first:**

- E2E: grid has multiple cards; card shows title, authorship, description, tags, always-visible source/website links when present; click title → detail; draft slug 404.
- E2E: `?tag=` filters.
- E2E: research section lists 4 public papers; hidden paper not shown.
- “More” href = GitHub repos tab.

**Implementation tasks:**

1. Cards per IA (in-site detail as primary; outbound separate `<a>`).
2. Tag links.
3. Research bibliography.
4. Detail layout `ProjectLayout.astro`.
5. Spanish routes with fallback + English-only notice on body.

**Expected result:** All 26 public projects reachable.

**Verification:**

```bash
pnpm test
pnpm test:e2e
pnpm check
```

**Acceptance:**

- No hover-only actions.
- No whole-card `window.open`.
- Images have width/height via `<Image />`.

---

## Phase 12 — Remaining pages (About, Contact, 404)

**Depends on:** phases 8–9 (About can parallel 11).

**Objective:** About, Contact (no form), 404.

**Files:** `src/pages/about.astro`, `src/pages/contact.astro`, `src/pages/404.astro`, `src/pages/es/about.astro`, `src/pages/es/contact.astro`, About section components, `tests/e2e/about.spec.ts`, `tests/e2e/contact.spec.ts`.

**Tests to write first:**

- About: education Uninorte, GPA, three jobs, LatinHire Current, skills **all visible** with text levels, CV EN and ES hrefs.
- Contact: mailto public Gmail; four socials including ResearchGate; **`expect(page.locator('form')).toHaveCount(0)`**; page content has no `smtpjs`.
- 404: unknown path shows i18n not-found + link home.

**Implementation tasks:**

1. About sections: bio, CV links, education, experience, skills grid (no mouseover tabs).
2. Contact: headings, mailto, SocialLinks contact variant, no form.
3. 404 localized as far as Astro allows.

**Expected result:** IA complete for v1 routes.

**Verification:**

```bash
pnpm test:e2e
pnpm lint
pnpm check
```

**Acceptance:**

- No nested button/link CV control.
- No second Gmail in the UI.

---

## Phase 13 — SEO

**Depends on:** phases 10–12.

**Objective:** Full metadata, sitemap, robots, JSON-LD, hreflang, OG image placeholder.

**Files:** metadata component, `public/robots.txt`, sitemap integration already in config, `src/lib/jsonld.ts`, `public/og/default.png`, `tests/e2e/seo.spec.ts`.

**Tests to write first:**

- Home/about/project: title, description, canonical, og tags, twitter:card, no twitter:site, hreflang en/es/x-default.
- After build: robots.txt and sitemap HTTP 200; sitemap omits draft slugs.

**Implementation tasks:**

1. Wire `buildMetadata` into BaseLayout for every route.
2. JSON-LD Person + WebSite; optional CreativeWork on projects.
3. Confirm `@astrojs/sitemap` `filter` excludes 404.
4. OG placeholder (legacy desktop screenshot OK).

**Expected result:** SEO checklist in [`seo.md`](seo.md) satisfied.

**Verification:**

```bash
pnpm build
pnpm test:e2e
```

**Acceptance:**

- No keywords/Dublin Core/X-UA-Compatible.
- Spanish canonicals are `/es/...`.

---

## Phase 14 — Accessibility hardening

**Depends on:** phases 10–12.

**Objective:** axe gates + keyboard + contrast fixes.

**Files:** `tests/e2e/axe.spec.ts`, `tests/e2e/keyboard.spec.ts`, component fixes as needed.

**Tests to write first:**

- axe serious/critical = 0 on the eight URLs listed in [`testing.md`](testing.md).
- Keyboard skip-link spec.
- Theme and locale operable by keyboard.

**Implementation tasks:**

1. Fix every axe serious/critical.
2. Recheck overlay contrast; move card text below image if needed.
3. Tap target / 200% zoom pass at 375px.

**Expected result:** axe E2E green.

**Verification:**

```bash
pnpm test:e2e
```

**Acceptance:**

- Document remaining moderate issues rather than hiding them.
- Reduced motion still disables card scale.

---

## Phase 15 — Performance optimization

**Depends on:** phases 10–13.

**Objective:** Image pipeline, font subsetting, JS budget, no accidental CDNs.

**Files:** `<Image />` usage audit, font imports, maybe `astro.config` image settings.

**Tests to write first:**

- E2E or unit: built `index.html` does not contain `cdnjs.cloudflare.com`, `fonts.googleapis.com`, `smtpjs.com`.
- Optional: list `dist/_astro/*.js` count — theme-related only (hash mapper inline).

**Implementation tasks:**

1. All content images through `<Image />`.
2. Drop unused font weights.
3. Preload at most one font if LCP needs it.
4. Lazy-load below-fold project images.

**Expected result:** Network on Home has no third-party runtime.

**Verification:**

```bash
pnpm build
pnpm test:e2e
```

**Acceptance:**

- CLS-safe dimensions on portrait and cards.
- No service worker.

---

## Phase 16 — E2E suite completion

**Depends on:** phases 10–15.

**Objective:** Full journey list from [`testing.md`](testing.md) green, including viewports.

**Files:** `tests/e2e/*.spec.ts` fill gaps (viewport overflow, locale round-trip, tag filter).

**Tests to write first:** any missing journey from the testing doc.

**Implementation tasks:**

1. Viewport loop 320–1920 on home (and spot-check projects).
2. Stabilize selectors to roles.
3. CI time: keep Chromium-only.

**Expected result:** `pnpm test:e2e` is the product gate.

**Verification:**

```bash
pnpm test
pnpm test:e2e
```

**Acceptance:**

- No skipped tests without a documented reason.

---

## Phase 17 — Final QA

**Depends on:** phase 16.

**Objective:** Human-scale checklist + `docs/final-review.md` (created in this phase, not now).

**Files:** `docs/final-review.md`.

**Tests to write first:** none new unless QA finds a bug (then TDD the fix).

**Implementation tasks:**

1. Manual keyboard pass, zoom 200%, reduced motion, 320px overflow.
2. Click every social and a sample of project outbound links (record broken URLs; do not invent replacements).
3. Confirm CV PDFs open.
4. Lighthouse/DevTools notes for LCP/CLS (informational).
5. Write `docs/final-review.md` per prompt_03: implemented, migrated, tests, a11y, SEO, perf, limitations, TODOs.

**Expected result:** Definition of done: build, typecheck, lint, unit, e2e, a11y, responsive, SEO, perf — all passing or exceptions listed.

**Verification:**

```bash
pnpm format
pnpm lint
pnpm check
pnpm test
pnpm test:e2e
pnpm build
```

**Acceptance:**

- No silent scope creep (form, React, Twitter link, new jobs).

---

## Phase 18 — Documentation

**Depends on:** phase 17.

**Objective:** README for humans.

**Files:** `README.md` (replace stub), maybe `CONTRIBUTING` skip unless needed.

**Tests to write first:** none.

**Implementation tasks:**

1. How to install (pnpm), `pnpm dev`, test, build.
2. Node version, content collections locations, how to add a project, i18n fallback rule.
3. Link to `docs/*`.
4. Live URL when known.
5. State that the legacy repo was content source, not the architecture.

**Expected result:** A new contributor can run the site from README.

**Verification:** README commands match `package.json` scripts.

**Acceptance:**

- No leftover “Express portfolio” copy from the old `package.json`.

---

## Phase dependency graph

```text
1 Foundation
    → 2 Tooling
        → 3 Content model
            → 4 i18n
            → 9 Migration (after 3; can start in parallel with 5–8 once helpers exist)
        → 5 Tokens (after 1)
            → 6 Layouts + theme
                → 7 Primitives
                    → 8 Nav (+ placeholder routes)
                        → 10 Home (needs 9)
                        → 11 Projects (needs 9)
                        → 12 About/Contact/404 (needs 9)
                            → 13 SEO
                            → 14 a11y
                            → 15 Perf
                                → 16 E2E complete
                                    → 17 Final QA
                                        → 18 README
```

---

## Stop / start

This planning task **stops** when the nine `docs/*.md` files exist. Implementation **starts** at phase 1 of this document (prompt_03), not before.
