# Final SEO scorecard

2 January 2027. "After" is the branch build, **not the live site**.

## Measured

### Crawl

| | Before (live) | After (branch) |
| --- | --- | --- |
| Indexable pages | 64 | 70 |
| Titles over 65 characters | 20 | 0 |
| Longest title | 74 | 61 |
| Duplicate titles or descriptions | 0 | 0 |
| Pages with exactly one H1 | 64 of 64 | 70 of 70 |
| Broken internal links | 0 | 0 |
| Packaging listing images without description | 29 of 29 | 0 of 29 |
| Work page images without description | 14 of 14 | 3 of 14 (decorative) |
| Pages with the generic share image | 30 | 20 |
| Pages with a share image from another site | 4 | 0 |
| Words per packaging page (median) | 99 | 175 |
| Articles | 3 | 7 |
| Contextual links per article (lowest) | 1 | 3 |
| Automated tests passing | 96 | 116 |
| Words in the Aura Pantry case study | 477 | 840 |
| Words in the Solviva case study | 408 | 688 |

### Lighthouse, mobile, lab

Old and new build on the same local server, one run each. Differences of a few points are normal noise.

| Page | Performance | Accessibility | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Home | 96 → 98 | 96 → 100 | 100 → 100 | 2.1 → 2.1 s | 180 → 100 ms | 0 → 0 |
| About | 100 → 98 | 96 → 100 | 100 → 100 | 1.3 → 1.3 s | 90 → 170 ms | 0 → 0 |
| Packaging service | 100 → 99 | 96 → 100 | 100 → 100 | 0.8 → 0.8 s | 80 → 90 ms | 0 → 0 |
| Packaging library | 97 → 100 | 100 → 96 * | 100 → 100 | 0.8 → 0.8 s | 200 → 70 ms | 0 → 0 |
| Pingos pack | 96 → 98 | 100 → 100 | 100 → 100 | 2.7 → 2.5 s | 30 → 20 ms | 0 → 0 |
| Article (packaging systems) | 100 → 98 | 96 → 100 | 100 → 100 | 0.8 → 1.9 s ** | 60 → 150 ms | 0 → 0 |
| Contact | – → 100 | – → 100 | – → 100 | 0.8 s | 50 ms | 0 |
| Gujranwala (new) | 100 | 100 | 100 | 0.8 s | 40 ms | 0 |
| FAQ (new) | 100 | 100 | 100 | 0.8 s | 60 ms | 0 |
| Packaging cost article (new) | 99 | 100 | 100 | 2.2 s | 30 ms | 0 |
| Aura Pantry case study (new version) | 100 | 97 * | 100 | 0.8 s | 80 ms | 0 |
| Home, desktop | 100 | 100 | 100 | 0.6 s | 10 ms | 0 |

\* The tool measured a menu button while its background was still fading in. The finished button is white on near-black. The same happens with four small labels on the case study, which finish as dark green on white.
\** Articles now open with a real image, so the largest element loads later. It stays under Google's 2.5 s limit.

The live site before this work scored 96–99 for performance and 96–100 for accessibility in the same tool.

**INP cannot be measured in the lab.** TBT is the closest sign. Real-user data needs more traffic.

### Search

| | Value | Source |
| --- | --- | --- |
| Clicks, 28 days to 23 October 2026 | 10 | Search Console email |
| Clicks, 28 days to 31 December 2026 | 15 | Search Console email |
| Google reviews | 0 | Business Profile email, 21 December 2026 |
| Rankings, search volume, backlinks | Not measured | No access |

## Judged

These are my assessments, not measurements. 10 means nothing important is missing.

| Area | Before | After | Reason |
| --- | --- | --- | --- |
| Technical SEO | 8 | 9.5 | Was solid. Schema error, 404s, sitemap images and the Unsplash dependency fixed |
| On-page SEO | 6 | 9 | Titles, alt text, internal links and thin pages fixed |
| Local readiness | 3 | 6 | Website ready. Category, reviews and citations are open |
| GEO readiness | 6 | 8 | Identity is clear and linked. Outside proof is missing |
| AEO readiness | 4 | 8.5 | All seven requested questions have a short and a full answer |
| Performance | 9.5 | 9.5 | Kept |
| Content quality | 5.5 | 8 | Useful and specific. Two case studies now explain the design decisions. Needs your own stories, client quotes and results |
| Conversion | 5 | 7.5 | Hidden section fixed, WhatsApp field, brief tool leads into the form, and no enquiries lost to a wrong clock. Form delivery is unconfirmed |

## Critical issues still open

1. **Contact form delivery is not confirmed.** Send a test enquiry, then configure the email service.
2. **No Google reviews**, and the profile category does not fit.
3. **Client or concept status** of Aura Pantry, Solviva, Habibi, AR Cookware and Opal & Ember is not stated.
4. **Years of experience:** site 6+, résumé PDF 5+. Use one.
5. **Nothing is live yet.** The gains start after the merge.

## Check again on 1 April 2027

Clicks and impressions for the five target searches, number of reviews, enquiries by source, indexed pages (goal: all 70), and real-user Core Web Vitals if Google shows them by then.
