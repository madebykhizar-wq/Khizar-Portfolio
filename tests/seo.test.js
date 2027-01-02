import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const distDir = path.join(rootDir, 'dist');
const ORIGIN = 'https://www.madebykhizar.com';
const hasDist = fs.existsSync(path.join(distDir, 'index.html'));
const distOpts = hasDist ? {} : { skip: 'dist/ not built — run `npm run test:dist`' };

test('robots.txt exists, allows search and AI search crawlers, and references sitemap.xml', () => {
  const content = fs.readFileSync(path.join(publicDir, 'robots.txt'), 'utf8');
  assert.ok(content.includes('User-agent: *'), 'Must declare default user-agent');
  assert.ok(content.includes('Disallow: /admin/'), 'Must disallow admin area');
  assert.ok(content.includes('Disallow: /api/'), 'Must disallow private API routes');
  assert.ok(content.includes('OAI-SearchBot'), 'Must include OAI-SearchBot directive for ChatGPT search');
  assert.ok(content.includes('PerplexityBot'), 'Must include PerplexityBot directive');
  assert.ok(content.includes(`Sitemap: ${ORIGIN}/sitemap.xml`), 'Must declare sitemap location');
});

test('llms.txt exists and contains authoritative studio and services summary', () => {
  const content = fs.readFileSync(path.join(publicDir, 'llms.txt'), 'utf8');
  for (const s of ['Made By Khizar', 'Khizar Hayat', 'Brand Identity Systems', 'Packaging & Label Design', 'Synvora', 'BIOXY']) {
    assert.ok(content.includes(s), `llms.txt must mention ${s}`);
  }
  assert.ok(!/\.html\b/.test(content), 'llms.txt must use the new clean URLs');
});

test('sitemap.xml is valid and lists the canonical pages and case studies', distOpts, () => {
  const content = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
  assert.ok(content.startsWith('<?xml'), 'Must start with XML declaration');
  assert.ok(content.includes('<urlset'), 'Must contain urlset root tag');
  for (const p of ['/', '/services', '/services/packaging-design', '/industries', '/work', '/work/synvora', '/work/bioxy', '/about', '/insights', '/contact', '/tools/packaging-brief', '/gujranwala', '/faq', '/insights/packaging-design-cost-pakistan']) {
    assert.ok(content.includes(`<loc>${ORIGIN}${p}</loc>`), `Sitemap must contain ${p}`);
  }
  assert.ok(!content.includes('.html'), 'Sitemap must not list legacy .html URLs');
  assert.ok(!content.includes('/admin'), 'Sitemap must never include admin URLs');
  assert.ok(!content.includes('/api/'), 'Sitemap must never include api URLs');
  assert.ok(!content.includes('/404'), 'Sitemap must not include the 404 page');
});

const pagesToTest = [
  '/', '/services', '/services/brand-identity', '/services/packaging-design', '/industries', '/industries/manufacturing',
  '/work', '/portfolio', '/work/synvora', '/work/bioxy', '/about', '/insights', '/insights/packaging-systems-not-single-packs',
  '/gujranwala', '/faq', '/insights/packaging-design-cost-pakistan', '/work/aura-pantry', '/work/packaging', '/work/packaging/jojo-pingos',
  '/contact', '/tools/packaging-brief', '/privacy', '/terms', '/refund-policy',
];
const fileFor = (p) => path.join(distDir, p === '/' ? 'index.html' : `${p.slice(1)}/index.html`);

for (const page of pagesToTest) {
  test(`${page} has complete, crawlable metadata and valid JSON-LD schema`, distOpts, () => {
    const html = fs.readFileSync(fileFor(page), 'utf8');

    const title = html.match(/<title>([^<]+)<\/title>/);
    assert.ok(title && title[1].trim().length > 10, 'must have a descriptive title');
    const desc = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
    assert.ok(desc && desc[1].trim().length > 50, 'must have a meta description');
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, 'must have exactly one h1');
    assert.match(html, /<html lang="en"/);

    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
    assert.ok(canonical, 'must have a canonical link');
    assert.equal(canonical[1], page === '/' ? `${ORIGIN}/` : `${ORIGIN}${page}`, 'canonical must be the clean URL');

    for (const og of ['og:title', 'og:description', 'og:image', 'og:url', 'twitter:card']) assert.ok(html.includes(og), `must have ${og}`);
    assert.ok(!/name="robots" content="noindex/.test(html), 'public pages must be indexable');

    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    assert.ok(blocks.length > 0, 'must contain JSON-LD');
    for (const b of blocks) {
      const parsed = JSON.parse(b[1]);
      assert.equal(parsed['@context'], 'https://schema.org');
      const types = (parsed['@graph'] || [parsed]).flatMap((n) => [].concat(n['@type']));
      assert.ok(types.includes('Organization'), 'graph must include the Organization');
      assert.ok(types.includes('BreadcrumbList') || page === '/', 'inner pages must include breadcrumbs');
    }
  });
}

test('404 page exists and is noindex', distOpts, () => {
  const html = fs.readFileSync(path.join(distDir, '404.html'), 'utf8');
  assert.match(html, /name="robots" content="noindex/);
});

test('legacy preloader, fake language switcher and custom cursor are gone', distOpts, () => {
  const html = fs.readFileSync(fileFor('/'), 'utf8');
  assert.ok(!/preloader/i.test(html));
  assert.ok(!/lang-switch|language-switcher/i.test(html));
  assert.ok(!/custom-cursor|cursor-dot/i.test(html));
  assert.ok(!/body\s*\{\s*opacity:\s*0/.test(html));
});

test('GA4 event names are preserved', () => {
  const src = walk(path.join(rootDir, 'src')).filter((f) => /\.(astro|ts)$/.test(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
  for (const e of ['generate_lead', 'contact_whatsapp_click', 'contact_email_click', 'copy_email', 'portfolio_behance_click']) {
    assert.ok(src.includes(e), `GA4 event ${e} must still be tracked`);
  }
});

test('/portfolio shows every slide and offers the PDF download', distOpts, () => {
  const html = fs.readFileSync(fileFor('/portfolio'), 'utf8');
  const nums = [...html.matchAll(/data-pf-slide="(\d+)"/g)].map((m) => Number(m[1]));
  const files = fs.readdirSync(path.join(distDir, 'assets/portfolio/2026')).filter((f) => f.endsWith('-1920.webp'));
  assert.deepEqual(nums, Array.from({ length: files.length }, (_, i) => i + 1), 'slides must be complete and in order');
  assert.match(html, /<a[^>]+href="\/assets\/portfolio\/[^"]+\.pdf"[^>]+download=/);
});

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]));
}

test('every internal link and asset in the build resolves', distOpts, () => {
  const htmlFiles = walk(distDir).filter((f) => f.endsWith('.html') && !f.includes(`${path.sep}admin${path.sep}`));
  const broken = [];
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const url = decodeURIComponent(m[1]);
      if (url.startsWith('//') || url.startsWith('/api/')) continue;
      const target = path.join(distDir, url);
      const exists = fs.existsSync(target) && fs.statSync(target).isFile() || fs.existsSync(path.join(target, 'index.html'));
      if (!exists) broken.push(`${path.relative(distDir, file)} → ${url}`);
    }
  }
  assert.deepEqual([...new Set(broken)], []);
});
