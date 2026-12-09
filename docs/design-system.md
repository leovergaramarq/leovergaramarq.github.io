# Design system

A small internal vocabulary for the rebuild. Identity comes from the legacy site; **implementation is Tailwind 4 + CSS `@theme`**, not a port of `css/styles.css`.

---

## Brand character to preserve

- Dark-first portfolio: near-black greys, cool blue, green accent on dark; cyan-dark primary on light.
- Display type: **Baloo 2** for titles and nav. Body: **Rubik** (weight 300–700 as needed). **Do not load Signika Negative.**
- Circular portrait with a subtle right-side fade.
- Section titles with a hairline rule (the legacy `.hr-left` / `.hr-right` idea).
- Project cards: screenshot, readable overlay text, light lift on hover/focus — **actions always visible**, not hover-gated.
- Pill-like primary actions (CV, buttons) with generous radius (~0.75rem–1.5rem).
- Theme control in the header (not a mystery icon without a name).

Do **not** preserve: 100vh locked carousel, sidebar+icon-footer split as the layout system, Font Awesome as the icon font, italic skew on every title unless it still reads well at small sizes (optional on the home greeting only).

---

## Color tokens

Map legacy CSS variables into Tailwind `@theme` in `src/styles/global.css`. Use semantic names on components (`bg-surface`, `text-primary`), not raw `--blue-1` in every class.

### Palette (literal)

| Token                 | Hex       | Legacy            |
| --------------------- | --------- | ----------------- |
| `--color-blue-1`      | `#6686c7` | `--blue-1`        |
| `--color-blue-2`      | `#5ba1df` | `--blue-2`        |
| `--color-blue-3`      | `#e5eaee` | `--blue-3`        |
| `--color-green`       | `#37b768` | `--green-light-1` |
| `--color-cyan-dark`   | `#0b3c49` | `--cyan-dark-1`   |
| `--color-cyan-dark-2` | `#1c282b` | `--cyan-dark-2`   |
| `--color-white`       | `#fdfdfd` | `--white`         |
| `--color-whitish-1`   | `#f2f4f6` | `--whitish-1`     |
| `--color-whitish-2`   | `#eee`    | `--whitish-2`     |
| `--color-whitish-3`   | `#ddd`    | `--whitish-3`     |
| `--color-gray-1`      | `#ccc`    | `--gray-1`        |
| `--color-gray-2`      | `#aaa`    | `--gray-2`        |
| `--color-gray-3`      | `#5e5e5e` | `--gray-3`        |
| `--color-gray-4`      | `#2d2d2d` | `--gray-4`        |
| `--color-gray-5`      | `#232123` | `--gray-5`        |
| `--color-gray-6`      | `#161516` | `--gray-6`        |
| `--color-black`       | `#030303` | `--black`         |

### Semantic (light / dark)

Drive with `html[data-theme="dark"]` and `html[data-theme="light"]` (or `class="dark"` if that is simpler with Tailwind; pick **one** and use it everywhere). Default first paint: dark.

| Semantic              | Light     | Dark      |
| --------------------- | --------- | --------- |
| `--color-bg`          | whitish-1 | gray-5    |
| `--color-bg-elevated` | white     | gray-6    |
| `--color-text`        | gray-4    | whitish-2 |
| `--color-text-muted`  | gray-3    | gray-1    |
| `--color-primary`     | cyan-dark | blue-1    |
| `--color-accent`      | blue-1    | green     |
| `--color-border`      | gray-1    | gray-3    |
| `--color-focus`       | cyan-dark | blue-2    |

`theme-color` meta follows `--color-primary` in the **active** theme, not the legacy unused `#5488f0`.

**Contrast:** body text on background and primary buttons must meet WCAG 2.2 AA. Verify when tokens are applied; adjust a token rather than adding random overrides. Do not encode skill level or nav current-page by color alone.

---

## Typography

Self-host via `@fontsource/rubik` and `@fontsource/baloo-2`. `font-display: swap`. Preload only the critical home heading face if LCP needs it (see [`docs/performance.md`](performance.md)).

| Role            | Family               | Size                                                                                         |
| --------------- | -------------------- | -------------------------------------------------------------------------------------------- |
| Display / nav   | Baloo 2              | `clamp(1.15rem, 1rem + 1vw, 1.35rem)` for nav; home name `clamp(2rem, 1.4rem + 2vw, 2.5rem)` |
| Body            | Rubik 300–400        | `clamp(1rem, 0.95rem + 0.3vw, 1.25rem)`, line-height ~1.5                                    |
| Section h1      | Baloo 2              | `clamp(1.75rem, 1.4rem + 1.2vw, 2.5rem)`                                                     |
| Card title      | Rubik 700 or Baloo 2 | ~1.4–1.6rem                                                                                  |
| Meta / research | Rubik 300            | ~1rem–1.1rem                                                                                 |

