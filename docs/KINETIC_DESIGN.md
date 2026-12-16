# MBK "Kinetic Studio" — research and art direction

**Branch:** `redesign/kinetic-studio` · **Written:** 16 December 2026
**Brief:** a bold, colourful, kinetic-typography version of the MBK site, clearly different from the
black-and-white minimal version being built on another branch, and from the earlier warm
"Press Proof" paper/vermilion look. All content, APIs, SEO and analytics stay as they are on `main`.

---

## 1. Research (short)

### How it was done

| Source | Method | Result |
|---|---|---|
| hellomonday.com | Playwright, 1440px: fonts, background colours, heading sizes | Rendered. 2 families (NB International + Clarendon), a single 80px rotating word, 23px project titles, pastel accent fills (pink `#DB7093`, turquoise `#AFEEEE`) on black/off-white |
| locomotive.ca | Playwright, 1440px | Rendered. 2 families (Helvetica Now + custom), 4 text sizes (15/26/70px), the brand line in emoji and type, "Let's talk" always in the nav |
| awwwards.com (Typography winners, Site of the Day lists) | Playwright and web search | The pages sit behind a Cloudflare challenge in this sandbox, so only search-result listings were usable: 2026 SOTD/typography entries such as *sakazuki* (Typography Honors, May 2026), *Studio Namma*, *Obys*, *Happly* |
| Trend write-ups (Webflow, DesignRush, Clutch, Digital Silk, Line25, Fireart) | Web search | Kinetic and viewport-scaled type replacing hero images; scroll-driven motion now "standard practice"; saturated palettes returning; warnings that motion must never be needed to understand the text |
| Earlier MBK study (`docs/DESIGN_STRATEGY.md` §1–2) | Re-read | Measured Locomotive, Hello Monday, Immersive Garden, Resn, Active Theory and Uncommon in a real browser in Dec 2026 |

### Patterns worth taking

1. **Type is the hero.** Award-winning studio sites replace the hero image with a headline set as
   large as the viewport allows, often condensed so a few words fill the width. Motion lives *in*
   the letters: per-character rise, stagger, skew on scroll velocity, stretch on hover.
2. **Few families, huge scale jumps.** Locomotive: 2 families, 4 sizes. Hello Monday: 2 families,
   one giant rotating word. Hierarchy comes from scale, not from many styles.
