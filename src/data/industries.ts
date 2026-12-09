export interface Industry {
  slug: string;
  name: string;
  short: string;
  title: string;
  metaDescription: string;
  headline: string;
  intro: string;
  icon: string;
  realities: { title: string; body: string }[];
  howWeHelp: { service: string; body: string }[]; // service slug
  touchpoints: string[];
  relatedWork: string[];
  experienceNote?: string;
}

export const INDUSTRIES: Industry[] = [
  {
    slug: 'manufacturing',
    name: 'Manufacturing & Exporters',
    short: 'Manufacturing',
    title: 'Branding & Websites for Manufacturers and Exporters | Made By Khizar',
    metaDescription:
      'Brand identity, corporate websites, catalogues and factory video for manufacturers and exporters in Pakistan selling to local and international buyers.',
    headline: 'For manufacturers whose capability is bigger than <em>their presentation.</em>',
    intro:
      'Factories in Pakistan make products for some of the world’s best-known brands — yet many present themselves with an old logo, a PDF catalogue and a website nobody updates. Buyers judge capability before they visit. We help manufacturers present theirs.',
    icon: 'Factory',
    realities: [
      { title: 'Buyers decide remotely', body: 'Importers shortlist suppliers from websites, catalogues and video long before a factory audit.' },
      { title: 'Technical products, plain questions', body: 'Buyers want capacity, certifications, MOQ and lead times — quickly and clearly.' },
      { title: 'Many decision-makers', body: 'Owners, sales teams and agents all need the same consistent materials.' },
    ],
    howWeHelp: [
      { service: 'brand-identity', body: 'A corporate identity that looks credible to international buyers and scales across divisions.' },
      { service: 'website-design-development', body: 'A capability-led website with products, certifications, export markets and clear enquiry routes.' },
      { service: 'video-production', body: 'Factory and process films that prove capacity and quality.' },
      { service: 'seo', body: 'International search foundations for the markets you sell into.' },
    ],
    touchpoints: ['Company profile', 'Product catalogue', 'Corporate website', 'Factory film', 'Trade-show graphics', 'Sales presentation', 'Vehicle & signage'],
    relatedWork: ['synvora'],
    experienceNote: 'Khizar has worked in-house for a furniture manufacturer and an FMCG manufacturer in Gujranwala, producing catalogues, product visuals and packaging at production scale.',
  },
  {
    slug: 'fmcg-food',
    name: 'FMCG & Food Brands',
    short: 'FMCG & food',
    title: 'FMCG & Food Packaging Design and Branding, Pakistan | Made By Khizar',
    metaDescription:
      'Packaging systems, brand identity, product photography and social content for FMCG, food and confectionery brands — from a designer with 450+ FMCG SKUs of experience.',
    headline: 'For FMCG and food brands that need to win <em>three metres from the shelf.</em>',
    intro:
      'FMCG is where Khizar learned the craft: packaging for 450+ product SKUs at a high-volume confectionery manufacturer, plus time on the retail floor watching shoppers choose. MBK brings that inside knowledge to food and FMCG brands of every size.',
    icon: 'Cookie',
    realities: [
      { title: 'Shelf is the battlefield', body: 'Shoppers decide in seconds, so hierarchy, colour blocking and variant clarity matter more than decoration.' },
      { title: 'Ranges keep growing', body: 'New flavours, sizes and promos must slot into a system without redesigning every time.' },
      { title: 'Print realities', body: 'Flexible films, cartons and labels each print differently — artwork must be built for it.' },
    ],
    howWeHelp: [
      { service: 'packaging-design', body: 'Range architecture and print-ready packaging that holds together across every SKU.' },
      { service: 'brand-identity', body: 'Master-brand and sub-brand systems for product portfolios.' },
      { service: 'video-production', body: 'Product photography and video for marketplaces, retail listings and social.' },
      { service: 'content-social-media', body: 'Launch campaigns and monthly content for consumer channels.' },
    ],
    touchpoints: ['Flexible packaging', 'Cartons & labels', 'Display units', 'Trade promotions', 'Product photography', 'Social campaigns', 'E-commerce listings'],
    relatedWork: ['bioxy'],
    experienceNote: 'In-house FMCG packaging experience (2023–2026) and FMCG retail experience at Carrefour and Al-Fatah.',
  },
  {
    slug: 'fashion-textile',
    name: 'Fashion, Textile & Apparel',
    short: 'Textile & apparel',
    title: 'Branding & E-commerce for Textile and Apparel Companies | Made By Khizar',
    metaDescription:
      'Brand identity, lookbooks, e-commerce and content for textile mills, apparel exporters and fashion brands in Pakistan and international markets.',
    headline: 'For textile and apparel businesses ready to be <em>known by name.</em>',
    intro:
      'Pakistan’s textile and apparel sector supplies the world, often anonymously. Whether you are an exporter presenting to global buyers or a fashion brand selling direct, MBK helps you build a name that carries value.',
    icon: 'Shirt',
    realities: [
      { title: 'Two audiences', body: 'B2B buyers want capability and compliance; consumers want story and style.' },
      { title: 'Seasonal pace', body: 'Collections, lookbooks and campaigns need a system that keeps up.' },
      { title: 'Imagery is everything', body: 'Product and model photography make or break both catalogues and stores.' },
    ],
    howWeHelp: [
      { service: 'brand-identity', body: 'Identity, labels, tags and packaging that lift perceived value.' },
      { service: 'ecommerce-development', body: 'Stores with catalogue structures built for sizes, colours and collections.' },
      { service: 'video-production', body: 'Lookbook, campaign and product photography direction.' },
      { service: 'website-design-development', body: 'Export-facing corporate sites with capability, compliance and product range.' },
    ],
    touchpoints: ['Hang tags & labels', 'Lookbooks', 'Buyer presentations', 'E-commerce store', 'Packaging & mailers', 'Social campaigns'],
    relatedWork: ['minimal-mark'],
  },
  {
    slug: 'ecommerce-retail',
    name: 'E-commerce & Consumer Brands',
    short: 'E-commerce & retail',
    title: 'Branding, Packaging & Stores for E-commerce Brands | Made By Khizar',
    metaDescription:
      'Brand identity, packaging, e-commerce stores and content for direct-to-consumer and retail product brands in Pakistan, the GCC and beyond.',
    headline: 'For consumer brands where the unboxing <em>is the brand.</em>',
    intro:
      'Direct-to-consumer brands compete on trust. The identity, the product page, the parcel and the post that brought someone in must all tell the same story. MBK designs that full chain.',
    icon: 'ShoppingBag',
    realities: [
      { title: 'Trust is earned online', body: 'Without a shop counter, every pixel and parcel has to do the reassuring.' },
      { title: 'Marketplace sameness', body: 'Products look interchangeable unless brand and imagery set them apart.' },
      { title: 'Constant content need', body: 'Launches, offers and seasons demand fresh creative every week.' },
    ],
    howWeHelp: [
      { service: 'brand-identity', body: 'A distinctive identity that stands apart on marketplaces and social feeds.' },
      { service: 'packaging-design', body: 'Product and mailer packaging designed for the unboxing moment.' },
      { service: 'ecommerce-development', body: 'Stores built for mobile shoppers and simple checkout.' },
      { service: 'content-social-media', body: 'Monthly creative and short-form video for growth channels.' },
    ],
    touchpoints: ['Online store', 'Product pages', 'Mailer boxes', 'Inserts', 'Marketplace listings', 'Reels & ads', 'Email templates'],
    relatedWork: ['bioxy', 'minimal-mark'],
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    short: 'Professional services',
    title: 'Branding & Websites for Professional Service Firms | Made By Khizar',
    metaDescription:
      'Brand identity, websites and content for consultancies, clinics, architecture, education and other established professional service businesses.',
    headline: 'For firms whose expertise deserves <em>a sharper first impression.</em>',
    intro:
      'Consultancies, clinics, architects, educators and other service firms sell trust. MBK builds identities and websites that make expertise visible and make the first conversation easy to start.',
    icon: 'Briefcase',
    realities: [
      { title: 'Credibility is the product', body: 'Prospects compare firms on how professional they appear before they compare prices.' },
      { title: 'Hard-to-explain services', body: 'Complex offerings need clear structure, not jargon.' },
      { title: 'Local and referral-driven', body: 'Search visibility and a strong referral kit both matter.' },
    ],
    howWeHelp: [
      { service: 'brand-identity', body: 'An identity and stationery system that signals expertise.' },
      { service: 'website-design-development', body: 'Service-led websites with clear structure and booking or enquiry flows.' },
      { service: 'seo', body: 'Local SEO and Google Business Profile foundations.' },
      { service: 'content-social-media', body: 'Thought-leadership content and LinkedIn creative.' },
    ],
    touchpoints: ['Website', 'Company profile', 'Proposal templates', 'Stationery', 'LinkedIn presence', 'Signage'],
    relatedWork: ['synvora', 'logofolio-vol-1'],
  },
];

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);
