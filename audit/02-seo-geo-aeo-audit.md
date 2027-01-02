# SEO, local SEO, GEO and AEO audit

Made By Khizar · 2 January 2027 · Scores: SEO 90, local 55, GEO/AEO 78

The technical work was finished earlier today and is live. This report lists what was verified and what is still open. Keyword map and research notes are in `seo-audit/`.

## Verified: no action needed

| Check | Result |
| --- | --- |
| Titles and descriptions | Unique on all 70 pages, none over 65 characters |
| H1 | Exactly one per page |
| Canonicals, sitemap, robots | Consistent. The sitemap equals the indexable pages |
| Broken links, missing images | 0 of 70 pages, 0 of 686 files |
| Redirects | 44 tested live, all end on a working page |
| Structured data | Business, founder, services, articles, projects, FAQ and breadcrumbs, connected by fixed IDs. No ratings or addresses invented |
| Image formats and alt text | WebP with sizes. Alt text on all content images |
| Core Web Vitals in the lab | LCP 0.8 to 2.1 s, CLS 0. Real-user data does not exist yet |
| AI crawlers | Allowed. All text is in the HTML |

## Open SEO issues

| ID | Issue | Current state | Why it matters | Priority | Solution | File | Effort |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | Google has not been told about the new pages | New pages went live today | Indexing takes longer | High | Search Console: submit the sitemap, request indexing for the local page, FAQ, packaging service and 4 new articles | Search Console (you) | S |
| S2 | Logo design has no clear home | It is mentioned inside brand identity | "Logo design" is a common request | Medium | Add a strong section to the brand identity page first. Make a separate page only if Search Console shows searches | `src/data/services.ts` | M |
| S3 | Thin proof on weaker services | Video, e-commerce and social pages have 600 to 630 words and few own examples | Hard to rank, hard to believe | Medium | Add two real examples to each | `src/data/services.ts` | L |
| S4 | 19 pages share one default image | The packaging, work and article pages have their own | Plain previews on WhatsApp and LinkedIn | Low | Own images for services and industries | `src/pages/industries/[slug].astro` and others | M |
| S5 | No outside links known | No backlink tool is connected, so this is not measured | New sites need outside trust | Medium | Directory profiles, Behance links to case studies, partner printers | Outreach (you) | L |

## Local SEO: Gujranwala

| Search | Page that answers it | State |
| --- | --- | --- |
| Branding agency in Gujranwala | `/gujranwala` | Ready |
| Graphic design studio in Gujranwala | `/gujranwala` | Ready |
| Packaging design Pakistan | `/services/packaging-design` | Ready. **Best chance**, no strong local specialist was found |
| Website design agency in Gujranwala | `/gujranwala`, website service | Ready, needs a shown website project |
| Digital marketing agency in Gujranwala | None | Do not target it until you sell and can prove paid advertising |

| ID | Issue | Current state | Why it matters | Priority | Solution | Effort |
| --- | --- | --- | --- | --- | --- | --- |
| L1 | No Google reviews | Profile live since 21 December 2026 | Strongest gap against local firms | **High** | Ask real clients. Target 5 in 30 days. A message is ready in `seo-audit/LOCAL-SEO-STRATEGY.md` | S (you) |
| L2 | Wrong main category | "Advertising agency" | Shows you for the wrong searches | **High** | Choose Graphic designer, or Design agency if offered | S (you) |
| L3 | Address is not decided | Site shows the city, the profile shows an area | Google compares both | Medium | Hide the street address if clients do not visit | S (you) |
| L4 | No directory profiles | Clutch, TechBehemoths and DesignRush hold the first results | Fastest way to be seen locally | High | Create free profiles with the same name, phone and site | M (you) |

The profile itself is not connected here. L1 to L3 come from Google's emails, so check them in the dashboard.

## GEO and AEO: being understood and quoted by AI search

| Check | State | Next step | Priority |
| --- | --- | --- | --- |
| Who MBK is | Clear and the same on site, schema and `llms.txt` | Copy the same two sentences to LinkedIn, Behance and the Google profile | High |
| Founder | Linked to the business, 5 social profiles | Ask former employers for LinkedIn recommendations | Medium |
| Real or concept | Now stated on each project and tested | Goes live with the next approval | High |
| Questions and answers | FAQ page, service FAQs, direct answers at the top of articles | Add real questions clients ask on WhatsApp | Medium |
| Original facts | 450+ SKUs and shop-floor experience | Publish one small study of your own, for example 30 snack packs photographed in Gujranwala shops | **High** |
| Mentions elsewhere | Not found in the searches made | Directories, one guest article, chamber of commerce | High |

`llms.txt` exists, but there is no proof that AI engines use it. No one can guarantee a ranking or an AI citation.
