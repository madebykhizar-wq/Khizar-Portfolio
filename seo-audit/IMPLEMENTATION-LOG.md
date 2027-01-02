# Implementation log

Branch: `claude/practical-pascal-qjhphv` · 2 January 2027 · **not merged, not deployed to production**

## Changes, and why

### Structured data
| File | Change |
| --- | --- |
| `src/lib/schema.ts` | One linked graph. New helpers: `itemList`, `faqPage`, and `webPage` with `mainEntity` and breadcrumb links. Organization has alternate names, languages, service catalogue and service area. Address stays at city level on purpose |
| `src/pages/about.astro` | ProfilePage `mainEntity` (Search Console error) |
| Service, industry, work, insights and packaging pages | `mainEntity`, ItemList on listing pages, CreativeWork for 29 packs |

### Metadata and share images
| File | Change |
| --- | --- |
| `src/components/layout/Seo.astro`, `src/layouts/BaseLayout.astro` | Large image previews allowed, image alt text, author and updated date for articles |
| `src/pages/og/[...file].jpg.ts` | Builds 1200×630 share images from existing artwork during the build. No new dependency |
| `src/lib/text.ts` | Shortens descriptions at a whole word |
| Data files and pages | Titles and descriptions rewritten to the keyword map |

### New pages and content
| File | Change |
| --- | --- |
| `src/pages/gujranwala.astro`, `src/pages/faq.astro`, `src/data/faq.ts` | Local page and FAQ |
| `src/content/insights/*.md` | 4 new articles. 3 older ones have an image, alt text and related links |
| `src/pages/insights/[slug].astro` | Cover image, "In short" box, author box, related links, tables that fit on phones |
| `src/components/ui/RelatedReading.astro` | Lists articles that name a page in their links, so links run both ways without a second list |
| `src/data/services.ts` | Short answer, facts and 11 more questions across the 7 services |
| `src/data/packaging.ts` | 29 descriptions and a credit line per brand |

### Technical
| File | Change |
| --- | --- |
| `vercel.json` | 17 redirects. Longer browser caching for more image folders |
| `src/pages/sitemap.xml.ts` | New pages and 43 images. Dates only where a real date exists |

### Bugs found on the way
| Problem | Fix |
| --- | --- |
| White text on white cards, all service pages | `src/styles/global.css` |
| "Related projects" touching the dark section on the packaging page | `src/pages/services/[slug].astro` |
| A public "Demo" label on case studies without results | Replaced with a plain sentence |
| Small label contrast below 4.5:1, unclear tab names on the home page | `global.css`, `ProcessCards.astro`, `DivisionWheel.astro` |

## Tests

| Check | Result |
| --- | --- |
| `npm run build` | Passes, 72 pages. In this environment the 15 Unsplash photos were served from saved copies, because Unsplash is blocked here. Vercel downloads them normally |
| `npm test` | 110 of 110 pass (96 before) |
| `npm run check` | 0 errors, 0 warnings |
| Secret scan | Passes. It lists the public Supabase key, which is meant to be public |
| Crawl of the build | 70 of 70 sitemap URLs return 200, no broken internal links |
| Structured data | No type errors against the schema.org type library. Google's own test could not be used here |
| Layout | 43 pages at 390 px and 1440 px: no sideways scrolling, no script errors |
| API, admin, database files | No change |
| Vercel preview | Branch builds on Vercel. `/faqs` and `/projects/aura-pantry.html` lead to the right pages there |

New permanent tests in `tests/seo-sitewide.test.js` read every page: unique titles and lengths, valid schema references, FAQ text equal to the visible text, share images, alt text, and a sitemap equal to the indexable pages. They also fail if someone adds ratings, reviews or a street address to the schema without thinking.

**Not tested:** the other 15 new redirects on Vercel itself (the rules are covered by tests), the real contact form, and real phones.

## Waiting for approval

| Item | What it does |
| --- | --- |
| New `public/llms.txt` | Corrects "5+ years" and the Carrefour and Al-Fatah wording, adds the new pages. A safety rule in this environment stopped the change because the file contains the contact email |
| New `public/robots.txt` | Same rules, without the repeated Bingbot line |

## After approval: launch steps

1. Read the 4 articles and the Gujranwala page. They speak in your name.
2. Open the Vercel preview of the branch. Check the home page, a service page and the contact form on your phone.
3. Approve the merge to `main`.
4. In Search Console: submit `sitemap.xml` again, press "Validate fix" on the ProfilePage issue, and request indexing for `/gujranwala`, `/faq`, `/services/packaging-design` and the 4 articles.
5. In Bing Webmaster Tools: import the site from Search Console and submit the sitemap. ChatGPT Search also uses Bing data.
6. Run the home page, `/about` and one article through Google's Rich Results Test.

To undo everything: revert the commits of this branch. No data or settings were changed.
