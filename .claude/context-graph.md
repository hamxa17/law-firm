# Context graph — Rajaul & Lawyers website (`law-firm`)

Map of the repo (branch `main`, remote `github.com/hamxa17/law-firm`). Base commit `a553d5a`; updated 2026-11-14 when the in-page sections became separate pages, 2026-11-30 when the client content pack filled most placeholders (real contacts, team and theme kept), 2026-12-01 when the Markdown blog, member portraits and the contact map embed were added, and 2026-12-02 for the phone pass (solid header, phone CSS block).
Use this file instead of re-reading the whole folder. **Update it in the same change whenever files, routes, sections, content or motion hooks change.**

## 1. What this is

- A multi-page marketing site for **Rajaul & Lawyers** (Advocates & Tax Consultants, Kakrail, Dhaka).
- **Routes** (all statically prerendered): `/`, `/about`, `/practice-areas`, `/lawyers`, `/blog`, `/blog/[slug]` (one per Markdown file, `dynamicParams = false`), `/careers`, `/contact`.
- **Stack**:
  - Next.js 15.5 (App Router), React 19.3 and TypeScript, with **plain CSS** (no Tailwind).
  - GSAP 3.15 (ScrollTrigger, SplitText) and Lenis 1.3 for motion.
  - Vanta fog on three 0.134 for the WebGL background.
  - Fonts are self-hosted through `@fontsource` (Bodoni Moda, Cormorant Garamond, Inter).
  - Blog: `gray-matter` 4 (front matter) and `marked` 15 (Markdown → HTML), both build-time only.
- **Scripts**: `dev`, `build`, `start`. There's no lint script or ESLint config (`next build` still runs its type check).
- **Brand**: navy, royal and champagne (see §6).

## 2. File graph

```mermaid
flowchart LR
  subgraph app
    layout[app/layout.tsx<br/>Header + Footer + WhatsAppFloat, metadata template]
    home[app/page.tsx<br/>landing]
    about[app/about/page.tsx]
    practice[app/practice-areas/page.tsx]
    lawyers[app/lawyers/page.tsx]
    careers[app/careers/page.tsx]
    blogi[app/blog/page.tsx]
    blogp["app/blog/[slug]/page.tsx"]
    contactp[app/contact/page.tsx]
    css[app/globals.css]
  end
  subgraph components
    header[Header 'use client'<br/>usePathname active link, mobile menu]
    footer[Footer]
    wa[WhatsAppFloat]
    brand[Brand<br/>Mark, Amp, LogoLockup, HeaderLogo, StackedLogo]
    pre[Preloader — home only]
    motion[Motion 'use client' — one per page]
    hero[PageHero — inner pages]
    cta[CtaBand]
    what[WhatWeDo]
    steps[Steps]
    member[MemberCard]
    portrait[Portrait<br/>photo or /team/placeholder.svg]
    postcard[PostCard]
    ph[Placeholder: Ph, PhImage]
    icons[Icons]
  end
  site[lib/site.ts<br/>ALL content, routes, link builders]
  mot[lib/motion.ts<br/>Lenis + GSAP + Vanta]
  blog[lib/blog.ts<br/>reads content/blog/*.md, checks public/blog/slug/]

  layout --> header & footer & wa
  home --> pre & motion & what & steps & cta & member
  about --> motion & hero & what & cta & ph & portrait
  practice --> motion & hero & cta
  lawyers --> motion & hero & cta & member & portrait & ph
  careers --> motion & hero & steps & cta & ph
  contactp --> motion & hero
  blogi & blogp --> motion & hero & postcard & cta & blog
  member --> portrait
  blog --> site
  motion --> mot
  header & footer & home & about & practice & lawyers & careers & contactp & cta & what --> site
  mot -. queries DOM hooks .-> home & about
```

