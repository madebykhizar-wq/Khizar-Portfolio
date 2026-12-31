/**
 * Packaging library for /work/packaging: brands, their products, and the
 * presentation images of each product.
 *
 * Images: public/assets/packaging/<slug>/NN-1344.webp and NN-720.webp (16:9),
 * numbered from 01. To add a product, add its folder and one line below; the
 * image count is read from the folder at build time.
 */
import fs from 'node:fs';
import path from 'node:path';

const DIR = '/assets/packaging';

export interface Product {
  slug: string;
  name: string;
  format: string;
  /** Image used on the card; it must read well cropped to 4:3. */
  lead: number;
  count: number;
}
export interface Brand {
  id: string;
  name: string;
  line: string;
  /** Case study page, when there is one. */
  caseStudy?: string;
  products: Product[];
}

const p = (slug: string, name: string, format: string, lead: number): Product => ({
  slug, name, format, lead,
  count: fs.readdirSync(path.join(process.cwd(), 'public', DIR, slug)).filter((f) => f.endsWith('-1344.webp')).length,
});

export const PACKAGING: Brand[] = [
  {
    id: 'aura-pantry', name: 'Aura Pantry', line: 'One red shield across five everyday formats.', caseStudy: '/work/aura-pantry',
    products: [
      p('aura-spaghetti', 'Enriched Spaghetti', '500 g pack', 1),
      p('aura-flour', 'Wheat Flour', '2 kg paper bag', 1),
      p('aura-pasta-sauce', 'Tomato Pasta Sauce', '700 g glass jar', 1),
      p('aura-canola-oil', 'Canola Cooking Oil', '1 L PET bottle', 1),
      p('aura-cleaner', 'Multi-Surface Cleaner', '1 L spray bottle', 1),
    ],
  },
  {
    id: 'solviva', name: 'Solviva Essentials', line: 'A sunny private label for Caribbean grocery shelves.', caseStudy: '/work/solviva-essentials',
    products: [
      p('solviva-rice', 'Jaya Rice', '10 kg woven carrier bag', 1),
      p('solviva-sugar', 'Pure Cane Sugar', '5 kg stand-up pouch', 1),
      p('solviva-black-beans', 'Premium Black Beans', '400 g tin', 1),
      p('solviva-vegetable-oil', 'Vegetable Cooking Oil', '1 L PET bottle', 1),
    ],
  },
  {
    id: 'jojo', name: 'JOJO', line: 'Confectionery, snacks and drinks for Gujranwala Food Industries.',
    products: [
      p('jojo-smash', 'Smash Instant Drink', 'Jar range, four flavours', 8),
      p('jojo-pingos', 'Pingos Corn Rings', 'Snack bags, two flavours', 1),
      p('jojo-crunch', 'Crunch Biscuit', 'Flow pack', 7),
      p('jojo-caramel-fudge', 'Caramel Fudge', 'Window pouch', 7),
      p('jojo-choco-pistachio-pop', 'Choco Pistachio Pop', 'Lollipop wrapper', 7),
      p('jojo-choco-finger', 'Choco Finger', '75 g flow pack', 1),
      p('jojo-eclairs-saffron', 'Eclairs Saffron', '50-piece bag', 8),
      p('jojo-eclairs-pistachio', 'Eclairs Pistachio', 'Retail bag', 5),
      p('jojo-butter-scotch', 'Butter Scotch', 'Retail bag', 7),
      p('jojo-pencil-bubble-gum', 'Pencil Bubble Gum', 'Flow pack', 7),
      p('jojo-joe-soft', 'Joe Soft Bubble Gum', 'Theatre box', 6),
      p('jojo-lipstick-candy', 'Lipstick Candy', '60-piece display box', 1),
      p('jojo-sour-variety-box', 'Sour Variety Box', 'Gift box', 5),
      p('jojo-ghouliez-hut', 'Ghouliez Hut', 'Novelty box and display', 2),
      p('jojo-qatar-gift-box', 'Qatar Gift Box', 'Gable carry box', 7),
      p('yes-chocolate', 'YES Chocolate', 'Jar and pillow packs', 7),
    ],
  },
  {
    id: 'habibi', name: 'Habibi', line: 'Bright snack pouches with a script wordmark.',
    products: [
      p('habibi-delicious-mix', 'Delicious Mix', '90 g pouch', 7),
      p('habibi-pofaki', 'Pofaki Corn Puffs', 'Retail pouch', 7),
    ],
  },
  {
    id: 'ar-cookware', name: 'AR Cookware', line: 'Retail cartons for an aluminium cookware range.',
    products: [p('ar-gold-pressure-cooker', 'AR Gold Pressure Cooker', 'Carton range', 7)],
  },
  {
    id: 'opal-ember', name: 'Opal & Ember', line: 'Quiet, editorial skincare packaging.',
    products: [p('opal-ember-serum', 'Radiance Serum', 'Bottle and carton', 14)],
  },
];

export const PRODUCTS = PACKAGING.flatMap((brand) => brand.products.map((product) => ({ brand, product })));
export const productPath = (slug: string) => `/work/packaging/${slug}`;
export const productImage = (slug: string, n: number, w: 720 | 1344) => `${DIR}/${slug}/${String(n).padStart(2, '0')}-${w}.webp`;
export const productImages = (x: Product) => [x.lead, ...Array.from({ length: x.count }, (_, i) => i + 1).filter((n) => n !== x.lead)];
