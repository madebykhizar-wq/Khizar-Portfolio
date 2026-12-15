/**
 * MBK homepage copy (dark studio design, Dec 2026).
 * Source: "MBK – Made By Khizar · Complete Website Content & Copywriting
 * Document" supplied by Khizar. Keep wording in sync with that document.
 *
 * Project media comes from public/content/projects.json where a project
 * exists there. Projects without approved imagery render a branded
 * placeholder marked "Visuals coming soon"; never substitute stock work.
 */

export const STUDIO_NAV = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
] as const;

export const HERO = {
  eyebrow: 'Creative & Digital Studio',
  headline: ['Design with', 'confidence.'],
  text: 'We build distinctive brands, powerful digital experiences, and engaging creative content that help businesses stand out, connect with their audiences, and grow.',
  primary: { label: 'View Our Work', href: '/work' },
  secondary: { label: 'Explore Services', href: '/services' },
  trust: [
    { value: '6+', label: 'Years of Design Experience' },
    { value: '450+', label: 'Packaging Lines Designed' },
    { value: 'Brand', label: 'Identity & Digital Expertise' },
    { value: 'Global', label: 'Local & International Project Focus' },
  ],
  keywords: ['Branding', 'Packaging', 'Websites', 'Digital', 'Content', 'Creative'],
};

export const ABOUT = {
  eyebrow: 'About MBK',
  headline: 'A creative studio for ambitious brands.',
  paragraphs: [
    'MBK is an independent creative and digital studio founded by Khizar Hayat. We bring together brand strategy, visual communication, digital development, and content creation to help businesses build a stronger presence.',
    'With over six years of creative experience and extensive FMCG packaging expertise, we approach every project with a combination of strategic thinking, thoughtful design, and attention to detail.',
  ],
  belief: "We believe great design is more than appearance. It's about creating meaningful experiences that communicate value and make businesses memorable.",
  values: [
    { n: '01', title: 'Strategy Driven', text: 'Every project starts with understanding the business, audience, and objectives.' },
    { n: '02', title: 'Design Focused', text: 'We create thoughtful, consistent, and purposeful visual experiences.' },
    { n: '03', title: 'Results Oriented', text: 'Our creative solutions are designed to support real business goals.' },
  ],
  cta: { label: 'More About MBK', href: '/about' },
};

export type StudioIcon = 'layers' | 'monitor' | 'play';

export const SERVICES_INTRO = {
  eyebrow: 'What We Do',
  headline: 'Creative solutions across brand, digital and content.',
  text: 'From building memorable brand identities to developing digital experiences and creating engaging visual content, we provide creative solutions that help businesses move forward.',
};

export const STUDIO_SERVICES: {
  n: string; icon: StudioIcon; name: string; short: string; headline: string; text: string;
  items: string[]; cta: { label: string; href: string };
}[] = [
  {
    n: '01', icon: 'layers', name: 'Brand & Creative', short: 'Brand Identity, Packaging, Marketing Design',
    headline: 'Build a brand that stands out.',
    text: 'We create distinctive brand identities and visual communication systems that give businesses a recognizable and consistent presence.',
    items: ['Brand Strategy & Positioning', 'Logo & Visual Identity', 'Brand Guidelines', 'Packaging Design', 'Product Label Design', 'Marketing & Advertising Design', 'Corporate Identity', 'Print & Promotional Design'],
    cta: { label: 'Explore Brand & Creative', href: '/services/brand-identity' },
  },
  {
    n: '02', icon: 'monitor', name: 'Website & Digital', short: 'Website Design, Development, UI/UX',
    headline: 'Digital experiences built for growth.',
    text: 'We design and develop modern digital experiences that communicate your value, improve user engagement, and support your business objectives.',
    items: ['Website Design', 'Website Development', 'Business Websites', 'Landing Page Design', 'UI/UX Design', 'E-commerce Websites', 'Website Optimization', 'Digital Experiences'],
    cta: { label: 'Explore Website & Digital', href: '/services/website-design-development' },
  },
  {
    n: '03', icon: 'play', name: 'Content & Growth', short: 'Social Media, Video Production, Product Photography',
    headline: 'Content that captures attention.',
    text: 'We create engaging visual content and creative campaigns that help businesses communicate their message, showcase their products, and connect with their audiences.',
    items: ['Social Media Creative Design', 'Social Media Content Creation', 'Video Production', 'Commercial Videos', 'Product Photography', 'Reels & Short-form Videos', 'Advertising Creatives', 'Creative Campaigns'],
    cta: { label: 'Explore Content & Growth', href: '/services/content-social-media' },
  },
];

export const WORK_INTRO = {
  eyebrow: 'Selected Projects',
  headline: 'Creative work. Meaningful impact.',
  text: 'A selection of branding, packaging, digital, and content projects created across different industries.',
  cta: { label: 'Explore All Projects', href: '/work' },
};