| File | Role / key facts |
|---|---|
| `app/layout.tsx` | Renders `Header`, `{children}`, `Footer` and `WhatsAppFloat`. Metadata `title.template = "%s · Rajaul & Lawyers"`. Icon is `/brand/mark.png`. `viewport` export: device width, `themeColor` `#031a2e` (phone toolbar matches the header). |
| `app/page.tsx` | Landing: Preloader, Motion, then Hero → marquee → `WhatWeDo id="about"` → Why → Areas `#practice` → Stats → How (`Steps`) → Team `#team` (4 `MemberCard`s) → `CtaBand id="contact"`. Its links now go to the routes. |
| `app/about/page.tsx` | PageHero (fact list: Established 2016) → Vision & Mission → `WhatWeDo` → "Our Standards" (6 `values`, two rows) → Our Story (`ol.timeline` from `firm.history`, placeholder image) → Founder feature (placeholder bio) → `CtaBand`. |
| `app/practice-areas/page.tsx` | PageHero → cream **index** of all 15 (links `#slug`) → one `article.practice#slug` per area: number, title, summary, description and services list, a "Discuss a matter" WhatsApp link with prefilled text → `CtaBand`. |
| `app/lawyers/page.tsx` | PageHero → Founder feature (`Portrait`) → team grid (3 columns) of the 3 other named members only; the unnamed slots were removed 2026-12-01 → `CtaBand`. |
| `app/careers/page.tsx` | PageHero (`careersIntro`) → "Life at the firm" (3 `careerPerks`) → Openings (3 `openings`, optional `duties` list, CV note to the real email/WhatsApp; empty state if the list is emptied) → "How we hire" (`Steps` with `hiringSteps`, 5 items) → `CtaBand` with custom copy. |
| `app/contact/page.tsx` | PageHero → 5 contact cards (Visit / Call / WhatsApp / Email / Office hours from `contact.hours`) → Find us (`figure.map-frame` Google Maps iframe from `mapEmbed`, pinned on Green City Regency, plus the place link) → Direct lines (founder, plus a placeholder row) → FAQ (`faqs`, `details.faq__item`). **No CtaBand**, so Vanta doesn't run here. |
| `app/blog/page.tsx` | PageHero (fact list: article count, areas, latest date) → newest post as `PostCard feature` → "More articles" `.post-grid` → `CtaBand` with custom copy. Empty state when there are no posts. |
| `app/blog/[slug]/page.tsx` | `generateStaticParams` + `generateMetadata` (OG article). PageHero `variant="article"` with `trail` Blog → cover (`.post__cover.reveal-img`) → `.post__grid`: Markdown HTML in `.post__body` (demo note if `demo`, disclaimer) and sticky `.post__aside` (author, Downloads `.attachments`, practice-area link, WhatsApp) → "Keep reading" (same-area first, max 3) → `CtaBand`. |
| `components/Header.tsx` | Solid `--navy-deep` bar at all times; `is-scrolled` after 40px only shrinks it (90→72px desktop, 72→64px ≤860) and adds a shadow; `is-active` and `aria-current` come from `usePathname`; next/link everywhere. Phone menu (≤1100px) is a full-screen panel with numbered links; while open it sets `html.menu-open` (locks scroll, hides `.wa-float`) and `data-lenis-prevent`, and closes on Esc or route change. |
| `components/Footer.tsx` | Extracted from the old page; route links; practice links go to `/practice-areas#slug`. |
| `components/PageHero.tsx` | Props `crumb`, `trail?` (parent crumbs), `variant?: "article"` (smaller title), `eyebrow`, `title: string[]`, `intro?`, `aside?`. The title has `data-split`; the intro has `data-reveal`. |
| `components/CtaBand.tsx` | Props `eyebrow` (default `firm.tagline`), `title[]`, `text`, `showContactLink`, `id`. Contains `.cta__vanta`. |
| `components/Placeholder.tsx` | `<Ph value>` renders `ph(...)` values as a dashed `.ph-text` note; `<PhImage label ratio initials tone>` is a hatched image stand-in. |
| `components/Steps.tsx` | `<ol class="steps" style="--steps:N">`; the column count follows N. |
| `components/MemberCard.tsx` | `MemberCard`: `Portrait` + name, role, quals. (`MemberSlot` was removed.) |
| `components/Portrait.tsx` | `.portrait.reveal-img` with `member.photo` or `PORTRAIT_PLACEHOLDER` (neutral silhouette, "Photo to be supplied" caption). Used by MemberCard and both founder features (About, Lawyers). |
| `components/PostCard.tsx` | Blog card (`data-reveal`, cover in `.reveal-img`); `feature` prop = wide lead card. |
| `components/WhatsAppFloat.tsx` | Pill with `.wa-float__label` text + icon; at ≤520px the label is visually hidden and it becomes a 54px icon circle (still has `aria-label`). |
| `components/WhatWeDo.tsx`, `Brand.tsx`, `Icons.tsx`, `Preloader.tsx`, `Motion.tsx` | As named. `HeaderLogo` uses next/link. |
| `lib/site.ts` | **Single source of content** (§5). |
| `lib/motion.ts` | **All animation** (§4). |
| `lib/blog.ts` | **Server-only blog loader** (§5b). |
| `content/blog/*.md` | Articles (4 demo posts, `demo: true`). `content/blog/README.md` is the authoring guide and is skipped by the loader. |
| `public/blog/<slug>/` | Per-article files: inline images and downloads (demo: an SVG figure and 2 generated PDFs). |
| `public/team/placeholder.svg` | Portrait placeholder; real photos go in `public/team/` and `team[].photo`. |
| `public/brand/mark.png` | The monogram, used as a CSS mask. |

