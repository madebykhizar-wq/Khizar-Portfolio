# SEO audit report

Made By Khizar · https://www.madebykhizar.com · audited 2 January 2027

## Summary

The technical base was already good: fast pages, clean URLs, one H1 per page, canonicals, a sitemap, no broken links, and full HTML for search and AI crawlers. The problems were elsewhere.

1. **Too little content that answers a buyer's question.** Nothing on price, choosing an agency, or Gujranwala.
2. **Weak evidence pages.** 29 packaging pages with about 99 words each, and no image descriptions.
3. **Broken connections.** Incomplete structured data on `/about`, articles with one internal link each, and generic share images.
4. **Almost no outside proof.** A new Google profile with no reviews. Code cannot fix this.

All safe code fixes are done on the branch `claude/practical-pascal-qjhphv`. **Nothing is live until you approve a merge.** Items 1–3 are fixed there. Item 4 needs you.

## How it was checked

| Check | Tool | Scope |
| --- | --- | --- |
| Crawl before | Own crawler on the live site | 64 sitemap URLs |
| Crawl after | Same crawler on the new build | 70 sitemap URLs |
| Speed and accessibility | Lighthouse (lab data), mobile and desktop | 11 page runs live, then the old and new builds on the same local server |
| Bot access | Requests with 6 search and AI user agents | Live site |
| Redirects | Old and likely URLs requested live | Live site |
| Structured data | schema.org type library and own tests | Every page |
| Search signals | Search Console and Business Profile notification emails | October–December 2026 |
| Competitors | Live web searches | 3 keyword groups |

**Not checked, because access is missing:** Search Console reports themselves, Analytics reports, Google's Rich Results Test, real-user Core Web Vitals, backlinks, search volumes, and the Business Profile dashboard. PageSpeed Insights refused requests (quota), so Lighthouse was run locally.

## Findings

Priority: **P1** affects indexing, trust or enquiries now · **P2** clear gain · **P3** small or later.
Status: **Done** = on the branch and tested · **Owner** = needs you · **Later** = recommended.

### Technical

| # | Current issue | Why it matters | Solution | Priority | Status |
| --- | --- | --- | --- | --- | --- |
| T1 | `/about` ProfilePage had no `mainEntity`. Google reported a critical error on 19 December 2026 | The founder profile is not eligible and the identity is unclear | `mainEntity` now points to Khizar Hayat. After launch, press "Validate fix" in Search Console | P1 | Done, then Owner |
| T2 | More than 10 old or likely URLs returned 404, for example `/projects/aura-pantry`, `/portfolio.html`, `/insights.html`, `/blog` | Old links and visits are lost | 17 permanent redirects added, each in one step | P2 | Done |
| T3 | Organization, person, page and breadcrumb data were only partly linked | Search and AI systems have to guess relationships | One linked graph per page. A test fails if a reference is broken | P2 | Done |
| T4 | Sitemap listed no images | Packaging images are a real search asset | 43 images added to the sitemap | P2 | Done |
| T5 | Search Console reported "redirect error", 403 and "alternate canonical" in October 2026 | Could mean blocked pages | Not reproducible on the current site, which was rebuilt since. Check the Pages report again | P2 | Owner |
| T6 | Builds download 15 stock photos from Unsplash | If Unsplash is down, the site cannot be published | The photos are now stored in the repository, and your own work replaces them where it fits | P2 | Done |
| T7 | Bingbot was named in two robots.txt groups | Harmless, but unclear | Simplified, with the same rules for every crawler | P3 | Done |
| T8 | No Content Security Policy header | Security, not ranking | Add in report-only mode first, because Analytics, Supabase and Calendly must keep working | P3 | Later |

### On-page and content

| # | Current issue | Why it matters | Solution | Priority | Status |
| --- | --- | --- | --- | --- | --- |
| C1 | 20 of 64 titles were longer than 65 characters | Google cuts them or rewrites them | All rewritten. The longest is now 61. All titles and descriptions are unique | P2 | Done |
| C2 | 29 packaging pages had about 99 words | Thin pages rarely rank | Each has its own description written from the actual pack, a credit line, a service link and related packs | P1 | Done |
| C3 | `/work` and `/work/packaging` images had no descriptions (43 images) | No image search, poor accessibility | Descriptive alt text. Decorative images stay empty on purpose | P1 | Done |
| C4 | No page on price, choosing an agency, startup identity or what makes packaging effective | These are the questions people and AI tools ask | Four articles. The cost article links to its sources | P1 | Done, please review |
| C5 | No FAQ page | Basic questions had no clear answer | `/faq` with 14 questions | P2 | Done |
| C6 | Service pages had no short summary | Hard to scan and quote | "At a glance" block: what, for whom, timeline, pricing model, deliverables | P2 | Done |
| C7 | The packaging service page showed BIOXY and a logo collection as related work | Weak proof for a packaging buyer | Now Aura Pantry and Solviva. Food industry page corrected as well | P2 | Done |
| C8 | Each article had one contextual internal link | Articles are hard to find | Articles link to services and services link back automatically. Now 3 or more links each | P2 | Done |
| C9 | 30 pages shared one generic preview image, and 4 used images from another website | Weak previews on WhatsApp and LinkedIn | 1200×630 previews made from the real work | P2 | Done |

