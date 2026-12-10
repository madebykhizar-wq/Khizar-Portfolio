# Launch checklist: MBK revamp (`revamp/mbk-studio`)

Phase 5 of [DESIGN_STRATEGY.md](./DESIGN_STRATEGY.md). Everything below was measured on 10 Dec 2026 against a local production build (`astro build` + `astro preview`). Nothing here has been merged to `main` or deployed to production. **That needs the owner's explicit approval.**

Preview: https://khizar-portfolio-git-revamp-9dc171-madebykhizar-2460s-projects.vercel.app

---

## 1. Blockers: owner input needed before launch

| # | Item | Why it blocks | What to do |
|---|---|---|---|
| 1 | **Contact form email delivery.** `RESEND_API_KEY` is not set in Vercel (production or preview). | Without it `/api/contact` answers `503 not_configured`; visitors see "our online form isn't connected yet" with email and WhatsApp links instead. No enquiry is lost, but the form does not send. | Create a Resend account (it has a free tier), verify the sending domain, then in Vercel → Project → Settings → Environment Variables add `RESEND_API_KEY`, and optionally `CONTACT_FROM_EMAIL` (e.g. `MBK Website <hello@madebykhizar.com>`) and `CONTACT_TO_EMAIL`. |
| 2 | **Hero stat "25+ identity systems".** Source in `src/data/site.ts` is "Previous website statistic — owner to confirm". | The brief forbids unverified numbers. The other three hero stats come from the résumé. | Confirm the number, give a different verified one, or ask for it to be removed. |
| 3 | **Real-device check.** The press-wipe page transition (cross-document View Transitions) cannot be checked in a headless browser. | Device emulation passed (section 2), but a real phone is the final test for transitions, smooth scroll and the sticky bar. | On a phone: open the preview, tap between pages, scroll a service page (sticky bar appears and hides near the end), and use the contact intent buttons. |

## 2. QA results

| Check | Tool | Result |
|---|---|---|
| Accessibility (WCAG 2.1 A/AA and best practice) | axe-core 4, all 33 public pages at 390px and 1440px | **0 violations** apart from the decorative footer wordmark (see 4.2). Fixed in this phase: DEMO badge contrast (4.45 → above 4.5:1), header subtitle contrast over the dark hero, and logo links whose accessible name did not include their visible text. |
| Keyboard | Playwright, Tab through 8 page types | Every focus stop shows a visible ring; skip link moves focus to `<main>`; mobile menu traps focus and closes on Escape, returning focus to the toggle; Work filters and contact intents work by keyboard (arrow keys in the radio group). |
| Layout | Playwright: 320px, iPhone 13, Pixel 7, iPad Mini (portrait and landscape), all pages | No horizontal scrolling anywhere. One tap target under 24px (start-block email link on tablets), fixed. The off-screen element on /contact is the spam honeypot, on purpose. |
| Reveal animations | Playwright, no scroll at load and after a full scroll, 390 / 1440 / 2560px | Everything above the fold is visible at load; nothing stays hidden after scrolling (home, work, case studies, services, industries, about, contact, insights). |
| Links | Script over `dist/` | 2,757 internal links and assets across 34 pages, **0 broken**; same-page anchors resolve. |
| SEO structure | Script over `dist/` | Unique titles and descriptions, one `<h1>` per page, canonical on every indexable page, `og:image` everywhere, sitemap of 31 URLs without `/styleguide`, `/admin` or 404; `/styleguide` and 404 are `noindex`. |
| Tests / types / secrets | `npm test`, `astro check`, `scripts/scan-secrets.js` | 84/84 pass, 0 type errors, 0 critical findings (the only finding is the public Supabase anon key, which is meant to be public). |

### Lighthouse (local preview, mobile emulation)

