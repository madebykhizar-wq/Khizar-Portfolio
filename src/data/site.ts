/**
 * Site-wide facts. Everything public about MBK that is not page copy lives
 * here so there is one source of truth.
 *
 * VERIFICATION NOTE — items marked `// VERIFY` are placeholders or claims
 * that the owner must confirm before production. See
 * docs/REVAMP_REPORT.md → "Content to verify".
 */
export const SITE = {
  name: 'Made By Khizar',
  shortName: 'MBK',
  url: 'https://www.madebykhizar.com',
  tagline: 'Building brands. Creating digital growth.',
  description:
    'Made By Khizar (MBK) is a founder-led creative and digital growth studio in Pakistan. Brand identity, packaging, websites, SEO, video and content for manufacturers, FMCG and product brands.',
  founder: 'Khizar Hayat',
  founderRole: 'Founder & Creative Director',
  location: { city: 'Gujranwala', region: 'Punjab', country: 'Pakistan', countryCode: 'PK' },
  email: 'madebykhizar@gmail.com',
  phoneDisplay: '+92 342 0255825',
  phone: '+923420255825',
  whatsapp: 'https://wa.me/923420255825',
  whatsappMessage:
    'https://wa.me/923420255825?text=' +
    encodeURIComponent('Hi Khizar, I would like to discuss a project with Made By Khizar.'),
  calendly: 'https://calendly.com/khizarhayat/30min',
  resume: '/assets/khizar-hayat-resume.pdf',
  logo: '/assets/logo.svg',
  ogImage: '/og/mbk-default.png',
  gaId: 'G-Z4F0DLWNJM',
  languages: ['English', 'Urdu', 'Punjabi'],
  markets: ['Pakistan', 'UAE', 'Saudi Arabia', 'United Kingdom', 'United States', 'Europe'],
  social: {
    behance: 'https://www.behance.net/gdkhizarhayat',
    linkedin: 'https://www.linkedin.com/in/madebykhizar/',
    instagram: 'https://instagram.com/madebykhizar',
    threads: 'https://www.threads.com/@madebykhizar',
    facebook: 'https://www.facebook.com/gdkhizarhayat',
  },
} as const;

export const NAV = [
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
] as const;

/**
 * Credibility facts. Sources: résumé (assets/khizar-hayat-resume.pdf) and
 * the existing site. Keep `source` accurate when editing.
 */
export const PROOF = [
  {
    value: '450+',
    short: 'SKUs designed',
    label: 'Product SKUs designed for a high-volume FMCG manufacturer',
    source: 'Résumé — Gujranwala Food Industries, 2023–2026',
  },
  {
    value: '6+',
    short: 'Years in design',
    label: 'Years across brand identity, packaging and marketing design',
    source: 'Owner statement, 2026; the résumé PDF still says 5+ and needs a refresh',
  },
  {
    value: '3',
    short: 'Sides of the shelf',
    label: 'Sides of the shelf: in-house brand team, agency and retail floor',
    source: 'Résumé — GFI, Pistowl Digital, Carrefour & Al-Fatah retail roles',
  },
  {
    value: '25+',
    short: 'Identity systems',
    label: 'Brand identity systems delivered', // VERIFY, carried over from the previous site
    source: 'Previous website statistic, owner to confirm',
  },
] as const;

/**
 * Brands Khizar has produced creative work for — directly, through an
 * agency role, or as an in-house designer. The page copy states this
 * framing explicitly; do not present these as studio clients.
 * VERIFY each entry and the permission to display it.
 */
export const BRANDS_WORKED_ON = [
  'GFI · JOJO',
  'Pakson Boss',
  'Hyundai Gujranwala',
  'Bioxy S.L.',
  'Synvora',
  'Suzuki',
  'Go Petroleum',
  'Sonex Nonstick',
  'Burger Station',
  'Move Energy',
  'Wirsa Restaurant',
] as const;

/**
 * More clients for the logo row, after the ones managed in the Studio admin
 * (a name already there is skipped). Files in public/assets/clients.
 * One dark ink on transparent, saved at 3x. w/h: display size in px.
 */
export const MORE_CLIENTS: { name: string; file: string; w: number; h: number }[] = [
  { name: 'Table Nest', file: 'table-nest-ink', w: 44, h: 44 },
  { name: 'Move Energy', file: 'move-energy-ink', w: 62, h: 41 },
  { name: 'Sequoia Outdoor', file: 'sequoia-outdoor-ink', w: 81, h: 31 },
  { name: 'Stacktonic', file: 'stacktonic-ink', w: 108, h: 20 },
  { name: 'Bernini’s Bistro', file: 'berninis-bistro-ink', w: 44, h: 44 },
  { name: 'Staks', file: 'staks-ink', w: 79, h: 31 },
  { name: 'AR Cookware', file: 'ar-cookware-ink', w: 64, h: 39 },
  { name: 'IK Marketing Solutions', file: 'ik-marketing-ink', w: 58, h: 43 },
];

export const CAREER = [
  {
    role: 'Graphic Designer · FMCG packaging',
    org: 'Gujranwala Food Industries (Pvt.) Ltd',
    period: 'Aug 2023 – May 2026',
    place: 'Gujranwala',
    note: 'Led packaging and creative design for 450+ product SKUs in a high-volume confectionery manufacturing environment; developed packaging systems for retail shelf impact and scalability; worked with marketing and sales teams.',
  },
  {
    role: 'Graphic Designer · brand identity',
    org: 'Pistowl Digital',
    period: 'Sep 2023 – Aug 2024',
    place: 'Gujranwala',
    note: 'Designed brand identity systems (logos, colour systems and guidelines) for multiple businesses at a digital marketing agency.',
  },
  {
    role: 'Graphic Designer',
    org: 'Pakson International Plastic Industries (Boss Furniture)',
    period: 'Dec 2022 – Oct 2023',
    place: 'Gujranwala',
    note: 'Marketing creatives, product visuals, catalogues and promotional assets for a home and office furniture manufacturer.',
  },
  {
    role: 'Sales Merchandiser',
    org: 'Majid Al Futtaim (Carrefour Hypermarket)',
    period: 'Jan 2023 – Jul 2023',
    place: 'Gujranwala',
    note: 'Managed merchandising for 150+ SKUs and in-store displays, which gave first-hand exposure to how shoppers actually choose products on shelf.',
  },
  {
    role: 'Sales Associate · FMCG retail',
    org: 'Al-Fatah Shopping Malls',
    period: 'Mar 2022 – Dec 2022',
    place: 'Gujranwala',
    note: 'Customer-facing FMCG retail: product displays, availability and day-to-day buying behaviour.',
  },
  {
    role: 'Social Media Designer & Video Editor',
    org: 'PMA YouTube Automation',
    period: 'Feb 2021 – Feb 2022',
    place: 'Lahore',
    note: 'Thumbnails, posters and social assets, plus editing of 8–20 minute news videos and vlogs.',
  },
] as const;