## 3. Navigation & links

- **Nav** (`navLeft` / `navRight` in `lib/site.ts`, built from the `routes` constant): Home `/` · About Us `/about` · Practice Areas `/practice-areas` | Lawyers `/lawyers` · Blog `/blog` · Careers `/careers` · Contact Us `/contact`. Seven links: between 1101px and 1280px the nav gap and letter-spacing tighten so they fit without wrapping.
- **Landing → pages**:
  - "Our Practice" → `/practice-areas`
  - "About the Firm" → `/about`
  - Area cards → `/practice-areas#<slug>`
  - "All 15 Areas" → `/practice-areas`
  - "Meet the Team" → `/lawyers`
  - CTA "Contact Us" → `/contact`
- **In-page anchors on the landing page**: `#about` (What we do), `#practice`, `#team`, `#contact`. The hero "Scroll" button links to `#about`.
- **Link builders** (never hand-write these URLs):
  - `waLink(message?)`: wa.me with prefilled text.
  - `mailLink(subject?)`
  - `areaHref(slug)`
  - `areaNumber(slug)`
  - Post URLs come from `post.href` (`/blog/<slug>`).

## 4. Motion (`lib/motion.ts`) ↔ markup hooks

`<Motion />` is rendered **inside each page**, so `initMotion()` runs on every navigation. The cleanup reverts the GSAP context, destroys Lenis and removes `header.is-hidden`. Header, footer and the WhatsApp button live in the layout and persist between pages. Every step is guarded, so missing elements are skipped.

| Hook | Behaviour |
|---|---|
| `.preloader*` (home only) | 1. Logo flies into the header (FLIP); Lenis stays locked until it finishes. |
| `.hero` present → hero timeline; absent → page intro | 2. Home: title, word chars (`.hero__word` is split `words,chars` so it wraps only at the space on phones), image curtain and parallax. Inner pages: start Lenis, fade in `.nav li`, `.page-hero .crumbs/.eyebrow` and `.wa-float`. |
| `.site-header` → `.is-hidden` | 3. Hides on scroll down past 420px and returns on scroll up. |
| `.marquee__track` | 4. Velocity-driven marquee (home only). |
| `[data-split]` | 5. Line-mask reveal; this is how inner-page titles animate. |
| `[data-blur]` | 6. Word blur-in (quote). |
| `[data-reveal]` | 7. Batched fade-up. |
| `.reveal-img`, `[data-parallax]` | 8. Curtain and parallax. The curtain scales the first `img, span` inside, so `.map-frame`'s pin is an `<i>`. Used by portraits, post covers and the map frame too. |
| `[data-count]`, `.stat__star` | 9. Count-up (home). |
| each `.steps` (`.steps__line`, `.steps__icon`) | 10. Line draw and icon pop, per list. |
| `.footer__word` | 11. Wordmark chars rise. |
| `[data-magnetic]` | 12. Magnetic hover. |
| `.cta__vanta` | 13. Vanta fog while `.cta` is near view. |
| `a[href^="#"]` | Lenis `scrollTo` with offset −96. Cross-page hash links rely on Next scroll and `.practice { scroll-margin-top: 96px }`. |

