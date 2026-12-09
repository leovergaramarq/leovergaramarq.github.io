# Testing

Tests specify **behavior and contracts**. They do not snapshot every Astro file or reimplement Tailwind.

TDD where a function or public route can fail meaningfully: RED → GREEN → REFACTOR.

Do not write tests for trivial static markup (“the footer div exists”).

---

## Layers

| Layer  | Tool                            | What                                                                                                                          |
| ------ | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Unit   | Vitest                          | Locale URL helpers, content locale/draft filtering, tag filter, metadata builder, date display helpers, i18n key completeness |
| E2E    | Playwright                      | User journeys, keyboard, viewports, SEO tags, no-form contact, theme persist                                                  |
| a11y   | `@axe-core/playwright`          | Critical pages, both locales                                                                                                  |
| Static | `astro check`, ESLint, Prettier | Types, lint, format                                                                                                           |

No separate Cypress. Component tests only if a vanilla widget becomes non-trivial; prefer unit + E2E.

---

## Conventions

- Tests live in `tests/unit/` and `tests/e2e/`.
- Unit tests import `src/lib/*` and `src/i18n/*`.
- Playwright `baseURL` = preview server (`astro preview` or `playwright` webServer).
- Assertions on roles and accessible names (`getByRole('link', { name: 'About' })`), not CSS classes.
- Do not assert on `data-theme` implementation internals except for the persistence contract (`localStorage` + `document.documentElement` dataset/class as documented).

---

## Unit tests (write first when building the helper)

1. **Draft filter:** `draft: true` excluded from public project/research lists; included in a “all entries” helper used only in tests or admin-less CMS.
2. **Locale fallback:** `es` request with no `es` entry returns `en`; `en` missing is an error for required pages.
3. **Tag filter:** unknown tag → empty list or all? **Decision:** unknown tag → empty grid (honest) plus the “all” link. Empty tag → all non-draft.
4. **Metadata:** home title/description; canonical joining `site` + path; **no** `twitter:site` in the object.
5. **i18n:** `en` and `es` objects have identical key paths (recursive key check).
6. **Hash map:** `#portfolio` → `/projects`, `#about` → `/about`, unknown hash → no navigation (pure function).

---

## E2E journeys

Happy paths:

1. Home loads; name visible; CV EN link `href` ends with `leonardo-vergara.en.pdf`.
2. Nav: Home → About → Projects → a project detail → back to Projects → Contact.
3. Contact: visible `mailto:leovergaramarq@gmail.com`; **no** `form`, **no** `smtpjs` script.
4. Socials: LinkedIn, GitHub, Instagram on home; ResearchGate on contact.
5. Theme: toggle, reload, theme still applied.
6. Locale: `/` → switch to Español → URL `/es/` (or `/es`); chrome in Spanish; switch back.
7. Tag filter: open a tag link; URL has `?tag=`; cards match (if at least one tag exists).
8. Draft: `/projects/my-portfolio` (or the chosen slug) is 404.
9. Keyboard: Tab to skip link, Enter, `#main` focused or in view.
10. Viewports: 320, 375, 768, 1024, 1440, 1920 — no horizontal overflow on home (`scrollWidth <= clientWidth`).

axe: `AxeBuilder` on `/`, `/about`, `/projects`, `/contact`, `/es/`, `/es/about`, `/es/projects`, `/es/contact`. Fail on `serious` and `critical`. Document `moderate` in final review if any.

SEO E2E: `meta[name="description"]`, `link[rel="canonical"]`, `meta[property="og:title"]`, `meta[name="twitter:card"]`, absence of `meta[name="twitter:site"]`, `link[rel="alternate"][hreflang]`.

After build: request `/robots.txt` and sitemap path return 200.

---

## What not to test

- Pixel-perfect screenshots of every card (optional one visual snapshot later, not a gate).
- SMTP, Elastic Email, slider swipe.
- GPA arithmetic.
- Third-party sites (LinkedIn) beyond `href` values.

---

## Quality gates per phase

Each implementation phase in [`docs/implementation-plan.md`](implementation-plan.md) lists **tests to write first** and **verification commands**. The shared bar after a phase that touches code:

```bash
pnpm format
pnpm lint
pnpm check
pnpm test
```

After a user-visible page exists, add:

```bash
pnpm test:e2e
```

Do not start the next phase with a red suite. Do not skip phases.

---

## CI (phase 2)

GitHub Actions: Node 22, pnpm, install, lint, check, unit tests, Playwright (install browsers in CI). Fail the job on red.

Local: same scripts. Playwright can be Chromium-only in v1 to keep the gate fast.
