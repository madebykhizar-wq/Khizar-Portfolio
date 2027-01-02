import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
const redirects = vercel.redirects || [];
const pagesDir = path.join(root, 'src/pages');

// Static routes that exist in the Astro source (dynamic routes are matched by prefix).
const knownRoutes = new Set(['/', '/services', '/industries', '/work', '/about', '/insights', '/contact', '/portfolio', '/faq', '/gujranwala', '/privacy', '/terms', '/refund-policy', '/tools/packaging-brief']);
const dynamicPrefixes = ['/services/', '/industries/', '/work/', '/insights/'];

test('vercel.json keeps the Astro build output and API functions', () => {
  assert.equal(vercel.outputDirectory, 'dist');
  assert.equal(vercel.buildCommand, 'npm run build');
  assert.ok(fs.existsSync(path.join(root, 'api/studio')), 'Studio OS API must remain in place');
});

test('every legacy URL redirects permanently', () => {
  assert.ok(redirects.length > 10);
  for (const r of redirects) assert.equal(r.permanent, true, `${r.source} must be a permanent redirect`);
});

test('legacy production URLs are all covered', () => {
  const sources = new Set(redirects.map((r) => r.source));
  for (const s of ['/index.html', '/services.html', '/work.html', '/about.html', '/privacy.html', '/terms.html', '/refund-policy.html', '/packaging-intelligence.html', '/projects/bioxy.html', '/projects/synvora.html', '/projects/logofolio-vol-1.html', '/projects/minimal-mark.html', '/projects/hyundai-gujranwala.html', '/projects/aura-pantry.html', '/projects/solviva-essentials.html', '/portfolio.html', '/insights.html', '/industries.html']) {
    assert.ok(sources.has(s), `missing redirect for ${s}`);
  }
});

test('redirects have no chains or loops', () => {
  const sources = new Set(redirects.map((r) => r.source));
  for (const r of redirects) {
    assert.notEqual(r.source, r.destination, `${r.source} redirects to itself`);
    assert.ok(!sources.has(r.destination), `${r.source} → ${r.destination} is a redirect chain`);
  }
});

test('redirect destinations point at real routes', () => {
  for (const r of redirects) {
    const d = r.destination.split('#')[0].split('?')[0];
    const ok = knownRoutes.has(d) || dynamicPrefixes.some((p) => d.startsWith(p) && d.length > p.length);
    assert.ok(ok, `${r.source} → ${r.destination} is not a known route`);
    if (d.startsWith('/work/')) {
      assert.ok(fs.existsSync(path.join(root, 'src/content/work', `${d.slice(6)}.md`)), `missing work entry for ${d}`);
    }
  }
  assert.ok(fs.existsSync(pagesDir));
});

function listFunctions(dir, rel = 'api') {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    if (d.name.startsWith('_') || d.name.startsWith('.')) return [];
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return listFunctions(p, `${rel}/${d.name}`);
    return /\.(js|mjs|ts)$/.test(d.name) ? [`${rel}/${d.name}`] : [];
  });
}

test('stays within the Vercel Hobby limit of 12 serverless functions', () => {
  const fns = listFunctions(path.join(root, 'api'));
  assert.ok(fns.length <= 12, `found ${fns.length} functions: ${fns.join(', ')}`);
});

test('public endpoints keep their URLs through rewrites', () => {
  const rw = Object.fromEntries((vercel.rewrites || []).map((r) => [r.source, r.destination]));
  assert.equal(rw['/api/contact'], '/api/public?endpoint=contact');
  assert.equal(rw['/api/ai/packaging-brief'], '/api/public?endpoint=packaging-brief');
});