3. **Colour as navigation.** Playful studios (Hello Monday's pastel fills, the 2026 colour-led SOTDs)
   change the whole canvas colour section by section. Each section "owns" one colour, so the
   page reads like chapters and the scroll itself feels animated.
4. **Stickers and shapes.** Rotating circular-text badges, bursts, squiggles and blobs add play
   without photography. They are cheap (SVG/CSS) and carry the brand voice.
5. **Work as a reel.** A horizontal, pinned reel on desktop; a swipe row on phones. Hover shows a
   floating label that follows the pointer ("View"), images scale gently inside their frame.
6. **Marquees that react.** Endless text bands whose speed and direction follow scroll velocity.
7. **Transitions as one move.** A colour cover wipes over the page and clears on the next one
   (native View Transitions keep this zero-JS and progressive).
8. **Timing.** Entrances 0.8–1.1s on `expo.out`; staggers 20–40ms per letter, 60–90ms per item;
   hovers 250–450ms with a slight overshoot (`back.out` / `cubic-bezier(.34,1.56,.64,1)`) for the
   "elastic" feel.
9. **What not to copy.** Preloaders, WebGL gates and 15–27MB pages (Immersive Garden, Resn, Active
   Theory). MBK's buyers are business owners on mid-range Android phones on 4G.

---

## 2. Art direction: "Shelf Shout"

MBK's strongest proof is FMCG packaging: 450+ SKUs designed to win a split second on a crowded
shelf. The site borrows **the energy of the shelf, not the print room**: saturated colour blocks
like product packs, promo-sticker badges, and type that shouts like a front-of-pack claim. It is
loud on purpose, but every colour pairing is chosen for contrast first.

### 2.1 Colour

| Token | Hex | Role | Text rules (WCAG) |
|---|---|---|---|
| `--ink` | `#120D26` | Dark base (violet-black) | chalk 17.4:1 · volt 16.4:1 · pink 6.9:1 |
| `--chalk` | `#F6F4FF` | Light base (cool, lilac-white; not warm paper) | ink 17.4:1 · ultra 6.6:1 |
| `--volt` | `#D4FF3A` | **Signature.** Acid volt: CTAs, highlights, the hero | ink 16.4:1 · ultra 6.2:1 |
| `--ultra` | `#4423FF` | Section colour, links on light | chalk 6.6:1 · volt 6.2:1 (never ink or pink on it) |
| `--pink` | `#FF5CC8` | Section colour, stickers | ink only (6.9:1); never as text on chalk |

- Each section declares one theme (`data-theme="ink|chalk|volt|ultra|pink"`) and always paints its
  own background, so text contrast never depends on JavaScript or on an animation finishing.
  The colour shifts on scroll are built from motion that respects that rule:
  colour blocks enter as rounded panels that grow to full bleed (`clip-path`, scrubbed), the
  three division panels on the home page stack as sticky colour sheets, the header pill flips
  between ink and chalk to match the section underneath it, and tilted marquee "tape" crosses
  each colour change. (A fixed cross-fading colour stage was considered and rejected: while it
  fades, text from the previous section sits on the wrong colour and fails contrast.)
- Divisions are colour-coded: Brand = volt, Digital = ultra, Growth = pink.
- No gradients on text, no low-contrast "ghost" type.

### 2.2 Type

| Role | Family | Setting |
|---|---|---|
| Display / headings | **Bricolage Grotesque** (variable, weight + width axes) | 800 weight, width 75–85% for display, tracking −0.04em, leading 0.86 |
| Text / UI | **DM Sans** (variable, weight) | 400/500/700, 16–17px body, leading 1.55 |

Two families, self-hosted through `@fontsource-variable`. Bricolage has an ink-trap, slightly
quirky grotesque character that feels hand-made next to DM Sans' neutral geometry. Its width axis
lets one headline set condensed on a phone and wider on desktop without changing font.

Scale: label 12 · small 14–15 · body 16–17 · lead 18–22 · h3 22–30 · h2 36–80 · h1 48–150 ·
mega (hero / footer) up to ~15vw.

### 2.3 Graphic language

- **Stickers:** a rotating circular-text badge ("Made by Khizar · Brand · Packaging · Web ·"),
  a starburst with a short claim, and pill tags tilted a few degrees.
- **Shapes:** star, blob, squiggle and ring SVGs that float slowly in the hero and in section
  corners (CSS keyframes, transform only, hidden from assistive tech).
- **Blocks:** cards are solid colour blocks with thick 2px ink borders and a hard offset shadow
  (`6px 6px 0 ink`) that "springs" on hover, like a pack pushed forward on a shelf.

### 2.4 Motion system

| Pattern | Where | How |
|---|---|---|
| Kinetic split-letter headlines | Every h1, section titles | Letters split by JS (text stays real in the DOM, `aria-label` on the parent), rise from a mask with a 25ms stagger, `expo.out` |
| Hero motion graphic | Home | Looping SVG/CSS: orbiting shapes, spinning sticker, a word rotator that cycles what MBK makes |
| Scroll colour shift | All pages | Colour panels grow to full bleed (`clip-path` scrub), sticky stacked division panels, header follows the section colour |
| Velocity skew | Marquees, big headings | Scroll velocity adds skew/speed to marquees (transform only) |
| Horizontal work reel | Home | Pinned and scrubbed on ≥1024px; native scroll-snap swipe on phones |
| Elastic hovers | Buttons, cards, nav | Overshoot transitions; letters of nav links jump in a wave |
| Pointer label | Work cards (fine pointer only) | A "View" sticker follows the pointer |
| Image reveals | Case study media | `clip-path` wipe + inner scale 1.15 → 1 |
| Counters | Proof numbers | Count up once when visible |
| Page transition | All pages | Native cross-document View Transitions: volt cover wipes up |

**Rules:** entrance, scroll and looping animations use only `transform`, `opacity` and `clip-path`. Hover states also change colours and the hard offset shadow (single-element paint, user-triggered). Hidden starting states exist
only under `html.js-motion` (set in the head, never under `prefers-reduced-motion`, removed by a
failsafe if the module never loads), so all content is readable without JS. No WebGL, no
preloader. JS budget ≤ 120KB gzip (GSAP + ScrollTrigger + Lenis ≈ 50KB).

### 2.5 Mobile first

Business owners on mid-range Android phones on 4G: tap targets ≥ 44px, no horizontal overflow at
360px, the hero headline is HTML text (LCP is text, not an image), fonts preloaded, images lazy
below the fold, the pinned reel turns into a swipe row and heavy motion is reduced on small screens.
