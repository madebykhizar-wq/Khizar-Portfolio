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
  /** What is on the pack and why: one or two factual sentences, different for every product. */
  about: string;
  /** Image used on the card; it must read well cropped to 4:3. */
  lead: number;
  count: number;
}
export interface Brand {
  id: string;
  name: string;
  line: string;
  /**
   * Who designed it and in which role. Work done as an employee must say so:
   * it is Khizar's design experience, not a Made By Khizar client project.
   */
  credit: string;
  /** Invented brand: shown as a concept wherever the pack is shown. */
  concept?: boolean;
  /** Case study page, when there is one. */
  caseStudy?: string;
  products: Product[];
}

const p = (slug: string, name: string, format: string, lead: number, about: string): Product => ({
  slug, name, format, lead, about,
  count: fs.readdirSync(path.join(process.cwd(), 'public', DIR, slug)).filter((f) => f.endsWith('-1344.webp')).length,
});

export const PACKAGING: Brand[] = [
  {
    id: 'aura-pantry', name: 'Aura Pantry', line: 'One red shield across five everyday formats.',
    credit: 'Concept project by Khizar Hayat, not a client brand.', concept: true, caseStudy: '/work/aura-pantry',
    products: [
      p('aura-spaghetti', 'Enriched Spaghetti', '500 g pack', 1,
        'A red header card carries the shield and product name while the clear film below lets the pasta sell itself. Brand first, product second, and the food always in view.'),
      p('aura-flour', 'Wheat Flour', '2 kg paper bag', 1,
        'The paper bag is split in two: red with the shield on one side, plain cream with stacked black type on the other. It stays readable from the side as well as the front.'),
      p('aura-pasta-sauce', 'Tomato Pasta Sauce', '700 g glass jar', 1,
        'A charcoal label with line-drawn basil and tomatoes wraps the jar, and the red brand panel sits on top to match the lid. The darkest pack in the range, so sauce never gets confused with staples.'),
      p('aura-canola-oil', 'Canola Cooking Oil', '1 L PET bottle', 1,
        'A vertical red ribbon on a white label keeps the brand visible on a clear bottle, with the product name and volume set in plain type beside it. The cap repeats the brand red.'),
      p('aura-cleaner', 'Multi-Surface Cleaner', '1 L spray bottle', 1,
        'Home care needed to look like the same family without looking like food. The bottle turns slate grey, the trigger stays red, and four pictograms show where the cleaner can be used.'),
    ],
  },
  {
    id: 'solviva', name: 'Solviva Essentials', line: 'A sunny private label imagined for Caribbean grocery shelves.',
    credit: 'Concept project by Khizar Hayat, not a client brand.', concept: true, caseStudy: '/work/solviva-essentials',
    products: [
      p('solviva-rice', 'Jaya Rice', '10 kg woven carrier bag', 1,
        'The yellow sun arch holds the wordmark, a green leaf names the rice, and a magenta-coral base carries the weight. Strong carrier handles and large type suit a 10 kg bag that stands on the floor of the shop.'),
      p('solviva-sugar', 'Pure Cane Sugar', '5 kg stand-up pouch', 1,
        'The same yellow arch as the rice, this time over a coral base with sugar cane and a bowl of sugar. The stand-up pouch has a handle cut-out and a flat front panel for clear reading.'),
      p('solviva-black-beans', 'Premium Black Beans', '400 g tin', 1,
        'On a small tin the arch becomes the top half of the label and navy fills the rest, so beans separate from rice and sugar at a glance. A ready-to-eat bowl shows what is inside.'),
      p('solviva-vegetable-oil', 'Vegetable Cooking Oil', '1 L PET bottle', 1,
        'A shaped label follows the waist of the bottle. Yellow on top keeps it in the Solviva family, the red base marks the oil, and the product name is the largest thing after the brand.'),
    ],
  },
  {
    id: 'jojo', name: 'JOJO', line: 'Confectionery, snacks and drinks for Gujranwala Food Industries.',
    credit: 'Designed in-house by Khizar Hayat at Gujranwala Food Industries.', caseStudy: '/work/jojo',
    products: [
      p('jojo-smash', 'Smash Instant Drink', 'Jar range, four flavours', 8,
        'One bold, tilted wordmark and a splash pattern run across the range; only the jar colour and the fruit change. Shoppers can pick watermelon, apple, orange or blueberry by colour alone.'),
      p('jojo-pingos', 'Pingos Corn Rings', 'Snack bags, two flavours', 1,
        'Two flavours, one layout: yellow for Cheese Onion, red with flames for Fire Masala. The rings pile up along the bottom of the bag, so the snack is clear even on a crowded rack.'),
      p('jojo-crunch', 'Crunch Biscuit', 'Flow pack', 7,
        'Purple body, yellow top, and a row of chocolate-coated biscuits hanging where the two colours meet. The splash sits low so the yellow name stays clean in the middle.'),
      p('jojo-caramel-fudge', 'Caramel Fudge', 'Window pouch', 7,
        'A wave-shaped window shows the real fudge, framed in gold on a caramel orange pouch. The script wordmark gives it a richer, treat-like feel than the children’s lines.'),
      p('jojo-choco-pistachio-pop', 'Choco Pistachio Pop', 'Lollipop wrapper', 7,
        'A green and brown swirl covers the whole round wrapper, so the flavour reads from any angle. The name sits in a white circle in the centre, which is the only flat area on a lollipop.'),
      p('jojo-choco-finger', 'Choco Finger', '75 g flow pack', 1,
        'On a long, narrow pack the product becomes the label: the name is set on a picture of the chocolate finger itself. Cream film around it keeps the pack calm and the type large.'),
      p('jojo-eclairs-saffron', 'Eclairs Saffron', '50-piece bag', 8,
        'Deep red and orange ribbons wrap around a cut eclair, with a saffron flower beside it to explain the flavour. The corner flash marks the launch without covering the brand.'),
      p('jojo-eclairs-pistachio', 'Eclairs Pistachio', 'Retail bag', 5,
        'The same ribbon layout as the saffron eclairs, moved to pistachio green. Keeping the structure and changing only colour and flavour cues makes the two bags read as one range.'),
      p('jojo-butter-scotch', 'Butter Scotch', 'Retail bag', 7,
        'Heavy red lettering on cream film, with a river of butterscotch along the bottom. The price flash has its own corner, so it never sits on top of the brand.'),
      p('jojo-pencil-bubble-gum', 'Pencil Bubble Gum', 'Flow pack', 7,
        'A smiling pencil fills the tall, thin pack and does the selling to children. Coloured letters and pink bubbles say gum before anyone reads the word.'),
      p('jojo-joe-soft', 'Joe Soft Bubble Gum', 'Theatre box', 6,
        'A flat theatre-style box with four gum characters and a large white oval for the name. The wrapped pieces are shown around the edges, so the box explains what is inside.'),
      p('jojo-lipstick-candy', 'Lipstick Candy', '60-piece display box', 1,
        'The box opens into its own counter display: a header card at the back, sixty candies in rows at the front. Pink sunburst graphics tie the box and the header together.'),
      p('jojo-sour-variety-box', 'Sour Variety Box', 'Gift box', 5,
        'An outer box for a mix of sour candies. A blue sunburst keeps the background simple so the packs printed on the lid stay the heroes, and the inside lid repeats them when it opens.'),
      p('jojo-ghouliez-hut', 'Ghouliez Hut', 'Novelty box and display', 2,
        'A Halloween novelty: each candy box is a small haunted house with a chimney, and the counter tray turns twelve of them into a village in front of a castle header.'),
      p('jojo-qatar-gift-box', 'Qatar Gift Box', 'Gable carry box', 7,
        'A gable box with a carry handle and a Qatar theme. Characters in local dress, a camel and the maroon and white of the flag run around the sides as one scene.'),
      p('yes-chocolate', 'YES Chocolate', 'Jar and pillow packs', 7,
        'A clear jar of bright pillow packs with a maroon label across the front. Orange, blue and pink wrappers mark the orange, blueberry and strawberry flavours, and the label shows all three.'),
    ],
  },
  {
    id: 'habibi', name: 'Habibi', line: 'Bright snack pouches with a script wordmark.',
    credit: 'Designed by Khizar Hayat.',
    products: [
      p('habibi-delicious-mix', 'Delicious Mix', '90 g pouch', 7,
        'A white pouch with a script wordmark and striped orange and yellow bands at top and bottom. The snack is photographed large and alone, so there is no doubt about what is inside.'),
      p('habibi-pofaki', 'Pofaki Corn Puffs', 'Retail pouch', 7,
        'Red panels at the top and base, heavy black lettering and a bowl of corn puffs in the middle. The script logo stays the same size and place as on the other Habibi pack.'),
    ],
  },
  {
    id: 'ar-cookware', name: 'AR Cookware', line: 'Retail cartons for an aluminium cookware range.',
    credit: 'Designed by Khizar Hayat.',
    products: [p('ar-gold-pressure-cooker', 'AR Gold Pressure Cooker', 'Carton range', 7,
        'A black carton cut by a red diagonal, with the cooker photographed large on the front. Side panels repeat the brand, so the boxes still identify themselves when stacked.')],
  },
  {
    id: 'opal-ember', name: 'Opal & Ember', line: 'Quiet, editorial skincare packaging.',
    credit: 'Concept project by Khizar Hayat, not a client brand.', concept: true,
    products: [p('opal-ember-serum', 'Radiance Serum', 'Bottle and carton', 14,
        'Cream stock, fine gold rules and a small monogram. Bottle and carton share one centred layout with plenty of empty space, which is what makes it look like skincare and not a supplement.')],
  },
];

export const PRODUCTS = PACKAGING.flatMap((brand) => brand.products.map((product) => ({ brand, product })));
export const productPath = (slug: string) => `/work/packaging/${slug}`;
export const productImage = (slug: string, n: number, w: 720 | 1344) => `${DIR}/${slug}/${String(n).padStart(2, '0')}-${w}.webp`;
/**
 * Photos kept in the folder but not shown, because the design in them differs from the rest:
 * another logo on the canola oil close-up, three other headers on the Ghouliez Hut display.
 */
const HIDDEN: Record<string, number[]> = { 'aura-canola-oil': [2], 'jojo-ghouliez-hut': [4, 6, 9] };
export const productImages = (x: Product) =>
  [x.lead, ...Array.from({ length: x.count }, (_, i) => i + 1).filter((n) => n !== x.lead && !HIDDEN[x.slug]?.includes(n))];
