# Architecture

Content-first static portfolio for Leonardo Vergara. Legacy content and brand identity come from [`docs/legacy-site-audit.md`](legacy-site-audit.md). Legacy HTML/CSS/JS is **not** the implementation.

This document is the system design. Implementation follows [`docs/implementation-plan.md`](implementation-plan.md). Do not implement the site until all planning docs exist.

---

## Goals

Maintainability, accessibility (WCAG 2.2 AA), responsive design, performance, SEO, internationalization (en + es), type safety, testability, progressive enhancement, and **minimal client-side JavaScript**.

## Non-goals

- Recreating the horizontal full-viewport hash slider or swipe navigation.
- Contact form, SMTP.js, Elastic Email, or any client-side mail token.
- React (or any UI framework island) in v1.
- Font Awesome CDN, Google Fonts CDN, analytics, or other third-party runtime scripts.
- Copying `css/styles.css` or vanilla `innerHTML` templating.
- Keyword meta, Dublin Core, `X-UA-Compatible`.
- Inventing jobs, dates, metrics, Spanish body copy, a Twitter/X profile, or a phone number.
- Express/nodemon or any Node server at runtime.
- A blog, CMS admin, or auth.

---

## Locked product decisions

| Topic                | Decision                                                                                                              |
| -------------------- | --------------------------------------------------------------------------------------------------------------------- |
| LatinHire dates      | Keep **Current** as in the legacy data.                                                                               |
| Public email         | `leovergaramarq@gmail.com` only. Drop `leonardo11vergara11@gmail.com`.                                                |
| Contact              | Mailto + social links. **No form.**                                                                                   |
| Twitter/X            | No on-page profile. Omit `twitter:site`. Keep `twitter:card` + Open Graph.                                            |
| Skills / projects UI | Always visible. No hover-only actions or mouseover-only skill tabs.                                                   |
| Theme                | Dark-first; `localStorage` then `prefers-color-scheme`. Small inline script, not React.                               |
| i18n                 | `en` unprefixed (`/about`); `es` at `/es/about`. Fallback `es → en`. Translate UI chrome; do not invent Spanish bios. |
| Hidden legacy items  | Migrate with `draft: true` (My Portfolio project; Spanish Eyeland paper).                                             |
| Copy                 | Verbatim except mechanical typos (JavaScript, Machine learning, Discord, Tailwind CSS).                               |
| Deploy               | Static GitHub Pages. `site` configurable; default canonical `https://leovergaramarq.github.io`.                       |

---

## Stack (verified 2026-09-08)

Pin these **minor** lines at scaffold time. Re-check `npm view` if months have passed. Do **not** jump to TypeScript 7: `@astrojs/check` allows `^5 \|\| ^6`, and `typescript-eslint@8` declares `typescript >=4.8.4 <6.1.0`.

| Package                  | Pin                    | Role                                               |
| ------------------------ | ---------------------- | -------------------------------------------------- |
| Node.js                  | `>=22.12.0`            | Astro 7 engine                                     |
| pnpm                     | `>=9` (12.x available) | Package manager                                    |
| `astro`                  | `7.3.1`                | Static site generator (Vite 8)                     |
| `@astrojs/mdx`           | `8.0.0`                | MDX in content collections                         |
| `@astrojs/sitemap`       | `3.7.4`                | Sitemap                                            |
| `@astrojs/check`         | `0.9.10`               | `astro check`                                      |
| `tailwindcss`            | `4.3.3`                | CSS                                                |
| `@tailwindcss/vite`      | `4.3.3`                | Tailwind Vite plugin — **not** `@astrojs/tailwind` |
| `typescript`             | `6.0.3`                | Strict TS (not 7.x)                                |
| `@types/node`            | `22.20.1`              | Node types aligned with engine 22                  |
| `eslint`                 | `10.10.0`              | Lint (required by eslint-plugin-astro 3)           |
| `eslint-plugin-astro`    | `3.1.0`                | `.astro` lint                                      |
| `eslint-plugin-jsx-a11y` | `6.10.2`               | a11y lint (peer of eslint-plugin-astro)            |
| `typescript-eslint`      | `8.70.0`               | TS lint                                            |
| `globals`                | `17.12.0`              | ESLint globals                                     |
| `eslint-config-prettier` | `10.1.8`               | Turn off formatting rules                          |
| `prettier`               | `3.9.6`                | Format                                             |
| `prettier-plugin-astro`  | `0.14.1`               | Format `.astro`                                    |
| `vitest`                 | `5.0.0`                | Unit tests                                         |
| `@playwright/test`       | `1.63.0`               | E2E                                                |
| `@axe-core/playwright`   | `4.13.0`               | axe in Playwright                                  |
| `@fontsource/rubik`      | `5.3.0`                | Self-hosted body font                              |
| `@fontsource/baloo-2`    | `5.3.0`                | Self-hosted display font                           |