### Trust and accuracy

| # | Current issue | Why it matters | Solution | Priority | Status |
| --- | --- | --- | --- | --- | --- |
| A1 | Image descriptions said packs were "designed by Made By Khizar", including JOJO | JOJO was made during employment | Changed to Khizar Hayat. JOJO pages say "in-house at Gujranwala Food Industries" | P1 | Done |
| A2 | Site said 6+ years, assistant, proof list and résumé said 5+ | Conflicting facts reduce trust | You confirmed 6 years. Everything says 6+, the résumé PDF included | P1 | Done |
| A3 | `llms.txt` lists Carrefour and Al-Fatah as "retail and brand work", and still says 5+ | They were shop-floor roles. AI tools may repeat it | Corrected | P1 | Done |
| A4 | The Synvora page mixed "Client" and "Concept project" | Misleading | You confirmed it is real work. It says "Client" again | P2 | Done |
| A5 | Client or concept was not stated for five brands | Buyers will ask | You confirmed: Aura Pantry, Solviva and Opal & Ember are concepts, the rest is real. The three are labelled on every page that presents them, and a test keeps it that way | P1 | Done |
| A6 | "25+ identity systems" had no source | Unverified claim | It was stored in the code but not shown on any page. Removed. Send me the list of identities if you want the figure on the site | P2 | Done |
| A7 | The packaging service page opens with a stock photo of another company's soap | A packaging designer showing someone else's pack | Now shows the Aura Pantry crate. Brand, social media, FMCG and home page photos also show your own work | P2 | Done |
| A8 | One Aura Pantry canola oil close-up showed a different logo | A detail a packaging buyer notices | No longer shown | P2 | Done |
| A9 | The Ghouliez Hut display had four different headers in photos 1, 4, 6 and 9 | Buyers cannot tell which design was made | Only the castle display (photo 1) is shown, because its lettering matches the candy box. The other three are hidden, not deleted | P2 | Done |

### Conversion

| # | Current issue | Why it matters | Solution | Priority | Status |
| --- | --- | --- | --- | --- | --- |
| V1 | **The contact form's email service is not configured.** No email key was found in the production settings, so the form falls back to a third-party form service and then to a "please email or WhatsApp" message | Enquiries may be delayed or lost | The branch now tries the backup service after any server failure, and the WhatsApp and email links open with the enquiry already written. Still needed: send one real test enquiry today. Then add `RESEND_API_KEY` and the contact address in Vercel | **P1** | Owner |
| V2 | **White text on white cards** in the "What usually goes wrong" section of all 7 service pages | Visitors could not read the section | Fixed | **P1** | Done |
| V3 | Budget options were only in USD and started at "Under $1,500" | Local clients may leave | Two scales now: PKR (under 50k to 400k+) and USD (under 500 to 5,000+). Based on published prices, see `INTERNATIONAL-SEO-STRATEGY.md` | P2 | Done |
| V4 | No spam protection key is configured | Spam risk | Add Cloudflare Turnstile keys (free) | P3 | Owner |
| V5 | Gmail address on a business site | Less trust for foreign buyers | Email on your own domain | P2 | Owner |
| V6 | **A visitor whose device clock runs fast was treated as a spam robot.** They saw "Thank you", but nothing was sent | Lost enquiries that nobody notices | The form now measures how long it was open, without using the clock | **P1** | Done |
| V7 | The form had no place for a WhatsApp number | Most local clients reply there, not by email | Optional WhatsApp field. On phones it takes the place of the website field, so the form still fits one screen | P1 | Done |
| V8 | After using the packaging brief tool, a visitor had to type everything again to contact you | The warmest visitors drop out | The answers are now written into the contact form, and a "Send on WhatsApp" button does the same there | P1 | Done |
| V9 | The brief tool was described as "human-reviewed" in search results | Not true: the brief appears at once | Wording corrected | P2 | Done |
| V10 | "Start a project" and similar small green labels were below the contrast limit on 65 pages | Hard to read in daylight | Darker green from your own palette | P2 | Done |
| V11 | Moving rows on the home page could not be stopped with a keyboard | Accessibility rule | They stop when focused | P3 | Done |

### Local and off-page

| # | Current issue | Why it matters | Solution | Priority | Status |
| --- | --- | --- | --- | --- | --- |
| L1 | No local page | Nothing to rank for Gujranwala searches | `/gujranwala` | P1 | Done |
| L2 | Google profile category is "Advertising Agency" | Does not match the service | See `LOCAL-SEO-STRATEGY.md` | P1 | Owner |
| L3 | No reviews | Largest gap compared with local competitors | Ask real clients, message included | P1 | Owner |
| L4 | Directory profiles not confirmed | Directories hold page one in Gujranwala | Clutch, TechBehemoths, DesignRush, Sortlist | P2 | Owner |

### Speed and accessibility

Already good before this work, and kept. See `FINAL-SEO-SCORECARD.md` for numbers. Small text contrast problems and unclear button names on the home page were fixed.

## What was already right and was not changed

URL structure, design, animations, Studio OS, admin, API, database, environment settings, cookie consent, analytics events, and the existing redirects.
