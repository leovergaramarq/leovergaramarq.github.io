# Legacy site audit

**Source of truth:** `/home/leo/activity/projects/01-portfolio/task/repos/leovergaramarq.github.io`  
**Live URL (as declared in the site):** `https://leovergaramarq.github.io`  
**Last commit on the legacy repo:** 2024-12-21 (`fix theme colors`)  
**Audit date:** 2026-09-08  
**New repo at time of audit:** empty (no application source yet)

This document is reconnaissance only. It records what the existing site _is_, classifies what to keep vs revise vs drop, and maps content into a recommended destination architecture. It does **not** change copy, invent new biography, or implement the replacement site.

---

## How the existing site is built

Single-page static site on GitHub Pages.

| Layer        | Reality                                                                                      |
| ------------ | -------------------------------------------------------------------------------------------- |
| Pages        | One HTML file: `index.html`. Four hash sections, not separate routes.                        |
| Content      | Mostly hardcoded in `index.html`; structured data in `js/contents/*.contents.js`.            |
| Presentation | One stylesheet: `css/styles.css`.                                                            |
| Behavior     | ES modules under `js/`, bootstrapped by `js/index.js` on `DOMContentLoaded`.                 |
| Third-party  | Font Awesome CDN, Google Fonts, SMTP.js (Elastic Email).                                     |
| Tooling      | Prettier config. `package.json` lists Express + nodemon that the deployed site does not use. |

`js/index.js` loads, in order: `mediaQueries` → `navMenu` → `about` → `portfolio` → `contact` → `theme`. `js/sliders.js` is **never imported**.

---

## 1. Existing pages / routes

There are **no additional HTML documents**. No `404.html`, `robots.txt`, `sitemap.xml`, or `CNAME`.

| User-facing destination  | Mechanism                                       | Source                                  |
| ------------------------ | ----------------------------------------------- | --------------------------------------- |
| `/` (default)            | Loads `index.html`, hash defaults to `home`     | `index.html`; `js/utils.js` `getHash()` |
| `/#home`                 | Horizontal slide to first section               | `index.html` `#home`; `js/navMenu.js`   |
| `/#about`                | Slide to About                                  | `index.html` `#about`                   |
| `/#portfolio`            | Slide to Portfolio                              | `index.html` `#portfolio`               |
| `/#portfolio` pagination | Client-only page index `1 / N` (not in the URL) | `js/portfolio.js`                       |
| `/#contact`              | Slide to Contact                                | `index.html` `#contact`                 |
| External CV (EN)         | `assets/pdf/CV_Leonardo_Vergara_EN.pdf`         | `index.html`; `js/about.js`             |
| External CV (ES)         | `assets/pdf/CV_Leonardo_Vergara_ES.pdf`         | `js/about.js` (select `ES`)             |

**Not real routes:** skill category tabs, project pagination, theme. They are in-memory UI state.

**Deep linking:** hash is written after a 500ms timeout (`js/navMenu.js`). Browser back/forward depends on the Navigation API `navigate` event (`window.navigation` or `window`). On browsers without `window.navigation`, listening on `window` for `navigate` is unreliable — hash changes from the address bar may not slide.

**Implication for migration:** crawlers and social previews only see `/`. Section-level URLs are not indexable as pages.

---

## 2. Site information architecture

```text
Leonardo Vergara | Systems Engineer
│
├── Home          identity, short bio, socials, CV shortcut, portrait
├── About         longer bio, CV (EN/ES), education, experience, tech skills
├── Portfolio
│   ├── Projects  paginated cards (4 per page), “More” → GitHub repos
│   └── Research  bibliographic list
└── Contact
    ├── Form      name, email, message, optional files → Elastic Email
    ├── Socials   LinkedIn, GitHub, ResearchGate, Instagram
    └── Footer    “Designed and developed by Leonardo Vergara”
```

**Navigation chrome**

- Desktop (≥901px): left sidebar with labels (Home, About, Portfolio, Contact). Bottom bar hidden.
- ≤900px: sidebar hidden; icon-only bottom bar. Sidebar can still exist off-canvas (`hidden-left`).
- Theme toggle: fixed top-right, all viewports.

**Logo:** LV mark in `assets/icons/lv.svg` is referenced only in **commented-out** markup in the sidebar and footer (`index.html`). It is not shown.

**Content that exists in data but not in IA**

- Project `tags` are stored and never rendered (`js/contents/portfolio.contents.js`).
- One project and one paper are `hide: true` and never shown.
- Education supports a progress bar; current entry is complete so the bar is not shown.

There is no blog, no individual project pages, no dedicated research pages, no legal pages, no 404.

---

## 3. All meaningful textual content

### Document / chrome

| Text                                                        | Source                       |
| ----------------------------------------------------------- | ---------------------------- |
| Title: `Leonardo Vergara \| Systems Engineer`               | `index.html` `<title>`       |
| Nav: Home, About, Portfolio, Contact                        | `index.html` sidebar         |
| Theme control: moon/sun icons only (no text)                | `index.html` `#theme-picker` |
| Footer credit: `Designed and developed by Leonardo Vergara` | `index.html` `.contact-by`   |

### Home

| Text                                                                                                  | Source                        |
| ----------------------------------------------------------------------------------------------------- | ----------------------------- |
| `Hi!`                                                                                                 | `index.html` `.home__greet`   |
| `I am` / `Leonardo Vergara`                                                                           | `index.html` `.home__name`    |
| `A` **Systems Engineer** `and` **Software Developer**                                                 | `index.html` `.home__job`     |
| Bio paragraph (love creating software… web, databases, architecture, desktop; looking for challenges) | `index.html` `.home__desc`    |
| Link titles: LinkedIn, GitHub, Instagram, Download CV                                                 | `index.html` `.home__links`   |
| Portrait alt: `Leonardo Vergara`                                                                      | `index.html` `.home__pic img` |

Home bio (verbatim):

> I love creating software solutions. For whom? For organizations, for people, and for myself. My focus is on web development, but I have experience in other areas such as database management, architecture design and desktop applications. I'm always looking for new challenges and willing to learn more.

### About

| Text                                                                                                             | Source                                       |
| ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Heading: `About me`                                                                                              | `index.html`                                 |
| About paragraph (systems engineer… autodidact… fluent in English… Java, Javascript, Python, React, Node.js, SQL) | `index.html` `.about__desc`                  |
| `Download CV` + select `en` / `es`                                                                               | `index.html` `.cv-zone`                      |
| Section labels: Education, Experience, Tech Skills                                                               | `index.html`                                 |
| Skill categories: Programming Languages, Web, Database Management, Mobile, DevOps, Other                         | `js/contents/about.contents.js` `categories` |
| Skill names + levels (Good / Medium / Basic)                                                                     | `js/contents/about.contents.js` `skills`     |

About paragraph (verbatim):

> Systems engineer and software developer with main focus on web applications. Autodidact, dedicated and always willing to learn new skills and technologies to solve problems. I am fluent in English and have participated in several collaborative and personal projects. Experienced in Java, Javascript and Python languages and technologies such as React, Node.js and SQL.

### Education (rendered)

From `js/contents/about.contents.js` `education`:

- Degree: Systems and Computer Engineering
- Institution: Universidad del Norte
- Period: Jan 2019 – Nov 2023
- Details: GPA: 4.1/5.0; Distinguished student
- Progress: `[10, 10]` (complete → progress UI hidden)

### Experience (rendered, in this order)

From `js/contents/about.contents.js` `experience`:

