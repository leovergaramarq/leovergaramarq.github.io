# Accessibility

WCAG 2.2 AA is a **functional requirement**, not a final audit. Target it in layout, components, and tests from the start.

Automated axe-core is required on critical pages and is **not** equivalent to conformance.

---

## Principles

- Semantic HTML first (`header`, `nav`, `main`, `footer`, `section`, lists, headings).
- Keyboard: Tab, Shift+Tab, Enter, Space, Escape; arrows only where a composite widget exists (v1 should mostly avoid those).
- Visible `:focus-visible` on every interactive control (design-system focus ring). Never `outline: none` without a replacement.
- Accessible names: every link, button, and image that means something.
- Do not rely on color alone (current nav, skill level, errors).
- `prefers-reduced-motion: reduce` disables non-essential motion.
- No keyboard traps. `main` scrolls. The legacy `overflow: hidden` carousel must not return.
- One `h1` per page; no skipped heading levels.
- Language: `html lang` matches the route locale ([`docs/i18n.md`](i18n.md)).

---

## Landmarks and skip link

Every page:

```html
<a class="skip-link" href="#main">…</a>
<header><nav aria-label="…">…</nav></header>
<main id="main">…</main>
<footer>…</footer>
```

Nav `aria-label` from i18n (e.g. “Primary”). If header utilities are a second nav, give it a different name (“Document”). Footer credit is not a duplicate primary nav.

`SkipLink` is visually hidden until focused.

---

## Replacement for legacy a11y failures

| Legacy problem                                              | Replacement                                                         |
| ----------------------------------------------------------- | ------------------------------------------------------------------- |
| Multiple `h1`s (one per slider section)                     | One `h1` per route                                                  |
| Icon-only footer links, no name                             | Named text links or icon + `aria-label`                             |
| Theme control is a `<span>`                                 | `<button type="button">` with a name that states the **next** theme |
| Pagination / arrows as `<span class="cursor-pointer">`      | No pager; if arrows exist they are buttons                          |
| Skill categories mouseover-only                             | All categories visible; no hover-only tab list                      |
| Project actions `opacity: 0` until hover; `span href`       | Always-visible real `<a>`                                           |
| Project `<img>` without alt                                 | Decorative `alt=""` if title is adjacent; otherwise alt = title     |
| Contact social imgs without alt                             | Text or `aria-label` on the link                                    |
| `<button><a>Download CV</a></button>`                       | A single `<a>` styled as a button                                   |
| Email `type="contact-form-email"` and mismatched `for`/`id` | **No form**                                                         |
| `alert()` for mail status                                   | N/A (no form)                                                       |
| Custom `selected` / `hidden-left` attributes                | `aria-current="page"`, native `hidden` / CSS                        |
| Font Awesome icons without `aria-hidden`                    | SVG `aria-hidden="true"` when decorative                            |
| No skip link                                                | Skip link                                                           |
| No `:focus-visible` rules                                   | Tokenized focus ring                                                |
| Hover-only project overlay contrast                         | Text always on a scrim or below the image, AA contrast              |

---

## Interactive widgets in v1

| Widget                         | Semantics                                                                                                                                         |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Theme toggle                   | `button`; `aria-pressed` optional if it is a toggle; name must not be only an icon                                                                |
| Locale switch                  | `a` to the other locale                                                                                                                           |
| Mobile nav                     | Prefer `<details>`/`<summary>` (built-in keyboard) or `button` + `aria-expanded` + `aria-controls`                                                |
| Tag filter                     | Links (`?tag=`), list with `aria-label` “Filter by tag”; current tag `aria-current="true"`                                                        |
| Social / CV / project outbound | `a`; `target="_blank"` only with `rel="noopener noreferrer"` and a name that does not depend on “opens in new tab” alone (visible text is enough) |

Do not implement a JavaScript tablist for skills.

---

## Images

- Portrait: `alt="Leonardo Vergara"`.
- Org logos: `alt` = organization name.
- Skill icons: `alt=""` if the skill title is next to the icon; otherwise `alt` = skill name.
- Project card: visible title → `alt=""`.
- Decorative rules/backgrounds: CSS, not empty `<img>` without alt.

No text baked into images for critical UI.

---

## Color and contrast

Check body, muted text, primary buttons, link underline, focus ring, and project title on photo overlays. If overlay text fails, put the text **below** the image instead of recreating the legacy white-on-blur pattern unsafely.

Skill levels are **words** (Good / Medium / Basic), not only a color chip.

---

## Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Prefer a slightly milder global rule that still kills theme/card transitions. Do not ship the hash-slider 500ms `margin-left` animation.

---

## Target size and zoom

WCAG 2.2 AA 2.5.8: targets at least 24×24 CSS pixels (prefer 44px for primary nav). Text must remain readable at 200% zoom without trapping in two-axis scroll except for large images/tables.

---

## Testing

- Unit: accessible-name helpers if any; locale dictionaries include skip-link strings.
- E2E: tab from skip link to main; theme button operable; nav links reachable; no axe serious/critical on `/`, `/about`, `/projects`, `/contact` and Spanish counterparts.
- Manual (final QA): keyboard-only pass, screen reader spot-check of nav/home/contact, zoom 200%, reduced motion.

Document any leftover violations in the later `docs/final-review.md` (implementation phase 17+) — do not ignore them.

---

## Out of scope for v1

- CAPTCHA, live regions for a form that does not exist.
- Recreating a carousel that needs arrow-key roving tabindex.
