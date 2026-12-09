# MBK website revamp — report

Branch: `revamp/mbk-studio` (also pushed as `ccr-f18f3201-vaf6uy`). **Not merged into `main` and
not deployed to production.** Both need your approval.

## 1. What changed

The single-page portfolio (hand-written HTML, `js/config.js` rendering, preloader, custom
cursor, fake language switcher) has been replaced by a multi-page **Astro** site that
positions MBK as a *founder-led, AI-powered, human-directed creative and digital growth studio*:
**Building brands. Creating digital growth.**

### Sitemap (32 generated pages)

| Section | Routes |
| --- | --- |
| Home | `/` — hero system diagram, proof strip, ecosystem venn, client journey, three divisions, industries, featured work, process timeline, hybrid team model, engagement models, insights, CTA |
| Services | `/services` and 7 service pages: brand-identity, packaging-design, website-design-development, ecommerce-development, seo, video-production, content-social-media |
| Industries | `/industries` (capability matrix) and 5 industry pages |
| Work | `/work` (division filter and archive) and 5 case studies |
| About | `/about`: founder story, career timeline, hybrid model, principles |
| Insights | `/insights` and 3 articles |
| Contact | `/contact`: qualified enquiry form |
| Tool | `/tools/packaging-brief` (the former Packaging Intelligence page, same API) |
| Legal | `/privacy`, `/terms`, `/refund-policy` |
| System | `404`, `sitemap.xml`, `robots.txt`, `llms.txt` |

### Design system: "Press Proof"

The visual language comes from print production, Khizar's home ground: crop marks,
registration targets, dielines and colour swatches, on warm paper stock.

- **Colour:** paper `#f3eee5`, ink `#16130f`, plus one ink per division: vermilion
  `#e4472a` (Brand & Creative), cobalt `#3049d1` (Website & Digital) and ochre `#d59a2b`
  (Content & Growth). Text-safe variants are used for small type to keep AA contrast.
- **Type:** Fraunces (display, soft "wonky" italics for emphasis), Instrument Sans (body) and
  JetBrains Mono (spec-sheet labels). All are self-hosted, with no Google Fonts request.
- **Diagrams** (`src/components/diagrams/`): hero system (dieline → browser → growth curve),
  ecosystem venn, client journey, division artwork, process timeline and hybrid team model.
  All are inline SVG, so they stay crisp, light and accessible.
- **Motion:** IntersectionObserver reveals, with GSAP/ScrollTrigger loaded only on pages with
  scroll-linked drawings. All motion is off under `prefers-reduced-motion`, and content is
  visible without JavaScript.

### Removed (per brief)
The preloader and intro greeting, `body{opacity:0}`, the custom cursor, the language
switcher, the theme toggle, FormSubmit, the `js/config.js` runtime rendering and the unused
Decap `admin/config.yml`.

### Preserved
- **Studio OS / admin:** `public/admin/index.html` (served at `/admin/`, same relative
  paths), plus `api/studio/*`, `api/admin/*`, `api/_utils/*` and `scripts/migrations`.
  None of these were edited. No database or schema changes.
- **Project data:** `public/content/projects.json` (still written by the admin) feeds the work
  pages. Case-study narrative lives in `src/content/work/*.md`.
- **GA4:** same measurement ID, same consent storage key and cookie, and the same events:
  `generate_lead`, `contact_whatsapp_click`, `contact_email_click`, `copy_email`,
  `portfolio_behance_click`. New: `packaging_brief_generated` and `data-cta` click labels.
- **Domain:** canonical stays `https://www.madebykhizar.com` (as on `main`). Hosting stays on
  Vercel and DNS on Cloudflare; nothing was changed in either.
- **Legacy URLs:** permanent redirects in `vercel.json` for every old `.html` and
  `/projects/*` URL, with no chains.

## 2. Contact form

`POST /api/contact` (logic in `api/_handlers/contact.js`) handles the form with:
- server-side validation of every field against allow-lists;
- spam traps: a honeypot field `fax` and a 3-second minimum fill time;
- an in-memory rate limit of 5 submissions per IP per 15 minutes (per function instance);
- optional Cloudflare Turnstile verification;
- delivery through Resend, with `reply_to` set to the visitor and all HTML escaped.

**Until `RESEND_API_KEY` is set on Vercel, the form returns `503 not_configured` and shows
visitors your email and WhatsApp instead**, so no enquiry silently disappears.

| Variable | Notes |
| --- | --- |
| `RESEND_API_KEY` | Required to send. Resend has a free tier; you need to sign up, so no account was created |
| `CONTACT_FROM_EMAIL` | Verify `madebykhizar.com` in Resend, then e.g. `MBK Website <hello@madebykhizar.com>`. Verifying the domain needs DNS records in Cloudflare, which **you** must add |
| `CONTACT_TO_EMAIL` | Defaults to `madebykhizar@gmail.com` |
| `TURNSTILE_SECRET_KEY` and `PUBLIC_TURNSTILE_SITE_KEY` | Optional; create in the Cloudflare dashboard. Set both, then redeploy |

### Serverless function limit (Vercel Hobby: 12)

Main already used all 12 Hobby-plan functions, so adding a contact endpoint failed the first
preview build ("No more than 12 Serverless Functions"). Instead of touching Studio OS, the two
**public** endpoints now share one function, `api/public.js`. Rewrites in `vercel.json` keep
both URLs, `/api/contact` and `/api/ai/packaging-brief`, unchanged. The packaging brief handler
code is unchanged; it only moved to `api/_handlers/`. A test fails if the count goes over 12.
Upgrading to Vercel Pro would also lift the limit, but that is a spending decision for you.

## 3. Content to verify before launch

Demo or unconfirmed content is in place as you asked. **Please confirm or replace each item:**

