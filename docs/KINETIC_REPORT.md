# MBK "Kinetic Studio" redesign: report

**Branch:** `redesign/kinetic-studio` (from `main`). It is not merged and no pull request has been opened.
Vercel builds a preview for the branch automatically.
**Date:** 16 December 2026
**Companion doc:** [KINETIC_DESIGN.md](./KINETIC_DESIGN.md) covers the research and the art direction.

The owner was away, so every decision below was made on their behalf. Each one is easy to reverse.

---

## 1. What changed

### Art direction: "Shelf Shout"
The site is bold and colour-led, so it is clearly different from the black-and-white minimal
branch and from the old "Press Proof" paper and vermilion look. The idea comes from MBK's FMCG
packaging roots: the energy of a crowded shelf, with saturated colour blocks, promo-sticker
badges and type that shouts like a claim on the front of a pack.

| | |
|---|---|
| Colour | Volt `#D4FF3A` (signature), ink `#120D26` (dark base), chalk `#F6F4FF` (light base), ultra `#4423FF` and pink `#FF5CC8` (section colours). Every section declares a `data-theme`, and the theme sets text, accent, highlight and button colours. Only AA-safe pairings are allowed (table in the design doc). |
| Type | **Bricolage Grotesque** (display; weight and width axes, condensed 75–86% for headlines) + **DM Sans** (text). Both are self-hosted through `@fontsource-variable`. Outfit and Inter were removed. |
| Graphic language | Pop cards (2px ink border and a hard offset shadow that springs on hover), tilted sticker tags, rotating circular-text stickers, floating star, blob, ring and squiggle shapes, and highlighter `<em>` bands inside headlines. |

### Motion (GSAP + ScrollTrigger + Lenis, `src/scripts/motion.ts`)
- **Kinetic headlines:** `src/components/kinetic/Kinetic.astro` splits headings into words and
  letters on the server, so there is no layout shift and no wait for JS. On load (h1) or on
  scroll (h2), the letters rise from a mask with an 18ms stagger. The heading keeps an
  `aria-label` and the letters are `aria-hidden`. Nav and footer links do a letter "wave" on hover.