One `h1` per page. `h2` for Education / Experience / Skills / Research. Do not skip levels.

---

## Spacing, radius, motion

| Token                      | Value                                                                       |
| -------------------------- | --------------------------------------------------------------------------- |
| Space scale                | Tailwind default 4px grid; page gutter `clamp(1rem, 4vw, 5rem)`             |
| Content max width          | ~72rem for prose/grids; home can be wider                                   |
| Radius sm / md / lg / full | 0.5rem / 0.75rem / 1.5rem / 9999px                                          |
| Card radius                | 0.75rem                                                                     |
| Focus ring                 | 2px solid `var(--color-focus)`, offset 2px                                  |
| Transition                 | 150–200ms opacity/transform; **0ms** under `prefers-reduced-motion: reduce` |

Hover `scale` on cards: modest (`1.02`) or replace with shadow-only when reduced motion.

---

## Layout

Mobile-first. Fluid, not a separate “mobile site”.

| Viewport | Must work                                                            |
| -------- | -------------------------------------------------------------------- |
| 320      | no horizontal overflow; tap targets ≥ 24×24 px (prefer 44px for nav) |
| 375      | phone                                                                |
| 768      | tablet; nav can still be disclosure or wrap                          |
| 1024     | header with visible text links                                       |
| 1440     | comfortable measure, not stretched prose                             |
| 1920     | same; do not force 100vh slides                                      |

Home: stack portrait under type on small screens; side-by-side from ~768–900px up. About skills: stacked category blocks, then grids of skills (auto-fill). Projects: `grid` with `minmax(min(100%, 18rem), 1fr)`.

`min-height` with `dvh` if a hero is used; never lock `main { overflow: hidden }` in a way that kills scroll.

---

## Components (keep the set small)

Astro components unless noted. No React.

| Component      | Responsibility                                                 |
| -------------- | -------------------------------------------------------------- |
| `SkipLink`     | “Skip to content” → `#main`                                    |
| `Container`    | Max width + gutter                                             |
| `Heading`      | Level + optional rule                                          |
| `Button`       | `<a>` styled as button **or** `<button>` — never nest them     |
| `Badge`        | Tags, skill level text                                         |
| `Card`         | Surface for projects / edu / exp                               |
| `Section`      | `section` + heading slot                                       |
| `Icon`         | Inline SVG, `aria-hidden` if decorative                        |
| `SiteNav`      | List of locale-aware links, `aria-current`                     |
| `MobileNav`    | Named disclosure                                               |
| `LocaleSwitch` | Link to equivalent path in the other locale                    |
| `ThemeToggle`  | `<button>` with accessible name (e.g. “Switch to light theme”) |
| `ProjectCard`  | Always-visible metadata + links                                |
| `ResearchList` | Bibliography                                                   |
| `SocialLinks`  | Named social list; variant `home` vs `contact`                 |
| `CvLinks`      | EN and/or ES PDF links                                         |

States to support: default, hover, focus-visible, active, current, disabled (pagination not used; still style disabled for future).

---

## Icons

Local SVGs from the legacy skill/social set **that are referenced**. Unused `heroku.svg`, `phone.svg`, nav leftovers stay out. Socials: LinkedIn, GitHub, ResearchGate, Instagram. Theme: sun/moon as inline SVG, not Font Awesome.

---

## Imagery

- Portrait: circular crop in CSS, explicit width/height to avoid CLS.
- Project images: object-cover, consistent card height, modern formats via `<Image />`.
- Org logos: fixed box (~48px), `alt` = org name.
- OG default image: regenerate after UI exists; do not ship the stale desktop screenshot as the long-term brand image (fine as a placeholder until then).

---

## Theme toggle behavior

1. Inline head script sets `data-theme` before paint: `localStorage.theme` if `light`|`dark`, else `matchMedia('(prefers-color-scheme: dark)')`, else `dark`.
2. Toggle button flips and writes `localStorage`.
3. Do not flash the wrong theme (FOUC).

---

## What not to build

A generic component library, dark-mode class explosion in every file, CSS modules plus Tailwind plus a third system, or pixel-perfect clones of unused commented CSS (sliders, copy-to-me checkbox).
