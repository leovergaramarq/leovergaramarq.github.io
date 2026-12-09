# SEO

Every page can define title, description, canonical, Open Graph, Twitter card, language, and robots. The site is static and indexable. Legacy hash sections were **not** indexable; real routes fix that.

---

## Site identity

| Field                 | Value                                                                                                                                                |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `site` (Astro)        | `https://leovergaramarq.github.io` (override if the deploy host changes)                                                                             |
| Default title pattern | `{page}                                                                                                                                              | Leonardo Vergara`or home`Leonardo Vergara | Systems Engineer` |
| Default description   | Legacy meta description, verbatim: “Leonardo Vergara, Systems Engineer with focus on web development, database management and desktop applications.” |
| Author                | Leonardo Vergara                                                                                                                                     |
| Default robots        | `index, follow`                                                                                                                                      |
| `og:type`             | `website` on chrome pages; `article` is **not** required for project pages unless we add long-form later. Use `website`.                             |
| Twitter               | `twitter:card` = `summary_large_image`. **No `twitter:site`.** No X profile URL.                                                                     |

Drop: `keywords`, Dublin Core, `X-UA-Compatible`, keyword stuffing.

---

## Per-page metadata

Implement a `BaseLayout` slot or `Head` component taking:

- `title` (document title)
- `description`
- `canonicalPath` (locale-aware path; layout prefixes `site`)
- `ogImage` (default `/og/default.png`)
- `noindex` (true for 404)

Project pages: title = project title; description = project description.

About/Contact: titles from i18n; descriptions from `pages` collection or the default site description if the collection field is empty.

**Twitter tags:** `twitter:title`, `twitter:description`, `twitter:image` may mirror OG. Do not set `twitter:site` or `twitter:creator` unless a real handle is confirmed later.

---

## Canonical, hreflang, locale

- Canonical = absolute URL of the **current** locale version.
- Alternate `hreflang`: `en`, `es`, `x-default` (x-default → English URL). See [`docs/i18n.md`](i18n.md).
- `og:url` = canonical.
- `og:locale` = `en_US` or `es_CO`; `og:locale:alternate` for the other.
- `og:site_name` = `Leonardo Vergara`.

Trailing slash: pick Astro `trailingSlash: 'never'` or `'always'` and use it consistently in canonicals and the sitemap. **Recommendation:** `'never'` except `base` constraints of GitHub Pages. If Pages needs `index.html` directories, follow Astro’s GH Pages guide at implementation time and keep canonicals matching the live URLs.

---

## Sitemap and robots

- `@astrojs/sitemap` using `site`.
- Exclude drafts (they must not have public routes). Exclude 404.
- Include both locales’ public URLs.
- `public/robots.txt`:

```text
User-agent: *
Allow: /

Sitemap: https://leovergaramarq.github.io/sitemap-index.xml
```

Adjust sitemap filename to whatever Astro 7 emits (`sitemap-index.xml` vs `sitemap.xml`). Point `robots.txt` at the real file.

Disallow nothing else unless a preview deploy needs `noindex` via env.

---

## Open Graph image

- Default: `public/og/default.png` (absolute URL in meta).
- Placeholder: legacy `screenshot-desktop.png` is acceptable until a new capture exists; **replace in the performance/SEO hardening phase**.
- `og:image:alt`: “Leonardo Vergara”.
- Do not use `screenshot-mobile.png` as the only OG image.

---

## JSON-LD

Emit JSON-LD in `BaseLayout` (site-wide) and extra graph on project pages **only when the fields exist**.

### Person + WebSite (all pages)

`Person`: name, url, email `leovergaramarq@gmail.com`, sameAs LinkedIn, GitHub, ResearchGate, Instagram, jobTitle “Systems Engineer”, alumniOf Universidad del Norte if it does not overclaim.

`WebSite`: name, url, inLanguage.

Do not add `telephone`. Do not add Twitter `sameAs`.

### Project pages

Optional `CreativeWork` or `SoftwareApplication` with `name`, `description`, `url` (canonical), `author` Person. Add `codeRepository` only when `repoUrl` exists. **Skip** schema rather than force a type that does not fit (e.g. a paper-like description).

Research items are links out; do not mark up IEEE papers as if they were hosted articles.

---

## Content and links

- Unique `<title>` per route.
- Descriptive link text (“Source”, “Website”) not “click here”.
- Hash mapper on `/` is a compatibility aid; canonical stays `/`.
- PDF CV links are downloadable assets; they do not need their own HTML metadata.

---

## Verification

Playwright (or a unit test on `buildMetadata()`):

- Home has title + description + canonical + og:title + twitter:card + no twitter:site.
- `/about` and `/es/about` have matching hreflang pair and distinct canonicals.
- `robots.txt` and sitemap exist after `astro build`.
- Draft project slugs are not in the sitemap.

Manual: share debugger on one URL after deploy.

---

## Out of scope

- Google Search Console setup (ops, not code).
- Keyword meta revival.
- Per-tag landing pages (`/projects?tag=` is enough; optional later).
