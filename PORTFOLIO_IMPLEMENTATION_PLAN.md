# Portfolio Direction & Implementation Plan

## Confirmed direction
- **Audience:** Hybrid — recruiters / hiring managers and prospective clients.
- **Positioning:** Lead-level Brand Identity & Packaging Design.
- **Visual direction:** Editorial — strong typography, clear hierarchy, generous whitespace, restrained motion, and project-led storytelling.
- **Core proof:** 6+ years of experience and 450+ product packaging lines. Keep these claims consistent and explain the scope accurately in case studies.

## Repository audit
The existing static HTML/CSS/JavaScript architecture is a good base: shared config in `js/config.js`, project content in `content/projects.json`, rendering in `js/render.js`, and page shells in HTML. No framework migration is justified.

### Gaps identified
1. Homepage language reads as a general independent designer rather than a lead-level systems thinker.
2. The first-screen conversion path primarily targets project enquiries; recruiters need a direct resume route.
3. The experience timeline is too thin to communicate the breadth of relevant work.
4. The strongest scale proof (450+ product packaging lines) needs consistent wording.
5. Editorial art direction should be expressed through typography, spacing, and image hierarchy, not more animation.

## Implementation completed in this pass
- Repositioned the homepage and shared site config around lead-level brand identity and packaging systems.
- Rewrote the homepage hero to emphasise strategic direction, production-ready execution, and scalable systems.
- Added a visible resume action beside the work and project paths.
- Updated selected-work intro copy to frame the portfolio around intent and system thinking.
- Refined About page introduction and experience story, including the JoJo packaging scale and known contract roles.
- Added a restrained editorial CSS layer while retaining the existing brand palette, components, and responsive architecture.
- Updated page-level SEO title and descriptions where touched.

## Next implementation priorities
### P1 — Project proof and case-study depth
- Reorder featured work to lead with the most relevant identity and FMCG packaging case studies.
- Develop JoJo as a systems case study: business context, SKU architecture, design rules, production constraints, and scale.
- Expand BIOXY and Synvora with concise role / challenge / approach / outcome metadata.
- Clearly label personal, agency, and in-house contributions; publish only work cleared for public display.

### P2 — Hybrid conversion
- Add a dedicated hiring / resume page or section with role focus, experience, tools, location, and downloadable CV.
- Keep a separate project-enquiry path with service scope and contact form.
- Ensure each case study has a clear next step for either hiring or project enquiry.

### P3 — Quality assurance
- Verify resume file freshness and download behavior.
- Check mobile hero wrapping, navigation, project grid, and timeline.
- Test all CTA targets, contact form delivery, cookie consent, theme toggle, and project filters.
- Validate metadata, canonical URLs, structured data, keyboard focus, image alt text, and reduced-motion behavior.
- Run Lighthouse / Core Web Vitals and inspect deployed Vercel output before considering the work finished.

## Accuracy / approval checks
- Confirm whether “Lead” should imply formal team management or lead-level design ownership.
- Verify exact dates and public naming for Pistowl and other contract roles before adding date labels.
- Confirm that 450+ refers to product packaging lines and that the relevant work can be shown publicly.
- Confirm resume PDF is the latest approved CV.
