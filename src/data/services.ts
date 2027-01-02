export type DivisionKey = 'brand' | 'digital' | 'growth';

export interface Division {
  key: DivisionKey;
  index: string;
  name: string;
  short: string;
  promise: string;
  summary: string;
  capabilities: string[];
  services: string[]; // service slugs
}

export const DIVISIONS: Division[] = [
  {
    key: 'brand',
    index: '01',
    name: 'Brand & Creative',
    short: 'Brand',
    promise: 'Look like the business you already are.',
    summary:
      'Strategy, identity and packaging systems that make an established business look as credible as it is: on the shelf, in the boardroom and in a buyer’s inbox.',
    capabilities: [
      'Brand strategy',
      'Brand identity & logo design',
      'Brand guidelines',
      'Packaging & FMCG packaging systems',
      'Product labels',
      'Catalogues & marketing collateral',
      'Campaign creative & art direction',
    ],
    services: ['brand-identity', 'packaging-design'],
  },
  {
    key: 'digital',
    index: '02',
    name: 'Website & Digital Experience',
    short: 'Digital',
    promise: 'Turn your website into your best salesperson.',
    summary:
      'Corporate websites, e-commerce and landing pages designed around how buyers evaluate you: fast, findable and built to produce qualified enquiries.',
    capabilities: [
      'Corporate & business websites',
      'Landing pages',
      'E-commerce',
      'Website redesign',
      'UI/UX design',
      'Technical, on-page, local & international SEO',
      'Maintenance & performance',
    ],
    services: ['website-design-development', 'ecommerce-development', 'seo'],
  },
  {
    key: 'growth',
    index: '03',
    name: 'Content & Growth',
    short: 'Growth',
    promise: 'Show the work behind the product.',
    summary:
      'Video, photography and social content that show your factory, products and people, planned as a system so every piece supports visibility and enquiries.',
    capabilities: [
      'Corporate, product & factory video',
      'Product photography & videography',
      'Short-form video & reels',
      'Content strategy',
      'Social media creative & management',
      'SEO content',
      'Lead-generation creative',
    ],
    services: ['video-production', 'content-social-media'],
  },
];

export interface Service {
  slug: string;
  division: DivisionKey;
  name: string;
  navName: string;
  title: string; // <title>
  metaDescription: string;
  headline: string; // can include <em>
  intro: string;
  /** The service in two plain sentences: what it is, who it is for. Shown as 'At a glance'. */
  answer: string;
  /** Short facts next to the answer. Keep in step with ENGAGEMENTS and PROCESS below. */
  facts: { k: string; v: string }[];
  icon: string; // lucide icon component name
  whoFor: string[];
  problems: { title: string; body: string }[];
  approach: { step: string; body: string }[];
  /** Parts of the service people also ask for by name. Each gets an anchor (#id). */
  focus?: { id: string; title: string; body: string; points: string[] }[];
  deliverables: string[];
  outcomes: string[]; // what it helps with, never guarantees
  relatedWork: string[]; // work slugs, shown in this order (the first two)
  related: string[]; // service slugs
  faqs: FaqItem[];
}

export interface FaqItem {
  q: string;
  a: string;
  /** Optional page with the longer answer. */
  link?: { href: string; label: string };
}