1. **Online Tutor** — LatinHire — Dec 2022 – **Current** — Remote  
   Online tutor, providing remote teaching services in English to U.S. clients, with an emphasis on mathematics and computer science.
2. **IT Research and Development Assistant** — Universidad del Norte — Apr 2023 – Apr 2024 — Barranquilla, Colombia  
   Software developer in data quality projects for data refinement and integration. Additionally, worked on migration of the organization’s software developments to GitHub.
3. **Full-Stack Developer** — Eyeland - EPICS in IEEE — Jan 2023 – Nov 2023 — Barranquilla, Colombia  
   Full-Stack developer in inclusive English learning solution for visually impaired people. I participated in research, solution design, cloud storage, web and mobile development.

### Portfolio chrome

| Text                                                                                   | Source                                   |
| -------------------------------------------------------------------------------------- | ---------------------------------------- |
| Heading: `Portfolio`                                                                   | `index.html`                             |
| `Projects` / `Research`                                                                | `index.html`                             |
| Pagination: `{n} / {total}`                                                            | `js/portfolio.js`                        |
| `More` (GitHub repositories)                                                           | `index.html` `.portfolio-projects__more` |
| Research line template: authors, `(date).`, _title._, `Available at: {url} in {lang}.` | `js/portfolio.js` `displayResearch()`    |

### Contact

| Text                                                                                                | Source                        |
| --------------------------------------------------------------------------------------------------- | ----------------------------- |
| Heading: `Contact`                                                                                  | `index.html`                  |
| `Send me an email`                                                                                  | `index.html`                  |
| Labels: Name, Email, Message, `Files (optional)`, `Upload` / `Click again to change/unattach files` | `index.html`; `js/contact.js` |
| Submit: `Send` / `Sending...`                                                                       | `index.html`; `js/contact.js` |
| `to leovergaramarq@gmail.com`                                                                       | `index.html` mailto           |
| `... or find me on`                                                                                 | `index.html`                  |
| Success alert: `Thank you for your message, {name}! I'll get back to you as soon as possible.`      | `js/contact.js`               |
| Error alert: `Sorry! An error occurred\n{err}`                                                      | `js/contact.js`               |
| Size alert: `Please make sure the total file size is less than 25MB`                                | `js/contact.js`               |

### SEO / social strings

See §10. Repeated description:

> Leonardo Vergara, Systems Engineer with focus on web development, database management and desktop applications.

README (`README.md`): `# Personal website and portfolio` plus live URL and a GitHub user-content preview image (hosted outside this repo).

---

## 4. Projects, experience, education, skills, biography, contact, other professional content

### Biography / identity

| Field               | Value                                                                           | Source                       |
| ------------------- | ------------------------------------------------------------------------------- | ---------------------------- |
| Name                | Leonardo Vergara (keywords also: Leonardo Vergara Márquez, leovergaramarq)      | `index.html`                 |
| Titles used         | Systems Engineer; Software Developer; Systems and Computer Engineering graduate | `index.html`; education data |
| Focus stated        | Web development; also databases, architecture design, desktop apps              | Home + About copy            |
| Languages claimed   | Fluent in English; site UI is English-only; CV also in Spanish                  | About copy; CV select        |
| Location (implicit) | Barranquilla, Colombia on two jobs; tutoring Remote                             | Experience data              |
| Portrait            | `assets/img/pic_320.png`                                                        | `index.html`                 |

No phone number, no city on Home, no birthday, no “open to work” flag.

### Education

Single entry — see §3. Logo: `assets/img/about/uninorte.png`.

### Experience

Three entries — see §3. Logos: `latinhire.png`, `uninorte.png` (reused), `epics-in-ieee.png`.

Order is not chronological by start date (LatinHire listed first because it is marked Current).

### Skills

Self-rated, categorized. Icons from `assets/icons/*.svg`.

**Programming Languages:** Javascript (Good), Typescript (Good), Python (Good), Java (Good), PL/SQL (Good), Dart (Medium), C# (Medium)

**Web:** ReactJS (Good), Angular (Medium), HTML (Good), CSS (Good), Sass (Good), Bootstrap (Medium), Tailwind CSS (Good), Node.js (Good), Express.js (Good), Flask (Basic)

**Database Management:** Oracle Database (Good), MySQL (Good), PostgreSQL (Good), SQL Server (Medium), MongoDB (Medium)

**Mobile:** Flutter (Medium)

**DevOps:** Docker (Good), Git (Good)

**Other:** MATLAB (Medium), .NET (Basic), Processing (Basic), Figma (Medium)

Absent from the skills list but present in project tags or elsewhere: NextJS, NestJS, Socket.io, Handlebars, D3.js, SQLite, PhaserJS, ASP.NET Core, Chrome extensions, Sklearn.

### Projects (27 records)

Source: `js/contents/portfolio.contents.js` `projects`. Display: `js/portfolio.js` (filters `hide !== true`, **4 per page**). **Tags are never shown.** Card click goes to `websiteUrl || projectUrl || repoUrl`. Overlay icons (hover-only) open website / repo / project URL.

Visible unless noted.

