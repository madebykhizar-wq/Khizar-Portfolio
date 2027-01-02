# UX, UI, portfolio and conversion audit

Made By Khizar · 2 January 2027 · Scores: UX/UI 76, conversion 64, portfolio 74, credibility 62

## Why a good visitor may leave without writing

Verified facts, followed by the likely effect. The effect is judgement, because there is not enough traffic to measure it.

1. **The first proof is not client work.** Aura Pantry, Opal & Ember and Solviva are three of the first four projects, under the line "made for real shelves".
2. **Nobody speaks for you.** There are no testimonials or reviews on the site.
3. **No idea of price.** Every service says "fixed quote" and gives no starting point.
4. **Too much scrolling.** The home page is 25.6 phone screens long.
5. **The headline does not say who it helps.** "Brand & Packaging Built to Command."

## Conversion issues

| ID | Issue | Current state | Why it matters | Priority | Solution | File | Effort |
| --- | --- | --- | --- | --- | --- | --- | --- |
| U1 | Concepts shown first | Home and work order, footer "Latest work" (2 of 3), packaging service (both projects) | Buyers look for real experience | **High** | Put JOJO, Habibi and BIOXY first. Keep concepts after them. Change "made for real shelves" | `WorkStack.astro`, `Footer.astro`, `services.ts`, `industries.ts` | S |
| U2 | No JOJO case study | 16 packs in the library, no story | It is the strongest proof you have | **High** | One study of the range with your role as in-house designer. Check first what your former employer allows | `src/content/work/` | L |
| U3 | No testimonials | None, and none invented | Trust decides between similar studios | **High** | Ask three real clients for two sentences and permission | New block beside the contact buttons | L |
| U4 | No price guide | Budget ranges in the form only | Saves both sides wasted calls | Medium | One "starts from" figure per service, decided by you | `services.ts` | S |
| U5 | Sent message ends the journey | "Thank you", no next step | The visitor is most interested at that moment | Medium | Add "Book a call" and "Continue on WhatsApp" | `contact.astro` | S |
| U6 | WhatsApp is missing from the first desktop view | The main button books a 30-minute call | A call is a big first step. Local clients often prefer WhatsApp (assumption) | Medium | Add it as the second button | `HomeHeroGreen.astro` | S |
| U7 | Website service has no website project | Only the Synvora brand guidelines are shown | You ask people to buy something they cannot see | **High** | Show this website as a project, and any client site you may show | `src/content/work/`, `services.ts` | L |
| U8 | Résumé is offered on the About page | Two page images without selectable text, spelling mistakes ("Skiils", "Sattelite", "Specilist"), and sales increases of 15–20% without a source | Made for employers, not for clients. The site itself makes no sales claims | Medium | Replace it with a one-page studio profile. Keep the résumé for job applications | `about.astro`, `site.ts` | M |

**What already works:** short form with WhatsApp field, PKR and USD budgets, three backup ways when sending fails, packaging brief tool that fills in the form, sticky "Start a project" and WhatsApp bar on phones, tracked buttons and enquiries.

**Lead tracking:** the events are in place. They count only visitors who accept cookies. Mark `generate_lead` as a key event in Google Analytics (you).

## UX and UI issues

The critical one, the unreadable section on the Services page (T1), is in report 01.

| ID | Issue | Current state | Why it matters | Priority | Solution | File | Effort |
| --- | --- | --- | --- | --- | --- | --- | --- |
| U9 | Headline is vague | "Brand & Packaging Built to Command." | The first five seconds decide | **High** | Suggested: "Packaging and brand design for products that compete on the shelf." | `HomeHeroGreen.astro` | S |
| U10 | Home page is long on phones | 15 sections, 25.6 screens | The contact section is at the very end | Medium | Remove the ticker and photo strip, join the numbers with the founder block. Goal: about 15 screens | `src/pages/index.astro` | M |
| U11 | Cookie bar covers the products | First phone view of the home page | Hides the best image | Medium | Show it after the first scroll, or make it one line | `CookieConsent.astro` | S |
| U12 | More gradients and blur than your direction asks for | 95 gradient and 16 blur rules in the code | Flat surfaces look more editorial | Low | Keep the green brand sections, flatten cards and backgrounds | `global.css` and components | M |
| U13 | Second typeface differs from your brief | Geist with Instrument **Serif**. The brief says Instrument **Sans**. It was tried and reverted on 31 December 2026 | Needs one decision | Low | Recommendation: keep the serif. Two similar sans typefaces give little contrast | `tokens.css` | S |

Navigation, spacing, button style, keyboard use and reduced motion were checked and are in order.

## Services architecture

| Division | Service | On the site | Recommendation |
| --- | --- | --- | --- |
| Brand & Creative | Strategy, identity | Own page | Keep |
| | Packaging | Own page, the strongest one | Keep |
| | Logo | Inside identity | Add a clear section |
| | Print | Catalogues mentioned only | Add a section with examples |
| Website & Digital | Websites, e-commerce, SEO | Own pages | Add proof |
| | Landing pages, UI/UX | Mentioned | Add sections to the website page |
| Content & Growth | Social media, content strategy | Own page | Add results when available |
| | Video editing | Inside video and photography | Name it clearly |
| | Motion graphics, Meta ads | Not on the site | Add only if you sell them and can show work |

Do not create a page for every item. Short pages without proof would weaken the good ones.

## Portfolio

- **Good:** clear categories, 29 packs, two studies that explain decisions, role stated for in-house work, visualisations marked as such.
- **Missing:** a real client story with a result. No study reports an outcome, and that is correct until a client confirms a number.
- **Synvora, BIOXY and Minimal Mark** have short studies. Add sketches, rejected routes and one decision each.
