# Complete website audit

Made By Khizar · https://www.madebykhizar.com · 2 January 2027

## 1. Executive summary

The site is technically strong: fast, accessible, well indexed and honest. **It does not yet prove enough.** A buyer sees polished work, but three of the first four projects are concepts, there are no client words, and no price guide. One section on the live Services page cannot be read at all.

Fix that section, confirm that enquiries arrive, and lead with real work. These three matter more than any new design.

**Overall score: 73 / 100.** It is the plain average of the ten scores below. The scores are professional judgement. Measured values are marked as measured.

## 2. Category scores

| | Area | Score | Main reason |
| --- | --- | --- | --- |
| A | Homepage and positioning | 72 | Clear niche, vague headline, concepts shown first |
| B | Services architecture | 70 | Three divisions exist. Several services you listed have no page or section |
| C | Portfolio and case studies | 74 | Strong images and two detailed studies. No study for JOJO, the best proof |
| D | About and credibility | 62 | 450+ SKUs is well explained. No client testimonials or reviews |
| E | UX, UI and visual design | 76 | Consistent and premium. Very long on phones, one unreadable section |
| F | Conversion | 64 | Good form and WhatsApp. Little proof near the buttons, delivery unconfirmed |
| G | SEO | 90 | No technical errors found in the crawl |
| H | Local SEO | 55 | Good local page. No reviews, wrong profile category, no directory profiles |
| I | GEO and AEO | 78 | Clear facts and structured data. Few outside sources mention MBK |
| J | Performance and security | 86 | Fast. No content security policy, public code repository |

## 3. What was checked, and how

- **Version:** branch `claude/practical-pascal-qjhphv`. The live site has everything except the last round (concept labels, PKR budgets, one Ghouliez Hut design, résumé).
- **Code:** 47 components, 25 page files, 20 API files, all data files. Astro 7, TypeScript, GSAP, Lenis, Supabase, Vercel.
- **Rendered pages:** all 70 sitemap pages at 320, 390, 768, 1024 and 1440 px, with axe accessibility rules and a separate scan for text that is nearly invisible.
- **Live site:** all 70 pages, 686 images and files, 44 redirects, admin page and APIs. All answered correctly.
- **Tests:** 118 of 118 pass. Type check: 0 errors.
- **Lab speed (measured, mobile, local build):** home 98, contact 99, packaging brief tool 100, work 96, services 91. Accessibility, best practices and SEO are 100 on all five.
- **Not checked:** real phones, real-user Core Web Vitals, delivery to your inbox, search volume, backlinks.

## 4. Critical problems

| ID | Issue | Current state | Why it matters | Priority | Solution | File | Effort |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | **Services page: the "Discover → Optimize" section cannot be read** | Live. White headings and stage names on pale green (contrast 1.0 to 2.0) | Visitors comparing services see empty cards | Critical | Remove the dark wrapper around the section, so it looks like the home page | `src/pages/services/index.astro` line 51 | S |
| C1 | **Form delivery is unconfirmed** | The email key is not set, so enquiries depend on a free backup service | Every lost enquiry is lost income | Critical | Send one real test. Then add `RESEND_API_KEY` in Vercel | Vercel settings (you) | S |

T1 has been there since the green theme of 30 December 2026. Earlier checks missed it: axe and Lighthouse do not judge text on gradients, so they still give this page 100 for accessibility. The new scan for invisible text found it on this page only.

Effort: **S** = one small change. **M** = several files. **L** = needs your photos, facts or decisions first.

## 5. Technical, performance and security issues

| ID | Issue | Current state | Why it matters | Priority | Solution | File | Effort |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | Code repository is public | Anyone can read the code and the strategy reports, including these. No secrets were found in it | Competitors can read your plans | High | Make it private on GitHub, then check that the next Vercel build still runs | GitHub settings (you) | S |
| T3 | No content security policy | Other security headers are set | Limits the damage of an injected script | Medium | Add a report-only policy first, enforce it after a week without errors | `vercel.json` | M |
| T4 | Portfolio PDF is 60.5 MB | Offered as a button on the home and work pages | On mobile data most people will give up | Medium | Export a version under 15 MB | `public/assets/portfolio`, `PortfolioBand.astro` | M |
| T5 | Two Studio tables are missing | The database says it does not know `proof_approvals` and `preflight_checks`, although the code expects them | Those Studio features probably fail. The public site is not affected | Medium | Back up, then run migrations 004 and 005 with your approval | `scripts/migrations/` | M |
| T6 | Services page is the slowest measured | 91, blocking time 370 ms, one run | May feel slow on cheap phones | Low | Measure three times, then load its drawings later | `DivisionGrid.astro`, `DivisionArt.astro` | M |
| T7 | Tool icons stick out 10 px at 1024 px | Only for a moment after resizing or rotating | Small sideways movement on a tablet | Low | Clip the container | `ToolPlay.astro` | S |
| T8 | Unused code | 5 components (2,076 lines) and 6 images are not used by any page | Harder to maintain, no effect on visitors | Low | Delete after one check | `HomeHero`, `WorkReel`, `WorkIndex`, `WorkShowcase`, `WorkFeatured` | S |
| T9 | 5 package warnings (2 high) | All come from one image tool used while building. Visitors never receive it | Low real risk | Low | Update Astro when a fixed version is out. Do not use the forced fix, it downgrades Astro | `package.json` | S |
| T10 | Spam limits are basic | Hidden field, time check, and a limit per server copy | Enough today, weak against a targeted attack | Low | Add the free Turnstile keys if spam starts | Vercel settings (you) | S |

**Security that works (verified):** HTTPS with HSTS, private Studio tables refuse the public key, Studio and admin APIs answer 401 without login, analytics load only after consent, no keys in the code.

## 6. Missing features

1. Client testimonials or reviews.
2. A JOJO case study.
3. A "starts from" price per service.
4. A shown website project (the website service has only a brand project beside it).
5. Sections for logo design, print, landing pages, UI/UX, motion graphics and Meta ads. Add only what you really sell.
6. A next step after the form is sent, such as a booking link.

## 7. Where the rest is

SEO and AI search: `02`. UX, portfolio and conversion: `03`. Competitors: `04`. Order of work, top 10 lists and files: `05`.