**Not in v1:** `@astrojs/react`, React, SMTP libraries, Font Awesome, `sharp` unless Astro’s image pipeline needs it (Astro 7 typically pulls an image service automatically — add only if the build requires it).

Output: **static** (`output: 'static'`). No adapter.

---

## Repository tree

Create directories when a phase needs them. Do not pre-create empty abstraction folders.

```text
leovergaramarq-v2/
├── public/
│   ├── cv/
│   │   ├── leonardo-vergara.en.pdf
│   │   └── leonardo-vergara.es.pdf
│   ├── fonts/                    # only if not serving via @fontsource
│   ├── og/
│   │   └── default.png           # regenerate after UI exists
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── brand/                # lv.svg, logo.png
│   │   ├── images/
│   │   │   ├── portrait.*
│   │   │   ├── org/
│   │   │   └── projects/
│   │   └── icons/                # skill + social SVGs actually used
│   ├── components/
│   │   ├── ui/                   # Button, Badge, Card, Heading, Icon, SkipLink
│   │   ├── layout/               # Header, Footer, Container, Section
│   │   ├── navigation/           # SiteNav, MobileNav, LocaleSwitch, ThemeToggle
│   │   └── projects/             # ProjectCard, ProjectGrid, ResearchList
│   ├── content/
│   │   ├── pages/
│   │   ├── projects/
│   │   ├── research/
│   │   ├── experience/
│   │   ├── education/
│   │   └── skills/
│   ├── content.config.ts
│   ├── i18n/
│   │   ├── config.ts
│   │   ├── en.ts
│   │   └── es.ts
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   ├── PageLayout.astro
│   │   └── ProjectLayout.astro
│   ├── lib/
│   │   ├── content.ts            # locale + draft helpers
│   │   ├── metadata.ts
│   │   ├── projects.ts           # tag filter
│   │   └── dates.ts
│   ├── pages/
│   │   ├── index.astro           # en home + optional hash mapper
│   │   ├── about.astro
│   │   ├── projects/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── contact.astro
│   │   ├── 404.astro
│   │   └── es/
│   │       ├── index.astro
│   │       ├── about.astro
│   │       ├── projects/
│   │       └── contact.astro
│   ├── styles/
│   │   └── global.css            # @import "tailwindcss"; @theme tokens
│   └── env.d.ts
├── tests/
│   ├── unit/
│   └── e2e/
├── astro.config.ts
├── tsconfig.json
├── eslint.config.js
├── prettier.config.js
├── vitest.config.ts
├── playwright.config.ts
├── package.json
└── README.md
```

Spanish pages live under `src/pages/es/` because `prefixDefaultLocale` is **false**.

---

## Runtime architecture

```text
Content collections (MD/MDX + Zod schemas)
        │
        ▼
   src/lib/*  (typed queries: locale, draft, tags)
        │
        ▼
   Astro pages (server/build time)
        │
        ▼
   Layouts + Astro components
        │
        ▼
   Static HTML + CSS
        │
        └── theme-init inline script (only required client JS in v1)
```

No application server. No client router. Navigation is real `<a href>`.

### Tailwind 4

In `astro.config.ts`:

```ts
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://leovergaramarq.github.io",
  integrations: [mdx(), sitemap()],
  i18n: {/* see docs/i18n.md */},
  vite: { plugins: [tailwindcss()] },
});
```

In `src/styles/global.css`: `@import "tailwindcss";` and an `@theme` block. Tokens are documented in [`docs/design-system.md`](design-system.md).

### Images

Use Astro’s `<Image />` for portrait, org logos, and project images under `src/assets`. PDFs and favicon stay in `public/`.

