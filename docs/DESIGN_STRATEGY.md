# MBK Design Strategy — research, art direction and build plan

**Status:** a strategy proposal for review. Nothing in it has been built yet.
**Researched:** 9 December 2026
**Scope:** the public website, which is the Astro build on Vercel. Studio OS, `/api/studio/*`, Supabase and the DNS setup are out of scope and stay as they are.

---

## 0. Summary

The six reference studios split into two groups.

- **Immersive spectacles** (Active Theory, Resn, Immersive Garden): the site is itself the demo reel.
- **Editorial systems** (Locomotive, Hello Monday, Uncommon): the site is a clear, beautifully typeset catalogue of the studio's work.

MBK sells to established manufacturers, FMCG, textile and retail businesses. These buyers decide on trust, clarity and relevance, not on WebGL. So MBK should be built on the **editorial-system** model. It should add **one signature layer of immersion** that comes from MBK's own craft (packaging and print), not borrowed spectacle.

The proposed art direction is **"From press sheet to screen"**. The site's visual language comes from the print production world MBK knows best:

- registration marks
- crop marks
- dielines
- colour bars
- plates coming into register

This language is used with restraint, on a clean modern editorial layout. It is ownable and specific to MBK; no reference site does it.

---

## 1. How the research was done

| Site | How it was studied | Notes |
|---|---|---|
| locomotive.ca | Real browser at 1440px and 390px: home, Work index, Agency page, Scout Motors case study | Vimeo was blocked, so videos show as black boxes |
| immersive-g.com | Real browser: home, Projects, case study, Studio | Inner pages stayed on the WebGL preloader in the test browser |
| activetheory.net | Real browser | Showed only its fallback screen, "Your browser is not supported" (software WebGL) |
| hellomonday.com | Real browser: home, Work, Services | Contentful video host was blocked |
| resn.co.nz | Real browser at both sizes | Full WebGL experience rendered |
| uncommonstudio.com.au | Now redirects to uncommondesign.group, which the session's network does not allow | Studied through its developer's published build notes (hontran.dev) and the award listings |

All the numbers below were measured in the test browser.

---

## 2. Reference analysis

### 2.1 Measured comparison

| | Locomotive | Hello Monday | Immersive Garden | Resn | Active Theory | Uncommon* |
|---|---|---|---|---|---|---|
| Model | Editorial system | Editorial + playful | Immersive gallery | Immersive toy | Immersive world | Editorial + motion |
| Primary nav items | 4 + "Let's talk" | 5 | 1 ("Menu") | 1 (hamburger) | none visible | — |
| Font families | 2 (Helvetica Now + custom condensed serif) | 2 (NB International + Clarendon) | 2 (PS Times + Helvetica) | 1 (Fort) | 1 | — |
| Distinct text sizes on home | **4** (15 / 26 / 70 / 110px) | 8 | 4 | 2 | — | — |
| Home height (desktop / mobile) | 6,600 / 5,300px | 2,900 / 2,500px | one screen (virtual scroll) | one screen | one screen | — |
| Page weight (first load) | ~4 MB | ~0.3 MB | ~16.7 MB | ~27.5 MB | ~0.6 MB, then gated | — |
| `prefers-reduced-motion` CSS | Yes | No | No | No | No | Yes (via GSAP matchMedia) |
| Text in the DOM, readable without JS/WebGL | Yes | Yes | Partly | No | No | Yes |
| Skip link | No | No | No | No | No | — |
| Tech | Charcoal CMS, Locomotive Scroll / Lenis | Lenis, Contentful | Nuxt, Lenis, WebGL | Three.js | Custom WebGL | Next.js, GSAP, Strapi |

\* Uncommon's data comes from its developer's published build notes, not from a live crawl.

### 2.2 What each site does well, and why

**Locomotive: the typographic catalogue**
- The type system is extremely disciplined: two families and only four sizes on the home page. The hierarchy comes from scale jumps (26 → 70 → 110px), not from weights or colours. This is the biggest single reason it reads as premium.
- The work is presented as **type, not thumbnails**.
  - On the home page, project names are huge set lines, and an image appears inline only on hover.
  - The Work index is a sortable **table of 47 projects**: name, industry, city. It is scannable, honest and confident.