export const SERVICES: Service[] = [
  {
    slug: 'brand-identity',
    division: 'brand',
    name: 'Brand Strategy & Identity',
    navName: 'Brand identity',
    title: 'Brand Identity Design in Pakistan | Made By Khizar',
    metaDescription:
      'Brand strategy, logo design, identity systems and guidelines for manufacturers, startups and product brands in Pakistan and abroad. Fixed quote, 3–6 weeks.',
    headline: 'Brand identity that makes an established business <em>look established.</em>',
    intro:
      'Many good companies have outgrown their brand. The product is strong, the factory runs well, the client list is real, but the logo, colours and materials were put together years ago and no longer match the business. We build identity systems that close that gap.',
    answer:
      'Brand identity design gives a business one recognisable look and a clear set of rules: logo, colours, typography, templates and guidelines. MBK builds it for established companies that have outgrown their old logo and for new brands that want to start properly.',
    facts: [
      { k: 'Typical timeline', v: '3–6 weeks' },
      { k: 'Pricing', v: 'Fixed quote for an agreed scope' },
      { k: 'Review rounds', v: 'Two structured rounds' },
      { k: 'You receive', v: 'Logo suite, guidelines and editable master files' },
    ],
    icon: 'Fingerprint',
    whoFor: [
      'Manufacturers and exporters preparing for new markets or distributors',
      'Product brands whose range has grown faster than their visual system',
      'Family businesses moving to a second generation of leadership',
      'Professional service firms that need to look as credible as their work',
    ],
    problems: [
      { title: 'Inconsistent presence', body: 'Every catalogue, truck, carton and post looks slightly different, so the brand never builds recognition.' },
      { title: 'Looks smaller than it is', body: 'International buyers and distributors judge capability by presentation before they ever visit the factory.' },
      { title: 'No rules to hand over', body: 'Printers, agencies and new staff guess at colours and logo use because nothing is written down.' },
    ],
    approach: [
      { step: 'Positioning', body: 'Workshop and research to agree who you serve, what you are known for and how you differ, in plain language.' },
      { step: 'Identity concept', body: 'Logo, typography, colour and graphic language explored as a system, presented in real applications, not on blank slides.' },
      { step: 'System build', body: 'Lock-ups, colour specifications for print and screen, templates and the key touchpoints you use every week.' },
      { step: 'Guidelines & handover', body: 'Practical guidelines and organised master files so suppliers and teams apply the brand correctly.' },
    ],
    focus: [
      { id: 'logo-design', title: 'Logo design', body: 'A logo is the part of the identity people see most, so it has to survive a carton print, a shop sign and a phone icon. It can be a project on its own or the first step of a full identity.', points: ['A new mark, or a careful refresh of the one you have', 'Horizontal, stacked and single-colour versions', 'Tested small, reversed and in one colour', 'AI, SVG, PDF and PNG files'] },
      { id: 'print-design', title: 'Print design', body: 'Sales teams still hand things over. Catalogues, company profiles and stationery are designed from the same rules as the identity and prepared for the printer.', points: ['Company profiles and product catalogues', 'Business cards, letterheads and folders', 'Flyers, banners and exhibition graphics', 'CMYK artwork with bleed and crop marks'] },
    ],
    deliverables: [
      'Brand positioning summary',
      'Primary logo, secondary marks and lock-ups',
      'Colour system (CMYK, Pantone, RGB, HEX)',
      'Typography system',
      'Graphic elements and imagery direction',
      'Stationery, profile and presentation templates',
      'Brand guidelines document',
      'Organised master file library (AI, SVG, PDF, PNG)',
    ],
    outcomes: [
      'A consistent, recognisable presence across every touchpoint',
      'Faster, cheaper production because suppliers have clear rules',
      'A brand that supports premium positioning in conversations with buyers',
    ],
    relatedWork: ['bioxy', 'minimal-mark', 'logofolio-vol-1', 'aura-pantry'],
    related: ['packaging-design', 'website-design-development', 'content-social-media'],
    faqs: [
      { q: 'What is the difference between a logo and a brand identity?', a: 'A logo is one mark. A brand identity is the full system around it: colours, typography, graphic style, templates and the rules for using them, so every pack, page and post looks like the same company.' },
      { q: 'How much does a brand identity cost?', a: 'It depends on how many applications you need, how many people sign off and whether strategy or naming is included. After a short brief you get a fixed quote for an agreed scope, before any work starts.' },
      { q: 'Do you work with startups?', a: 'Yes. New brands usually need less at the start: a clear position, a strong logo, a small colour and type system and the two or three things they will use first. The rest can be added as the business grows.', link: { href: '/insights/startup-brand-identity-guide', label: 'Brand identity guide for startups' } },
      { q: 'Can you keep our existing logo?', a: 'Yes. If the logo still carries recognition, we refine it and build the missing system around it (colours, typography, graphic language and rules) instead of starting over.' },
      { q: 'How long does a brand identity project take?', a: 'A focused identity typically runs 3–6 weeks depending on the number of applications and decision-makers. The proposal sets out the schedule before work starts.' },
      { q: 'Do we get editable source files?', a: 'Yes. You receive organised master files in standard formats so your team and suppliers can work with them.' },
    ],
  },
  {
    slug: 'packaging-design',
    division: 'brand',
    name: 'Packaging & FMCG Packaging Systems',
    navName: 'Packaging design',
    title: 'FMCG Packaging Design Studio in Pakistan | Made By Khizar',
    metaDescription:
      'FMCG and food packaging design, labels and multi-SKU systems by a designer with 450+ in-house SKUs. Print-ready artwork for Pakistan and export markets.',
    headline: 'Packaging built for the shelf, the printer <em>and the range.</em>',
    intro:
      'Packaging is where most product businesses spend the most and plan the least. Khizar has designed packaging for 450+ product SKUs inside a high-volume food manufacturer and worked the retail floor himself, so MBK designs for how products are actually printed, stocked and chosen.',
    answer:
      'MBK designs product packaging from first concept to print-ready artwork: pouches, flow packs, cartons, jars, bottles, labels and display boxes. It suits food, FMCG and consumer brands that need one new pack or a whole range that holds together on the shelf.',
    facts: [
      { k: 'Typical timeline', v: '3–12 weeks, depending on the number of SKUs' },
      { k: 'Pricing', v: 'Fixed quote per pack or per range' },
      { k: 'Review rounds', v: 'Two structured rounds' },
      { k: 'You receive', v: 'Print-ready artwork on your supplier’s die-lines' },
    ],
    icon: 'Package',
    whoFor: [
      'FMCG, food and confectionery manufacturers with growing ranges',
      'Brands launching a new product line or entering modern trade',
      'Exporters adapting packs for GCC, UK or EU requirements',
      'Businesses whose packs were designed one SKU at a time and no longer feel like a family',
    ],
    problems: [
      { title: 'Range chaos', body: 'Each new flavour or size gets designed on its own, so the shelf block never reads as one brand.' },
      { title: 'Print surprises', body: 'Colours, die-lines and finishes fail at the printer, costing plates, time and stock.' },
      { title: 'Lost at shelf distance', body: 'The pack looks fine on screen but disappears from three metres away among competitors.' },
    ],
    approach: [
      { step: 'Category & shelf audit', body: 'Competitor packs, retail context, pack formats and legal panel requirements reviewed before design.' },
      { step: 'Pack architecture', body: 'A front-of-pack hierarchy and SKU system (brand, variant, claims, size) that scales across the range.' },
      { step: 'Design & mock-ups', body: 'Concepts on real die-lines with realistic 3D mock-ups and shelf simulations.' },
      { step: 'Artwork & print support', body: 'Print-ready artwork on supplier die-lines with colour specs, and support during proofing.' },
    ],
    deliverables: [
      'Category and shelf audit',
      'Packaging architecture and SKU system',
      'Front, back and side panel design',
      'Label design',
      'Print-ready artwork on supplier die-lines',
      'Colour and finish specifications',
      'Packaging mock-ups for sales and e-commerce',
      'Range extension templates',
    ],
    outcomes: [
      'A product range that reads as one brand on shelf',
      'Fewer print-stage errors and reprints',
      'Packaging imagery ready for catalogues, websites and marketplaces',
    ],
    relatedWork: ['jojo', 'bioxy'],
    related: ['brand-identity', 'video-production', 'ecommerce-development'],
    faqs: [
      { q: 'How much does packaging design cost?', a: 'The main drivers are the number of SKUs, the number of pack formats, whether the brand identity already exists, and whether 3D mock-ups and print support are included. You get a fixed quote after a short brief.', link: { href: '/insights/packaging-design-cost-pakistan', label: 'What packaging design costs, and why' } },
      { q: 'How long does packaging design take?', a: 'Most projects run 3–12 weeks. A single pack on a known format sits at the short end; a range across several formats takes longer. Waiting for die-lines or legal text is a common cause of delay.' },
      { q: 'Do you design packaging for export markets?', a: 'Yes. Layouts can be planned for bilingual panels and market-specific label information. Your importer or compliance team supplies and approves the legal text, and we make sure it fits and reads clearly.' },
      { q: 'Can you work with our existing printer and die-lines?', a: 'Yes, that is the preferred route. Share your supplier’s die-lines and specifications early so artwork is prepared to their requirements.' },
      { q: 'Do you handle legal text and regulatory checks?', a: 'We lay out the mandatory information you provide and flag common gaps, but final regulatory approval must come from your compliance team or local authority.' },
      { q: 'Can you design a full range at once?', a: 'Yes. Designing the system first and then rolling it out across SKUs is usually faster and more consistent than designing packs one by one.' },
    ],
  },
  {
    slug: 'website-design-development',
    division: 'digital',
    name: 'Website Design & Development',
    navName: 'Websites',
    title: 'Website Design & Development in Pakistan | Made By Khizar',
    metaDescription:
      'Corporate websites, landing pages and redesigns for manufacturers, exporters and B2B firms. Fast, search-ready and built to bring qualified enquiries.',
    headline: 'Websites that answer a buyer’s questions <em>before they ask.</em>',
    intro:
      'For B2B buyers, distributors and importers, your website is the first factory visit. MBK designs and builds corporate websites that explain what you make, prove you can deliver and make it easy to start a conversation.',
    answer:
      'MBK designs and builds corporate websites and landing pages that explain what you make, show that you can deliver and make it easy to enquire. It suits manufacturers, exporters and service firms whose current site is slow, outdated or hard to update.',
    facts: [
      { k: 'Typical timeline', v: '3–12 weeks, depending on pages and content' },
      { k: 'Pricing', v: 'Fixed quote for an agreed scope' },
      { k: 'Review rounds', v: 'Two structured rounds' },
      { k: 'You receive', v: 'A live, search-ready site with analytics and training' },
    ],
    icon: 'MonitorSmartphone',
    whoFor: [
      'Manufacturers and exporters whose site is outdated or hard to update',
      'Companies preparing for trade shows, tenders or new distributors',
      'Service firms that need a credible, fast, mobile-first presence',
      'Businesses launching a product or campaign that needs a focused landing page',
    ],
    problems: [
      { title: 'A brochure, not a tool', body: 'The site lists products but never answers capacity, certifications, MOQ or how to enquire.' },
      { title: 'Slow and invisible', body: 'Heavy pages and missing SEO basics mean buyers never find you through search.' },
      { title: 'Hard to maintain', body: 'Every small change needs a developer, so the site falls behind the business.' },
    ],
    approach: [
      { step: 'Discovery & sitemap', body: 'Audience, buyer questions, content inventory and a sitemap built around enquiries.' },
      { step: 'Content & wireframes', body: 'Messaging and page structure agreed before visual design, so design supports the story.' },
      { step: 'Design & build', body: 'Responsive design and a modern, fast build with SEO foundations, analytics and accessible forms.' },
      { step: 'Launch & care', body: 'Redirects, tracking, search console setup, training and optional maintenance.' },
    ],
    focus: [
      { id: 'landing-pages', title: 'Landing pages', body: 'One page for one product, campaign or trade show. It answers the main questions and leads to one action, such as a form or a WhatsApp message.', points: ['One offer, one audience, one action', 'Copy structure agreed before design', 'Form, WhatsApp and call tracking', 'Works alone or beside your current website'] },
      { id: 'ui-ux-design', title: 'UI/UX design', body: 'For teams that already have a developer: page flows, wireframes and a finished interface design, ready to build.', points: ['User flows and wireframes', 'Responsive screens for phone and desktop', 'Reusable components, colours and type styles', 'Organised design files and notes for the developer'] },
    ],
    deliverables: [
      'Sitemap and content structure',
      'Wireframes and responsive UI design',
      'Website development (static-first or CMS)',
      'On-page SEO, metadata and structured data',
      'Contact forms with spam protection',
      'Analytics and conversion tracking setup',
      'Redirect plan for redesigns',
      'Handover and training',
    ],
    outcomes: [
      'A site that explains your capability in seconds',
      'Strong technical foundations for search visibility',
      'Clear routes from interest to enquiry',
    ],
    relatedWork: ['mbk-website', 'synvora'],
    related: ['seo', 'ecommerce-development', 'brand-identity'],
    faqs: [
      { q: 'How much does a business website cost?', a: 'Cost follows the number of page types, how much content has to be written or photographed, the platform and any integrations. You get a fixed quote for an agreed scope before work starts.' },
      { q: 'Do you build on WordPress, Shopify or custom code?', a: 'It depends on what your team needs to edit and how the site must perform. We recommend the platform in the proposal and explain the trade-offs.' },
      { q: 'Will we be able to update the site ourselves?', a: 'Yes, where it matters. We set up editing for the content your team changes often and document the rest.' },
      { q: 'Can you redesign without losing our Google rankings?', a: 'We plan redirects, preserve important URLs and carry over SEO foundations. No one can guarantee rankings, but a careful migration protects what you have earned.' },
    ],
  },
  {
    slug: 'ecommerce-development',
    division: 'digital',
    name: 'E-commerce Development',
    navName: 'E-commerce',
    title: 'E-commerce Website Design & Development | Made By Khizar',
    metaDescription:
      'E-commerce stores for product and FMCG brands: product pages, catalogue structure, checkout and product photography built to sell.',
    headline: 'Online stores where the product <em>does the selling.</em>',
    intro:
      'Good e-commerce is good merchandising. MBK designs stores where product pages, photography, packaging and copy work together, and where buyers trust you enough to check out.',
    answer:
      'MBK plans and builds online stores for product, FMCG and fashion brands: catalogue structure, product pages, payments, shipping and tracking. Packaging, photography and the store are planned together, so the product looks the same online as it does in the hand.',
    facts: [
      { k: 'Typical timeline', v: '3–12 weeks, depending on catalogue size' },
      { k: 'Pricing', v: 'Fixed quote for an agreed scope' },
      { k: 'Platforms', v: 'Shopify, WooCommerce or custom' },
      { k: 'You receive', v: 'A working store, tracking and team training' },
    ],
    icon: 'ShoppingBag',
    whoFor: [
      'Product brands moving from marketplaces to their own store',
      'FMCG and food businesses launching direct-to-consumer ranges',
      'Fashion, textile and lifestyle brands with large catalogues',
      'Wholesalers adding B2B ordering or catalogue requests',
    ],
    problems: [
      { title: 'Products that look generic', body: 'Inconsistent photos and thin descriptions make good products look ordinary next to competitors.' },
      { title: 'Confusing catalogues', body: 'Customers cannot find variants, sizes or prices quickly, especially on mobile.' },
      { title: 'Low trust at checkout', body: 'Missing delivery, return and payment information stops buyers at the last step.' },
    ],
    approach: [
      { step: 'Catalogue structure', body: 'Collections, variants and filters planned around how customers shop your category.' },
      { step: 'Product page system', body: 'A repeatable template for imagery, benefits, specifications and trust signals.' },
      { step: 'Store build', body: 'Platform setup, payments, shipping, tracking and performance tuning for mobile.' },
      { step: 'Content & launch', body: 'Product photography direction, copy, launch checklist and handover.' },
    ],
    deliverables: [
      'Catalogue and collection structure',
      'Store design and product page templates',
      'Platform setup and configuration',
      'Payment, shipping and policy pages',
      'Product photography direction',
      'Analytics and e-commerce tracking',
      'Launch checklist and training',
    ],
    outcomes: [
      'A store that reflects the quality of your products',
      'Simpler browsing and checkout on mobile',
      'Product content ready for marketplaces and social commerce',
    ],
    relatedWork: ['bioxy'],
    related: ['packaging-design', 'video-production', 'seo'],
    faqs: [
      { q: 'How long does it take to launch an online store?', a: 'Most projects run 3–12 weeks. The catalogue decides the pace: product photos, descriptions, sizes and prices usually take longer to prepare than the store itself.' },
      { q: 'Which platform do you recommend?', a: 'Shopify suits most product brands; WooCommerce or custom builds suit specific needs. We recommend based on your catalogue, payments and team.' },
      { q: 'Can you integrate local payment gateways?', a: 'Where the platform supports them, yes. Gateway availability and fees depend on your business registration and provider.' },
    ],
  },
  {
    slug: 'seo',
    division: 'digital',
    name: 'SEO — Technical, Local & International',
    navName: 'SEO',
    title: 'SEO Services for Manufacturers & B2B | Made By Khizar',
    metaDescription:
      'Technical, on-page, local and international SEO for manufacturers, exporters and service firms. Foundations first, no ranking guarantees.',
    headline: 'Be findable by the buyers <em>already searching for you.</em>',
    intro:
      'Most B2B websites lose search visibility to basic, fixable problems: slow pages, missing structure, thin product content and no local signals. MBK fixes the foundations first, then builds useful content around what your buyers search for.',
    answer:
      'MBK’s SEO service fixes what stops a site from being found, then builds pages around what buyers actually search for. It covers technical, on-page, local and international SEO, plus clear, factual content that AI search tools can quote.',
    facts: [
      { k: 'Typical commitment', v: 'Rolling monthly, minimum 3 months' },
      { k: 'Pricing', v: 'Fixed quote for an audit, or a monthly retainer' },
      { k: 'Reporting', v: 'Monthly, from Search Console and analytics' },
      { k: 'You receive', v: 'An audit, a prioritised plan and the fixes themselves' },
    ],
    icon: 'ScanSearch',
    whoFor: [
      'Manufacturers and exporters targeting buyers in specific countries',
      'Local service businesses that need to appear in nearby searches',
      'Companies after a redesign that lost traffic',
      'Brands that want content to support sales, not just rankings',
    ],
    problems: [
      { title: 'Technical debt', body: 'Crawl errors, duplicate pages, slow loading and missing metadata quietly cap visibility.' },
      { title: 'Wrong keywords', body: 'Pages target what the company calls its products, not what buyers type.' },
      { title: 'No local or market signals', body: 'Search engines cannot tell which cities or countries you serve.' },
    ],
    approach: [
      { step: 'Audit', body: 'Technical crawl, Core Web Vitals, indexation, content and competitor review.' },
      { step: 'Fix foundations', body: 'Metadata, structure, internal links, schema, speed and redirects.' },
      { step: 'Market & local signals', body: 'Google Business Profile, location and market pages where genuinely useful.' },
      { step: 'Content & reporting', body: 'Search-led content planned with your sales team and monthly progress reporting.' },
    ],
    deliverables: [
      'Technical SEO audit and action plan',
      'On-page optimisation',
      'Structured data (schema) implementation',
      'Local SEO and Google Business Profile setup',
      'International targeting recommendations',
      'Keyword and content plan',
      'Search Console and analytics reporting',
    ],
    outcomes: [
      'Cleaner technical foundations search engines can trust',
      'Pages aligned with real buyer search language',
      'Clear reporting on what changed and why',
    ],
    relatedWork: ['mbk-website'],
    related: ['website-design-development', 'content-social-media', 'ecommerce-development'],
    faqs: [
      { q: 'Does SEO also help with ChatGPT and Google AI answers?', a: 'Partly. AI search tools rely on pages they can crawl, understand and trust, so clear structure, factual answers and consistent business details help in both. No one can guarantee a mention in an AI answer.' },
      { q: 'Can you guarantee first-page rankings?', a: 'No, and you should be wary of anyone who does. We improve the factors you control and report honestly on progress.' },
      { q: 'How long until SEO shows results?', a: 'Technical fixes can show impact within weeks; competitive content usually takes several months. It depends on your market and starting point.' },
    ],
  },
  {
    slug: 'video-production',
    division: 'growth',
    name: 'Video & Product Photography',
    navName: 'Video & photo',
    title: 'Factory & Product Video Production Pakistan | Made By Khizar',
    metaDescription:
      'Corporate films, factory and product videos, product photography and reels for manufacturers and product brands, planned for web, sales and social.',
    headline: 'Let buyers see the factory, the product <em>and the people.</em>',
    intro:
      'Video and photography are the fastest way to prove capability to someone who cannot visit. MBK plans, directs and edits corporate, factory and product content, working with trusted specialist crews where a project needs them.',
    answer:
      'MBK plans, directs and edits corporate films, factory videos, product photography and short reels. It is for manufacturers and product brands that need to show their quality and capacity to buyers who cannot visit.',
    facts: [
      { k: 'Typical timeline', v: 'Agreed per shoot, as a project' },
      { k: 'Pricing', v: 'Fixed quote per production' },
      { k: 'Crew', v: 'Specialist crew joins when a project needs it' },
      { k: 'You receive', v: 'Main film, cut-downs, stills and a media library' },
    ],
    icon: 'Clapperboard',
    whoFor: [
      'Manufacturers showing capacity and quality to buyers and importers',
      'Product brands needing consistent product imagery for e-commerce',
      'Companies preparing for exhibitions, tenders or investor meetings',
      'Brands that want a steady flow of short-form video',
    ],
    problems: [
      { title: 'No proof of capability', body: 'Claims about quality and capacity are not backed by anything a buyer can see.' },
      { title: 'Inconsistent product images', body: 'Different photographers, backgrounds and lighting make the range look unplanned.' },
      { title: 'Content without a plan', body: 'Shoots happen ad-hoc, so footage cannot be reused across channels.' },
    ],
    approach: [
      { step: 'Story & shot plan', body: 'Objectives, audience, script or outline and a shot list built for reuse.' },
      { step: 'Production', body: 'Directed shoots at your facility or studio, with specialist crew where required.' },
      { step: 'Edit & versions', body: 'Main film plus cut-downs, reels and stills for every channel.' },
      { step: 'Library', body: 'An organised media library your team can draw from for months.' },
    ],
    deliverables: [
      'Corporate or factory film',
      'Product videos and demos',
      'Product photography (studio and in-context)',
      'Short-form reels and cut-downs',
      'Editing, colour and sound',
      'Organised media library',
    ],
    outcomes: [
      'Visual proof of capability for sales conversations',
      'A consistent product image library',
      'Months of reusable content from each production',
    ],
    relatedWork: ['hyundai-gujranwala'],
    related: ['content-social-media', 'website-design-development', 'packaging-design'],
    faqs: [
      { q: 'What can one factory shoot be used for?', a: 'With a shot list planned for reuse, one shoot can supply a company film, website headers, product clips, short reels and stills for catalogues and marketplaces.' },
      { q: 'Do you have your own crew?', a: 'MBK leads creative direction, planning and editing, and collaborates with trusted specialist camera crews and photographers when a production needs them. You get one point of contact throughout.' },
      { q: 'Can you shoot inside a working factory?', a: 'Yes, with planning. We schedule around production, follow your safety rules and agree what can and cannot be filmed.' },
    ],
  },
  {
    slug: 'content-social-media',
    division: 'growth',
    name: 'Content & Social Media',
    navName: 'Content & social',
    title: 'Social Media Design & Content for Brands | Made By Khizar',
    metaDescription:
      'Content strategy, social media creative, SEO content and lead-generation creative for manufacturers, FMCG and product brands.',
    headline: 'Content that sounds like a company <em>worth buying from.</em>',
    intro:
      'Posting more is not a strategy. MBK plans content around what your buyers need to believe before they contact you, then produces consistent, on-brand creative every month.',
    answer:
      'MBK plans and produces monthly social media and content for FMCG, manufacturing and product brands: posts, short videos, campaign creative and articles. One plan and one visual system keep every channel looking like the same company.',
    facts: [
      { k: 'Typical commitment', v: 'Rolling monthly, minimum 3 months' },
      { k: 'Pricing', v: 'Fixed monthly retainer' },
      { k: 'Rhythm', v: 'Monthly plan, fortnightly check-ins' },
      { k: 'You receive', v: 'A calendar, finished creative and a monthly summary' },
    ],
    icon: 'Megaphone',
    whoFor: [
      'Businesses with inconsistent or irregular social presence',
      'Brands launching products or campaigns that need creative support',
      'B2B companies using LinkedIn to reach buyers and partners',
      'Teams that need dependable monthly design capacity',
    ],
    problems: [
      { title: 'Random posting', body: 'Content is made the night before, so it rarely supports a business goal.' },
      { title: 'Off-brand creative', body: 'Every post looks different, eroding the brand you invested in.' },
      { title: 'No link to enquiries', body: 'Content earns likes but never moves people towards a conversation.' },
    ],
    approach: [
      { step: 'Content strategy', body: 'Audiences, themes, channels and a monthly rhythm tied to business goals.' },
      { step: 'Templates & system', body: 'On-brand templates so content is consistent and faster to produce.' },
      { step: 'Monthly production', body: 'Design, short-form video and copy produced and approved on a calendar.' },
      { step: 'Review', body: 'Monthly review of what performed and adjustments to the plan.' },
    ],
    deliverables: [
      'Content strategy and calendar',
      'Social media templates',
      'Monthly social creative',
      'Short-form video and reels',
      'SEO articles and website content',
      'Campaign and lead-generation creative',
      'Monthly performance summary',
    ],
    outcomes: [
      'A consistent, recognisable presence across channels',
      'Content linked to real business goals',
      'Dependable creative capacity without hiring in-house',
    ],
    relatedWork: ['hyundai-gujranwala'],
    related: ['video-production', 'seo', 'brand-identity'],
    faqs: [
      { q: 'What do you need from us each month?', a: 'One contact who can approve work, news about products and offers, and access to real photos or footage where possible. We plan the calendar around that and send creative for approval before it goes out.' },
      { q: 'Do you manage paid ads?', a: 'We produce ad creative and landing pages. Paid media buying is handled with specialist partners where needed and quoted separately.' },
      { q: 'How many posts are included per month?', a: 'Volumes depend on the package. We recommend fewer, better pieces over a high quota that dilutes quality.' },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const getDivision = (key: DivisionKey) => DIVISIONS.find((d) => d.key === key)!;

/** The end-to-end client journey used by the journey infographic. */
export const JOURNEY: { label: string; note: string; division: DivisionKey; href: string }[] = [
  { label: 'Brand strategy', note: 'Who you serve and why you win', division: 'brand', href: '/services/brand-identity' },
  { label: 'Identity', note: 'A system buyers recognise', division: 'brand', href: '/services/brand-identity' },
  { label: 'Packaging', note: 'Packs that sell on the shelf', division: 'brand', href: '/services/packaging-design' },
  { label: 'Website', note: 'Your best salesperson online', division: 'digital', href: '/services/website-design-development' },
  { label: 'Content', note: 'Proof of the work behind the product', division: 'growth', href: '/services/content-social-media' },
  { label: 'Visibility', note: 'Found on search and social', division: 'digital', href: '/services/seo' },
  { label: 'Enquiries', note: 'Qualified leads in your inbox', division: 'growth', href: '/contact' },
];

export const PROCESS = [
  {
    n: '01',
    name: 'Discover',
    body: 'We learn the business, the buyer and the market before anything is designed.',
    deliverables: ['Stakeholder interviews', 'Competitor, shelf & website audit', 'Discovery brief'],
  },
  {
    n: '02',
    name: 'Strategize',
    body: 'We agree positioning, priorities and the plan: what to make, for whom and in what order.',
    deliverables: ['Positioning & key messages', 'Scope, priorities & timeline', 'Success measures we will track'],
  },
  {
    n: '03',
    name: 'Create',
    body: 'Identity, packaging, website or content is designed and refined with you in focused review rounds.',
    deliverables: ['Design concepts in real applications', 'Prototypes & mock-ups', 'Two structured review rounds'],
  },
  {
    n: '04',
    name: 'Launch',
    body: 'Everything goes live properly, including the details that usually get missed.',
    deliverables: ['Print-ready artwork on supplier dielines', 'Live website with analytics', 'Organised master files & handover'],
  },
  {
    n: '05',
    name: 'Optimize',
    body: 'We review what is working, fix what is not and plan the next improvement.',
    deliverables: ['Performance & search review', 'Prioritised fix list', 'Next-quarter plan'],
  },
] as const;

export type Coverage = 'full' | 'partial' | 'none';

/** Three ways to work together, compared row by row. */
export const ENGAGEMENTS = [
  {
    key: 'project',
    name: 'Project',
    tagline: 'One defined outcome, delivered properly.',
    bestFor: 'A new identity, packaging range or website with a clear finish line.',
    duration: 'Typically 3–12 weeks',
    rhythm: 'Milestone reviews',
    commercial: 'Fixed quote for an agreed scope',
    icon: 'Target',
  },
  {
    key: 'partnership',
    name: 'Monthly partnership',
    tagline: 'A senior creative team, without the hiring.',
    bestFor: 'Steady content, campaigns, packaging updates and website improvements every month.',
    duration: 'Rolling, minimum 3 months',
    rhythm: 'Monthly plan, fortnightly check-ins',
    commercial: 'Fixed monthly retainer',
    icon: 'CalendarRange',
  },
  {
    key: 'transformation',
    name: 'Full transformation',
    tagline: 'Brand, website and growth rebuilt as one system.',
    bestFor: 'Established companies repositioning for new markets, buyers or a new generation of leadership.',
    duration: 'Typically 3–6 months, then optional partnership',
    rhythm: 'Phased roadmap with steering reviews',
    commercial: 'Phased proposal',
    icon: 'Layers',
  },
] as const;

/** What each model covers. Text notes explain partial coverage. */
export const ENGAGEMENT_MATRIX: { label: string; values: { c: Coverage; note: string }[] }[] = [
  {
    label: 'Brand strategy & identity',
    values: [
      { c: 'partial', note: 'When it is the project' },
      { c: 'partial', note: 'Refinements & new assets' },
      { c: 'full', note: 'Repositioning & full system' },
    ],
  },
  {
    label: 'Packaging & print',
    values: [
      { c: 'partial', note: 'When it is the project' },
      { c: 'full', note: 'New SKUs & range updates' },
      { c: 'full', note: 'Range architecture' },
    ],
  },
  {
    label: 'Website & SEO',
    values: [
      { c: 'partial', note: 'When it is the project' },
      { c: 'partial', note: 'Updates, pages & SEO' },
      { c: 'full', note: 'New site & search plan' },
    ],
  },
  {
    label: 'Content, video & social',
    values: [
      { c: 'none', note: 'Add-on' },
      { c: 'full', note: 'Monthly calendar' },
      { c: 'full', note: 'Launch content system' },
    ],
  },
  {
    label: 'Strategy time with Khizar',
    values: [
      { c: 'partial', note: 'Kick-off & reviews' },
      { c: 'full', note: 'Monthly planning' },
      { c: 'full', note: 'Fortnightly steering' },
    ],
  },
];
