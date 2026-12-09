# MBK site audit (motion, icons, infographics, menu)

Audited on branch `revamp/mbk-studio` at commit `0261307`, from the code and from full-page
screenshots at 1440 px and 390 px. Notation: **Anim** means what moves today. **Flat?** means
whether the section reads as a template. **AI-feel** means generic gradients, blobs, emoji,
stock-style illustration or repeated 3-card grids.

## Global

| Area | Today | Verdict |
| --- | --- | --- |
| Icon set | Lucide only (`@lucide/astro`). Stroke 1.5 comes from a `.icon` CSS rule; components rendered without that class keep Lucide's default 2. | Mostly consistent |
| Icon sizes | 16, 20, 28, 32 px, 0.6 em and a 96 px icon at stroke 0.9 on service pages | **Inconsistent**: should be 16/20/28 only |
| Emoji / ✦ glyphs | None in source. The old site's emoji were removed in the revamp | OK |
| Industry icons | Generic Lucide pictograms (Factory, Cookie, Shirt, ShoppingBag, Briefcase); "Cookie" for FMCG is weak | Replace with custom pictograms |
| Motion engine | CSS + IntersectionObserver reveals; GSAP loaded only for the process line | One language, but thin |
| Headline reveal | Line mask exists, but most `<h2>` (SectionHead) only fade | Inconsistent |
| **Bug** | The CTA band headline (`[data-reveal-lines]`) never un-clips; it is **invisible** on every page that ends with the CTA band | **P0** |
| Images | Clip reveal on case-study images only. No scale, no parallax | Partial |
| Numbers | Proof stats are static | No count-up |
| Smooth scroll | None | Missing (Lenis requested) |
| Page transitions | None, hard page loads | Missing (View Transitions requested) |
| Buttons | Fill slides up from the bottom on hover; arrow nudges; magnetic effect on several CTAs | Good; magnetic should be main CTA only |
| Cards | Project cards zoom slightly; industry rows shift; no soft lift; nothing on touch | Partial |
| Header | Solid paper bar (94% opaque), border after scroll, hides on scroll down | Not transparent at top, no glass |
| Nav underline | Animated underline on hover and active | OK |
| Mobile menu | Full-screen dark overlay, Esc closes, scroll lock | **No focus trap, no staggered reveal** |
| Reduced motion | Everything shown static | OK |
| No-JS | Content visible; 2.5 s failsafe | OK |

## Page by page

### Home `/`
| # | Section | Icons | Anim | Flat? / AI-feel |
| --- | --- | --- | --- | --- |
| 1 | Hero (headline, intro, CTAs, system diagram) | ArrowUpRight, ArrowDown | Line mask on the headline; diagram draws in on load | Strong |
| 2 | Proof strip (4 numbers + brands list) | — | Fade only | Flat; numbers should count up; brand list is a plain wrap |
| 3 | Studio intro + ecosystem venn | Check ×3 | Fade | **The venn shows overlaps, not divisions → services.** It doesn't explain the offer |
| 4 | Client journey (7 stops) | — | Stops fade | Line is static; no scroll draw |
| 5 | Three divisions (01/02/03 panels + art) | — | Fade | **Division art (browser with blue blocks, play button + bar chart) reads as stock/AI illustration** |
| 6 | Industries list | 5 Lucide icons + ArrowRight | Fade | OK as a list, but pictograms are generic |
| 7 | Featured work (4 cards) | ArrowUpRight | Image clip | OK |
| 8 | Process (5 stages, dark) | — | GSAP line + steps | Good; deliverables are tiny |
| 9 | Hybrid model (Khizar + specialists) | — | Fade | OK |
| 10 | Engagement models (4-row table) | Lucide per row | Row fade | **Table reads like a spreadsheet; brief asks for a 3-way comparison** |
| 11 | Insights (3 rows) | ArrowUpRight | Fade | OK |
| 12 | CTA band | ArrowUpRight, MessageCircle | **Headline invisible (bug)** | — |

### Services `/services`
Hero · ecosystem venn (duplicate of home) · service list by division (Lucide icon each) · journey (duplicate) · process (duplicate) · engagements table (duplicate) · CTA (bug). **Four modules repeat the home page**; acceptable as a hub, but they need the upgraded versions.

### Service detail `/services/[slug]` (×7)
Hero (division chip) · "Is this you?" numbered list · "What usually goes wrong" **3-column grid** (dark) · "How we do it" **4-column grid** · deliverables list + one 96 px icon at stroke 0.9 (**inconsistent**) · outcomes list · related projects · **FAQ broken: question column squeezed to 84 px** (**P0 bug**) · related services (3 cards) · CTA (bug). The three grids in a row feel templated.

### Industries `/industries` + `/industries/[slug]` (×5)
List (same as home) · capability matrix table · CTA. Detail: hero · realities · experience aside · "how we help" cards with icons (32 px, off-scale) · touchpoints checklist · related work · CTA.

### Work `/work` + `/work/[slug]` (×5)
Filter chips + cards + archive. Case study: hero image, spec table, story chapters, dark gallery, more images, next project. Motion is the best on the site (image clips); no parallax.

### About `/about`
Hero with portrait (image clip) · story · career timeline · hybrid model · principles (dark) · tools · CTA (bug). Career timeline has no drawn line.

### Insights, Contact, Packaging brief tool, Legal, 404
Simple, consistent. Contact and the tool have no motion beyond fades; legal pages have none (fine).

## Prioritised fix list

1. **P0 bugs:** invisible CTA-band headline; broken FAQ width on service pages; no focus trap in the mobile menu.
2. **One motion system:** GSAP + ScrollTrigger loaded once with shared presets (line mask, fade + 24 px rise, 0.06 s stagger, image clip + scale 1.08 → 1, SVG draw then node fade, count-up, ≤ 8% parallax); one ease (`cubic-bezier(0.16,1,0.3,1)` / `expo.out`); Lenis smooth scroll synced to ScrollTrigger; Astro View Transitions (< 400 ms).
3. **Infographics that explain:** rebuild the ecosystem as divisions → services (hover or tap highlights a division); journey line draws on scroll; process steps show real deliverables; engagement models as a 3-way comparison (project / monthly partnership / full transformation); industry cards with custom pictograms.
4. **Replace the stock-style division art** with diagrammatic artwork in the same print-production language as the hero.
5. **Icons:** normalise to 16/20/28 px at stroke 1.5 via one component; custom SVG pictograms for industries and division services where Lucide is generic.
6. **Header:** transparent at the top, glass after 40 px (solid fallback), smooth hide/show; mobile menu with staggered links and focus trap.
7. **Cards:** soft lift + image zoom on hover, pressed state on touch; magnetic effect on the main hero CTA only.
8. Break up the repeated grids on service pages (problem → approach as a connected sequence).
