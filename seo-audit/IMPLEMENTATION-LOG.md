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

### Case studies and photos (second round)
| File | Change |
| --- | --- |
| `src/content/work/aura-pantry.md`, `solviva-essentials.md` | The design decisions, step by step, each with the pictures that show it. Aura Pantry 477 → 840 words and 11 → 26 images, Solviva 408 → 688 words and 4 → 20 images. The text describes only what can be seen in the work or was already in your project notes. No results are claimed |
| `src/content.config.ts`, `src/pages/work/[slug].astro` | New optional `chapters` and `galleryNote` fields. Case studies without them look the same as before. A new row links each case study to every pack in its range |
| `src/lib/projects.ts`, `src/components/ui/Media.astro` | Packaging library photos can be used in case studies, with a smaller file for phones |
| `src/data/extra-projects.ts` | The two Aura Pantry application boards are no longer shown, because one has a caption printed over another. Four clean crops replace them. The original files are kept |
| `src/assets/own/`, `src/assets/stock/`, `src/data/stock.ts` | Your own work replaces stock photos on the packaging, brand, social media and FMCG pages and twice on the home page. The remaining stock photos are saved in the project, so a build no longer needs Unsplash |
| `src/data/packaging.ts` | Solviva rice colour named the same way as on your design board |

### Contact form (second round)
| File | Change |
| --- | --- |
| `src/pages/contact.astro` | The backup service is tried after any server failure, not only when the email key is missing. If both fail, the WhatsApp and email links open with the enquiry already written |
| `src/pages/privacy.astro` | Names FormSubmit as the backup form service. It was in use but not mentioned |

### Enquiries and accessibility (third round)
| File | Change |
| --- | --- |
| `api/_handlers/contact.js`, `src/pages/contact.astro` | Optional WhatsApp number, checked and included in the email. Spam check uses the time the form was open, so a wrong device clock no longer loses an enquiry |
| `src/pages/tools/packaging-brief.astro` | "Turn this into packaging" carries the answers into the contact form. New "Send on WhatsApp" button. Nothing is stored on a server: the answers stay in the visitor's browser tab |
| `src/pages/privacy.astro` | Mentions the optional WhatsApp number |
| `StartRouter.astro`, `WorkIndex.astro`, `DivisionGrid.astro`, `global.css` | Darker green for small text on pale green |
| `PackagingShelf.astro`, `BrandMarquee.astro` | Moving rows can be reached and stopped with the keyboard |
| `src/data/packaging.ts` | One canola oil photo with a wrong logo is hidden. The file is kept |
| `src/data/site.ts` | Unverified "25+" figure removed |
| `src/pages/services/[slug].astro` | Brand and social media pages share their own project images |

### Owner's answers (fourth round)
| File | Change |
| --- | --- |
| `src/content/work/*.md`, `src/data/packaging.ts`, `WorkStack.astro`, `faq.ts`, `portfolio.ts`, `llms.txt` and 2 articles | Aura Pantry, Solviva and Opal & Ember are labelled as concept projects. Synvora is a client project |
| `src/pages/contact.astro`, `api/_handlers/contact.js` | Budgets in PKR and USD, written out in words in the email, the backup email and the WhatsApp link |
| `src/data/packaging.ts` | One Ghouliez Hut display design. Three photos hidden |
| `public/assets/khizar-hayat-resume.pdf` | "5+" is now "6+". Nothing else on the two pages changed. The old file is in the git history |

### Technical
| File | Change |
| --- | --- |
| `vercel.json` | 17 redirects. Longer browser caching for more image folders |
| `public/robots.txt` | Same rules, without the repeated Bingbot line |
| `public/llms.txt` | Corrected facts (see `GEO-AEO-STRATEGY.md`) and links to the new pages |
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
| `npm run build` | Passes, 72 pages, with no photo downloads |
| `npm test` | 118 of 118 pass (96 before) |
| `npm run check` | 0 errors, 0 warnings |
| Secret scan | Passes. It lists the public Supabase key, which is meant to be public |
| Crawl of the build | 70 of 70 sitemap URLs return 200, no broken internal links |
| Structured data | No type errors against the schema.org type library. Google's own test could not be used here |
| Layout | All pages at 320, 390, 768, 1024 and 1440 px: no sideways scrolling, no script errors |
| Contact form | 5 cases in a real browser with simulated answers: normal, no email key, email service fails, server unreachable, everything fails. Nothing was sent to your inbox |
| Accessibility | All pages in the sitemap tested with axe (WCAG 2.2 AA rules): no open problems |
| Packaging brief tool | Walked through on a phone size, from brief to sent enquiry, with simulated network answers |
| Admin, Studio and database files | No change. In `api`, only the contact handler changed |
| Vercel preview | Branch builds on Vercel. `/faqs` and `/projects/aura-pantry.html` lead to the right pages there |

New permanent tests in `tests/seo-sitewide.test.js` read every page: unique titles and lengths, valid schema references, FAQ text equal to the visible text, share images, alt text, and a sitemap equal to the indexable pages. They also fail if someone adds ratings, reviews or a street address to the schema without thinking.

**Not tested:** the other 15 new redirects on Vercel itself (the rules are covered by tests), delivery from the real contact form to your inbox, and real phones.

## After approval: launch steps

1. Read the 4 articles, the Gujranwala page and the Aura Pantry and Solviva case studies. They speak in your name.
2. Open the Vercel preview of the branch. Check the home page, a service page and the contact form on your phone.
3. Approve the merge to `main`. Rounds 1 to 3 were approved and went live on 2 January 2027 (`26a3855`). Round 4 waits for approval.
4. In Search Console: submit `sitemap.xml` again, press "Validate fix" on the ProfilePage issue, and request indexing for `/gujranwala`, `/faq`, `/services/packaging-design` and the 4 articles.
5. In Bing Webmaster Tools: import the site from Search Console and submit the sitemap. ChatGPT Search also uses Bing data.
6. Run the home page, `/about` and one article through Google's Rich Results Test.

To undo everything: revert the commits of this branch. No data or settings were changed.