Under reduced motion the preloader is removed and nothing animates. **Renaming a hook class or attribute silently breaks its animation.**

## 5. Content model (`lib/site.ts`)

| Export | What it holds |
|---|---|
| `ph(text)` / `isPh` / `Placeholder` | Placeholder marker for copy waiting on the client. Every pending item is grep-able as `ph(` here and `ph-text` in JSX. |
| `images` | 8 Unsplash URLs. `hero` is the library-stacks photo (same as `ctaLibrary`); the content pack says no Lady Justice imagery. |
| `routes`, `navLeft`, `navRight` | Routes and nav. |
| `contact` | Phone, `phoneHref`, `whatsapp` base, email, `addressLines`, `map` (Google Maps place link with `query_place_id`), `geo` (23.738059, 90.4098305, checked on Google Maps 2026-12-01), `hours` (3 lines). Real contact details — never replace with the content pack's fictional ones. |
| `mapEmbed` | Keyless `maps.google.com/maps?q=lat,lng&z=17&output=embed` URL built from `contact.geo`. |
| `firm` | Name, descriptor, `heroTagline` ("Clarity in Law. Confidence in Action."), `tagline` (closing, used as CTA eyebrow), intro, vision, mission, quote, reputation, `founded` (2016), `history` (6 `{year, text}` milestones). |
| `values` | 6 "standards" for About (Integrity … Accountability). |
| `practiceAreas: PracticeArea[]` | 15 × `{slug, title, summary, description, services[], featured?}` from the content pack; 6 featured (Corporate, Banking, Taxation & VAT, Land & Property, Litigation, Family). `featuredAreas` is derived from them (with `n`, `body`). |
| `competencies` | 3. |
| `steps` | Home process, 5 steps (Understand → Assess → Strategize → Act → Support). |
| `TEAM_SIZE = 11`, `team: Member[]` | Only 4 members are listed (`founder` flag on Md. Rajaul Islam); `founderBio` is a placeholder. `Member.photo?` points at `/team/<file>`; `PORTRAIT_PLACEHOLDER` is the fallback. `TEAM_SIZE` is still used in copy and stats. |
| `stats` | Derived from the counts above, except "07 Advocates at the Bar", which is hard-coded. |
| `careersIntro`, `openings` | Intro line; 3 roles (Associate Advocate, Legal Research Associate, Legal Intern). |
| `careerPerks` | Meaningful Work, Professional Growth, Collaborative Environment. |
| `hiringSteps` | 5 steps (Application → Review → Interview → Assessment → Offer). |
| `faqs` | 5 `{q, a}` for the Contact page. |

### 5b. Blog (`lib/blog.ts`)

- `getPosts()` reads `content/blog/*.md` (not README), newest first; `draft: true` is dev-only. Cached in production. `getPost(slug)`.
- Front matter: `title`, `excerpt`, `date`, `author` (required); `area` (practice-area slug, validated), `cover` + `coverAlt`, `attachments: [{file, label}]`, `draft`, `demo`.
- Relative file names (front matter and Markdown links/images) resolve to `/blog/<slug>/<file>` and **must exist in `public/`, or the build throws** naming the file. URLs and `/…` paths pass through.
- Markdown renderer: external links get `target="_blank"`; `![alt](file "caption")` adds `span.post__caption`. Attachment sizes come from `fs.statSync`.
- `Post` adds `href`, `dateLabel` (en-GB), `authorRole` (when the author is in `team`), `readMinutes` (200 wpm, rounded up) and `html`.

Contact facts: +880 1917-506510 (also WhatsApp) · advrajaul@outlook.com · Green City Regency, 2nd Floor, 26-27 Kakrail, Dhaka-1000.

## 6. Design tokens & CSS map (`app/globals.css`)

