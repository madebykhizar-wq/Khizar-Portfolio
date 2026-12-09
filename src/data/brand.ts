/** The MBK brand glyph set, drawn in Pictogram.astro (24px grid, 1.5 stroke). */
export const BRAND_GLYPHS = [
  'registration', 'crop', 'dieline', 'fold', 'colour-bar', 'sku', 'shelf',
  'identity', 'browser', 'cart', 'growth', 'camera', 'chat', 'arrow-register',
] as const;
export type BrandGlyph = (typeof BRAND_GLYPHS)[number];