### Client JavaScript budget (v1)

| Script                  | Why                                                                                                  |
| ----------------------- | ---------------------------------------------------------------------------------------------------- |
| Theme init in `<head>`  | Apply `data-theme` before first paint (localStorage → `prefers-color-scheme` → dark).                |
| Theme toggle listener   | Button in header; persist `localStorage`. Can be the same small module.                              |
| Hash mapper on `/` only | Map legacy `#about` / `#portfolio` / `#contact` / `#home` to `/about`, `/projects`, `/contact`, `/`. |

No other hydration. Tag filters are `?tag=` links. Locale switch is a link. Mobile nav is `<details>` or a `<button>` + CSS, implemented without a framework. If a disclosure needs a few lines of JS for `aria-expanded`, keep it vanilla in the component — still not React.

---

## Content model

Schemas live in `src/content.config.ts` using the Content Layer `glob` loader. Every entry has `locale: 'en' | 'es'`. Pages query with helpers in `src/lib/content.ts`.

| Collection   | Entry shape (frontmatter)                                                                                                                  | Body                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- |
| `pages`      | `id` (`home` \| `about` \| `contact`), `locale`, `title`, `description`                                                                    | Markdown: greeting/bio/contact intro   |
| `projects`   | `title`, `description`, `authorship`, `tags[]`, `repoUrl?`, `websiteUrl?`, `projectUrl?`, `draft`, `image`, `locale`, `order`              | MDX; start as the one-line description |
| `research`   | `title`, `authors[]`, `date` (string as published, e.g. `August 2024`), `lang` (`English` \| `Spanish`), `url`, `draft`, `locale`, `order` | optional notes; usually empty          |
| `experience` | `title`, `company`, `periodStart`, `periodEnd` (`Current` allowed), `location`, `locale`, `order`, `logo?`                                 | duty summary                           |
| `education`  | `degree`, `institution`, `periodStart`, `periodEnd`, `details[]`, `locale`, `logo?`                                                        | optional                               |
| `skills`     | `category` enum, `title`, `level` (`Good` \| `Medium` \| `Basic`), `icon`, `locale`, `order`                                               | none                                   |

**Do not invent `year` for projects.** Legacy data has no years. Use `order` copied from the legacy array index so the original sequence is preserved.

`draft: true` entries are excluded from public lists and sitemap. They remain in the repo.

Site-wide facts that are not a collection: `src/i18n` plus a tiny `src/lib/site.ts`:

```ts
export const site = {
  name: "Leonardo Vergara",
  handle: "leovergaramarq",
  email: "leovergaramarq@gmail.com",
  url: "https://leovergaramarq.github.io",
  githubReposUrl: "https://github.com/leovergaramarq?tab=repositories",
  socials: [
    { id: "linkedin", href: "https://linkedin.com/in/leovergaramarq" },
    { id: "github", href: "https://github.com/leovergaramarq" },
    {
      id: "researchgate",
      href: "https://www.researchgate.net/profile/Leonardo-Vergara-Marquez",
    },
    { id: "instagram", href: "https://instagram.com/leovergaramarq" },
  ],
  cv: {
    en: "/cv/leonardo-vergara.en.pdf",
    es: "/cv/leonardo-vergara.es.pdf",
  },
} as const;
```

No Twitter/X entry. No second Gmail.

---

## TypeScript

- `"strict": true`. No `any` unless a comment explains why.
- `astro/tsconfigs/strict` as the base.
- Path alias `@/` → `src/` if it reduces noise; otherwise relative imports are fine. Do not add unused aliases.

---

## Testing and quality

See [`docs/testing.md`](testing.md). Scripts: `lint`, `format`, `check` (`astro check`), `test`, `test:e2e`, `build`. Every implementation phase ends with the relevant subset **green** before the next phase.

---

## Deployment

Static files from `astro build`. GitHub Pages. `site` in `astro.config.ts` drives canonical URLs and the sitemap.

If this repo is published as a **project** site (not `username.github.io`), set `base` accordingly. Default plan: user site, `base: '/'`.

---

## Extension points (do not build now)

- Spanish translated project/about bodies (slots already exist).
- `@astrojs/react` only if a future interaction cannot be links/CSS/`<details>`.
- Blog/`posts` collection.
- Custom domain via `site` + DNS.