| Title                                   | Authorship   | Description (site copy)                                                          | Links                                                                             | Image                              | Tags (data only)                                            | Hide    |
| --------------------------------------- | ------------ | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------- | ----------------------------------------------------------- | ------- |
| Eyeland                                 | Developer    | Inclusive English learning for visually impaired people (Full-Stack).            | website `eyeland-project.github.io/webpage`; project `github.com/eyeland-project` | `assets/img/portfolio/eyeland.png` | Full-Stack, ReactJS, Node.js, PostgreSQL, Docker, Socket.io | no      |
| Paidify                                 | Co-author    | SOA-based distributed online payment system.                                     | project `github.com/Paidify`                                                      | `paidify.png`                      | Full-Stack, Node.js, NextJS, MySQL                          | no      |
| EPICS IEEE Web for Schools              | Volunteering | Educational program for high school students to build mobile apps for inclusion. | project `github.com/Proyecto-Final-EPICS`                                         | `epics-ieee.png`                   | Full-Stack, MongoDB, Flask, ReactJS, SASS                   | no      |
| Covid-19 Recovery Time Predictive Model | Author       | “Machine leaning predictive model…” (typo).                                      | repo `covid-19-recovery-time-model`                                               | `covid-19-ml.png`                  | ML, Linear-regression, Sklearn, Prediction-model, Python    | no      |
| Tutor Manager                           | Author       | Tutor.com auto scheduler and billing facilitator.                                | repo `tutor-manager`                                                              | `tutor-manager.png`                | Node.js, SQLite, Handlebars                                 | no      |
| C19-Trace                               | Co-author    | Web platform for visualization of epidemiological data.                          | repo `C19-Trace`                                                                  | `c19-trace.png`                    | Node.js, MongoDB, Bootstrap, D3.js                          | no      |
| Paging Simulator                        | Co-author    | Memory paging simulator.                                                         | repo `PagingSimulator`                                                            | `paging-simulator.png`             | C#                                                          | no      |
| SIMET                                   | Contributor  | Caribbean industrial collaboration for chemical risk mitigation.                 | website `https://simet.co`; project Uninorte press URL                            | `simet.png`                        | AngularJS, NestJS, PostgreSQL                               | no      |
| Twitter Clone API                       | Author       | Twitter backend with MongoDB replication, Node.js, Docker Compose.               | repo `twitter-clone-crud`                                                         | `twitter-clone-api.png`            | Node.js, MongoDB, Docker                                    | no      |
| Women of Science                        | Co-author    | 2D platformer promoting women in science.                                        | repo `WomenOfScience`                                                             | `women-of-science.png`             | Java                                                        | no      |
| 2x2 Rubik's Cube Solver                 | Co-author    | A* + heuristics.                                                                 | repo `2x2-rubik-cube-solver`                                                      | `2x2-rubik-cube.png`               | Python, Heuristics, Algorithms                              | no      |
| CalcuGraph                              | Author       | Java GUI graphing calculator, infix→postfix.                                     | repo `calcu-graph`                                                                | `calcu-graph.png`                  | Java                                                        | no      |
| The Covid Journey                       | Co-author    | Covid-19 contagion simulator (graphs + threads).                                 | repo `TheCovidJourney`                                                            | `the-covid-journey.png`            | Java                                                        | no      |
| Tutor-this                              | Author       | Chrome extension for Tutor.com workers.                                          | repo `tutor-this`; Chrome Web Store (hl=es)                                       | `tutor-this.png`                   | Chrome extension, HTML, JS, CSS                             | no      |
| Bungee Jumping Simulator                | Co-author    | Free damped motion physics sim.                                                  | repo `BungeeJumpingSimulator`                                                     | `bungee-jumping-simulator.png`     | Processing                                                  | no      |
| My Planbook                             | Co-author    | Flutter prototype, B2C subscriptions.                                            | repo `my_planbook`                                                                | `my-planbook.png`                  | Flutter                                                     | no      |
| Nacho Music                             | Collaborator | Music utilities; “Disord Music Bot” (typo) for YouTube playlists.                | repo `leolizc-self-music-bot`                                                     | `nacho-music.png`                  | Discord, TypeScript, Linux, VM                              | no      |
| Sum+                                    | Co-author    | Arithmetic practice for elementary students.                                     | repo `sum-plus`                                                                   | `sum-plus.png`                     | Flutter                                                     | no      |
| My Portfolio                            | Author       | “This project, my portfolio…”                                                    | repo `leovergaramarq.github.io`; website github.io                                | `this.png`                         | HTML, CSS, Javascript                                       | **yes** |
| Currencier                              | Author       | Live currency converter (Exchange Rates API).                                    | repo `currencier`; website `…/currencier`                                         | `currencier.png`                   | TailwindJS (sic), HTML, CSS, JS                             | no      |
| MessageIt                               | Author       | Java socket chat, client-server on LAN.                                          | repo `MessageIt`                                                                  | `message-it.png`                   | Java                                                        | no      |
| EscapeRivals                            | Co-author    | 2D co-op platformer.                                                             | repo `EscapeRivals`                                                               | `escape-rivals.png`                | Socket.io, PhaserJS                                         | no      |
| SIED                                    | Author       | GUI + CLI for a sports entity information system.                                | repo `SIED`                                                                       | `sied.png`                         | Java                                                        | no      |
| NotChromeDino                           | Author       | Chrome T-Rex clone.                                                              | repo `NotChromeDino`                                                              | `not-chrome-dino.png`              | Java                                                        | no      |
| Guardians of Globe Backend              | Author       | ASP.NET Core API + Oracle, Docker Compose; Invincible universe.                  | repo `guardians-of-globe-backend`                                                 | `guardians-of-globe.png`           | ASP.NET Core, Oracle, Docker                                | no      |
| Domande Aperte                          | Author       | Multiple-choice exam practice.                                                   | repo `domande-aperte`; website github.io                                          | `domande-aperte.png`               | HTML, CSS, JS                                               | no      |
| Fifteen Puzzle                          | Author       | 15 Puzzle on the web.                                                            | repo `fifteen-puzzle`; website github.io                                          | `fifteen-puzzle.png`               | HTML, CSS, JS                                               | no      |

Visible count: **26**. Pagination: **7 pages** (`ceil(26/4)`).

Authorship vocabulary in use: Author, Co-author, Collaborator, Contributor, Developer, Volunteering.

### Research (5 records)

Source: `js/contents/portfolio.contents.js` `research`. Four shown; one hidden.

| # shown | Title                                                                                                        | Authors                                                                                                 | Date        | Lang    | URL                      | Hide    |
| ------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- | ----------- | ------- | ------------------------ | ------- |
| 1       | Eyeland: a visually-impaired accessible English learning application using a Design Based Research framework | Villalba, K.; Jimeno, M.; Robles, H.; **Vergara, L.**; Sinning, C.; Lizcano, L.; Hurtado, B.; Nieto, W. | August 2024 | English | IEEE Xplore `10637399`   | no      |
| —       | Accessible software for the visually impaired to support English as a second language learning               | Sinning C.J.; **Vergara, L.D.**; Lizcano, L.D.                                                          | May 2023    | Spanish | ResearchGate `376229910` | **yes** |
| 2       | Implementation of Machine Learning Model for Recovery Time Estimation of Covid-19                            | **Vergara, L.D.**; Cuesta, I.A.; Caicedo, H.E.; García, S.D.                                            | May 2022    | Spanish | ResearchGate `380818622` | no      |
| 3       | Maximum Independent Set from Divide and Conquer and Voracious Algorithms                                     | **Vergara, L.D.**                                                                                       | May 2021    | Spanish | ResearchGate `380818614` | no      |
| 4       | Methods and approaches implemented by video games for optimal collision detection                            | Blanco, I.A.; **Vergara, L.D.**; Céspedes, C.A.                                                         | Nov 2020    | Spanish | ResearchGate `345969391` | no      |

Titles in the data are English even when `lang` is Spanish (the linked documents are Spanish).

### Contact / professional identifiers

| Identifier                 | Value                                                           | Where                                                     |
| -------------------------- | --------------------------------------------------------------- | --------------------------------------------------------- |
| Public email               | `leovergaramarq@gmail.com`                                      | `index.html` mailto                                       |
| Form recipient / SMTP From | `leonardo11vergara11@gmail.com`                                 | `js/contact.js` (not shown in UI)                         |
| LinkedIn                   | `https://linkedin.com/in/leovergaramarq`                        | Home + Contact                                            |
| GitHub                     | `https://github.com/leovergaramarq`                             | Home + Contact + footer + More                            |
| Instagram                  | `https://instagram.com/leovergaramarq`                          | Home + Contact                                            |
| ResearchGate               | `https://www.researchgate.net/profile/Leonardo-Vergara-Marquez` | Contact only                                              |
| Twitter/X handle in meta   | `@leovergaramarq`                                               | `index.html` `twitter:site` — **no on-page Twitter link** |
| GitHub repos index         | `https://github.com/leovergaramarq?tab=repositories`            | Portfolio “More”                                          |

### CVs

| File                                    | Size (approx) | Used by                  |
| --------------------------------------- | ------------- | ------------------------ |
| `assets/pdf/CV_Leonardo_Vergara_EN.pdf` | 727 KB        | Home icon; About default |
| `assets/pdf/CV_Leonardo_Vergara_ES.pdf` | 738 KB        | About language select    |

PDF internals were not parsed in this audit (assumption: they may be more current or more detailed than the HTML).

---

## 5. External links and social profiles

### Social / identity

- LinkedIn, GitHub, Instagram, ResearchGate, mailto (above).
- Twitter/X: meta-only.

### Project / research outbound (must not be lost)

All `repoUrl` / `websiteUrl` / `projectUrl` / research `url` values in `js/contents/portfolio.contents.js`. Notable non-GitHub:

- `https://eyeland-project.github.io/webpage`
- `https://simet.co`
- Uninorte press article for SIMET
- Chrome Web Store listing for Tutor-this (`hl=es`)
- IEEE Xplore document `10637399`
- Four ResearchGate publication URLs
- GitHub org/user projects: `eyeland-project`, `Paidify`, `Proyecto-Final-EPICS`

