import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import { SERVICES } from '../data/services';
import { INDUSTRIES } from '../data/industries';
import { PRODUCTS, productPath } from '../data/packaging';

const STATIC = ['/', '/services', '/industries', '/work', '/work/packaging', '/portfolio', '/about', '/insights', '/contact', '/tools/packaging-brief', '/privacy', '/terms', '/refund-policy'];

export const GET: APIRoute = async () => {
  const work = (await getCollection('work')).filter((w) => w.data.caseStudy);
  const insights = (await getCollection('insights')).filter((i) => !i.data.draft);
  const urls: { loc: string; lastmod?: string }[] = [
    ...STATIC.map((p) => ({ loc: p })),
    ...SERVICES.map((s) => ({ loc: `/services/${s.slug}` })),
    ...INDUSTRIES.map((i) => ({ loc: `/industries/${i.slug}` })),
    ...work.map((w) => ({ loc: `/work/${w.id}` })),
    ...PRODUCTS.map((x) => ({ loc: productPath(x.product.slug) })),
    ...insights.map((i) => ({ loc: `/insights/${i.id}`, lastmod: (i.data.updated ?? i.data.published).toISOString().slice(0, 10) })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE.url}${u.loc === '/' ? '/' : u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
