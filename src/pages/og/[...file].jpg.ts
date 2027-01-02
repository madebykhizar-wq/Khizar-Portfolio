import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { PRODUCTS, productImage } from '../../data/packaging';

/**
 * Share images (1200 × 630 JPG) cut from our own artwork at build time:
 *   /og/work/<slug>.jpg       case studies, from src/assets/work-wide or work-panels
 *   /og/packaging/<slug>.jpg  packs, from the lead image in public/assets/packaging
 *   /og/pages/<key>.jpg       service and industry pages, from src/assets/stock
 *   /og/insights/<id>.jpg     articles, from the `image` in the article's front matter
 * JPG because WhatsApp, LinkedIn and some other apps do not show WebP previews.
 */
const root = process.cwd();
const workArt = (slug: string) =>
  ['src/assets/work-wide', 'src/assets/work-panels'].map((d) => path.join(root, d, `${slug}.jpg`)).find((f) => fs.existsSync(f));

/** Pages without own work to show; the keys match src/data/stock.ts. */
const PAGES = ['manufacturing', 'fashion-textile', 'ecommerce-retail', 'ecommerce-development', 'video-production'];

export async function getStaticPaths() {
  const work = (await getCollection('work')).filter((w) => w.data.caseStudy);
  const posts = (await getCollection('insights')).filter((p) => !p.data.draft);
  return [
    ...work.map((w) => ({ params: { file: `work/${w.id}` }, props: { src: workArt(w.id) } })),
    ...PRODUCTS.map(({ product: x }) => ({ params: { file: `packaging/${x.slug}` }, props: { src: path.join(root, 'public', productImage(x.slug, x.lead, 1344)) } })),
    ...PAGES.map((k) => ({ params: { file: `pages/${k}` }, props: { src: path.join(root, 'src/assets/stock', `${k}.webp`) } })),
    ...posts.map((p) => ({ params: { file: `insights/${p.id}` }, props: { src: path.join(root, 'public', p.data.image) } })),
  ].filter((x) => x.props.src);
}

export const GET: APIRoute = async ({ props }) => {
  const img = sharp(props.src as string);
  const { width = 1, height = 1 } = await img.metadata();
  // Square artwork keeps its whole shape on the site's dark green; wide artwork fills the frame.
  const fit = width / height < 1.5 ? 'contain' : 'cover';
  const jpg = await img.resize({ width: 1200, height: 630, fit, background: '#06140d' }).flatten({ background: '#06140d' }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