### Third-party resources loaded by the page

- `cdnjs.cloudflare.com` Font Awesome 6.1.1
- `fonts.googleapis.com` / `fonts.gstatic.com` — Baloo 2, Rubik, Signika Negative
- `smtpjs.com/v3/smtp.js`

### README-only

GitHub user-content PNG preview (not in `assets/`).

---

## 6. Images, icons, fonts, and other assets

### Fonts (remote, not self-hosted)

Loaded in `index.html`:

- **Rubik** 300–700 — body and `.text`
- **Baloo 2** 400–600 — titles, nav, home name
- **Signika Negative** 300–600 — loaded for all; CSS uses it mainly on research list (`css/styles.css`). Global Signika rule is commented out.

### Icon fonts vs SVG

- **Font Awesome** for nav, theme, socials on Home, CV, section headings, form, pagination.
- **Local SVGs** for skill logos and Contact social row.

### Images in `assets/img/`

| File                      | Role                                                      |
| ------------------------- | --------------------------------------------------------- |
| `favicon.ico`             | Favicon                                                   |
| `logo.png`                | Apple touch icon                                          |
| `pic_320.png`             | Home portrait                                             |
| `screenshot-desktop.png`  | OG/Twitter image (absolute github.io URL)                 |
| `screenshot-mobile.png`   | **Not referenced** in HTML/JS                             |
| `about/uninorte.png`      | Education + Uninorte job                                  |
| `about/latinhire.png`     | LatinHire                                                 |
| `about/epics-in-ieee.png` | Eyeland job                                               |
| `portfolio/*.png` (27)    | One image per project record, including hidden `this.png` |

### Icons in `assets/icons/`

**Referenced by content/JS or commented HTML**

Skill set: `js.svg`, `ts.svg`, `python.svg`, `java.svg`, `plsql.svg`, `dart.svg`, `c-sharp.svg`, `react.svg`, `angular.svg`, `html.svg`, `css.svg`, `sass.svg`, `bootstrap.svg`, `tailwind-css.svg`, `node.svg`, `express-js.svg`, `flask.svg`, `flutter.svg`, `oracle-database.svg`, `mysql.svg`, `postgresql.svg`, `sql-server.svg`, `mongodb.svg`, `docker.svg`, `git.svg`, `matlab.svg`, `dotnet.svg`, `processing.svg`, `figma.svg`

Contact socials: `linkedin.svg`, `github.svg`, `researchgate.svg`, `instagram.svg`

Commented logo: `lv.svg`

**Present on disk, not referenced in HTML/JS**

`about.svg`, `contact.svg`, `cv.svg`, `email.svg`, `heroku.svg`, `home.svg`, `lv_.svg`, `phone.svg`, `portfolio.svg`

These look like leftovers from an earlier nav/contact design.

### PDFs

See §4 CVs.

### Other

No video, no webfont files in-repo, no `manifest.json`, no source maps.

---

## 7. Existing interactive functionality

| Behavior                           | How                                                                    | Source                             | Notes                                                      |
| ---------------------------------- | ---------------------------------------------------------------------- | ---------------------------------- | ---------------------------------------------------------- |
| Section navigation                 | Click nav; preventDefault; `margin-left: -N*100%` on first `<section>` | `js/navMenu.js`                    | 500ms CSS transition                                       |
| Hash sync                          | `location.hash` after timeout                                          | `js/navMenu.js`, `js/utils.js`     |                                                            |
| Swipe between sections             | Horizontal swipe thresholds by breakpoint                              | `js/mediaQueries.js`               | Ignores swipes that start on aside/footer                  |
| Close off-canvas aside             | Click outside aside on ≤900px                                          | `js/mediaQueries.js`               | Aside is not opened by any visible control in current HTML |
| Theme toggle                       | `body[theme=light\|dark]`; persist `localStorage.theme`                | `js/theme.js`                      | Default `dark` in HTML if no storage                       |
| CV language                        | `<select>` rewrites PDF href `_EN` / `_ES`                             | `js/about.js` `configCvDownload()` | Home CV link is **always EN**                              |
| Skill categories                   | **mouseover** switches category; pointer animates                      | `js/about.js`                      | Not click/keyboard; hover-only                             |
| Education/experience/skills render | `innerHTML` from JS data                                               | `js/about.js`                      |                                                            |
| Project pagination                 | Prev/next; rebuilds list                                               | `js/portfolio.js`                  | Page not in URL                                            |
| Project overlay links              | `span.anchor` with `href`; `stopPropagation` + `window.open`           | `js/portfolio.js`                  | Not real `<a>`                                             |
| Research list render               | `innerHTML`                                                            | `js/portfolio.js`                  |                                                            |
| Contact submit                     | `preventDefault`; SMTP.js `Email.send`; alerts                         | `js/contact.js`                    | Attachments as data URLs; 25 MB total                      |
| File list UI                       | Shows names/sizes; message text changes                                | `js/contact.js`                    |                                                            |
| Home layout swap                   | Moves `.home__pic` in the DOM at 900px                                 | `js/mediaQueries.js`               |                                                            |
| Unused slider engine               | `.slider` arrows                                                       | `js/sliders.js`                    | Dead: not imported; slider CSS commented out               |

No search, no project filters (despite tags), no lightbox, no analytics events, no service worker.

---

## 8. Existing navigation behavior

1. **Sidebar (desktop):** four text+icon links, `hr` separators, selected item via custom attribute `selected` (styled in CSS).
2. **Bottom bar (tablet/mobile):** four icon-only links, same hashes, same `selected` state kept in sync.
3. **Programmatic slide:** all sections sit in a horizontal flex row, each `min-width: 100%`. The first section’s `margin-left` is `0%`, `-100%`, `-200%`, `-300%`. `main` is `overflow: hidden`; each section scrolls vertically (`overflow: hidden auto`).
4. **Swipe:** left swipe advances Home→About→Portfolio→Contact; right swipe reverses. Thresholds: small ≤450px (60×20px), medium ≤900px (80×30), large (100×50) — though large uses the sidebar, swipe still works.
5. **Hash:** empty hash treated as `home`. Invalid hashes can throw when `querySelector('a[href="#…"]')` is null (`js/navMenu.js`).
6. **No skip link, no mobile “open menu” button.** Sidebar on small screens is `hidden-left` and has no opener in the current markup — bottom nav is the real mobile nav.
7. **Theme control** is outside both navs (fixed).
8. **Logo / home brand** in nav is commented out; Home is just another section link.

This is a **full-viewport horizontal SPA**, not a scrolling landing page and not a multi-page site.

---

## 9. Responsive behavior

Breakpoints in CSS (`css/styles.css`) and JS (`js/mediaQueries.js`):

| Width               | Layout                                                                                                                                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ≥901px (`largeMQ`)  | Sidebar 20% width visible; `main` has `margin-left: 20vw`; footer `hidden-bottom`; home content absolutely centered; portrait on the right                                                                           |
| ≤900px (`mediumMQ`) | Footer shown (64px); `main` height `100vh - 64px`; sidebar off-canvas; home column, centered text; portrait moved under greeting; home “Hi!” loses `.hr-right` (JS **does not restore it** when going back to large) |
| ≤650px              | Tighter section padding; portrait 250px; skill grid 6 rows, smaller icons; research extra horizontal padding                                                                                                         |
| ≤450px (`smallMQ`)  | Portrait `48vw`; skills become a vertical stack; contact submit stacks; footer icons smaller; `handleSmallMQ` is an **empty function**                                                                               |

