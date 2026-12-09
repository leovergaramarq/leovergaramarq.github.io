# Leonardo Vergara — personal site

Static portfolio for [Leonardo Vergara](https://leovergaramarq.github.io). Built with Astro 7, Tailwind 4, and typed content collections.

The previous site at `leovergaramarq.github.io` is the **content** source (copy, projects, research, CVs, assets). It is not the architecture of this rebuild: there is no Express server, contact form, SMTP.js, Font Awesome CDN, or hash-based slider.

## Requirements

- Node.js `>=22.12.0`
- pnpm `>=9` (this repo pins `pnpm@10.28.0`)

## Scripts

```bash
pnpm install
pnpm dev          # local dev server
pnpm build        # static output in dist/
pnpm preview      # serve dist/
pnpm format       # Prettier
pnpm lint         # ESLint
pnpm check        # astro check
pnpm test         # Vitest
pnpm test:e2e     # Playwright (builds + previews first)
```

## Content

Collections live under `src/content/`:

| Collection | Path                      | Notes                                          |
| ---------- | ------------------------- | ---------------------------------------------- |
| Pages      | `src/content/pages/`      | `home`, `about`, `contact`                     |
| Projects   | `src/content/projects/`   | one folder per slug, `en.mdx` (and `es` later) |
| Research   | `src/content/research/`   | bibliography on `/projects`                    |
| Experience | `src/content/experience/` | About                                          |
| Education  | `src/content/education/`  | About                                          |
| Skills     | `src/content/skills/`     | About; all categories always visible           |

Site-wide constants (email, socials, CV paths) are in `src/lib/site.ts`. Public email is `leovergaramarq@gmail.com` only.

### Add a project

1. Add a screenshot to `src/assets/images/projects/<slug>.png`.
2. Create `src/content/projects/<slug>/en.mdx` with `title`, `description`, `authorship`, `tags`, `image`, `locale`, `order`, and optional `repoUrl` / `websiteUrl` / `projectUrl`.
3. Set `draft: true` to keep it out of the public grid and sitemap.

Spanish files are optional. If `es.mdx` is missing, the English entry is shown with an on-page notice. UI chrome (nav, buttons, headings) is translated in `src/i18n/`.

## i18n

- English: unprefixed (`/about`)
- Spanish: `/es/about`
- Fallback is implemented in content helpers, not Astro `i18n.fallback`

## Docs

Planning and contracts:

- [`docs/legacy-site-audit.md`](docs/legacy-site-audit.md)
- [`docs/architecture.md`](docs/architecture.md)
- [`docs/information-architecture.md`](docs/information-architecture.md)
- [`docs/design-system.md`](docs/design-system.md)
- [`docs/i18n.md`](docs/i18n.md)
- [`docs/accessibility.md`](docs/accessibility.md)
- [`docs/seo.md`](docs/seo.md)
- [`docs/testing.md`](docs/testing.md)
- [`docs/performance.md`](docs/performance.md)
- [`docs/implementation-plan.md`](docs/implementation-plan.md)
- [`docs/final-review.md`](docs/final-review.md) — what shipped and how it was verified