1. **"25+ brand identity systems"** (`src/data/site.ts`, `PROOF`): carried over from the old
   site. The other proof numbers (450+ SKUs, 5+ years, 3 sides of the shelf) come from your
   résumé.
2. **Brands worked on** (`BRANDS_WORKED_ON`): GFI · JOJO, Pakson Boss, Hyundai Gujranwala,
   Bioxy, Synvora, Suzuki, Go Petroleum, Sonex, Burger Station, Move Energy and Wirsa. They are
   labelled as brands Khizar has *worked on*, not studio clients. Confirm each one and your
   right to show it.
3. **Case-study framing:** the engagement types for Bioxy, Synvora and Minimal Mark ("Client
   project — …") and the challenge/strategy/outcome text in `src/content/work/*.md` were written
   from the existing project descriptions. No metrics or results were invented. Outcomes are
   described qualitatively. Add real numbers where you have them.
4. **Testimonials:** none are shown. The Minimal Mark quote in `projects.json` was left out
   because its approval is unknown.
5. **Insights articles** (3): written as demo content in your voice, dated Sep–Nov 2026.
   Review them, or set `draft: true` to hide them.
6. **Budget ranges** on the contact form (`under $1.5k` … `$15k+`) and engagement-model
   descriptions: demo values. Adjust them to your real pricing.
7. **Response time** ("usually within one working day") on the contact page.
8. **Legal pages:** drafts, updated for Vercel, Resend and Turnstile. They are not legal advice.

## 4. Testing actually run

| Check | Result |
| --- | --- |
| `astro build` | 32 pages and the sitemap built, 0 errors |
| `astro check` | 0 errors, 0 warnings |
| `npm test` | **84/84 pass**: 41 existing API, security and tenant-isolation tests (unchanged); the SEO suite rewritten for the new build (24: metadata, canonical, JSON-LD, one H1 per page, sitemap, robots, llms.txt, GA4 event names, internal link and asset check across every built page); new contact API and dispatcher (12) and redirect/function-limit (7) tests |
| `npm run scan:secrets` | 0 critical (the Supabase anon key in the admin is a public key, as before) |
| Browser QA (Playwright, local build) | Screenshots at 1440 and 390 px; packaging tool end-to-end with mocked API; contact form invalid/success/503 paths; keyboard tab order and focus rings; mobile menu with Escape; no horizontal overflow; nothing hidden under reduced motion; no JS errors |
| Lighthouse 12, mobile preset (local production build, simulated slow 4G) | Run on 6 pages. Performance 88 on all six; Accessibility 96–97; Best Practices 100 (96 on /work only because the sandbox blocks remote images); SEO 100. CLS 0–0.023, TBT 0–90 ms, LCP 3.4–3.5 s. Re-measure on the Vercel preview, which has a real CDN. |
| Motion and menu QA (Playwright) | Mobile menu: focus moves into the menu, Tab and Shift+Tab stay trapped, Esc closes it and returns focus to the toggle, page scroll locks and unlocks. Header: transparent at top, glass (`blur(14px) saturate(140%)`) after 40 px. Reduced motion: no smooth scroll, 0 hidden elements. JavaScript off: 0 hidden elements. No JS errors on 8 pages × 2 viewports. |

Remote Supabase and Behance images could not load in the sandbox (network policy). They load
on Vercel.

### Round 4 (fonts and mobile density)

- Type is now Outfit (headings, labels, numbers) + Inter (body), with no serif. Accent words in
  headlines use the brand colour. `docs/font-pairings.png` compares the six pairings considered.
- Phones: tighter section spacing and headings, journey notes and division drawings hidden,
  home shows two projects. Home is ~11,300 px tall at 360 px (it was ~22,000 px).
- Lighthouse mobile (local build): home 97 / 96 / 100 / 100, service page 99 / 96 / 96 / 100;
  LCP 2.1 s, CLS 0.

### Round 3 (typography, hero, density)

- Type: Space Grotesk (headings, labels, numbers) + Manrope (body). Fraunces italic is kept
  only for the accent word inside a headline.
- Lighthouse mobile after this round (local build): home 97 / 96 / 100 / 100, LCP 2.1 s;
  service page 98 / 96 / 100 / 100, LCP 2.2 s. CLS 0 on both.
- Home hero is centred and fills the first screen; the four proof figures sit inside it as
  small icon items. The client band is a logo marquee fed at build time from the
  `client_brands` table (public anon key, read-only); if Supabase is unreachable it shows
  the names instead.

### Known costs in the earlier Lighthouse result

- **LCP ~3.5 s:** the brand typeface (Fraunces) is loaded with all its axes (optical size,
  softness, wonk), about 265 KB for roman and italic. The headline style depends on those
  axes. A weight-only file would bring LCP down but change the look, so it was not swapped
  without your decision.
- **Accessibility 96–97:** the only failing check is the large ghost "MBK" wordmark in the
  footer. It is decorative and hidden from screen readers, and its low contrast is
  intentional.

### Motion notes

- Page transitions use the browser's native cross-document View Transitions
  (`@view-transition`), not Astro's ClientRouter, so every page's scripts run normally.
  Browsers without support load pages as before.
- DEMO content: the ecosystem, journey, process and engagement graphics use service names
  and deliverables from `src/data/services.ts`. No figures or client names were added. The
  proof numbers (450+, 5+, 3, 25+) are the existing ones, now counting up.

## 5. Next steps for you

1. Review the Vercel preview for this branch.
2. Confirm the items in section 3.
3. Add `RESEND_API_KEY` (and optionally Turnstile) in Vercel → Project → Settings →
   Environment Variables.
4. When you're happy, approve the merge into `main`. Vercel then deploys production.