Other responsive notes:

- Project grid: `repeat(auto-fit, minmax(max(40%, 300px), 1fr))`, cards 300px tall.
- `100vh` shell: no `dvh`; mobile browser chrome can clip. Horizontal slide + `overflow: hidden` on `main` fights native scroll-snap/scroll-into-view.
- Hover-dependent project overlays and skill switching are weak on touch.
- Home social/CV row spacing differs desktop vs mobile.
- No `prefers-reduced-motion`.
- No container queries; no fluid type (`clamp`).
- `js/mediaQueries.js` still contains a commented 451–900 medium query; CSS comment matches.

---

## 10. Existing SEO metadata

All in `index.html` `<head>`:

| Kind                   | Content                                                                                                                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lang`                 | `en` only                                                                                                                                                                                     |
| charset / viewport     | present                                                                                                                                                                                       |
| `X-UA-Compatible`      | `IE=edge`                                                                                                                                                                                     |
| description            | Systems Engineer; web, databases, desktop                                                                                                                                                     |
| keywords               | Long keyword list (name variants, roles, tech)                                                                                                                                                |
| author                 | Leonardo Vergara                                                                                                                                                                              |
| robots                 | `index, follow`                                                                                                                                                                               |
| canonical              | `https://leovergaramarq.github.io`                                                                                                                                                            |
| OG                     | type website; url github.io; title `Leonardo Vergara - Systems Engineer`; site_name same; description same as meta; image `…/assets/img/screenshot-desktop.png`; image alt `Leonardo Vergara` |
| Twitter                | `summary_large_image`; same title/description/image; `twitter:site` `@leovergaramarq`; image alt includes title                                                                               |
| theme-color            | `#5488f0` — **does not match** CSS tokens (`#6686c7`, `#5ba1df`, etc.)                                                                                                                        |
| Dublin Core            | DC.title / DC.creator / DC.description                                                                                                                                                        |
| favicon                | `./assets/img/favicon.ico`                                                                                                                                                                    |
| apple-touch-icon       | `./assets/img/logo.png`                                                                                                                                                                       |
| JSON-LD                | **none**                                                                                                                                                                                      |
| per-section titles     | **none** (one title for all hashes)                                                                                                                                                           |
| sitemap / robots.txt   | **none**                                                                                                                                                                                      |
| `og:locale` / hreflang | **none** (despite Spanish CV and papers)                                                                                                                                                      |

README preview image is a different GitHub-hosted screenshot, not the OG file.

---

## 11. Existing accessibility practices / problems

**Practices that exist**

- `html lang="en"`
- Some `alt` on portrait, education/experience logos, skill icons
- Form labels exist (but several `for`/`id` mismatches)
- `title` on some social links and skill list items
- Semantic-ish section headings (`h1` per section — **multiple h1s**)
- Home socials have text titles

**Problems (observed in markup/behavior; not a full WCAG audit)**

- **No skip link**, no `main`/`nav` naming, footer nav has **icon-only links with no accessible name** (Font Awesome `<i>` only).
- Theme control is a `<span>`, not a `<button>`; no `aria-pressed` / `aria-label`.
- Pagination arrows are `<span class="cursor-pointer">`, not buttons; disabled state is a class only.
- Skill category switching is **mouseover-only** — keyboard and many touch users cannot operate it.
- Project action icons are `<span href>` inside an `<a>` — nested interactive pattern, hover-only (`opacity: 0` until hover).
- Project card `<img>` has **no alt** (`js/portfolio.js`).
- Contact social `<img>` have **no alt**.
- Commented logo `<img>` would have had no alt.
- Invalid HTML: `<button><a class="btn-primary">Download CV</a></button>`.
- Email field: `type="contact-form-email"` (invalid type), `id="email"` vs label `for="contact-form-email"`.
- Message label `for="messagecontact-form-"` vs `id="contact-form-message"`.
- File input visually hidden; click target is a `<label>` wrapping a div — workable, but no keyboard-specific instructions or `aria-describedby`.
- Custom attributes (`theme`, `hidden-left`, `hidden-bottom`, `selected`, `showing`, `for` on `<li>`) instead of `aria-*` / `hidden` / classes.
- Focus: generic `cursor-pointer` and hover scale; **no visible `:focus-visible` rules** found in CSS.
- Color: skill level and selection rely on color/position; project titles use fixed `--blue-1` with text-shadow. Contrast not measured here.
- `alert()` for form success/error — not an in-page live region.
- Motion: 300–500ms transitions, project `scale: 1.1` on hover, no `prefers-reduced-motion`.
- `overflow: hidden` on `main` can trap focus conceptually across off-screen sections (sections stay in DOM).
- Font Awesome icons generally lack `aria-hidden="true"`.
- Research numerals use CSS `translateX(-100%)` hanging outside the box — overflow/clip risk on small screens.
- Heading order: each section starts with `h1`, then `h3` (no `h2`).

---

## 12. Existing analytics or third-party integrations

| Integration                | Purpose                          | Source                                            |
| -------------------------- | -------------------------------- | ------------------------------------------------- |
| Font Awesome 6.1.1 (cdnjs) | Icons                            | `index.html`                                      |
| Google Fonts               | Rubik, Baloo 2, Signika Negative | `index.html`                                      |
| SMTP.js → Elastic Email    | Contact form mail                | `index.html` script; `js/contact.js` `Email.send` |
| GitHub Pages               | Hosting                          | implied by repo/canonical                         |

**No** Google Analytics, GTM, Plausible, Umami, Hotjar, Meta pixel, or similar in source.

SMTP.js uses a **client-side `SecureToken`** in `js/contact.js`. That token is a secret in public JS and should be **revoked/rotated**, not copied into the new site. Form `To`/`From` are both `leonardo11vergara11@gmail.com`. Subject: `Your Website Contact Form`.

---

## 13. Existing forms and external services

**One form:** `#contact-form` in `index.html`, handled by `js/contact.js`.

| Field   | Name      | Required | Notes                                 |
| ------- | --------- | -------- | ------------------------------------- |
| Name    | `name`    | yes      |                                       |
| Email   | `email`   | yes      | Wrong `type`; id/label mismatch       |
| Message | `message` | yes      | textarea, no maxlength                |
| Files   | `file`    | no       | `multiple`; hidden native input       |
| Submit  |           |          | Disabled + “Sending…” while in flight |

**Service:** SMTP.js (`Email.send`) / Elastic Email. Attachments read as Data URLs. Total size cap 25 MB. Success resets the form. Failures `console.error` + `alert`.

**Also:** mailto fallback displayed next to submit (`leovergaramarq@gmail.com`) — **different address** than the SMTP recipient.

**Not present:** newsletter, comments, auth, search, recaptcha, honeypot.

---

## 14. Existing visual / branding characteristics worth preserving

These are **brand signals**, not a mandate to clone the CSS architecture.

- **Name + role lockup:** italic/skewed (`transform: skew(-5deg)`) greeting; “Systems Engineer” / “Software Developer” emphasized in primary color.
- **Type pairing:** rounded display (Baloo 2) + geometric body (Rubik). Signika on research is a third voice — weaker brand, easy to drop or keep only for citations.
- **Dark-first:** default `theme="dark"`; near-black greys (`#232123`, `#161516`) with blue primary (`#6686c7`) and green accent (`#37b768`) on dark; cyan-dark (`#0b3c49`) primary on light.
- **Radial background** on `main` (center `color-bg-5` to `color-bg-6`).
- **Circular portrait** with a right-side linear fade overlay.
- **Horizontal rules** in section titles (`.hr-left` / `.hr-right`).
- **Project cards:** full-bleed screenshot, slight blur at rest, inset bottom shadow, title/authorship/description overlay, hover zoom and de-blur.
- **Pill CV control** (button + language select joined).
- **Theme FAB** top-right, circular, bordered.
- **LV monogram** exists (`lv.svg` / `lv_.svg`) even if unused — candidate for favicon/wordmark.
- **Theme-color / blue** identity: site is “cool blue + dark grey”, not a loud gradient brand.
- Bilingual CV as a first-class control.

