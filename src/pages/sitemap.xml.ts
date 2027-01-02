import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SERVICES } from '../data/services';
import { INDUSTRIES } from '../data/industries';
import { PRODUCTS, productImage, productPath } from '../data/packaging';
import { abs } from '../lib/schema';

const STATIC = ['/', '/services', '/industries', '/work', '/work/packaging', '/portfolio', '/about', '/gujranwala', '/insights', '/faq', '/contact', '/tools/packaging-brief', '/privacy', '/terms', '/refund-policy'];

export const GET: APIRoute = async () => {
  const work = (await getCollection('work')).filter((w) => w.data.caseStudy);
  const insights = (await getCollection('insights')).filter((i) => !i.data.draft);
  // lastmod only where a real date exists: a guessed date teaches Google to ignore the field.
  const urls: { loc: string; lastmod?: string; images?: string[] }[] = [
    ...STATIC.map((p) => ({ loc: p })),
    ...SERVICES.map((s) => ({ loc: `/services/${s.slug}` })),
    ...INDUSTRIES.map((i) => ({ loc: `/industries/${i.slug}` })),
    ...work.map((w) => ({ loc: `/work/${w.id}`, images: [`/og/work/${w.id}.jpg`] })),
    ...PRODUCTS.map(({ product }) => ({ loc: productPath(product.slug), images: [productImage(product.slug, product.lead, 1344)] })),
    ...insights.map((i) => ({ loc: `/insights/${i.id}`, lastmod: (i.data.updated ?? i.data.published).toISOString().slice(0, 10), images: [i.data.image] })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => `  <url><loc>${abs(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${(u.images ?? []).map((i) => `<image:image><image:loc>${abs(i)}</image:loc></image:image>`).join('')}</url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