- **Hero motion graphic (home):** an orbit of dots around a spinning sticker, floating shapes
  with pointer parallax, and a word rotator ("We make *packs / identities / websites…*
  that sell."). It is pure CSS plus a small pointer handler.
- **Scroll colour shifts:** colour panels grow from a rounded block to full bleed (scrubbed
  `clip-path`), the three home-page divisions stack as sticky colour sheets, and the header
  pill flips between ink and chalk to match the section underneath it. I rejected a fixed
  cross-fading colour stage: while it fades, text sits on the wrong colour and fails contrast.
- **Horizontal work reel (home):** pinned and scrubbed on screens 1024px and wider, with a
  progress bar and cards that tilt with the scroll. On phones it becomes a native scroll-snap
  swipe row.
- **Velocity marquees:** tilted "tape" bands whose skew and speed follow Lenis scroll velocity.
- **Other motion:**
  - elastic and springy hovers on buttons, cards and rows
  - a "View/Read/Next" pointer sticker on work cards (fine pointers only)
  - colour-wipe rows on the work and industry indexes, with a floating cover image
  - clip-path image reveals
  - count-up proof numbers
  - a scroll progress bar
  - a View Transitions page wipe (native, cross-document)
- **Rules kept:**
  - entrance, scroll and loop animations only use `transform`, `opacity` and `clip-path`
  - hidden states exist only under `html.js-motion`
  - full `prefers-reduced-motion` support: no smooth scroll, no pinning, no sticky stacking, nothing hidden
  - all content is readable without JS
  - no WebGL, no preloader

### Templates redesigned (all 33 pages)
- **Site-wide:** header (floating adaptive pill + full-screen kinetic mobile menu with a circular
  reveal and focus trap), footer (giant "Got a brand to build?" link + volt wordmark), sticky
  mobile action bar, cookie banner.
- **Home:** volt hero → double marquee → pinned work reel → stacked division panels → process
  staircase → brand logo marquee (Supabase `client_brands`, fallback names kept) → industry
  type-rows → founder note (pink) → intent router (volt).
- **Pages:**
  - work index (case-study cards + filterable colour-wipe index)
  - case study (division-coloured hero, cover, brief, story, gallery, "what we did", outcome with
    DEMO notice, credits, giant "next project")
  - services and the 7 service pages (division colour per service)
  - industries (capability matrix restyled) and the 5 industry pages
  - about
  - insights and articles
  - contact
  - packaging brief tool
  - legal (via `LegalLayout`)
  - 404
  - styleguide (noindex)

### Removed
The old Press Proof components (`src/components/brand/*`, `src/components/diagrams/*`,
`DivisionGrid`, `Divisions`, `WorkShowcase`, `Pictogram`, `data/brand.ts`) and the scripts
`ambient.ts` and `interact.ts`. Their visual jobs are now done by the kinetic components.

### Not touched (verified with `git diff main --stat`)
- `api/` (still 12 functions)
- `public/` (including `public/admin/` Studio OS and `projects.json`)
- `vercel.json`
- `tests/`
- the contact form markup, its script and the `/api/contact` contract (FormSubmit fallback included)
- the packaging brief script and API
- GA4 consent logic and event names
- `Seo.astro`, JSON-LD, the sitemap and canonicals
- all copy in `src/data/*`, `src/content/*` and `projects.json`

No client names, metrics or testimonials were added. DEMO placeholders stay where they were.

## 2. Decisions made autonomously
1. **Palette:** volt as the signature (ownable, and very different from both other directions),
   with ink and chalk bases and ultra and pink section colours. Pink is only ever used with ink
   text, and ultra only with chalk or volt text.
2. **Fonts:** Bricolage Grotesque, chosen for its character and its width axis, which lets the
   same face run condensed on phones; DM Sans for text. Weights: display 79KB, text 37KB (latin,
   preloaded).
3. **Colour shifts without a fixed stage** (reason in §1): every section stays readable at every
   moment.
4. **Hover exception:** hover states also change colours and the hard shadow. These are
   user-triggered, single-element paints; all automatic motion keeps to
   transform/opacity/clip-path.
5. **Footer links:** always-open columns instead of the previous accordion, so every link is one
   tap away.
6. **Home headline:** kept the brand line "Building brands. Creating *digital growth.*", with the
   second half highlighted.
7. **Word rotator copy:** "We make packs / identities / websites / campaigns / films that sell."
   Every rotating word is plural, so the line is grammatical for each one (fixed after review: an
   earlier version read "…that sells"). The words map to existing services: packaging, brand
   identity, websites, campaign creative and video production.
8. **Sticker texts** are brand phrases only ("Made by Khizar ✺ Brand ✺ Packs ✺ Web", "Factory ✺
   shelf ✺ screen ✺ sales", "Senior ✺ hands-on ✺ founder-led"). They make no new claims.
   The hero's "450+ SKUs" pill repeats the existing résumé figure.
9. **About page:** the hybrid-model SVG was replaced by a slowly orbiting set of discs (Khizar in
   the centre; development, filming, photography and copywriting around him). It uses the same
   facts as the text.

## 3. Test results (local production build)
| Check | Result |
|---|---|
| `npm run build` | 33 pages, 0 errors |
| `npm run check` | 0 errors, 0 warnings, 0 hints |
| `npm test` | **84/84 pass** (API, security, tenant isolation, contact, redirects/12-function limit, SEO incl. one h1 per page, canonical, JSON-LD, sitemap, GA4 event names, internal links) |
| axe-core 4.10 (WCAG 2.0/2.1 A + AA) | **0 violations** on 18 pages at 390px and 1440px, after scrolling every reveal in. Fixed during QA: the header CTA's accessible name on mobile. |
| Horizontal overflow | 0px on all 18 pages at 390px and 1440px (fixed: marquee tape and the About orbit) |
| Console errors | 0 (remote Supabase/Behance images are blocked in the sandbox; they load on Vercel) |
| Reduced motion | No text hidden on any page at either width; Lenis, pinning and sticky stacking are off |
| JavaScript disabled | 0 hidden text elements |
| Keyboard | A visible focus ring on every stop (3px theme-aware outline). The mobile menu opens with focus inside, traps Tab, and Esc closes it and returns focus to the toggle. |
| Tap targets | No interactive element under 44×44px at 390px (outside running text) |
| JS budget | **57KB gzip in total** (GSAP + ScrollTrigger + Lenis + site ≈ 52KB; page scripts 1–2KB each). Target was ≤120KB. |
| LCP / CLS (Pixel 7 emulation, ~4G + 4× CPU throttle, local server) | Home 1.03s, case study 1.05s, service 0.53s, contact 0.84s; CLS 0.000 on all four. The hero headline is HTML text, so LCP never waits for an image or JS. |
| Screenshots | Every template at 390px and 1440px was reviewed, followed by one polish pass: the highlight band no longer overlaps the line above, the case-study hero offset was fixed, reel and card images fill their frames, hero shapes were re-placed so nothing covers the CTAs, and the cookie banner is smaller and hidden while the menu is open. |

## 4. Known gaps and things for the owner
1. **Review the Vercel preview on a real phone.** View Transitions, the pinned reel and sticky
   stacking cannot be fully judged in a headless browser.
2. **Lighthouse on the preview URL:** the numbers above come from a local server. Run
   PageSpeed Insights on the preview for real CDN figures.
3. **Content items still to verify** (unchanged from `docs/LAUNCH_CHECKLIST.md`):
   - the "25+ identity systems" figure
   - the brands in the logo marquee
   - case-study results (shown with a DEMO notice)
   - budget ranges
   - the legal drafts
4. **Contact email delivery** still needs `RESEND_API_KEY` on Vercel. Until then the existing
   FormSubmit fallback sends enquiries, as on `main`.
5. **Choosing a direction:** this branch and the black-and-white branch are alternatives. Merging
   either one into `main` is your call. Nothing was merged and no PR was opened.
6. **Box-shadow hover transitions** are a deliberate, small exception to the
   transform/opacity/clip-path rule (see §2.4). On very low-end devices, the springy shadow can be
   swapped for a transform-only lift in `.pop` (global.css).