Screenshots `screenshot-desktop.png` / `screenshot-mobile.png` document the last shipped look (updated 2024).

---

## 15. Content that appears outdated or potentially needs rewriting

Flagged for human decision — **not rewritten here**.

| Item                                | Why it looks stale / weak                                                                                                                                      | Source                        |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| LatinHire period `Current`          | Last site commit Dec 2024; audit date Sep 2026                                                                                                                 | `about.contents.js`           |
| Experience list completeness        | ~21 months of possible unlisted work after Apr 2024                                                                                                            | same                          |
| Home/About bios                     | Generic; duplicate each other; “desktop applications” may no longer be the emphasis                                                                            | `index.html`                  |
| “Systems Engineer” as headline      | Accurate to degree; may or may not match current professional title                                                                                            | `index.html`, meta            |
| Skill inventory + Good/Medium/Basic | Self-ratings dated; missing stacks used in projects (Next.js, Nest, etc.); includes Processing/.NET/MATLAB that may not belong on a highlight reel             | `about.contents.js`           |
| Project set                         | Many coursework/games (NotChromeDino, Fifteen Puzzle, Bungee, MessageIt, SIED) mixed with professional work (Eyeland, SIMET, Paidify) with equal visual weight | `portfolio.contents.js`       |
| Covid-era projects                  | Several 2020–22 academic pieces still on the first pages (order is array order, Eyeland first)                                                                 | same                          |
| Copy typos                          | “Machine leaning”; “Disord Music Bot”; “TailwindJS”; “Javascript” vs JavaScript; SIMET tag `AngularJS` vs skill `Angular`                                      | same                          |
| Hidden Eyeland Spanish paper        | May belong with the IEEE paper, or stay unpublished                                                                                                            | research `hide: true`         |
| Hidden “My Portfolio” card          | Will be wrong if the new site is a different stack                                                                                                             | project `hide: true`          |
| Twitter meta, no profile link       | Handle may be unused                                                                                                                                           | `index.html`                  |
| Instagram on Home                   | Confirm it is still a desired professional channel                                                                                                             | `index.html`                  |
| Tutor.com / LatinHire tools         | Tutor Manager, Tutor-this — confirm still representative                                                                                                       | projects                      |
| Chrome Web Store URL `hl=es`        | Locale baked into URL                                                                                                                                          | projects                      |
| `simet.co` and org GitHub links     | Confirm they still resolve and attribution is still OK                                                                                                         | projects                      |
| Dual Gmail addresses                | Which is public?                                                                                                                                               | `index.html` vs `contact.js`  |
| OG screenshot                       | Will be wrong after rebuild                                                                                                                                    | `assets/img/screenshot-*.png` |
| Keyword meta stuffing               | Obsolete SEO practice                                                                                                                                          | `index.html`                  |
| GPA on the public site              | Some people stop publishing GPA post-graduation                                                                                                                | education details             |

---

## 16. Duplicate or unused content / assets

**Duplicate copy**

- Home bio vs About bio (same story, two lengths).
- LinkedIn/GitHub/Instagram on Home **and** Contact (ResearchGate only on Contact).
- Education Uninorte logo reused for the Uninorte job.
- Eyeland appears as a **job**, a **project**, and a **paper**.
- Meta description repeated in OG, Twitter, Dublin Core.
- Duplicate `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />` in `index.html`.

**Unused / dead implementation**

- `js/sliders.js` (not imported).
- Commented slider CSS in `styles.css`.
- Commented logo markup (sidebar + footer).
- Commented `handleSmallMQ` body; commented medium MQ variant.
- Unused icons listed in §6.
- `screenshot-mobile.png` not used in meta.
- `package.json` / `package-lock.json` Express 4.18 + nodemon — not part of the static site.
- Signika Negative loaded globally, barely used.
- `label[for="contact-form-copy"]` CSS — **no such control** in HTML (leftover “send me a copy”?).
- Project `tags` never rendered.
- Education `progress` unused for the only (complete) entry.

**Duplicate assets conceptually**

- Font Awesome brands **and** local SVGs for LinkedIn/GitHub/Instagram.
- Two LV SVGs (`lv.svg`, `lv_.svg`).

---

## 17. Anything that may be accidentally lost during migration

High-risk because it is easy to “clean up” or because it is not obvious from the homepage:

1. **Spanish CV PDF** (only wired through About `<select>`, not Home).
2. **ResearchGate** profile (Contact-only).
3. **IEEE + ResearchGate papers**, including the **hidden** Spanish Eyeland paper.
4. **Project link triad** (website vs repo vs “project/org”) — SIMET press URL, Eyeland org, Paidify org, Chrome Web Store.
5. **Authorship labels** and **hide flags**.
6. **Skill levels and categories** (even if UX is rebuilt).
7. **GPA / Distinguished student** lines.
8. **Experience locations** (Remote vs Barranquilla).
9. **Form attachment behavior** and 25 MB cap (if a form is kept).
10. **Theme persistence** (`localStorage`).
11. **Portrait, org logos, all 27 project images, both screenshots, favicon, apple-touch logo, LV marks**.
12. **Twitter handle** (meta-only today).
13. **Exact outbound URLs** (easy to “simplify” to GitHub only).
14. **Bilingual intent** (EN site + ES CV + ES papers) — easy to ship English-only.
15. **Canonical github.io URL** vs a future custom domain.
16. **Footer authorship credit**.
17. **“More” GitHub repositories** link.
18. **mailto public address** vs SMTP private address distinction.

---

## Classification

### CONTENT TO PRESERVE

Preserve meaning and facts; presentation may change.

- Legal/professional name **Leonardo Vergara**; handle **leovergaramarq**.
- Degree, institution, dates, GPA/distinction (unless later marked revise).
- Three experience roles, employers, dates, locations, duty summaries.
- Full project catalog (titles, descriptions, authorship, the three URL slots, tags, images), including hidden records until explicitly dropped.
- Full research catalog (titles, authors, dates, language, URLs), including the hidden paper until explicitly dropped.
- Skill taxonomy (languages / web / db / mobile / devops / other) and the concrete technologies listed.
- Public email `leovergaramarq@gmail.com` as a contact channel (confirm vs the other Gmail).
- LinkedIn, GitHub, ResearchGate; Instagram if still wanted.
- Both CV PDFs as downloadable artifacts (replace files when CVs are updated, do not lose the ES file).
- Portrait and organization/project images.
- Core narrative: systems engineer / software developer; web-focused; databases and other areas; English fluency; collaborative + personal work.
- Site credit: designed and developed by Leonardo Vergara.

### CONTENT TO REVISE

- Home and About bios (dedupe, update emphasis, fix tone).
- Headline title vs current role.
- Experience end dates (`Current` on LatinHire).
- Skill list and level labels (or drop numeric/level theater).
- Project order, featured vs archive, and whether tags become visible filters.
- Typos and naming (`JavaScript`, Tailwind CSS, Discord, Angular vs AngularJS, “Machine learning”).
- SEO description/title; drop keyword stuffing; add per-page metadata.
- OG/Twitter images after the new UI exists.
- Social set (Twitter? Instagram? ResearchGate placement).
- Contact copy and which email is public.
- “My Portfolio” project entry (will describe the _new_ site or be omitted).

