# GEO and AEO strategy

How Made By Khizar becomes easy to understand, verify and quote in Google AI Overviews, ChatGPT Search, Gemini, Perplexity and Bing.

## Principles used

1. **There is no special AI markup.** Google's guidance, read through search summaries because developers.google.com was not reachable from this environment, says normal SEO rules apply to AI features. Helpful, crawlable, factual pages matter.
2. **Google removed FAQ rich results in 2026.** FAQ markup will not create extra lines in Google results. It is kept only where the questions are really on the page, because it still describes the content to other systems.
3. **Nobody can promise a mention in an AI answer.** This plan improves the inputs. It does not guarantee the output.

## Entity: one clear identity

| Fact | Published value | Where |
| --- | --- | --- |
| Name | Made By Khizar, also MBK | Header, footer, schema, llms.txt |
| What it is | Founder-led brand identity and packaging design studio | `/gujranwala`, `/faq`, schema |
| Founder | Khizar Hayat, brand identity and packaging designer | `/about`, article author box, schema |
| Location | Gujranwala, Punjab, Pakistan | Footer, `/gujranwala`, `/contact`, schema |
| Experience | 6+ years; 450+ SKUs **in-house at Gujranwala Food Industries** | `/about`, `/faq`, articles |
| Languages | English, Urdu, Punjabi | `/about`, `/gujranwala`, schema |
| Profiles | Behance, LinkedIn, Instagram, Threads, Facebook | Footer, schema `sameAs` |

Fixed in this work: the assistant and `llms.txt` said 5+ years while the site said 6+. `llms.txt` also described Carrefour and Al-Fatah as brand work, which was not accurate. It now says they were shop-floor roles, marks the GFI work as employment, labels the three concept brands (Aura Pantry, Solviva, Opal & Ember), and lists the new pages.

## Structured data now in place

Each page has one linked graph. Nodes point to each other by `@id`, so a machine can follow: this article was written by this person, who founded this organization, which offers this service.

| Type | Where |
| --- | --- |
| Organization + ProfessionalService, Person, WebSite | Every page |
| WebPage, CollectionPage, ContactPage, ProfilePage | By page type, each with `mainEntity` where one exists |
| Service | 7 service pages |
| FAQPage | 7 service pages, `/faq`, `/gujranwala` |
| Article | 7 insights |
| CreativeWork | 7 case studies, 29 packaging pages (creator: Khizar Hayat, with a credit line) |
| ItemList, BreadcrumbList | Listing pages, all inner pages |

Left out on purpose: ratings, reviews, street address, opening hours, prices and `LocalBusiness` with a full address. None of these is verified for publication.

## Questions answered

| Question | Short answer | Full answer |
| --- | --- | --- |
| What services does MBK offer? | `/faq` | `/services` |
| Who does MBK work with? | `/faq` | `/industries` |
| What is the branding process? | `/faq` | `/services/brand-identity` |
| How much does professional packaging design cost? | `/faq`, packaging service page | `/insights/packaging-design-cost-pakistan` |
| How can a startup build a strong brand identity? | `/faq` | `/insights/startup-brand-identity-guide` |
| What makes FMCG packaging effective? | `/faq` | `/insights/effective-fmcg-packaging-design` |
| How do I choose a branding agency in Pakistan? | `/faq` | `/insights/how-to-choose-a-branding-agency-in-pakistan` |

**Format:** the question is the heading, the first 40–60 words answer it, and the detail follows. Each new article has an "In short" box, an author box and a table or checklist that can be quoted. Each service page has an "At a glance" block with timeline, pricing model and deliverables.

## Crawler access

Checked on the live site on 2 January 2027 with the user agents of Googlebot, bingbot, OAI-SearchBot, GPTBot, PerplexityBot and ClaudeBot: all received status 200 and the full HTML. Content does not depend on JavaScript. Robots rules allow all of them and block only `/admin/` and `/api/`.

`GPTBot`, `ClaudeBot`, `CCBot` and `Google-Extended` also cover AI training. They are allowed today. This helps brand knowledge, but it is the owner's decision.

## What makes AI systems trust a small studio

The website alone is not enough. In order of effect:

1. **Real Google reviews** from real clients (see `LOCAL-SEO-STRATEGY.md`).
2. **The same facts on other sites:** Clutch, DesignRush, TechBehemoths, Sortlist, LinkedIn company page, Behance. Same name, city, services and website.
3. **Case studies with confirmed details:** client, role, scope, and a result the client agrees to publish.
4. **First-hand numbers:** for example, what the same layout looks like in 3 materials, or how many changes come from missing legal text. Nobody else can publish these.
5. **Mentions by others:** supplier pages, printers, local business chambers, design galleries such as Packaging of the World or Dieline.

## Monthly check (20 minutes, free)

Ask ChatGPT, Gemini, Perplexity and Google these five questions in a private window and note whether MBK appears, and which sources are cited:

1. Who designs FMCG packaging in Gujranwala?
2. Packaging design studios in Pakistan for food brands
3. How much does packaging design cost in Pakistan?
4. Who is Khizar Hayat, packaging designer?
5. What is Made By Khizar?

If a source is cited and MBK is not on it, that site is the next place to get listed. If a fact about MBK is wrong, correct it at the source.
