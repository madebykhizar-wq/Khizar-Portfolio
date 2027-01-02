# Made By Khizar — website

The public website for **Made By Khizar (MBK)**, a founder-led creative and
digital growth studio. *Building brands. Creating digital growth.*

- **Framework:** [Astro](https://astro.build) (static output) with GSAP + ScrollTrigger + Lenis for motion
- **Design:** the January 2027 brand identity: off-white page, black words, grey highlighter, yellow for actions only (Geist + Instrument Serif). Colours live in `src/styles/tokens.css`. Older studies: `docs/MONO_DESIGN.md` and `docs/MONO_REPORT.md`
- **Hosting:** Vercel (`dist/` plus the serverless functions in `api/`). DNS stays on Cloudflare.
- **Studio OS / admin:** `public/admin/` and `api/studio/*`, `api/admin/*` are unchanged by the revamp

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 20+) |
| `npm run dev` | Local dev server at `http://localhost:4321` |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run check` | Astro and TypeScript diagnostics |
| `npm test` | API, security and SEO tests (the SEO/link checks need a build: they skip if `dist/` is missing) |
| `npm run test:dist` | Build, then run every test |
| `npm run scan:secrets` | Scan the repository for exposed credentials |

## Where things live

```
src/
  data/site.ts          → contact details, navigation, proof points, career  (single source of truth)
  data/services.ts      → the three divisions, seven services, process, engagement models
  data/industries.ts    → industry pages
  content/work/*.md     → case-study narratives (challenge, strategy, outcomes…)
  content/insights/*.md → articles
  pages/                → one file per route (services/[slug], work/[slug] etc. are generated)
  components/           → layout, UI, home and work sections
  styles/tokens.css     → colours, type scale, spacing, motion (Mono)
  styles/global.css     → base, type, buttons, forms, shared list patterns, motion states
  scripts/              → analytics (consent-aware GA4) and motion presets (motion.ts)
public/
  content/projects.json → project media and metadata managed by the Studio admin
  assets/               → logo, favicons, résumé, project images
  admin/                → Studio admin (unchanged)
api/
  public.js             → one function serving /api/contact and /api/ai/packaging-brief (via vercel.json rewrites)
  _handlers/contact.js  → contact form logic (validation, spam traps, rate limit, Turnstile, Resend)
  _handlers/packaging-brief.js → packaging brief tool logic (moved from api/ai/, unchanged)
  studio/, admin/       → existing functions (unchanged)
```

### Editing content

- **Case-study text:** edit `src/content/work/<slug>.md`. Set `caseStudy: false` to show a
  project only in the archive.
- **Project images and galleries:** keep using the Studio admin. It writes
  `public/content/projects.json`, and the site joins that file to the case study by `slug`.
- **Services, industries, proof numbers:** edit the files in `src/data/`. Anything marked
  `// VERIFY` must be confirmed before launch (see `docs/REVAMP_REPORT.md`).
- **Articles:** add a markdown file to `src/content/insights/`. Set `draft: true` to keep it
  off the site.

## Environment variables (Vercel)

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | for the contact form | Sends enquiries by email. Without it, the form shows an email/WhatsApp fallback |
| `CONTACT_TO_EMAIL` | optional | Inbox for enquiries (default `madebykhizar@gmail.com`) |
| `CONTACT_FROM_EMAIL` | recommended | Verified Resend sender, e.g. `MBK Website <hello@madebykhizar.com>` |
| `TURNSTILE_SECRET_KEY` | optional | Server-side Cloudflare Turnstile verification |
| `PUBLIC_TURNSTILE_SITE_KEY` | optional | Turnstile widget key (build-time; set together with the secret) |

Existing variables used by Studio OS and the AI tool (Supabase, AI provider keys) are unchanged.
Never commit `.env` files.

## Serverless function limit

The Vercel Hobby plan allows 12 functions per deployment. Every `.js` file under `api/` whose
path has no `_` folder counts as one. Add new public endpoints to `api/public.js` and a rewrite
in `vercel.json` rather than as new files. `tests/redirects.test.js` fails if the count goes over 12.

## Redirects

Every legacy URL (`/about.html`, `/services.html`, `/projects/*.html`,
`/packaging-intelligence.html` and others) has a permanent redirect in `vercel.json` to its
new clean URL. `tests/redirects.test.js` guards against redirect chains and broken destinations.

Privacy, terms and refund pages are drafts, not legal advice.
