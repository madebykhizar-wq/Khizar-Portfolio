# MBK "Mono" redesign — report

**Branch:** `redesign/mono-studio` (from `main` at `f4137ed`). Not merged into `main`; no pull request opened. Vercel builds a preview for the branch automatically.
**Date:** 16 December 2026 · **Art direction:** [`docs/MONO_DESIGN.md`](./MONO_DESIGN.md)

## 1. What changed

The warm "Press Proof" look (paper, vermilion/cobalt/ochre, crop marks, registration plates, ambient colour lights) is replaced with a strict **black-and-white studio system**. All content, routes, SEO and integrations are the same.

### Design system
- **Colour:** `#000`, `#fff`, `#767676` (secondary text, passes AA on both), `#ebebeb` (placeholders). Rules are `currentColor` at 16%. No accent colours anywhere in the UI; the only colour is real photography (see §2.5).
- **Type:** Archivo variable (width + weight axes) for display and body, Geist Mono for labels. Self-hosted through `@fontsource-variable`. Headlines are set wide (125%) and heavy; `<em>` in headlines turns light and normal width, so emphasis comes from contrast, not italics or colour. On phones under 480px the display width drops to 112% so long words fit.
- **Grid and signature:** 12 columns and 1px rules. Every section opens with a mono label row such as `(01) Selected work ……… 7 projects`.
- **Files:** `src/styles/tokens.css` and `src/styles/global.css` are rewritten. Shared list patterns (`.nlist`, `.cols3`, `.steps`, `.deliv`, `.outc`, `.rel`, `.pgrid`) live in `global.css`.

### Templates (all redesigned)
| Template | Notes |
|---|---|
| Header | Thin fixed bar with `mix-blend-mode: difference`, so it reads on both white and black sections without any scroll logic. Indexed nav, a "Start a project" pill, and a full-screen black mobile menu with giant links. Focus trap, Escape to close and hide-on-scroll are kept. |
| Footer | Black. A giant "Let's talk ↗", email/copy/WhatsApp, four link columns, legal row with cookie settings, and a giant wordmark marquee. |
| Home | Kinetic hero ("Building / brands." at up to 15.5rem, a masked "We make ___" word rotator, counters), brand marquee, three featured projects (offset grid with parallax), a typographic work index with cursor-following previews, divisions, a black founder statement with scroll-scrubbed words, a pinned horizontal process track (desktop), an industries list with previews, and the start router. |
| Work index | Filters (division segments + industry select) over the typographic index; hover previews; a featured block "In pictures". |
| Case study | Very large title, meta grid, full-bleed cover with wipe and parallax, brief as scroll-scrubbed text, sticky objectives, a black "In detail" gallery, facts (what we did / outcome with DEMO placeholder / credits), and a full-width "Next project" whose image opens from the centre on hover. |
| Services, service pages | A numbered service list, divisions with capabilities, the process track on black, and an engagement comparison as a ruled table. Service pages keep every section (who for, problems, approach, deliverables, outcomes, related work, FAQ, related services). |
| Industries, industry pages | List with previews and a black capability matrix (squares instead of dots); industry pages keep realities, experience note, services, touchpoints (set as large type), related work and other industries. |
| About | Greyscale portrait, story, résumé timeline as ruled rows, the founder-led model on black, principles, tools. |
| Insights, article | Ruled article list; article with sticky related-services aside. |
| Contact | Same form, fields, names, honeypot, Turnstile hook, intent radio group and script (including the FormSubmit fallback); restyled as underline fields and black/white segmented intents. |
| Packaging brief tool | Same form and script (API contract unchanged); restyled. |
| Legal pages, 404 | Shared legal layout; 404 with a giant "404" whose middle zero flips. |
| Styleguide (`/styleguide`, noindex) | Rewritten for the Mono tokens. |