- The case study template is fixed and factual:
  - title at 110px
  - a meta row with year, industry and city
  - categories and a live website link
  - About, Awards (3), Credits
  - "Next project ↓", which turns scrolling into an endless chain of case studies
- The navigation never changes: four words plus "Let's talk" pinned top right. The call to action is always one click away.
- Proof is stated plainly: "Seven Years Running", "Awards & Recognitions (287)", and a team table with the year each person joined.
- **Lesson for MBK:** a strict type scale, a work index you can scan, a fixed case study anatomy with a "next project" chain, and a permanent "Start a project".

**Hello Monday: the human, conversational studio**
- The home page is very short (2,900px). It has:
  - a rotating word ("We make digital (and magical)… *Branding*")
  - a single positioning block ("A booster rocket for digital product teams")
  - contact
- **Contact is routed by intent**, as four questions with a dedicated inbox each:
  - Want to collaborate?
  - Want to say hi?
  - Want to join us?
  - Want to learn?

  This qualifies leads with no form friction.
- The Services page has one illustration, one heading, one short paragraph and one "view work" link per capability. The award counts appear as a calm number table.
- Personality shows in small details: a "5 days until Monday" counter, and a character illustration.
- **Lesson for MBK:** intent-routed contact (new project / quick question / packaging brief / careers), one small human signature detail, and capabilities that link straight to filtered work.

