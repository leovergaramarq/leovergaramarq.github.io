# Information architecture

How people move through the site, what each URL contains, and how legacy hash sections map across. Visual design is in [`docs/design-system.md`](design-system.md). Routing/locale rules are in [`docs/i18n.md`](i18n.md).

---

## Purpose

Replace the legacy one-page horizontal slider with a **multi-page, crawlable, keyboard-normal** site. Keep the same four user jobs: identity, about, work, contact.

## Site map

```text
Leonardo Vergara
├── Home                         /
│   ├── Identity + short bio
│   ├── Portrait
│   ├── Socials (LinkedIn, GitHub, Instagram)
│   └── CV (English PDF)
├── About                        /about
│   ├── Longer bio
│   ├── CV EN + ES
│   ├── Education
│   ├── Experience
│   └── Tech skills (all categories visible)
├── Projects                     /projects
│   ├── Project grid (+ optional ?tag=)
│   ├── More → GitHub repositories
│   └── Research list
├── Project detail               /projects/[slug]
├── Contact                      /contact
│   ├── Mailto
│   └── Socials (LinkedIn, GitHub, ResearchGate, Instagram)
└── 404
```

Spanish mirrors this under `/es/…`. Unprefixed URLs are English.

There is **no** dedicated `/research` route in v1. Research stays a section of Projects, matching the legacy Portfolio grouping.

There is **no** blog, legal page, or phone number.

---

## Primary navigation

Labels come from i18n (`nav.home`, `nav.about`, `nav.projects`, `nav.contact`). English: Home, About, Projects, Contact. (Legacy used “Portfolio”; the new label is **Projects** because the route is `/projects`. The page still includes research.)

**Desktop:** header with text links + locale switch + theme toggle. Optional small LV mark linking home (the legacy logo existed but was commented out; using it as a home link is allowed).

**Mobile:** the same destinations as **named links** (text, or icon **plus** accessible name). Prefer a wrapping header or a `<details>`/`<button>` disclosure. **Do not** recreate the icon-only unlabeled footer bar.

Active state: current path, not a custom `selected` attribute. Do not rely on color alone (weight, underline, or `aria-current="page"`).

**Not in the nav:** CV files, GitHub “More”, individual projects, theme, language (those last two live in the header utility cluster).

---

## URL mapping (legacy → new)

| Legacy                                  | English                       | Spanish               |
| --------------------------------------- | ----------------------------- | --------------------- |
| `/` or `/#home`                         | `/`                           | `/es/`                |
| `/#about`                               | `/about`                      | `/es/about`           |
| `/#portfolio`                           | `/projects`                   | `/es/projects`        |
| `/#contact`                             | `/contact`                    | `/es/contact`         |
| `assets/pdf/CV_Leonardo_Vergara_EN.pdf` | `/cv/leonardo-vergara.en.pdf` | same file             |
| `assets/pdf/CV_Leonardo_Vergara_ES.pdf` | `/cv/leonardo-vergara.es.pdf` | same file             |
| (none)                                  | `/projects/[slug]`            | `/es/projects/[slug]` |

Hash fragments never reach the server. On the English home page only, a tiny script maps:

- `#about` → `/about`
- `#portfolio` → `/projects`
- `#contact` → `/contact`
- `#home` or empty → stay `/`

Do not add a client router for anything else.

---

## Page contracts

### Home `/`

**Job:** who this is, in one screen, then a path onward.

Content from `pages` collection `home` + `site.ts`:

- Greeting (`Hi!`), name, role line (Systems Engineer and Software Developer).
- Home bio paragraph (legacy home copy, verbatim).
- Circular portrait (`alt`: person’s name).
- Social links: LinkedIn, GitHub, Instagram (same three as legacy home). ResearchGate is **Contact-only**, as before.
- CV download: **English PDF** (legacy home had no language select).
- Primary onward links can include About and Projects (i18n), not a fake “above the fold” carousel.

One `h1`: the name (or the document title pattern agreed in SEO: visible h1 = name). Role line is not a second `h1`.

### About `/about`

**Job:** evidence — education, work, skills, bilingual CV.

- About bio (legacy about paragraph, verbatim).
- CV: two clear links or a grouped control that is **links or a native `<select>` + link**, never `<button><a>`. Both EN and ES PDFs.
- Education: Uninorte, dates, GPA 4.1/5.0, Distinguished student, logo.
- Experience in legacy order: LatinHire (Dec 2022–**Current**, Remote), Uninorte IT (Apr 2023–Apr 2024, Barranquilla), Eyeland/EPICS (Jan 2023–Nov 2023, Barranquilla).
- Skills: **all categories on the page** (Programming Languages, Web, Database Management, Mobile, DevOps, Other). Each skill shows name, **text level** (Good / Medium / Basic), and icon. No mouseover category switcher.