/** `slug` links to projects.json / the /work/[slug] case study when one exists. */
export const STUDIO_PROJECTS: {
  n: string; client: string; slug?: string; image?: string; category: string; headline: string; text: string; services: string[];
}[] = [
  {
    n: '01', client: 'JOJO Foods', category: 'Packaging Design & FMCG',
    headline: 'Packaging that connects with consumers.',
    text: 'A large-scale FMCG packaging design portfolio covering more than 450 product packaging lines, with a focus on visual consistency, product differentiation, and commercial appeal.',
    services: ['Packaging Design', 'Product Labels', 'Visual Communication'],
  },
  {
    n: '02', client: 'Bioxy', slug: 'bioxy', image: '/assets/projects/bioxy/8.jpg', category: 'Brand Identity / Health & Wellness',
    headline: 'Building a distinctive wellness identity.',
    text: 'A premium brand identity direction for Bioxy, a health and wellness brand based in Madrid, Spain, focused on a refined visual language and cohesive brand communication.',
    services: ['Logo Design', 'Visual Identity', 'Brand Guidelines', 'Corporate Branding'],
  },
  {
    n: '03', client: 'Hyundai Gujranwala', slug: 'hyundai-gujranwala', category: 'Automotive / Marketing & Creative',
    headline: 'Creative communication for automotive audiences.',
    text: 'Creative design and marketing communication work for an automotive business, focusing on brand presentation and customer-facing visual content.',
    services: ['Graphic Design', 'Marketing Creatives', 'Digital Content'],
  },
  {
    n: '04', client: 'Burger Station', category: 'Food & Beverage / Branding',
    headline: 'Visual communication for food brands.',
    text: 'Creative branding and packaging-focused visual exploration for a food and beverage business.',
    services: ['Branding', 'Packaging', 'Marketing Design'],
  },
  {
    n: '05', client: 'SSS Apparel', category: 'Apparel / Manufacturing / Content Production',
    headline: 'Bringing manufacturing stories to life.',
    text: 'Creative content and visual production for a clothing manufacturing business working across school uniforms, sportswear, and streetwear.',
    services: ['Video Production', 'Product Photography', 'Social Media Content'],
  },
];

export const PROCESS = {
  eyebrow: 'How We Work',
  headline: 'A clear, strategic and creative process.',
  text: 'Every successful project begins with understanding the challenge and ends with delivering a thoughtful creative solution.',
  steps: [
    { n: '01', title: 'Discover', text: 'Understand your business, audience, objectives, and challenges.' },
    { n: '02', title: 'Strategize', text: 'Develop a clear direction, creative approach, and project roadmap.' },
    { n: '03', title: 'Design & Create', text: 'Transform ideas into meaningful visual identities, digital experiences, and creative content.' },
    { n: '04', title: 'Deliver', text: 'Refine, finalize, and deliver solutions ready for real-world use.' },
  ],
  cta: { label: 'Start Your Project', href: '/contact' },
};

export const INDUSTRIES_BLOCK = {
  eyebrow: 'Industries',
  headline: 'Creative support for diverse business sectors.',
  text: 'We work with businesses across different industries, developing creative solutions that align with their products, audiences, and business objectives.',
  list: [
    'FMCG & Consumer Brands',
    'Food & Beverage',
    'Manufacturing & Industrial',
    'Retail & E-commerce',
    'Technology & Digital',
    'Apparel & Lifestyle',
    'Health & Wellness',
    'Automotive',
  ],
};

/** Verified facts only (résumé + content document). No invented metrics. */
export const IMPACT = {
  eyebrow: 'Our Experience',
  headline: 'Creative experience. Practical expertise.',
  text: 'Our work combines creative thinking, commercial understanding, and hands-on design experience to help businesses communicate better.',
  highlights: [
    { value: '6+', label: 'Years of Creative Experience' },
    { value: '450+', label: 'Packaging Lines Designed' },
    { value: 'FMCG', label: 'Consumer Product Expertise' },
    { value: 'Brand', label: 'Identity & Digital Experience' },
  ],
  featured: {
    value: '450+',
    title: 'FMCG Packaging Lines',
    text: 'Experience designing extensive product packaging ranges with attention to brand consistency, shelf visibility, and product communication.',
  },
  cta: { label: 'Explore Our Work', href: '/work' },
};

export const INSIGHTS_BLOCK = {
  eyebrow: 'Knowledge & Ideas',
  headline: 'Ideas, insights and creative perspectives.',
  text: 'Explore thoughts, practical guides, and creative insights covering branding, packaging, website development, digital experiences, and content creation.',
  articles: [
    { category: 'Branding', title: 'The Role of Packaging in Building Stronger Brands', text: 'Discover how thoughtful packaging design can strengthen brand recognition, communicate product value, and improve shelf presence.' },
    { category: 'Web & Digital', title: 'What Makes a High-Performing Business Website?', text: 'Explore the essential elements of a modern business website, from user experience and content to performance and conversion.' },
    { category: 'Content', title: 'How Video Content Helps Businesses Grow', text: 'Understand the importance of product videos, social media reels, and creative storytelling in modern business communication.' },
  ],
  cta: { label: 'Explore All Insights', href: '/insights' },
};

export const CTA_BLOCK = {
  eyebrow: 'Start a Project',
  headline: 'Ready to build something great?',
  text: "Whether you're launching a new brand, upgrading your digital presence, or creating impactful content, we're ready to turn your ideas into meaningful creative solutions.",
  primary: { label: 'Start a Project', href: '/contact' },
  secondary: { label: "Let's Discuss Your Project" },
  supporting: "Have an idea? Let's make it happen.",
};

export const FOOTER_BLOCK = {
  description: 'An independent creative and digital studio building brands, digital experiences, and creative content that move businesses forward.',
  groups: [
    { title: 'Explore', links: STUDIO_NAV.map((l) => ({ label: l.label, href: l.href })) },
    {
      title: 'Services',
      links: [
        { label: 'Brand & Creative', href: '/services/brand-identity' },
        { label: 'Website & Digital', href: '/services/website-design-development' },
        { label: 'Content & Growth', href: '/services/content-social-media' },
      ],
    },
    {
      title: 'Industries',
      links: [
        { label: 'FMCG & Consumer Brands', href: '/industries/fmcg-food' },
        { label: 'Food & Beverage', href: '/industries/fmcg-food' },
        { label: 'Manufacturing', href: '/industries/manufacturing' },
        { label: 'Retail', href: '/industries/ecommerce-retail' },
      ],
    },
  ],
};
