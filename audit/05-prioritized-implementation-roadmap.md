# Implementation roadmap

Made By Khizar · 2 January 2027 · **Status, 2 January 2027: the code work of stages 1 to 3 is done.** Still open in stage 2, because they need the owner: testimonials (U3), "starts from" prices (U4), and a check of the JOJO case study with the former employer (U2). Motion graphics and Meta ads were not added, because no work shows them yet.

IDs refer to reports 01 to 03. Order follows business impact. Effort: S = one small change, M = several files, L = needs your material first.

## Stage 1: critical

| Order | ID | Work | Who | Effort |
| --- | --- | --- | --- | --- |
| 1 | – | Publish the finished round: concept labels, PKR and USD budgets, one Ghouliez Hut design, résumé | Your approval | S |
| 2 | T1 | Make the Services process section readable | Claude | S |
| 3 | C1 | Test the live form, then add the email key | You | S |
| 4 | U1 | Real work first on home, work, footer and packaging service | Claude | S |
| 5 | U9, U6 | Clear headline, WhatsApp in the first view | Claude, you approve the words | S |
| 6 | U11, T7 | Cookie bar and tablet overflow | Claude | S |
| 7 | T2 | Make the GitHub repository private | You | S |
| 8 | L1, L2, S1 | Google reviews, category, Search Console | You | S |

## Stage 2: improvement

| Order | ID | Work | Who | Effort |
| --- | --- | --- | --- | --- |
| 9 | U2 | JOJO case study | You give facts and permission, Claude writes and builds | L |
| 10 | U3 | Three client testimonials | You collect, Claude builds | L |
| 11 | U7 | Show this website as a project | Claude | M |
| 12 | U10 | Shorter home page | Claude | M |
| 13 | S2, services table | Sections for logo, print, landing pages and UI/UX | Claude, you confirm what you sell | M |
| 14 | U5, U4 | Next step after sending, "starts from" prices | Claude, you decide prices | S |
| 15 | U8, T4 | Studio profile instead of résumé, lighter portfolio PDF | Claude | M |

## Stage 3: growth

**Done:** T3 (small policy enforced; the full policy only reports for now, and its messages appear in the browser console), T8 (five unused components removed, pictures kept because Studio data may point to them), S4 (own share image for every service and industry page), L4 (texts ready in report 06). U13: the serif stays.
**Checked, no change:** T6 (services page now measures 97 in the lab). T9 (still no fix without downgrading Astro). U12 (the unused components held much of the blur; what is left is on the header, bars and video).
**Open:** T5 needs a backup and a date. Items 17 and 18 need your photos and material.

| Order | ID | Work | Who | Effort |
| --- | --- | --- | --- | --- |
| 16 | L4, S5 | Directory profiles, same facts everywhere | You, Claude prepares the texts | M |
| 17 | GEO | One original study: local shelf photos with findings | You take photos, Claude writes | L |
| 18 | – | Case studies and articles from `seo-audit/90-DAY-CONTENT-ROADMAP.md` | Both | L |
| 19 | T3, T5, T6, T8, T9 | Security policy, Studio tables, speed and clean-up | Claude. T5 needs a backup and your approval | M |
| 20 | U12, U13 | Flatter surfaces, typeface decision | Claude | M |

## Top 10 issues

1. Services process section unreadable (T1)
2. Form delivery unconfirmed (C1)
3. Concepts shown before real work (U1)
4. No testimonials or reviews (U3, L1)
5. No JOJO case study (U2)
6. Vague headline (U9)
7. Website service without a website project (U7)
8. Wrong Google Business category (L2)
9. Public code repository (T2)
10. Very long home page on phones (U10)

## Top 10 growth opportunities

1. Own "packaging design in Gujranwala". No specialist was found there.
2. Lead with factory and shop-floor experience.
3. JOJO range as the main case study.
4. Five Google reviews in 30 days.
5. Free profiles on Clutch, TechBehemoths and DesignRush.
6. Share the packaging brief tool with manufacturers by WhatsApp and LinkedIn.
7. Name the shelf test and show it in each study.
8. Export-ready packaging for UK, US and Gulf brands.
9. Monthly packages for food brands: new SKUs plus content.
10. One original shelf study that others can quote.

## Exact files

| Stage | Files |
| --- | --- |
| 1 | `src/pages/services/index.astro`, `src/components/work/WorkStack.astro`, `src/components/layout/Footer.astro`, `src/data/services.ts`, `src/data/industries.ts`, `src/components/home/HomeHeroGreen.astro`, `src/components/layout/CookieConsent.astro`, `src/components/home/ToolPlay.astro` |
| 2 | `src/content/work/` (new: JOJO, this website), `src/pages/index.astro`, `src/data/services.ts`, `src/pages/contact.astro`, `src/pages/about.astro`, `src/data/site.ts`, `src/components/work/PortfolioBand.astro` |
| 3 | `vercel.json`, `scripts/migrations/004` and `005` (run, not edit), `src/styles/tokens.css`, `src/styles/global.css`, `package.json`, five unused components |

Not touched in any stage: Supabase data, Studio APIs, environment variables, DNS.

## Rules for every stage

Tests before and after, a Vercel preview first, and the live site only after your approval. Results are measured on 1 February and 1 April 2027 with Search Console and the number of real enquiries.