### Projects `/projects`

**Job:** scan work; optionally narrow by tag; read research.

- Intro heading `h1` Projects.
- Tag filter: list of unique tags from **non-draft** projects as links `?tag=ReactJS` (exact tag strings from content). `?tag=` empty or omitted = all. Implemented in Astro from `Astro.url.searchParams` — no client filter.
- Grid of **non-draft** project cards, original `order`.
- Each card **always** shows: image (alt = title or empty if purely decorative next to a text title — prefer alt = title if the image is the only text alternative; if title is visible, alt can be empty **or** the title, pick one pattern and stick to it: **visible title + `alt=""`** to avoid duplication).
- Always-visible: title (link to detail), authorship, description, tags as badges, outbound links that exist (`websiteUrl`, `repoUrl`, `projectUrl`) as real `<a>` with distinct names (Website, Source, Project). Hover may lift the card; it must not reveal hidden actions.
- “More” link to `site.githubReposUrl`.
- Research heading + numbered bibliographic list (non-draft). Each item: authors, date, title, “Available at” URL, language. Title links to the paper URL.

### Project detail `/projects/[slug]`

**Job:** one project, shareable URL.

- `h1` title, authorship, description/body, tags, image, outbound links.
- Body starts as the legacy one-liner; do not invent case-study prose.
- `draft` slugs 404.
- Locale fallback: if `es` missing, show English body with `html lang` still `es` for chrome, or follow [`docs/i18n.md`](i18n.md) fallback (English content on `/es/projects/slug` is acceptable with a short i18n note “Content in English”).

### Contact `/contact`

**Job:** reach Leonardo.

- `h1` Contact.
- Short intro from `pages` contact entry (new chrome strings only; do not invent a biography). Example UI: “Send me an email” as a heading for the mailto — this is a label, not new bio.
- **Mailto** `leovergaramarq@gmail.com` as a visible link (`mailto:leovergaramarq@gmail.com`).
- “Find me on”: LinkedIn, GitHub, ResearchGate, Instagram — named links (text or SVG + accessible name).
- **No form, no file upload, no SMTP.**
- Footer credit on all pages: “Designed and developed by Leonardo Vergara” linking GitHub profile.

### 404

Localized message + link home. Spanish `/es/*` unknown paths should use the es 404 if Astro is configured that way; otherwise the default 404 with language switcher.

---

## Cross-cutting objects

### Project card fields

From content: `title`, `description`, `authorship`, `tags`, `image`, `websiteUrl?`, `repoUrl?`, `projectUrl?`. Card click target: the **title** (and image if wrapped) go to **in-site detail**, not straight off-site. Outbound icons/links are separate. This is a deliberate change from the legacy “whole card is `websiteUrl || projectUrl || repoUrl`”.

### Authorship vocabulary

Preserve legacy strings as-is: Author, Co-author, Collaborator, Contributor, Developer, Volunteering. Do not normalize without a later content pass.

### Drafts

| Item                                 | Public?            |
| ------------------------------------ | ------------------ |
| My Portfolio (`hide: true`)          | No (`draft: true`) |
| Spanish Eyeland paper (`hide: true`) | No                 |
| All other projects/papers            | Yes                |

### CV

| Locale of UI | Home CV                                                              | About CVs |
| ------------ | -------------------------------------------------------------------- | --------- |
| English      | EN PDF                                                               | EN + ES   |
| Spanish      | EN PDF still offered; also offer ES as the emphasized About download | EN + ES   |

Do not hide the English CV on `/es/about`.

---

## Content the IA must not lose

See the audit “accidentally lost” list. Especially: ResearchGate (contact), Spanish CV, three project URL slots, authorship, GPA, experience locations, Instagram on home, GitHub “More”, footer credit, IEEE/ResearchGate paper URLs.

## Content the IA must not add

- Twitter/X link.
- Phone.
- Contact form.
- Testimonials, metrics, or new jobs.
- Spanish body copy that was never written.

---

## Open IA that is already decided

| Question                              | Answer                                                           |
| ------------------------------------- | ---------------------------------------------------------------- |
| Combined Portfolio vs split research? | Combined on `/projects`.                                         |
| Project detail pages?                 | Yes.                                                             |
| Feature a subset of 26 projects?      | No — show all non-draft, original order; tags provide narrowing. |
| Pagination?                           | No numbered 4-per-page pager. Responsive grid.                   |
| Instagram?                            | Keep on Home and Contact.                                        |
| GPA?                                  | Keep.                                                            |
