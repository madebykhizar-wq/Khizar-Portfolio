/**
 * Questions for /faq and /gujranwala. Service-specific questions live with
 * their service in services.ts; do not repeat one here word for word.
 * Every answer must match ENGAGEMENTS, PROCESS and the career facts in site.ts.
 */
import type { FaqItem } from './services';

export const FAQ_GROUPS: { id: string; title: string; items: FaqItem[] }[] = [
  {
    id: 'studio',
    title: 'The studio',
    items: [
      { q: 'What services does Made By Khizar offer?', a: 'Seven: brand identity, packaging design, website design and development, e-commerce, SEO, video and photography, and content with social media. They can be booked one at a time or combined, so the pack, the website and the posts look like one company.', link: { href: '/services', label: 'See all services' } },
      { q: 'Who does Made By Khizar work with?', a: 'Mostly manufacturers, exporters, FMCG and food brands, textile companies, online retailers and professional service firms. New brands are welcome when they are ready to do the first stage properly.', link: { href: '/industries', label: 'See the industries' } },
      { q: 'Who is behind the studio?', a: 'Khizar Hayat, a brand identity and packaging designer with 6+ years of experience. As an in-house designer at Gujranwala Food Industries he designed packaging for 450+ SKUs. He leads every project himself and brings in specialists when a project needs them.', link: { href: '/about', label: 'About Khizar' } },
      { q: 'Where is the studio, and do you work with companies abroad?', a: 'The studio is in Gujranwala, Punjab, Pakistan. Projects run remotely with clients in other cities and countries, by video call, email and WhatsApp, in English, Urdu or Punjabi.', link: { href: '/gujranwala', label: 'Working with MBK in Gujranwala' } },
      { q: 'Is all the work in the portfolio from MBK clients?', a: 'Most of it is real work for real companies, and each project says in which role. The JOJO range was designed in-house at Gujranwala Food Industries. Three projects are concepts with invented brands: Aura Pantry, Solviva Essentials and Opal & Ember. They are labelled as concepts on their pages.', link: { href: '/work', label: 'See the work' } },
    ],
  },
  {
    id: 'process',
    title: 'Process and timing',
    items: [
      { q: 'What does the branding process look like?', a: 'Five steps: discover, strategize, create, launch and optimize. We first learn the business and its buyers, then agree positioning and scope, then design in two structured review rounds, then hand over print-ready and editable files. The last step reviews what is working and plans the next improvement.', link: { href: '/services/brand-identity', label: 'Brand identity service' } },
      { q: 'How long does a project take?', a: 'A focused brand identity takes about 3–6 weeks. Packaging and website projects usually run 3–12 weeks, depending on the number of packs or pages. A full rebrand with a website runs 3–6 months in phases.' },
      { q: 'What do you need from us to start?', a: 'A few lines about the business, what you want to achieve, and any existing logo, packs or website. For packaging, add the number of products and your printer’s die-lines. One person on your side should be able to approve decisions.', link: { href: '/tools/packaging-brief', label: 'Use the packaging brief tool' } },
    ],
  },
  {
    id: 'pricing',
    title: 'Pricing and ownership',
    items: [
      { q: 'How does MBK charge?', a: 'Projects have a fixed quote for an agreed scope. Ongoing design and content work is a fixed monthly retainer with a minimum of 3 months. You see the scope, the timeline and the fee in writing before any work starts.', link: { href: '/contact', label: 'Ask for a quote' } },
      { q: 'How much does professional packaging design cost?', a: 'It depends on the number of SKUs and pack formats, whether the brand identity exists, how much new artwork is needed and how much print support you want. There is no dependable public price list for Pakistan, so compare fixed quotes against the same written scope.', link: { href: '/insights/packaging-design-cost-pakistan', label: 'Full cost guide with published benchmarks' } },
      { q: 'Do we receive the source files?', a: 'Yes. Identity and packaging projects end with organised master files that your team and your printer can open and use.' },
    ],
  },
  {
    id: 'advice',
    title: 'Branding and packaging advice',
    items: [
      { q: 'How can a startup build a strong brand identity?', a: 'Agree the position first, then build a small identity: a logo that works at small size, two or three colours, one or two typefaces and one image style. Apply it fully to the two or three places customers meet first, and keep it unchanged for a year.', link: { href: '/insights/startup-brand-identity-guide', label: 'Read the startup guide' } },
      { q: 'What makes FMCG packaging effective?', a: 'A shopper should recognise the brand, the product and the variant in about three seconds from a few steps away. That needs one strong visual signal, a clear reading order, easy variant coding, an honest product image and artwork that prints well.', link: { href: '/insights/effective-fmcg-packaging-design', label: 'Six tests for your pack' } },
      { q: 'How do I choose a branding agency in Pakistan?', a: 'Write down what should change after the project, then ask each agency for one relevant case explained from brief to final file, the name of the person who will design it, and written terms on revisions and ownership. Compare prices last, against the same scope.', link: { href: '/insights/how-to-choose-a-branding-agency-in-pakistan', label: 'Seven questions to ask' } },
    ],
  },
];

export const LOCAL_FAQS: FaqItem[] = [
  { q: 'Do you only work with businesses in Gujranwala?', a: 'No. The studio is based here, but it also takes projects from Lahore, other cities in Pakistan, the Gulf, the UK and the USA. The process is the same everywhere.' },
  { q: 'Will I deal with the graphic designer directly?', a: 'Yes. Khizar Hayat answers the first message, asks the questions and leads the design. Specialists join only when a project needs them, for example a camera crew.', link: { href: '/about', label: 'About Khizar' } },
  { q: 'Can you work with a printer in Gujranwala or Lahore?', a: 'Yes. Artwork is prepared on your own printer’s die-lines and specifications, so you can keep the supplier you trust. MBK designs and prepares the files; the printer does the printing.' },
  { q: 'Can we discuss the project in Urdu or Punjabi?', a: 'Yes, in Urdu, Punjabi or English, on WhatsApp, by phone or on a video call.' },
  { q: 'How much will it cost?', a: 'You get a fixed quote for an agreed scope before any work starts. Say so in your message if you need the quote in Pakistani rupees.', link: { href: '/insights/packaging-design-cost-pakistan', label: 'What affects the cost of packaging design' } },
];