**Tokens** (`:root`):

| Token | Value |
|---|---|
| `--navy` | `#05253f` |
| `--navy-deep` | `#031a2e` |
| `--royal` / `--royal-hi` | `#0b3760` / `#12497d` |
| `--steel` | `#375e7d` |
| `--ink` | `#060c14` |
| `--cream` / `--paper` | `#f3eee6` / `#f5efe6` |
| `--champagne` | `#f0dab8` |
| `--f-display` / `--f-serif` / `--f-sans` | Bodoni Moda / Cormorant Garamond / Inter |
| `--pad` | `clamp(20px, 3.2vw, 40px)` |

**CSS map, in file order**:
1. type primitives (`.eyebrow`, `.display`, `.label`, `.body`, `.numeral`)
2. buttons (`.btn--solid`, `--ghost`, `--outline-dark`)
3. logo, header, hero, marquee
4. sections (`.section--cream` / `--ink`)
5. landing blocks (what, why, areas, stats, how, team, cta, footer, wa-float)
6. **INNER PAGES** block:
   - `.ph-text`, `.ph-img`, `.page-hero`, `.crumbs`, `.fact-list`
   - `.split`, `.prose`, `.value-grid`, `.feature*`
   - `.index-list`, `.practice*`, `.team-grid`, `.member--slot`
   - `.openings`, `.empty-state`, `.contact-grid`, `.contact-card`, `.directory`
   - content-pack additions: `.timeline`, `.opening__duties`, `.openings__cv`, `.faq*`, 6-item `.value-grid` rows
   - its own 1100 / 860 media queries
   - **BLOG + contact map** block: `.section--paper`, `.link-arrow--dark`, `.page-hero--article`, `.post-card*`, `.post-grid`, `.post*` (cover, grid, body typography, aside, disclaimer), `.attachments*`, `.map-frame*`; its own 1100 / 860 / 520 queries
   - `.portrait` (shared portrait frame) sits in the landing "team" block
7. responsive (1100px, 860px), then the **phones** block (≤860 / ≤520 / ≤400): 72px header and 44px menu button, wrapping `.hero__word`, compact `.area` cards, 16:9 `.comp__img`, smaller `.display` / `.page-hero__title`, full-width buttons in `.btn-row`, 300px founder portrait, bigger footer link hit areas, `.footer__bottom` padding so the WhatsApp button never covers the credits, icon-only `.wa-float`; ≤400 shrinks the header logo (the mark's inline size needs `!important`) so the menu button stays on-screen at 320px
8. MOTION states (`.motion-ready`, preloader, curtains, button sweep, Vanta)

## 7. Known gaps

- **Layout bugs (shared header and footer, so they appear on every page)**:
  - ~~375px / 768px overflow~~ fixed 2026-11-30: the footer wordmark was wider than the screen, which stretched the page and pushed the Menu button off-screen. `.footer__word` is now `8.4vw` at ≤860px.
  - ~~320px: Menu button half off-screen, "STANDARDS" heading wider than the screen~~ fixed 2026-12-02 (phones block).
  - **Desktop**: the floating WhatsApp button covers the footer credit (fixed on ≤860 only).
  - All 8 routes audited 2026-12-02 at 320, 375, 768 and 1440: no horizontal overflow, no clipped text.
- **Content placeholders** (grep `ph(` and `ph-text`):
  - founder bio
  - all 4 portraits (placeholder silhouette until `team[].photo` is set); the other 7 members aren't listed at all
  - 4 demo blog posts (`demo: true`, flagged on the page) to replace or delete before launch
  - directions / nearby landmark text, other lawyers' direct lines
  - testimonials: not added (the content pack's drafts are fictional)
- **Media**:
  - Unsplash stand-ins as raw `<img>`.
  - Only the monogram mask exists; there are no full logo files.
  - The favicon is the mask PNG.
- **Missing**:
  - custom 404, sitemap, robots, OG image, `metadataBase` (needed before blog posts with local covers get absolute OG image URLs)
  - lint setup
  - the "07 Advocates at the Bar" stat isn't derived from data