**Immersive Garden: art direction as restraint**
- The whole brand runs on **two colours** (#000 and #c2c2c2). Monochrome bas-relief 3D, a classic serif and huge negative space make it feel like a museum.
- A persistent "See all projects" sits fixed bottom left. Work is always one click away, even inside a spectacle.
- The costs are a 0–100 preloader, ~16.7 MB, a sound toggle and a scroll inside a canvas. Inner pages never got past the preloader in the test browser.
- **Lesson for MBK:** pick one material metaphor and commit to it, and keep a permanent route to the work. Do not copy the preloader or the weight.

**Resn: interaction as the brand**
- The home page is one WebGL object (glass shards) with a single verb, "Click & hold". The only links are "View all projects" and the menu.
- It is memorable, but it carries ~27.5 MB and has no readable content for search engines or screen readers on the home page.
- **Lesson for MBK:** a single, playful interaction can define a brand. It must be an *enhancement* on top of real content, never the only content.

**Active Theory: the risk of the gate**
- On a browser without hardware WebGL, the visitor gets only "Your browser is not supported". That is a hard dead end.
- **Lesson for MBK:** never gate content behind a capability. Everything must work as HTML first.

**Uncommon: craft through engineering discipline**
- It is positioned as "We design for impact. See for yourself." The site *is* the proof.
- Page transitions are **one timeline**, not two page loads: a cover wipes in, the route swaps at the peak, the cover clears, and the new content staggers up (`expo.inOut`, 0.9s, 0.05s stagger).
- Video discipline:
  - **one video plays at a time**
  - every video has a poster frame
  - videos are lazy-loaded and pause off screen
- Only `transform` and `opacity` are animated. Reduced motion is honoured through `gsap.matchMedia()`.
- The studio updates its own work through a headless CMS (Strapi), with no developer and no deploy.
- **Lesson for MBK:** this is the closest model to MBK's own build. Choreographed transitions, strict performance rules and work the owner can update.

### 2.3 Strategic insights (beyond the visuals)

1. **Hierarchy comes from scale contrast, not from more styles.** The best sites use 4–5 text sizes. MBK's home currently renders **18 distinct sizes** (measured at 1440px, not counting the decorative footer wordmark).
2. **The work is the navigation.** Every winner keeps "work" one click away from anywhere (Locomotive's nav, Immersive Garden's fixed link, Resn's single link).
3. **Proof is shown, not claimed.** Award tables, credits and client cities do the selling. MBK has real proof to use: 450+ SKUs, the brands it has worked for, packaging on actual shelves.
4. **Contact should qualify the lead.** Routing by intent (Hello Monday) beats a single generic form.
5. **The spectacle sites trade reach for awe.** 16–27 MB pages and WebGL gates are acceptable for agencies whose buyers are other agencies. They are a liability for MBK's buyers: business owners on mid-range Android phones on 4G in Pakistan.
6. **The case study is the conversion page.** Locomotive's chain of case studies and Uncommon's "site as proof" both treat case studies as the main selling surface.

---

## 3. MBK art direction: "From press sheet to screen"

### 3.1 Concept

MBK's roots are in packaging and print: dielines, plates, registration and the shelf. The site borrows the *production marks* of a press sheet as its graphic language:

| Print element | Use on the site |
|---|---|
| Registration mark ⊕ | The brand glyph: section markers, loading and focus accents |
| Crop marks ⌐ ¬ | Frame images and case study covers (already in the codebase as `.crop`) |
| Colour bar ■■■■ | The four brand swatches (vermilion, cobalt, ochre, ink), used as the label marker (already present) |
| Dieline (dashed cut / fold lines) | SVG connectors in the infographics and dividers. They draw in on scroll |
| Plates in register | The signature motion: colour layers start slightly offset and slide into register |

The result should feel like **an editorial print studio that ships digital**. It should not look like a generic SaaS template or an imitation of a WebGL agency.

### 3.2 Brand principles for the design

1. **Clarity first.** Every section answers one buyer question.
2. **Proof over adjectives.** Show real work, real brands and real numbers. Where data is missing, use a visible `DEMO` placeholder and never invent it.
3. **One signature per page.** There is one memorable moment per page: hero, case study cover or infographic. Everything else stays calm.
4. **Made, not templated.** Use custom marks, a custom icon set and custom diagrams.

### 3.3 Colour system

| Token | Hex | Role | Share |
|---|---|---|---|
| `--paper` | #f1ece3 (current) | Main canvas | ~55% |
| `--night` | #12110f | Hero, statements, footer | ~25% |
| `--ink` | #16130f | Text on paper | — |
| `--vermilion` | #e4472a | The single action colour: CTAs, accents, active state | ≤ 5% |
| `--cobalt` | #3049d1 | Digital division, data in diagrams | ≤ 3% |
| `--ochre` | #d59a2b | Content division, highlights | ≤ 3% |
| `--stone` / `--line` | current | Secondary text and rules | — |

- **Rule:** vermilion means "act" and nothing else.
- Cobalt and ochre are used only as *division codes* (Brand = vermilion, Digital = cobalt, Content = ochre) and inside diagrams.
- The current moving hero gradient uses these three plates, so it already fits the concept.

### 3.4 Typography

The user has approved Outfit (display) + Inter (text), with no serif. Keep the pairing and fix the *scale*, following Locomotive's lesson.

| Role | Desktop | Mobile | Weight / tracking |
|---|---|---|---|
| Display (hero, case study title) | 72px | 40px | Outfit 700, −0.045em |
| Heading (section titles) | 40px | 28px | Outfit 600, −0.03em |
| Subhead (card titles, statements) | 22px | 18px | Outfit 600, −0.02em |
| Body | 16px | 15px | Inter 400, line height 1.55 |
| Label (meta, eyebrows, table heads) | 12px | 11px | Outfit 500, uppercase, +0.1em |

| Small (meta, chips, footer links) | 14px | 13px | Inter 400 |

That is **five sizes plus one meta size, used everywhere**. Any other size needs a written reason. *(Built in Phase 1: `--fs-display`, `--fs-heading`, `--fs-subhead`, `--fs-body`, `--fs-small`, `--fs-label` in `tokens.css`. Every page now renders exactly these six; the decorative footer wordmark is the one exception.)*

### 3.5 Layout grid and spacing

- **Grid:** 12 columns, max 1440px, gutter `clamp(20px, 4vw, 56px)`, column gap 24px.
- **Editorial asymmetry:** section labels sit in columns 1–3, content in 4–12, as in Locomotive's case study.
- **Spacing scale (4px base):** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 80. Sections use 80px on desktop and 48px on phones.
- **Rules (1px lines) separate content instead of boxes.** Cards are used only where something is clickable.

---

## 4. Sitemap and information architecture

```
/                         Home
/work                     Work index (table + filters: division, industry)
/work/[slug]              Case study (fixed anatomy, next-project chain)
/services                 Three divisions → seven services
/services/[slug]          Service page (problem → approach → deliverables → related work → FAQ)
/industries               Five industries
/industries/[slug]        Industry page (their shelf/market problem → relevant work → services)
/studio                   (rename of /about, with a 301 redirect) Founder, how we work, principles, proof
/insights                 Articles
/insights/[slug]
/contact                  Intent-routed contact (+ existing form/API)
/tools/packaging-brief    Lead-generation tool (existing)
/privacy /terms /refund-policy
```

**Primary nav (desktop):** Work · Services · Industries · Studio · Insights · **[Start a project]**

**Mobile:** logo, menu and a **sticky bottom action bar** after the hero, with "Start a project" and WhatsApp. WhatsApp is the dominant business channel in Pakistan, and the existing GA4 events stay.

**Redirect note:** `/about` → `/studio` is optional. The URL already ranks, so keep `/about` if SEO equity matters more than the naming.

### 4.1 User journeys

| Visitor | Entry | Path | Conversion |
|---|---|---|---|
| FMCG / manufacturing owner (main buyer) | Search, LinkedIn, WhatsApp referral | Home → Industry → relevant case study → Contact (new project) | Form or WhatsApp |
| Marketing manager comparing studios | Behance, Google | Work index → 2–3 case studies → Services → Contact | Form |
| Packaging-only lead | Search "packaging design Pakistan" | Service page → Packaging brief tool | Brief submitted |
| Referral who knows Khizar | Direct | Studio → Contact | WhatsApp |

---

## 5. Homepage wireframe and section strategy

The target is ≤ 6,500px on desktop and ≤ 7,500px at a 390px phone width, with every section answering one question.

```
┌──────────────────────────────────────────────────────────────┐
│ [K] Made By Khizar     Work Services Industries Studio  [Start]│  glass capsule
├──────────────────────────────────────────────────────────────┤
│ 01 HERO (dark, plates drifting into register)                 │  Q: Who are you?
│   ● Founder-led creative studio                                │
│   Building brands. / Creating digital growth.                  │
│   Brand, packaging, websites and content for established       │
│   businesses.                                                  │
│   [Start a project]  [See our work]                            │
│   ▢ 450+ SKUs  ▢ 5+ yrs  ▢ 3 sides of shelf  ▢ 25+ identities │
├──────────────────────────────────────────────────────────────┤
│ 02 BRANDS  ‹ logo marquee (real logos, greyscale) ›            │  Q: Who trusts you?
├──────────────────────────────────────────────────────────────┤
│ 03 SELECTED WORK — typographic index                           │  Q: Is the work good?
│   01  Suzuki Gujranwala     Brand · Digital     2025   ↗        │  hover: image in register
│   02  Go Petroleum          Packaging           2024   ↗        │  mobile: swipe cards
│   …                                       [All work (n)]       │
├──────────────────────────────────────────────────────────────┤
│ 04 THREE DIVISIONS (ochre/cobalt/vermilion codes)              │  Q: What do you do?
│   Brand & Creative | Website & Digital | Content & Growth      │
│   → each lists its services as chips → service page            │
├──────────────────────────────────────────────────────────────┤
│ 05 HOW WE WORK — dieline infographic (4 steps, draws on scroll)│  Q: What's it like?
├──────────────────────────────────────────────────────────────┤
│ 06 INDUSTRIES — 5 rows, each "their problem → our answer"      │  Q: Do you get my
│                                                                │     business?
├──────────────────────────────────────────────────────────────┤
│ 07 FOUNDER NOTE — portrait + 2 lines + signature               │  Q: Who will I work
│                                                                │     with?
├──────────────────────────────────────────────────────────────┤
│ 08 START — intent-routed contact                               │  Q: How do I start?
│   New project → /contact   Packaging brief → tool               │
│   Quick question → WhatsApp   Email → copy                      │
├──────────────────────────────────────────────────────────────┤
│ FOOTER — compact index, legal, giant wordmark                  │
└──────────────────────────────────────────────────────────────┘
```

| # | Section | Purpose | Desktop interaction | Mobile behaviour |
|---|---|---|---|---|
| 01 | Hero | Positioning + 2 actions + proof | Gradient plates drift; headline line-mask reveal | One screen, 2×2 proof grid |
| 02 | Brand marquee | Social proof | Marquee, pauses on hover | Same, smaller logos |
| 03 | Selected work index | Show quality fast | Row hover shows the cover image, sliding into register at the cursor; rows are links | Horizontal swipe cards (cover + name + tags) |
| 04 | Divisions | Explain the offer | 3 panels with division colour code; chips link to services | Accordion or stacked, chips only |
| 05 | Process | Reduce risk | Dieline path draws, steps light up | 4 compact steps, line on the left |
| 06 | Industries | Relevance | Row hover reveals the problem line | 2-column compact grid |
| 07 | Founder note | Trust | Static, portrait with crop marks | Same, smaller |
| 08 | Start | Convert | Four routed options | Stacked buttons; sticky bar also present |

**Cut from the current home:** the long "studio intro" paragraphs, the Engagements carousel (move it to /services) and duplicate CTAs. Fewer sections means each one is stronger.

---

## 6. Case study template (the main conversion page)

1. **Cover:** client name at display size, a meta row (Industry · City · Year · Services as chips), and a full-bleed cover inside crop marks.
2. **The brief:** 2–3 sentences on what the business needed.
3. **What we did:** deliverables as chips, then a gallery (image, video or packaging on the shelf).
4. **Outcome:** real results only. Use the `DEMO` label until a verified number exists, and never invent one.
5. **Credits:** MBK roles and any partners.
6. **Next project:** a full-width "Next project ↓" link with the cover peeking in, so case studies chain together (the Locomotive pattern).
7. **Sticky mini-CTA:** after 50% scroll, "Want this for your brand? Start a project".

---

## 7. Reusable UI component system

| Component | Variants | Notes |
|---|---|---|
| `Button` | primary (vermilion), ghost, on-night, text-link | 44px minimum height on mobile; fill-sweep hover; magnetic on desktop only |
| `Chip` | default, division-coded, interactive | Services, tags, filters |
| `SectionHead` | label + title (+ optional intro, + optional action) | Label sits in columns 1–3 on desktop |
| `WorkRow` | default, active | Typographic index row with hover image preview |
| `WorkCard` | default, compact | Mobile swipe and related work |
| `CaseMeta` | — | Industry, city, year and services row |
| `DivisionPanel` | brand / digital / content | Colour-coded top rule, chip list |
| `ProcessDiagram` | horizontal, vertical | Dieline SVG, steps |
| `StatList` | inline, grid | Real numbers only; `DEMO` badge support |
| `BrandMarquee` | — | Exists |
| `RoutedContact` | — | Four intent options |
| `StickyActionBar` | mobile only | Appears after the hero, hides near the footer |
| `CropFrame` | — | Crop-mark frame for images and video |
| `RegMark` / `Dieline` / `ColourBar` | — | Brand graphic primitives (SVG) |
| `Icon` | 16 / 20 / 24 | See 7.1 |
| `Media` | image, video (poster, lazy, one-at-a-time) | Extend the existing `Media.astro` |

### 7.1 Custom SVG icon set

- **Grid:** 24px with 2px padding, 1.5px stroke, round caps and joins, no fills. Sized 16, 20 or 28px.
- **A custom MBK set of about 14 brand glyphs:**

  | Group | Glyphs |
  |---|---|
  | Print | registration, crop, dieline, fold, colour-bar |
  | Packaging and retail | box/SKU, shelf |
  | Brand and digital | fingerprint/identity, browser, cart, search-growth |
  | Content | camera, chat/WhatsApp, arrow-in-register |

- **Lucide** stays for utility icons: chevron, close, menu, copy.
- **Location:** `src/components/ui/icons/`, as one component per glyph that inlines the SVG with no runtime cost.

---

## 8. Motion and interaction guidelines

### 8.1 Motion tokens

| Token | Value | Use |
|---|---|---|
| `--dur-1` | 150ms | Hover colour, press |
| `--dur-2` | 300ms | Small UI, chips, menu items |
| `--dur-3` | 600ms | Reveals, image moves |
| `--dur-4` | 900ms | Page transitions, hero intro |
| `--ease-out` | cubic-bezier(.16,1,.3,1) (expo out) | Everything entering |
| `--ease-in-out` | cubic-bezier(.87,0,.13,1) (expo in-out) | Transitions and covers |
| Stagger | 50–80ms | Lists, lines |

### 8.2 Signature motions (MBK-specific)

1. **Into register.** Colour layers (or an image and its coloured shadow plates) start 6–10px offset and slide into alignment. Uses: hero, work row preview, case study cover.
2. **Dieline draw.** SVG strokes draw along a dashed cut path on scroll. Uses: process, ecosystem and journey infographics.
3. **Line-mask headline.** Headline lines rise from masks (already present).
4. **Press wipe page transition.** An ink cover wipes up, the route changes, then the content staggers in. Uses the existing native cross-document View Transitions in Astro, with no SPA router needed.

### 8.3 Rules

- Animate only `transform`, `opacity` and `clip-path`. Never animate layout properties.
- No preloader, no scroll-jacking and no scroll inside a canvas. Lenis smooth scroll stays (it is gentle and keeps native scroll semantics).
- At most **one video playing** at a time, always with a poster frame, and paused off screen.
- `prefers-reduced-motion`: disable the drift, magnetic, parallax and wipe effects; reveals become simple fades of ≤ 150ms.
- Touch devices get no hover-only information. Every hover reveal has a visible tap or default state.
- Desktop only: a magnetic primary CTA and cursor-following work previews. Never use a custom cursor that hides the real one.
- Sound: none.

---

## 9. Responsive UI/UX strategy

| Breakpoint | Layout |
|---|---|
| ≥ 1440 | Max width, generous margins |
| 1080–1439 | Full 12-column layout |
| 760–1079 | 8 columns, nav collapses to menu |
| 480–759 | Single column, swipe rows, sticky action bar |
| < 480 | Compact mode: hide decorative art, shorter copy variants |

Mobile rules (from the four earlier rounds of feedback):
- The hero fits **one screen**, and each section is at most about 1.5 screens.
- Lists longer than 4 items become swipe rows or "show more".
- Decorative art and secondary paragraphs are hidden at < 640px. The information stays; the ornament goes.
- Tap targets are ≥ 44px. Body text is ≥ 15px. There is no horizontal overflow at 360px.
- Test on a real mid-range Android (Chrome) and an iPhone (Safari) before release.

---

## 10. Accessibility and performance budget

**Accessibility (WCAG 2.2 AA).** None of the six references had a skip link; MBK will:
- skip link, landmarks and one `h1` per page
- visible focus rings, a focus trap in the menu (exists)
- all content in HTML before any enhancement
- contrast ≥ 4.5:1 for body text and ≥ 3:1 for large text
- `lang`, alt text and captions on video

**Performance budget (per page, mobile, 4G):**

| Metric | Budget | Current home (measured) |
|---|---|---|
| LCP | < 2.5s | 2.2s |
| CLS | < 0.05 | 0 |
| TBT | < 200ms | 130ms |
| JS (gzip) | ≤ 120 KB | 58 KB (measured, Phase 1) |
| First load (home) | ≤ 1.5 MB | to verify with real work images |
| Fonts | 2 variable woff2, preloaded | Yes |

For comparison, the references weigh between 0.3 MB (Hello Monday) and 27.5 MB (Resn).

---

## 11. Implementation on the existing Astro / Vercel setup

Keep:
- the Astro static build
- `inlineStylesheets`
- GSAP + Lenis
- native View Transitions
- the Supabase read-only `client_brands` fetch
- the contact API, GA4 events and the Vercel Hobby function limit (`api/public.js` dispatcher)

**Do not touch** `/api/studio/*`, the Supabase schemas, DNS or the production deploy.

| Area | Recommendation |
|---|---|
| Design tokens | Consolidate into `src/styles/tokens.css`: the 5-size type scale, the 8-step spacing scale, motion tokens and division colours |
| Work content | `src/content/work` exists. Extend its Zod schema with `industry`, `city`, `year`, `division[]`, `services[]`, `cover`, `coverVideo?`, `outcome[]` (with a `demo` flag), `credits[]` and `featured` |
| CMS (later, needs approval) | So Khizar can add work without code: read the case studies from a Supabase table at build time, the same pattern as `client_brands`, plus a Vercel deploy hook. **This needs a new table, so it needs explicit approval before any schema change.** |
| Images | `astro:assets` producing AVIF/WebP, responsive `srcset`, a lazy loading policy and fixed aspect ratios (no CLS) |
| Video | Extend `Media.astro`: a poster, `preload="none"`, an IntersectionObserver that plays one at a time, and a reduced-motion pause |
| Motion | Add presets to `src/scripts/motion.ts`: `register`, `dieline`, `wipe`. Use `gsap.matchMedia()` for reduced motion |
| Icons | `src/components/ui/icons/*.astro` (inline SVG) |
| New components | `WorkRow`, `CaseMeta`, `RoutedContact`, `StickyActionBar`, `CropFrame`, `RegMark`, `Dieline` |
| QA | The existing tests plus a Playwright smoke test per template at 360, 390, 768 and 1440px; Lighthouse CI budget; axe accessibility checks |

### 11.1 Phased roadmap

| Phase | Scope | Output |
|---|---|---|
| 1. Foundation ✅ | Tokens (type, spacing, motion), icon set, brand primitives (RegMark, Dieline, CropFrame, ColourBar, Register), press-wipe page transition | `/styleguide` (noindex). Done 9 Dec 2026 |
| 2. Work ✅ | Extended work schema (brief, city, coverVideo, featured, results with a `demo` flag, credits), Work index table with division and industry filters and a cursor preview that comes into register, case study template (meta row, crop-marked cover, brief, what we did, outcome, credits, next-project chain, sticky mini-CTA) | `/work`, `/work/[slug]`. Done 9 Dec 2026. Outcomes show a `DEMO` notice until the client confirms results |
| 3. Home ✅ | Rebuild to the 8-section wireframe in section 5: hero, brands, work index (shared `WorkIndex`), three divisions (`DivisionGrid`), process, industries, founder note (`FounderNote`, quote from /about), intent-routed start (`StartRouter`) | Home is 5,843px on desktop (was 11,843) and 6,183px at 390px (was 10,567). Lighthouse (local): performance 99, accessibility 96, SEO 100, LCP 2.1s, CLS 0, TBT 60ms. Done 10 Dec 2026 |
| 4. Services, Industries, Studio, Contact ✅ | Every page ends on the intent-routed start block (`CtaBand` now renders `StartRouter`; service pages preselect their service); contact asks "What brings you here?" (new project, packaging, quick question) and on phones puts the form straight after the heading; sitewide `StickyActionBar` on phones (off on /contact and the brief tool); services overview drops the duplicate journey diagram | Lighthouse (local): /contact performance 99, accessibility 97, CLS 0; /services/brand-identity performance 98. Done 10 Dec 2026 |
| 5. QA and launch prep ✅ | Accessibility audit (axe, keyboard), Lighthouse on 13 templates, device emulation, link and SEO checks, content pass (`DEMO` placeholders flagged) | [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md). Done 10 Dec 2026. Open: contact email key, one hero stat to confirm, a real-phone check. **No production deploy or merge to `main` without explicit approval** |

### 11.2 Content needed from MBK

- **Case studies:** for 6–8 featured projects, the client, industry, city, year, services, the brief in 2–3 sentences, images or video, and any *real* outcome.
- **Founder note:** a portrait and a two-line note.
- **Results:** confirmation of which results may be published. Anything unconfirmed stays a `DEMO` placeholder.

---

## Sources

- [locomotive.ca](https://locomotive.ca/en) (home, /work, /agency, /work/scout-motors), crawled in a browser
- [hellomonday.com](https://hellomonday.com/) (home, /work, /services), crawled in a browser
- [immersive-g.com](https://www.immersive-g.com/) (home, /projects, case study, /the-studio), crawled in a browser
- [resn.co.nz](https://resn.co.nz/), crawled in a browser
- [activetheory.net](https://activetheory.net/), crawled in a browser (fallback screen only)
- [Uncommon Studio build notes, Hon Tran](https://www.hontran.dev/blog/uncommon-studio-case-study-creative-studio-website)
- [Awwwards: Immersive Garden website case study](https://www.awwwards.com/case-study-immersive-gardens-new-website.html)
- [Awwwards: Locomotive, Agency of the Year](https://www.awwwards.com/annual-awards-2024/agency-of-the-year)
- [Awwwards: Resn profile](https://www.awwwards.com/resn/)
- [Active Theory on the Webby Awards](https://www.webbyawards.com/crafted-with-code/active-theory)
- [Awwwards: Uncommon Studio](https://www.awwwards.com/sites/uncommon-1)
