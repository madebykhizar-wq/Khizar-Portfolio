# MBK "Mono" — research and art direction

> **Update 16 Dec 2026:** at the owner's request the palette now adds three bold signal colours (orange, electric blue, lime) as solid blocks. The hero letters animate in the style of gsap.com, and the site plays generative music with a header toggle. See `MONO_REPORT.md` §5.

Branch: `redesign/mono-studio` · Researched 16 December 2026 · Replaces the warm "Press Proof" look on this branch only.

## 1. Research (kept short)

### How it was done
- Measured live in headless Chromium (1440 × 900): **locomotive.ca**, **hellomonday.com**, **immersive-g.com** (type sizes in use, families, text colours, nav).
- Web search of the Awwwards archive for monochrome studio sites. The clearest recent example found is **studio joshgrafik** (Awwwards Honorable Mention, Oct 2026): a Swiss, editorial, strict black-and-white palette listed as `#0D0D0F` / `#FFFFFF`.
- Re-read the earlier measured study in `docs/DESIGN_STRATEGY.md` (Locomotive, Hello Monday, Immersive Garden, Resn, Active Theory, Uncommon).
- Third-party CDNs (Contentful images, MyFonts, Bugsnag) were blocked in the sandbox, so imagery on the reference sites was partly missing; type and colour data is complete.

### Measured
| | Locomotive | Hello Monday | Immersive Garden |
|---|---|---|---|
| Distinct text sizes (home, 1440) | **4**: 15 / 26 / 70 / 110px | 8 (13 → 80px) | 4: 12 / 14 / 28 / 36px |
| Families | 2 (Helvetica Now Display + a custom serif) | 2 (NB International + Clarendon) | 2 (PS Times + Helvetica Neue) |
| Text colours | **2**: #000 (98 nodes), #fff (18) | 3 greys + black + white | near-black + link blue |
| Nav | 4 words + "Let's talk" | 5 words | none visible |
| Home height | 6,600px | 10,650px | one screen |

### Patterns worth taking
1. **Few sizes, huge jumps.** Locomotive uses four sizes, with a ~4× jump from running text to headlines (26 → 110px). Premium comes from scale contrast, not from colour or weight variety.
2. **Two colours are enough.** Locomotive's whole home page is black and white; Immersive Garden is one near-black and one grey. Imagery supplies the colour.
3. **Work as type.** The best studio indexes are scannable lists: big project names, a small meta column, an image that appears only on hover, following the cursor. On touch the image shows inline.
4. **Fixed case-study anatomy** with a meta row (client, industry, year, services) and a "Next project" chain at the bottom.
5. **Permanent CTA.** "Let's talk" never leaves the header.
6. **Motion grammar.** Line-masked headline reveals (words slide up from behind a clip), image wipes (clip-path from one edge with a slight inner scale), marquees, scroll-scrubbed type, one shared expo ease (`expo.out` ≈ `cubic-bezier(.16,1,.3,1)`), 0.8–1.0s for reveals, 0.05–0.1s staggers, 0.15–0.3s for hovers. Only transform, opacity and clip-path.
7. **Honest fallbacks.** Everything readable without JS and under reduced motion (Locomotive and Uncommon honour `prefers-reduced-motion`; the WebGL studios don't, and fail on weak devices).

### Patterns rejected
- WebGL scenes, preloaders, sound toggles and 16–27 MB pages (Resn, Immersive Garden). The audience is business owners on mid-range Android phones on 4G.
- A custom cursor replacing the system pointer (a test in `tests/seo.test.js` also forbids it). The hover preview follows the pointer but the pointer stays native.

## 2. Art direction: "Mono"

**Idea:** the studio as a well-set specimen sheet. Pure black, pure white, a ruler-straight 12-column grid, 1px rules, and type doing all the work. The only colour on the site is the clients' own project imagery, so the work is the loudest thing on the page.

### Colour
| Token | Value | Use |
|---|---|---|
| `--black` | `#000` | text, dark sections, buttons |
| `--white` | `#fff` | page, text on dark |
| `--grey` | `#767676` | secondary text; passes AA on **both** white (4.54:1) and black (4.62:1) |
| `--grey-light` | `#ebebeb` | image placeholders, hover fills |
| rules | `currentColor` at 16% | 1px hairlines; adapts on light and dark |

No accents, no gradients, no shadows in the UI. Photography is real only (project images and Khizar's portrait). It is shown large, sits in greyscale and wipes to full colour as it crosses mid-screen or on hover (`components/ui/Photo.astro`).

### Type
Two families, self-hosted with @fontsource (no Google request):
- **Archivo** (variable, width 62–125 and weight 100–900): display and body. Headlines are set **wide (125%) and heavy (800)**, body normal width, regular. `<em>` in headlines becomes a **light (300) normal-width** cut: emphasis by contrast, not italics or colour.
- **Geist Mono** (variable): labels, indexes, meta, numbers. 12–13px, uppercase, tracked.

Scale (fluid, 360 → 1440px): mono 12 · small 14–15 · body 16–18 · lead 19–24 · h3 22–32 · h2 34–72 · h1 44–120 · mega 56–200. Four sizes dominate any one screen.

### Grid and space
12 columns, gutter 16 → 48px, section padding 72 → 160px. Every section opens with a 1px rule and a mono label row (`(01) Selected work`), the house signature.

### Motion
| Piece | Where | How |
|---|---|---|
| Line-mask headline reveal | every h1/h2 | words slide up 110% → 0 from a clip, 1s expo.out, 0.08s/line |
| Kinetic hero | home | headline lines rise in; a masked "we make ___" word rotates through the services; on scroll the hero type drifts and scales (scrub), and a black panel wipes up (clip-path) |
| Image wipe | all images | `clip-path: inset(100% 0 0 0)` → `inset(0)` with inner 1.15 → 1 scale |
| Hover-preview work index | home, /work | image follows the pointer with gsap.quickTo, clip-path wipe in/out; inline thumbs on touch |
| Marquee | brand row, footer | CSS transform loop, paused on hover and under reduced motion |
| Scrubbed statement | home | words go from 16% to 100% opacity as you scroll |
| Counters | proof numbers | 0 → value once in view |
| Page transitions | site-wide | native cross-document View Transitions: old page lifts and dims, new page wipes up from the bottom; header stays put |
| Buttons and links | site-wide | text roll (label duplicates slide up), underline draw (scaleX) |

Reduced motion: no smooth scroll, no transitions, every element at its final state. No JS: everything visible (hidden states exist only under `html.js-motion`, with a 2.5s failsafe).

### Performance budget
JS ≤ 120 KB gzip (GSAP + ScrollTrigger + Lenis ≈ 50 KB), text LCP on every page, no third-party request before consent, images AVIF/WebP via `astro:assets` where local.