### CONTENT THAT APPEARS OBSOLETE

Treat as candidates to archive or delete after confirmation — not silent deletes.

- Keyword meta, Dublin Core, `X-UA-Compatible`.
- Unused nav/contact SVGs and Heroku icon.
- Dead slider module and leftover “copy to me” CSS.
- Express/nodemon tooling story.
- SMTP.js token and client-side mailer (obsolete _as an implementation_; the _need_ to be reachable is not).
- Possibly: early academic toys if a curated portfolio is preferred; hidden records if they were intentionally unpublished.
- `screenshot-*` once new captures exist.
- `theme-color: #5488f0` unless re-chosen as brand.

### FUNCTIONALITY TO PRESERVE

User-facing capabilities, not the current code.

- Reach Home / About / Portfolio / Contact (as IA, not necessarily one HTML file).
- Light/dark theme with a remembered preference.
- Download CV, including **language choice**.
- List projects with outbound links (site / source / org).
- List research with citation-like metadata and URLs.
- Contact path (email at minimum).
- External social profiles.
- Responsive layouts for phone, tablet, desktop.
- Some form of project browsing beyond a single long dump (pagination, or a better filter/search).
- Deep links to major sections/pages.
- English as the shipped UI language (Spanish CV already exists as a content slice).

### FUNCTIONALITY TO RECONSIDER

- Horizontal full-viewport section slider + swipe as the primary IA (fights SEO, a11y, history, and mobile scroll).
- Hash-only “routes”.
- Mouseover skill categories.
- Hover-only project actions.
- Client SMTP form with attachments and `alert()` UI.
- Icon-only mobile nav without names.
- Self-rated skill levels as the main About device.
- Showing 26 projects at equal weight with 4-per-page numbered pagination.
- Mixing Font Awesome CDN with local SVGs.
- Defaulting dark without `prefers-color-scheme` (or vs system theme).
- Commented logo as a future nav brand.
- Nested button/link CV control.
- Opening every project in `target="_blank"` as the only detail view (no in-site project page).

### IMPLEMENTATION DETAILS THAT SHOULD NOT BE CARRIED FORWARD

- Vanilla `innerHTML` string templates and custom-attribute state machines.
- `js/sliders.js` and unused Express stack.
- SMTP.js + public Elastic Email token.
- Invalid form `type`/`for`/`id` and `<button><a>`.
- `body[theme]` + `[hidden-left]` instead of classes/`hidden`/ARIA.
- `window.navigation` `navigate` hack as the router.
- `100vh` locked horizontal carousel.
- Font Awesome 6.1.1 CDN as the only icon system.
- Meta keywords / Dublin Core / IE compat as SEO “completeness”.
- Single `index.html` as both app shell and CMS.
- Building project cards with non-anchor `href` spans and `window.open`.
- Alert-based UX.
- Un-self-hosted fonts with duplicate preconnects (self-host or use a single clean loader).
- Prettier-only tooling with no tests, no TS, no content schema.

---

## Assumptions and ambiguities

Do not silently resolve these in implementation.

1. **New stack is not in this repo yet.** The migration inventory below assumes a content-first, multi-page, statically rendered site with typed collections (the rebuild brief points at Astro + MDX collections, EN/ES routing). If that stack changes, paths change; the _content types_ should not.
2. **LatinHire “Current”** is unverified as of 2026-09-08.
3. **Which email is public?** UI vs SMTP disagree.
4. **Twitter/X:** handle in meta only — active or leftover?
5. **Phone:** `phone.svg` unused; no number on site. Do not invent one.
6. **Instagram** on a professional home page: keep, demote, or drop?
7. **GPA** on a public About page: keep?
8. **Portfolio curation:** migrate all 26 visible + 1 hidden, or feature a subset and archive the rest?
9. **Hidden research paper:** unpublished on purpose, or an oversight?
10. **Project tags:** intended for UI filters that were never built?
11. **SIMET / org repos / live demos:** link rot not verified live in this audit.
12. **CV PDFs vs HTML:** PDFs may contain jobs, skills, or contact data not on the site. They were not text-extracted here.
13. **i18n:** UI is English; CV and most papers are Spanish. Rebuild brief asks for EN+ES architecture. **Spanish UI copy does not exist** in the legacy site except CV filename/select labels `en`/`es`.
14. **Domain:** canonical is `leovergaramarq.github.io`. Custom domain unknown.
15. **Logo:** unused LV SVG vs `logo.png` apple icon — which is the mark?
16. **“Systems Engineer” vs “Software Developer” vs “Full-Stack”** — preferred public title?
17. **Contact form in v2:** replace with mailto, a server/form service, or omit attachments?
18. **Theme default:** keep dark-first or follow system?
19. **Authorship vocabulary** (Developer vs Author vs Contributor) is inconsistent; may need a controlled list.
20. **package.json repository URL** is `leovergaramarq/leovergaramarq.git`, not `leovergaramarq.github.io` — naming mix-up only, or a different repo story?
21. **README preview image** lives on GitHub user-content, not in `assets/` — do not assume it migrates with the tree.
22. This audit did **not** run the live site, measure contrast, or click every outbound URL.

---

## Recommended migration inventory

Destination paths assume a content-first Astro-style tree (collections + localized pages). The v2 repo is empty; treat paths as the recommended _home_ for each fact, not as files that exist today.

English is the default locale (`en`). Spanish (`es`) should have collection slots even when only CVs and papers currently have Spanish substance.

### Site chrome and identity

| Legacy                                 | Preserve as                 | Recommended home                                                                         |
| -------------------------------------- | --------------------------- | ---------------------------------------------------------------------------------------- |
| Name, titles, default description      | Site config + i18n strings  | `src/content/site/identity.{en,es}.yml` (or `src/i18n/{en,es}.ts` + `src/content/site/`) |
| Nav labels                             | UI strings                  | `src/i18n/{en,es}.ts`                                                                    |
| Footer credit                          | UI strings                  | same                                                                                     |
| Canonical host                         | Env/site config             | `src/config/site.ts`                                                                     |
| `lang`, hreflang, OG defaults          | SEO component               | `src/layouts/BaseLayout.astro` + per-page frontmatter                                    |
| Favicon / apple icon / LV SVG          | Brand assets                | `public/favicon.ico`, `src/assets/brand/`                                                |
| `theme-color`                          | Design tokens (revisit hex) | design tokens, not copied `#5488f0` blindly                                              |
| Twitter handle                         | Optional social entry       | `src/content/site/socials.yml` — confirm before rendering                                |
| Dublin Core, keywords, X-UA-Compatible | Drop                        | —                                                                                        |

### Home

| Legacy                              | Recommended home                                             |
| ----------------------------------- | ------------------------------------------------------------ |
| Greeting, name, role line, home bio | `src/content/pages/home.{en,es}.md` (or MDX)                 |
| Portrait `pic_320.png`              | `src/assets/images/portrait.*` (plus responsive derivatives) |
| Home socials + CV shortcut          | page consumes `socials.yml` + `cv` assets                    |
| Route                               | `src/pages/[locale]/index.astro` (not `/#home`)              |

### About