### Motion (GSAP + ScrollTrigger + Lenis, `src/scripts/motion.ts`)
Line-mask headline reveals, clip-path image wipes with an inner scale, 1px rules that draw, parallax, counters, scroll-scrubbed word opacity, a masked word rotator, hero type drift on scroll, a pinned horizontal process track (≥1024px), cursor-following previews (`[data-preview]`, fine pointers only), a CSS marquee, button fill wipes, link underline redraws, and native cross-document View Transitions (the old page lifts and dims, the new one wipes up). Only transform, opacity and clip-path are animated. Above-the-fold intros run in CSS so they don't wait for JS. Under `prefers-reduced-motion` everything is static and smooth scrolling is off. Without JS everything is visible (the hidden states only exist under `html.js-motion`, which has a 2.5s failsafe).

### Removed
- **Components:** `components/brand/*` (crop marks, registration, dieline, colour bar), `components/diagrams/*` (Ecosystem, HeroSystem, HybridModel, Journey, ProcessTimeline, DivisionArt), `FounderNote`, `Divisions`, `WorkReel`, `WorkShowcase`, `Pictogram`, `Icon`, `data/brand.ts`.
- **Scripts:** `scripts/ambient.ts` and `scripts/interact.ts` (tilt and drag).
- **Dependencies:** `@lucide/astro` (icons are now typographic arrows), `@fontsource-variable/outfit` and `@fontsource-variable/inter`.
- **Added:** `@fontsource-variable/archivo` and `@fontsource-variable/geist-mono`.

### Untouched
`api/` (no files added; still within the 12-function limit), `public/admin/`, `vercel.json`, `/api/contact` and `/api/ai/packaging-brief` contracts, GA4 consent logic, storage keys and event names, the Supabase read-only `client_brands` fetch (`src/lib/brands.ts`), SEO components and schema (`Seo.astro`, `lib/schema.ts`), sitemap, robots, llms.txt and all content files (`src/data`, `src/content`, `public/content/projects.json`). No client names, metrics or testimonials were added; DEMO placeholders stay as they were.

## 2. Decisions made (autonomously)
1. **Fonts: Archivo + Geist Mono.** Archivo's width axis gives one family both a wide, heavy display voice and a normal-width body. That is distinctive without a second display family. A mono for labels is the studio-index idiom from the research. The cost is a 90 KB font file (latin, width + weight axes), which is preloaded.
2. **Emphasis by weight, not italic or colour.** The data already marks emphasis with `<em>` in headlines; it renders as light (300) normal-width type.
3. **The header blends rather than switching themes.** `mix-blend-mode: difference` on the fixed header removes the scroll and theme logic. Over colourful images it inverts colour briefly, which is accepted as part of the look.
4. **The header is no longer a separate view-transition layer.** A blended element snapshotted on its own would show white on white during a transition, so it now moves with the page.
5. **Photography: greyscale that wipes to full colour.** A follow-up note from the owner, relayed by the parent session, asked for realistic photography as large, high-quality moments, with free choice between greyscale-to-colour and true colour.
   - **Choice:** greyscale-to-colour, because it reads more premium inside the strict black-and-white UI. Each photo sits in greyscale and wipes to full colour (clip-path, bottom → top, 1.1s) while it is in the middle third of the screen, or on hover.
   - **How:** `src/components/ui/Photo.astro` stacks a greyscale layer and a colour layer that share the same source, so the browser downloads the file once. Only clip-path animates.
   - **Where:** home featured work, a new full-bleed **photo band** on home (`components/home/PhotoBand.astro`: BIOXY images 9, 10 and 13 from `src/assets`, with parallax), project cards, case-study covers, galleries and image grids, and Khizar's portrait on home and /about.
   - **Without JS** the colour shows on hover. Under reduced motion the change is instant.
   - Cursor previews and the "Next project" image stay in true colour.
   - No stock or invented photos are used.
