/**
 * Free-licence stock photography (Unsplash License: free for commercial use,
 * no attribution required). Served through Astro's image service, so the
 * build downloads each photo once and ships resized WebP from our own domain.
 * Keep these to real, documentary-style photos that match the work and the
 * clients (factories, shelves, studios). Never mockups or AI renders.
 */
export interface StockPhoto {
  src: string;
  alt: string;
}

const u = (id: string) => `https://images.unsplash.com/${id}?w=2000&q=80&fm=jpg&fit=max`;

export const STOCK = {
  // Industries
  manufacturing: { src: u('photo-1496247749665-49cf5b1022e9'), alt: 'Inside a large industrial factory hall with machinery' },
  'fmcg-food': { src: u('photo-1757581560480-382a4922c4fc'), alt: 'Colourful packaged goods lined up on shop shelves' },
  'fashion-textile': { src: u('photo-1636986056375-184676d8ca14'), alt: 'Rows of textile machines and thread spools in a mill' },
  'ecommerce-retail': { src: u('photo-1766040923580-16ad32fae8b4'), alt: 'A large pile of shipping boxes sealed with blue tape' },
  'professional-services': { src: u('photo-1541746972996-4e0b0f43e02a'), alt: 'A team meeting around a table in a bright office' },

  // Services
  'brand-identity': { src: u('photo-1561070791-2526d30994b5'), alt: 'A colour swatch book fanned open on a desk' },
  'packaging-design': { src: u('photo-1617825295690-28ae56c56135'), alt: 'Printed product boxes in green and pink packaging' },
  'website-design-development': { src: u('photo-1558655146-d09347e92766'), alt: 'A monitor showing a website design system on a studio desk' },
  'ecommerce-development': { src: u('photo-1700165644892-3dd6b67b25bc'), alt: 'Open cardboard boxes ready for packing online orders' },
  seo: { src: u('photo-1551288049-bebda4e38f71'), alt: 'Performance analytics charts on a laptop screen' },
  'video-production': { src: u('photo-1471341971476-ae15ff5dd4ea'), alt: 'A camera on set in a lit production studio' },
  'content-social-media': { src: u('photo-1764664035133-0d2ca12016dd'), alt: 'Camera, monitor and microphone set up for recording content' },

  // Home photo strip
  shelf: { src: u('photo-1631856954655-966f97d809de'), alt: 'A store aisle stocked with branded products' },
  studio: { src: u('photo-1572044162444-ad60f128bdea'), alt: 'A designer working with a drawing tablet, laptop and colour swatches' },
  crew: { src: u('photo-1781127445209-f02336fa36a0'), alt: 'Video cameras and crew working on a studio set' },
} satisfies Record<string, StockPhoto>;

export type StockKey = keyof typeof STOCK;
export const stock = (k: string): StockPhoto | undefined => (STOCK as Record<string, StockPhoto>)[k];