| Legacy                   | Recommended home                                                                                   |
| ------------------------ | -------------------------------------------------------------------------------------------------- |
| About paragraph          | `src/content/pages/about.{en,es}.md`                                                               |
| Education entry          | `src/content/education/uninorte.{en,es}.md` (frontmatter: degree, org, period, details, logo)      |
| Experience ×3            | `src/content/experience/{latinhire,uninorte-it,eyeland}.{en,es}.md`                                |
| Skill categories + items | `src/content/skills/*.yml` or one `skills.{en,es}.yml` (id, category, label, level optional, icon) |
| Org logos                | `src/assets/images/org/`                                                                           |
| Skill SVGs               | `src/assets/icons/skills/` (only those still referenced)                                           |
| Route                    | `src/pages/[locale]/about.astro`                                                                   |

### CVs

| Legacy                       | Recommended home                                              |
| ---------------------------- | ------------------------------------------------------------- |
| `CV_Leonardo_Vergara_EN.pdf` | `public/cv/leonardo-vergara.en.pdf`                           |
| `CV_Leonardo_Vergara_ES.pdf` | `public/cv/leonardo-vergara.es.pdf`                           |
| Language switcher            | About (and optionally Home) using locale + explicit file URLs |

### Projects

| Legacy                    | Recommended home                                                                                                                                                                                |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Each object in `projects` | `src/content/projects/{slug}/{en,es}.mdx`                                                                                                                                                       |
| Frontmatter to carry      | `title`, `description`, `authorship`, `tags`, `repoUrl`, `websiteUrl`, `projectUrl`, `draft` (from `hide`), `image`, optional `featured` / `year` (year **not** in legacy data — do not invent) |
| Images                    | `src/assets/images/projects/{slug}.*`                                                                                                                                                           |
| Index                     | `src/pages/[locale]/projects/index.astro`                                                                                                                                                       |
| Optional detail           | `src/pages/[locale]/projects/[slug].astro` — **new**; legacy had no detail page. Body can start as the one-line description until expanded.                                                     |
| “More” GitHub link        | site config `githubReposUrl`                                                                                                                                                                    |
| Hidden “My Portfolio”     | draft entry or replace with a v2 case study later                                                                                                                                               |

### Research

| Legacy                       | Recommended home                                                                                                                                                                                                                                                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Each paper                   | `src/content/research/{slug}.{en,es}.md`                                                                                                                                                                                                                                                                                                   |
| Frontmatter                  | `title`, `authors[]`, `date`, `lang`, `url`, `draft`                                                                                                                                                                                                                                                                                       |
| Hidden Spanish Eyeland paper | `draft: true` until decided                                                                                                                                                                                                                                                                                                                |
| Index                        | `src/pages/[locale]/research/index.astro` **or** a section on `/projects` / `/about`. Legacy nested research under Portfolio; splitting is an IA choice (see ambiguity: keep combined Portfolio vs two sections). Default recommendation: **Portfolio page with Projects + Research**, plus optional future `/research` if the list grows. |

### Contact

| Legacy                                     | Recommended home                                                                                                                                 |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Headings, field labels, success/error copy | `src/i18n/{en,es}.ts` + `src/content/pages/contact.{en,es}.md`                                                                                   |
| Public email, socials                      | `src/content/site/socials.yml` / `identity`                                                                                                      |
| Form                                       | **Do not** port SMTP.js. If a form remains: a dedicated provider or mailto; never a browser email token. Attachments are optional product scope. |
| Route                                      | `src/pages/[locale]/contact.astro`                                                                                                               |

### Theme, nav, motion

| Legacy                      | Recommended home                                                                                         |
| --------------------------- | -------------------------------------------------------------------------------------------------------- |
| Dark/light + `localStorage` | small client island or CSS + `color-scheme`; respect `prefers-color-scheme` (decision: assumption 18)    |
| Sidebar / bottom nav        | accessible `<nav>` in `src/components/navigation/` — real links to real routes, not `margin-left` slides |
| Swipe between pages         | drop as primary nav; optional enhancement only if it does not break scroll                               |
| Skill mouseover             | click/keyboard tabs or a simple responsive grid of all skills                                            |
| Project pagination          | replace with filter-by-tag + responsive grid, or paginate with URL `?page=` if still needed              |

### SEO / social images

| Legacy                            | Recommended home                                     |
| --------------------------------- | ---------------------------------------------------- |
| `screenshot-desktop.png`          | regenerate after UI exists → `public/og/default.png` |
| `screenshot-mobile.png`           | optional; not currently used                         |
| Per-page titles/descriptions      | frontmatter on each page/collection entry            |
| JSON-LD Person + alumniOf + works | generate from identity + education + projects        |
| `robots.txt` / sitemap            | generate (legacy lacked them)                        |

### Assets to copy vs leave behind

**Copy into v2 (after review):** portrait, org logos, project PNGs, both PDFs, favicon, `logo.png`, LV SVGs that will be used, skill SVGs still in the skills list, social SVGs if not replaced by a sprite.

**Leave behind unless a reason appears:** unused nav SVGs, `heroku.svg`, `lv_.svg` if redundant, `js/*`, `css/styles.css` as a runtime dependency (tokens may be _referenced_, not copied as a global sheet), `package.json` Express stack, SMTP token, Font Awesome as a hard dependency.

### Mapping of legacy “routes” to new routes

| Legacy          | Recommended                                       |
| --------------- | ------------------------------------------------- |
| `/` or `/#home` | `/en/` (and `/es/` when populated)                |
| `/#about`       | `/en/about`                                       |
| `/#portfolio`   | `/en/projects` (research included or linked)      |
| `/#contact`     | `/en/contact`                                     |
| PDF URLs        | `/cv/leonardo-vergara.en.pdf` etc.                |
| Project hashes  | none → `/en/projects/[slug]` if detail pages ship |

Keep temporary redirects from `/#about` (and friends) only if the github.io URL must not break old shares; hash fragments are not sent to the server, so **in-page JS on `/` would still be required** for old links. Prefer documenting the break or serving a tiny `/` redirect page that reads `location.hash`.

---

## Legacy file index (quick reference)

| Path                                | Role                                                        |
| ----------------------------------- | ----------------------------------------------------------- |
| `index.html`                        | Shell, Home/About/Portfolio/Contact markup, SEO, CDNs, form |
| `css/styles.css`                    | All visual design, themes, breakpoints                      |
| `js/index.js`                       | Boot                                                        |
| `js/navMenu.js`                     | Hash + horizontal navigation                                |
| `js/mediaQueries.js`                | Breakpoint DOM moves, swipe, aside dismiss                  |
| `js/theme.js`                       | Theme toggle + localStorage                                 |
| `js/about.js`                       | Render education/experience/skills; CV select               |
| `js/portfolio.js`                   | Render projects/research; pagination                        |
| `js/contact.js`                     | SMTP form + files                                           |
| `js/utils.js`                       | Hash helpers, `hasAncestor`                                 |
| `js/sliders.js`                     | Dead                                                        |
| `js/contents/about.contents.js`     | Education, experience, skills                               |
| `js/contents/portfolio.contents.js` | Projects, research                                          |
| `assets/img/**`                     | Photos, logos, screenshots, favicon                         |
| `assets/icons/**`                   | Skill/social/unused SVGs                                    |
| `assets/pdf/**`                     | CVs                                                         |
| `README.md`                         | Title + live URL + remote preview image                     |
| `package.json` / lock               | Unused Express/nodemon                                      |
| `.prettierrc.json`                  | Format only                                                 |

---

## Stop condition for this task

This audit is the input to architecture and implementation planning. No application source was modified; no dependencies were installed; the replacement site was not designed or built here.