| Page | Perf | A11y | Best pr. | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` | 98 | 96 | 96* | 100 | 2.3 s | 30 ms | 0 |
| `/work` | 98 | 97 | 96* | 100 | 2.5 s | 20 ms | 0 |
| `/work/bioxy` | 100 | 97 | 100 | 100 | 1.6 s | 10 ms | 0 |
| `/services` | 100 | 96 | 100 | 100 | 0.8 s | 50 ms | 0 |
| `/services/brand-identity` | 99 | 97 | 96* | 100 | 2.2 s | 50 ms | 0 |
| `/industries` | 99 | 96 | 100 | 100 | 2.2 s | 30 ms | 0 |
| `/industries/manufacturing` | 99 | 97 | 96* | 100 | 2.2 s | 40 ms | 0 |
| `/about` | 100 | 97 | 100 | 100 | 1.6 s | 20 ms | 0 |
| `/contact` | 99 | 97 | 100 | 100 | 2.0 s | 30 ms | 0 |
| `/insights` | 99 | 96 | 100 | 100 | 2.2 s | 30 ms | 0 |
| `/insights/packaging-systems-not-single-packs` | 100 | 96 | 100 | 100 | 0.8 s | 30 ms | 0 |
| `/tools/packaging-brief` | 99 | 97 | 100 | 100 | 2.0 s | 0 ms | 0 |
| `/privacy` | 100 | 96 | 100 | 100 | 0.8 s | 0 ms | 0 |

\* The 96 best-practices scores come only from console errors for project images on Supabase and Behance, which the test sandbox cannot reach. They load on Vercel. The remaining accessibility points everywhere are the footer wordmark (4.2).

These are local numbers. Re-run Lighthouse on the Vercel preview, or use PageSpeed Insights after launch, for real-network figures.

## 3. Content still marked DEMO or missing

Nothing on the site is invented. Where data is missing, the page leaves it out or shows a dashed **DEMO** label.

### Case studies (`src/content/work/*.md`)

All five case studies (BIOXY, Synvora, Logofolio Vol. 1, Minimal Mark, Hyundai Gujranwala) are missing the same optional fields:

| Field | Shown as now | Needed |
|---|---|---|
| `results` / `outcomes` | Outcome section: **DEMO** notice "Results for this project are not published yet" | Client-approved results only (e.g. "+38% enquiries in 6 months"). Each `results` item has `demo: true` until confirmed. |
| `city` | Hidden from the meta row | Client city/country |
| `credits` | "Strategy, design & art direction: Khizar Hayat, Made By Khizar" | Any partners (developer, photographer, printer) |
| `brief` | Falls back to the existing `challenge` text | Optional 2–3 sentence brief |
| `coverVideo` | Cover image | Optional muted loop (MP4/WebM) |

Hyundai Gujranwala has only one image and a short write-up. Consider moving it to the archive (`caseStudy: false`) until there is more material.

### Other content
- **Founder note (home):** uses Khizar's own sentence from /about and the existing portrait. If the About intro changes, update `src/components/home/FounderNote.astro` to match.
- **Testimonials:** none on the site, deliberately. One exists in the Studio export (Minimal Mark); publish it only with the client's permission.

## 4. Recommendations (not blocking)

1. **Long titles and descriptions.** About 20 pages have a `<title>` over 70 characters or a description over 160, so Google will truncate them in results (e.g. `/about` title 79, home description 197, `/tools/packaging-brief` description 202). This is existing SEO copy and was left unchanged; shorten it if you want the full text to show.
2. **Footer wordmark contrast.** The giant "Made By Khizar" behind the footer is decorative (`aria-hidden`) at 1.22:1. WCAG exempts purely decorative text, but automated audits still count it (−3 to −4 accessibility points). Keep it as a design choice, or raise it to 3:1 for a clean score.
3. **Optional keys.** `TURNSTILE_SECRET_KEY` + `PUBLIC_TURNSTILE_SITE_KEY` add Cloudflare Turnstile spam protection to the form (the honeypot and timing check work without them). `GEMINI_API_KEY` upgrades the packaging brief tool's AI notes; without it a deterministic generator is used.

## 5. Protected areas (unchanged by the redesign phases)

- `api/studio/*` and `api/admin/*`: no changes on this branch.
- Supabase schema and migrations: no changes.
- Vercel and Cloudflare settings, DNS, nameservers, SSL: untouched.
- Serverless functions: 12 of the Hobby limit of 12. `api/public.js` serves both the contact form and the packaging brief, so **adding any new file under `api/` will break the deployment.**
- Backend-adjacent changes on this branch (from the first revamp commits, not phases 1–5): `api/_handlers/contact.js` (new contact endpoint), `api/ai/packaging-brief.js` moved to `api/_handlers/` behind `api/public.js`, `admin/index.html` moved to `public/admin/`, the unused CMS stub `admin/config.yml` (it still pointed at a placeholder OAuth URL) removed, and redirects for the old `.html` URLs added in `vercel.json`. Check Portfolio Studio at `/admin` on the preview before merging.

## 6. Launch steps (only after approval)

1. Resolve blockers 1–3.
2. Open a pull request `revamp/mbk-studio` → `main` and review the diff.
3. On merge, Vercel builds production from `main` automatically. Watch the deployment reach READY.
4. Smoke test production:
   - home, a case study, a service page, contact form (send one real enquiry), packaging brief tool, `/admin` login
   - old URLs such as `/work.html` and `/projects/bioxy.html` redirect
5. GA4 Realtime: confirm `generate_lead`, `contact_whatsapp_click`, `contact_email_click`, `copy_email` and `portfolio_behance_click` arrive (after accepting the cookie banner).
6. Google Search Console: resubmit `sitemap.xml`, then watch coverage for a week.
7. Rollback if needed: Vercel → Deployments → promote the previous production deployment (instant, no rebuild).