6. **Case-study covers use the stronger "lead image".** These are already defined in `lib/projects.ts` (BIOXY's stored cover is a text slide). `og:image` and JSON-LD still use the stored cover.
7. **Pinned horizontal process only on desktop with motion.** Phones and reduced-motion get a plain stacked list.
8. **No custom cursor.** The pointer stays native; previews follow it. This also keeps the existing SEO test (no `custom-cursor`) meaningful.
9. **Fixed bugs found while redesigning:**
   - `[hidden]` now always wins over component `display` rules. The cookie banner could render while `hidden`.
   - The sticky bar's cookie-banner check used `offsetParent`, which is always `null` for fixed elements.
   - Counters no longer show "0" before they start.

## 3. Verification (local production build + `astro preview`)
| Check | Result |
|---|---|
| `npm run build` | passes, 33 pages |
| `npm run check` | 0 errors, 0 warnings, 0 hints |
| `npm test` (with `dist/`) | **84 / 84 pass** |
| Horizontal overflow | 0 on all 33 pages at 360px and 1440px (and at 390px with reduced motion). Found and fixed one case (`/industries/manufacturing` at 390px). |
| Console errors / page errors | 0 on all pages (remote images that the sandbox cannot reach are excluded) |
| Elements left hidden after scrolling | 0 (motion on), 0 (reduced motion), 0 near-invisible text with JS disabled |
| axe-core 4 (wcag2a/aa, wcag21aa, best-practice) | **0 violations** on all 33 pages at 360px and 1440px. `color-contrast` is "incomplete" where text sits on the blended header or images. |
| Keyboard | Skip link first; every stop has a visible 2px outline; mobile menu opens, focus moves into it, Escape closes it and returns focus to the toggle |
| Tap targets | No interactive element under 24px; links and buttons are 44px tall |
| JS weight | **≈53 KB gzip per page** (GSAP + ScrollTrigger + Lenis + site), ≈57 KB for every chunk combined; the budget was 120 KB |
| LCP (Playwright, Moto G4 profile, 1.6 Mbps / 150 ms RTT, 4× CPU) | home ≈2.0–2.2 s, /work 0.9 s, /work/bioxy 1.3 s, service 1.4 s, /about 0.9 s, /contact 1.2 s, article 1.2 s |
| Screenshots | Every template at 390px and 1440px reviewed. A polish pass fixed the invisible header, cover framing, the late counters, title wrapping in the index, filter select size and LCP delays. |

## 4. Known gaps / needs the owner
- **Real-device check of page transitions, smooth scroll and the pinned process track.** Headless Chromium cannot show cross-document View Transitions.
- **Remote media was not visible in the sandbox.** Brand logos (Supabase `client_brands`) and Behance/Supabase project images were blocked, so the marquee and some previews were reviewed with placeholders. They load on Vercel; check the preview.
- **Lighthouse was not run.** LCP figures above are from throttled Playwright. Re-check with PageSpeed Insights on the Vercel preview.
- **Home LCP is the closest to budget (≈2.1 s).** If real-world numbers are worse, drop the hero intro delay or the 90 KB width-axis font in favour of the 35 KB weight-only file.
- **Items still open from `docs/LAUNCH_CHECKLIST.md`:** the hero stat **"25+ identity systems"** is still marked VERIFY; `RESEND_API_KEY` is not set (the form falls back to FormSubmit); case-study results remain DEMO until clients confirm.
- **The scroll-scrubbed statements start at 78% opacity**, so they meet WCAG AA even before they light up.
- **Merging to `main` and production deploy need your approval.**

## 5. Update — bold colours, letter-animated hero, site-wide music (owner request, 16 Dec 2026)

**Bold accents.** The black-and-white base stays, with three signal colours used the way large agencies use them: as solid blocks, never as tints or gradients.
- **The colours (`tokens.css`):**
  - `--orange #ff4f1a` (black text on it, 6.6:1)
  - `--blue #2a2aff` (white text, 8.1:1)
  - `--lime #c8f53c` (black text, 17:1)
- **Section blocks:** a lime brand marquee band, the founder statement on blue, the start router on orange, and "Next project" on blue.
- **Accents in the type:** the full stop after "brands." and the footer "Let's talk" arrow are orange, the hero's "We make" word is blue, the footer wordmark is lime, and page eyebrows use lime chips. Page-hero rules are a three-colour bar and division numbers sit in colour blocks.
- **Hover states:** buttons and chips fill lime, industry rows fill lime, the work-index number turns orange, and selected contact intents and form choices turn blue.

**Hero letters (like gsap.com).** `SplitText` (part of GSAP, now free) splits "Building brands." into characters:
- **Intro:** each letter springs up with `back.out` easing, a random tilt and a flash of one of the three accents that settles to black.
- **Then:** on desktop each letter jumps, tilts and flashes a colour on hover; a click or tap sends a wave through the word.
- **Screen readers and search** read a hidden plain-text copy inside the h1; the animated letters are `aria-hidden`.
- **Without JS or with reduced motion** the headline is static.

**Music** (`src/scripts/music.ts`, toggle in the header).
- **What it is:** a bold, confident, serious loop generated live with the Web Audio API, at 88 BPM in D minor. It has a sub-bass pulse, a deep kick, soft hats, a dark pad moving Dm, B♭, Gm, A, and a sparse arpeggio. There is no audio file, so the page weight is about 2 KB of code and there are no licensing questions.
- **Autoplay:** it starts on page load wherever the browser allows sound. Chrome, Safari and Firefox block sound until a visitor has interacted with a site. In that case the music starts on the first click, tap or key press. This is a browser rule that no website can override.
- **The toggle:** a small "Sound on/off" button with animated bars sits in the header (bars only on phones). The choice is saved, so a visitor who turns it off stays muted on every page and on return visits.
- **Other rules:** music pauses while the tab is hidden and fades in over 2.5 s.

**Checks after this update:**
- `npm run build`, `npm run check` (0 errors) and `npm test` (84/84) pass.
- All 33 pages at 360px and 1440px: 0 overflow, 0 console errors, 0 axe violations. One contrast issue (orange process numbers on white) was found and fixed.
- The music works in Playwright under both the default autoplay policy (starts on the first click) and the permissive one (starts on load). The toggle and saved preference also work.
- JS is about 58 KB gzip per page.
- **Not verified:** how the music sounds on real speakers (headless only) and the feel of the letter animation on a real phone.

## 6. Update — colour only on interaction, every heading animated (16 Dec 2026)

This replaces "bold colours everywhere" (§5).
- **At rest the whole site is black and white again.** The lime, blue and orange section blocks, coloured numbers and coloured rules are gone. Photos sit in greyscale.
- **Colour appears only when someone interacts:**
  - **Spotlight:** a soft accent disc (orange, blue or lime) follows the cursor, or the finger while touching or dragging. Only the background takes the colour; on dark sections it uses orange and blue only. It fades away when the pointer leaves or the finger lifts.
  - **Letters:** heading letters jump and flash accent colours on hover, or on tap or touch on phones.
  - **Fills:** buttons, chips, rows and division numbers fill with colour on hover or touch.
  - **Photos:** they wipe to full colour on hover or touch.
- **Every heading is animated.** Each h1, h2 and h3 in `main` is split into letters (SplitText, word masks) and rises in as it scrolls into view. On hover, tap or touch its letters wave and flash colour, then settle back.
  - **Screen readers:** SplitText puts the full text in the heading's aria-label.
  - **Reduced motion:** headings show still, with no spotlight.
  - **Start-up load:** headings already on screen split immediately. Ones about to scroll into view split before they appear. The rest split in idle time.
- **LCP:** intro paragraphs now slide up without starting invisible, so LCP is about 0.5 s on every page (throttled 4G profile, previously 0.9–2.5 s).
- **Kept:** the music and its header toggle, the mobile header fix (`32e8def`), reduced-motion support and all earlier review points.

## 7. Update — new hero "Design / with confidence" over a project reel (16 Dec 2026)

- **Headline:** "Design / with confidence", centred, set as two lines of exactly equal width. "Design" is set larger and "with confidence" smaller.
  - **How it fits:** each line is measured at its real size and its font size is corrected until it lands on the container width. It refits after fonts load, after the letters are split (split letters lose kerning) and on resize.
  - **Measured:** both lines match to within 0.2 px at 360, 390, 768, 1024, 1440, 1920 and 2560 px.
  - **Without JS:** CSS ratios (4.21 and 9.42) keep the lines close.
  - **Animation:** the letter animation and hover/tap waves cover both lines.
  - **h1 text:** the h1 now reads "Design with confidence", replacing "Building brands. Creating digital growth." The tagline still appears in the footer and elsewhere.
- **Reel behind the headline:** 10 landscape frames from the BIOXY case study (`src/assets/projects/bioxy`), photographic shots first.
  - **Playback:** a hard cut every 0.62 s, a slow push-in on each shot, and a quick side wipe on every third cut. It pauses off screen and in hidden tabs.
  - **Look:** greyscale under a dark gradient, so the white headline stays readable. Colour shows inside a circle that follows the cursor, or the finger while touching.
- **Loading:** only the first frame is preloaded (WebP at 640, 960 or 1440 px wide, quality 55). The other frames are fetched after page load when the browser is idle. Phones play 6 frames instead of 10, and nothing extra loads when Data Saver is on. Home LCP is about 0.6 s on the throttled 4G profile.
- **Reduced motion:** one still greyscale frame, no cuts and no letter animation.

## 8. Fix — brand marquee showed only one logo (16 Dec 2026)

- **Cause:** the Supabase fetch at build time works and returns all 11 brands. Ten logos are SVGs that have a `viewBox` but no `width`/`height`, so they have no intrinsic size. The marquee CSS set `width: auto` and the global `img { height: auto }` overrode the height attribute, so each SVG collapsed to 0×0 inside its flex item, even though every file loaded with HTTP 200. Only the Boss logo, a WebP with real pixel dimensions, was visible. `loading="lazy"` inside the moving track also left some logos unloaded on phones.
- **Fix (`BrandMarquee.astro`):**
  - Each logo gets an explicit height (28–40 px) and its width follows the logo's own aspect ratio.
  - Logos load eagerly, at low priority.
  - `mix-blend-mode` and the opacity are gone.
  - At rest, transparent SVG logos use a darker greyscale so light colours such as yellow and green still read on white. Raster logos, which carry their own background, use plain greyscale.
  - Hover or touch shows the original colours.
  - Brands without a logo keep their wordmark.
  - The section is black and white at rest; the lime band was already removed in §6.
- **Verified:** all 11 logos in both copies of the loop load and render with a non-zero size at 1440 px and 390 px.

## 9. Fix — project images at their own size and shape (16 Dec 2026)

- **Cause:** image boxes had fixed shapes (1:1 index thumbs; 4:3, 16:10, 16:9 and 4:5 gallery, card, photo-band and portrait boxes; an 80vh cover) filled with `object-fit: cover`, which crops. `contain` inside fixed boxes left empty bars. Parallax also scaled images up by about 20%, cropping their edges.
- **Fix:**
  - **Measured sizes:** `scripts/image-sizes.mjs` reads the real pixel size of every remote project image (26 on Supabase, 4 on Behance) into `src/data/image-sizes.json`. It runs before every build (`prebuild`) and never fails it. Local images use their own metadata.
  - **Every box takes its image's own ratio:** `Media` carries `w`/`h` and sets `width`/`height` on remote images (no layout shift), and `ratioStyle()` gives each box an `aspect-ratio` matching its image. This applies to featured work, project cards, work-index thumbs, the cursor preview, case-study covers, galleries, the photo band and both portraits.
  - **Layout:** case-study galleries and image grids use masonry columns (2 on desktop, 1 on phones) with equal gutters. Covers keep their shape and are capped at 88% of the screen height for tall images (width shrinks, centred).
  - **Removed:** parallax scaling and hover zoom on project images, since both cropped.
- **Kept:** black and white at rest, colour on hover or touch, lazy loading (only covers load eagerly) and the reveal wipes.
- **Verified:** 112 project images on home, /work, all five case studies and /about, at 1440 px and 390 px. Every one loaded and its box matches the image's own ratio within 2%.
- **Intentionally still cropped:**
  - **Background images:** the home hero reel and the "Next project" hover image are full-bleed backgrounds, so cover-cropping is the design there.
  - **Index thumbs on phones:** they are narrow (88 px) but now show the whole image.

## 10. Removed — colour spotlight (16 Dec 2026)

- **Removed at the owner's request:** the accent spotlight disc that followed the cursor and the finger. Its element, styles (`.spot`) and script (`initSpotlight`) are all gone.
- **Hero reel:** it no longer shows colour inside a circle under the cursor or finger. The whole reel wipes to full colour on hover or while touching, then returns to greyscale.
- **Unchanged:** black and white at rest; colour on hover or touch for buttons, chips, rows, division numbers, photos and heading letters; animated headings.

## 11. Hero reel — mixed case studies (16 Dec 2026)

- **Frames:** the reel now plays 12 landscape frames from four case studies, interleaved: BIOXY (3), Minimal Mark / Staks (5), Logofolio Vol. 1 (3) and Synvora (1, its large brand-guidelines image; the 404 px Behance thumbnail is skipped).
- **Phones:** they play the first 6 frames, which still cover all four projects.
- **Images:** remote frames are optimised at build time to WebP at 640, 960 or 1440 px (never upscaled) using the sizes in `src/data/image-sizes.json`. If a remote image cannot be processed, the reel falls back to its original URL.
- **Unchanged:** cut speed (0.62 s), push-in and wipes, first-frame preload, lazy loading of the rest, greyscale at rest with full-frame colour on hover or touch, and the reduced-motion still frame.
- **Measured:** about 30 KB per WebP; home LCP about 0.5 s on the throttled 4G profile.

## 12. Hero fixes — line spacing, readability, corner mark (16 Dec 2026)

- **Descender:** the "g" in "Design" overlapped the second line at every width (measured: no clear pixel row between the lines). The second line now sits `0.2 ×` line 1's font size lower. That leaves a clear band of about 10 px at 360 px and 33 px at 1440 px, and it scales with the type. Both lines still match in width to within 0.2 px from 360 to 2560 px.
- **Readability on bright frames:** a radial darkening now sits centred behind the headline, on top of the existing overlay. On the brightest of the 12 frames, the 98th-percentile background grey behind the text went from 146 to 98 (white text about 6:1, above AA 4.5:1), measured at 1440 px and 390 px.
- **"Icon" at the top right (about x 1415, y 40):** this was not a page element. It was the small logo mark and page number printed in the corners of the BIOXY presentation slides used in the reel. The push-in now settles at 110% instead of 102%, so slide corners always stay off screen.

## 13. Owner changes — still headings, white hero, colour covers, reel after Work (17 Dec 2026)

1. **No heading animation anywhere.** Removed letter splitting, scroll rise, hover/tap waves and the hero's scroll drift. SplitText is no longer loaded (JS per page is now about 53 KB gzip). Headings are plain text again. Other reveals (paragraph fades, image wipes, counters) stay.
2. **Brand logos:** unchanged — greyscale at rest, colour on hover or touch.
3. **Home project covers** (the three featured projects) now show in their original colour. On /work the "In pictures" block keeps the greyscale-to-colour behaviour.
4. **Hero:** no reel behind it. Plain white background, black type: "Design / with confidence", still two lines of exactly equal width, now without letter animation. The h1 reads "Design with confidence" (a space was added between the two lines in the markup).
5. **Reel moved** to its own full-width section right after the Work section (`components/home/WorkReel.astro`; it replaces the BIOXY photo band).
   - **Frames:** the same 12 frames from four case studies, in full colour.
   - **Transitions:** each cut takes the next in this order: hard cut, wipe from right, wipe from left, wipe up, iris, split from centre, diagonal slice, zoom punch, wipe down, blinds. Each shot also gets a slow push-in.
   - **Speed:** a cut every 0.76 s.
   - **Labels:** the corner shows the project name and frame count.
   - **Loading:** the first frame lazy-loads natively; the rest load only when the reel is near the screen.
   - **Playback:** it pauses off screen and in hidden tabs. Phones play 6 frames; reduced motion shows one still frame.
- **Checks:** build, `npm run check` (0 errors), `npm test` (84/84). All 33 pages: 0 overflow, 0 console errors, 0 axe violations. Home LCP is about 0.5 s on the throttled 4G profile.

## 14. Round: "too flat" (2026-12-17)

Owner feedback: the site felt flat. Changes:

- **Hero loop.** The letters of "Design" now play a looping wave with no click or scroll needed: a lift, a tilt and an accent-colour pass that settles back to black, repeating every few seconds. Three graphic shapes loop beside the type: an orange circle that breathes, a blue outline square that turns, and a lime star that spins. All of it is off under reduced motion.
- **Edge alignment.** Both hero lines are fitted by their real ink bounds, measured with canvas `measureText` `actualBoundingBox*`, so the D and the W line up. Measured offsets are 0 px left and 1 px right at 360 px, and −1 px left and 3 px right at 1440 px. The line gap is reduced to 0.14 of the line-1 size.
- **Reel.** Moved to sit right after the Brands logo strip. It is 80% of the viewport wide (1152 of 1440 px) and every frame keeps its natural aspect ratio (0 mismatches over 14 cuts).
- **All images in colour.** The greyscale `duo` treatment is removed and the portrait is in colour. Only client logos in the Brands strip stay black and white, as the owner asked earlier.
- **Section graphics and colour.**
  - New `Glyph` component (a looping circle, square or star) in every SectionHead and PageHero.
  - Lime highlighter band behind emphasised title words (blue on dark sections).
  - New services `Ticker` band with spinning coloured stars.
  - Division numbers in orange, blue and lime blocks.
  - Process numbers with coloured underlines.
  - Start section on orange.
  - Lime footer wordmark.
- **Research.** gsap.com was blocked by the network proxy. Instead we reviewed Awwwards GSAP showcases and Locomotive. Takeaways: looping geometric shapes, one or two strong accents, few type sizes with big jumps, and generous section spacing.
- **Checks.**
  - All 33 pages pass at 360 and 1440 px and with reduced motion: 0 overflow, 0 console errors, 0 hidden states, 0 axe violations.
  - LCP is 548 ms on home and 444 ms on /work (Moto G4, slow network profile).
  - Tests 84/84 and `astro check` 0 errors.

### 14.1 Live research pass

With the owner's permission, the environment's network allowlist was widened to the research hosts. The sites were then opened in a real browser at 1440 px to measure type sizes, colours and automatic motion.

**What each site showed:**

| Site | Type and layout | Colour | Motion and graphics |
| --- | --- | --- | --- |
| gsap.com | Offset two-line hero; type sizes jump 19 → 32 → 66 → 101 → 224 px; 190–220 px section spacing | Cream type on near-black; small pill labels | Colourful 3D shapes overlapping the type; kinetic text marquees with doodles |
| Instrument | Full-bleed wordmark; 12 px mono-caps labels over hairline rules; pill filter chips | One whole section in a lime-yellow block | — |
| Locomotive | Only 26 / 70 / 110 px | Black and white | — |
| Pentagram | 13 / 16 / 19 / 52 px | Neutral greys | — |
| Dogstudio, Hello Monday | — | Dark or neutral fields; one saturated block | Canvas or video motion |

Collins and Koto would not load through the proxy.

**Applied in this pass:**
- Industries is now a full lime block, following Instrument's pattern. The highlighter there is white.
- Industry rows fill black on hover.

**Already in place from the earlier work:**
- Our section heads already follow the rule + mono label + title pattern.
- The hero shapes and the Ticker already match the GSAP shapes-plus-marquee approach.

QA after the change: 33 pages, 0 overflow, 0 console errors, 0 axe violations, tests 84/84.

## 15. Round: intro screen and music tracks (2026-12-17)

### 15.1 Loader research

The research sites were opened in a real browser. Frames were captured at 0.3, 0.9, 1.6, 2.5 and 4 seconds, and the loader's DOM was inspected.

| Site | Field | On screen | Exit |
| --- | --- | --- | --- |
| Dogstudio | Dark | Small animated logo sprite and a progress element | — |
| Immersive Garden | Pale | Tiny logo, one line ("Innovative digital experiences studio") and a counter | — |
| Resn | Black | Thin progress bar | — |
| Locomotive | Black | Logo, then decoding text ("Digital-First Agency / Based in Montreal") | Opens onto a full-colour hero after about 2.5 s |
| Hello Monday | — | Blob-shaped wipe | Opens into the first illustration |
| Active Theory | — | WebGL scene | — |

The common pattern:
- one solid field;
- one short line of type;
- a counter or progress line tied to real loading;
- a fast wipe into the site;
- about 2–3 s in total.

### 15.2 What was built (`src/components/layout/Intro.astro`)

- **Screen:** full-screen black. A big wide "Hello." cycles through Salaam, Namaste, Hola, Bonjour, Ciao and Hallo, then lands back on Hello. The site's three accent shapes pop in: an orange circle, a turning blue square and a spinning lime star.
- **Progress:** a "Made By Khizar" line and the 000→100 counter sit at the bottom, with a lime progress bar along the bottom edge.
- **Counter logic:** time drives the counter to 90. The last 10 wait for the page's real `load` event, or for a 2.3 s cap.
- **Exit:** a layered curtain wipes up: black, then orange, then blue, then lime, 90 ms apart.
- **Measured timing:**

  | Connection | Page released | Overlay removed |
  | --- | --- | --- |
  | Desktop and mobile, normal | ≈2.5 s | ≈3.3 s |
  | Slow mobile (1.6 Mbps, 150 ms) | ≈3.5 s | — |

- **Hero hand-off:** the hero's own intro animations (`[data-intro]`) are paused behind the curtain, so they play as it lifts. The hero shapes also wait for the `mbk:intro-done` event.
- **When it shows:** once per browser session (`sessionStorage 'mbk-intro'`), so page-to-page navigation is never slowed. Add `?intro` to any URL to see it again.
- **When it never shows:** without JS, and with `prefers-reduced-motion`. In both cases the page simply loads.
- **Accessibility:** the overlay is `aria-hidden`, and the page content stays in the DOM for screen readers and crawlers.
- **Failsafes:** the head script removes `pl-on` after 6 s, and a CSS animation hides the overlay after 6 s.
- **Existing test:** a test (`legacy preloader … are gone`) guards against the old preloader, which hid the page body. The new intro does not hide the body or the content and passes that test unchanged. The test itself was not edited.

### 15.3 Music

- **Volume:** raised from 0.2 to 0.3 master gain (about +3.5 dB), still under the compressor.
- **Three generated tracks to compare:**
  1. **Pulse** — the original: 88 BPM, D minor.
  2. **Noir** — 70 BPM, C minor. Slow heavy kick, clap, dark pad and a felt-piano line.
  3. **Drive** — 116 BPM, A minor. Four-on-the-floor kick, offbeat bass, chord stabs and open hats.
- **Desktop switching:** the header shows `01/03` next to Sound; click it to go to the next track. It starts the music if it is off.
- **Mobile switching:** the menu has a "Music track" picker with three 44 px pills.
- **Saved choice:** stored in `localStorage 'mbk-track'`. Once the owner picks one, the other two can be removed.

### 15.4 Checks

- 33 pages: 0 overflow, 0 console errors, 0 hidden states, 0 axe violations. The QA run marks the intro as seen; the intro itself was tested separately.
- During the intro, axe also reports 0 contrast issues.
- Tests 84/84; `astro check` 0 errors.
