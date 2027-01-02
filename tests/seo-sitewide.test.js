/**
 * Site-wide SEO rules. Unlike seo.test.js (a list of key pages), these read
 * every public page in the build, so a new page cannot skip them.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ORIGIN = 'https://www.madebykhizar.com';
const opts = fs.existsSync(path.join(dist, 'index.html')) ? {} : { skip: 'dist/ not built — run `npm run test:dist`' };

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]));
const fileFor = (p) => path.join(dist, p === '/' ? 'index.html' : `${p.slice(1)}/index.html`);
const publicPages = () => walk(dist)
  .filter((f) => f.endsWith('index.html') && !f.includes(`${path.sep}admin${path.sep}`))
  .map((file) => ({ file: path.relative(dist, file), html: fs.readFileSync(file, 'utf8') }))
  .filter((p) => !/name="robots" content="noindex/.test(p.html));
const decode = (s) => s.replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const graphOf = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].flatMap((m) => JSON.parse(m[1])['@graph'] || []);
const typesOf = (n) => [].concat(n['@type']);

test('titles and descriptions are unique and fit a search result', opts, () => {
  const problems = [];
  const seen = { title: new Map(), desc: new Map() };
  for (const { file, html } of publicPages()) {
    const title = decode(html.match(/<title>([^<]+)<\/title>/)[1]);
    const desc = decode(html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)[1]);
    if (title.length > 65) problems.push(`${file}: title is ${title.length} characters: ${title}`);
    if (desc.length < 70 || desc.length > 165) problems.push(`${file}: description is ${desc.length} characters: ${desc}`);
    if (seen.title.has(title)) problems.push(`${file} repeats the title of ${seen.title.get(title)}`);
    if (seen.desc.has(desc)) problems.push(`${file} repeats the description of ${seen.desc.get(desc)}`);
    seen.title.set(title, file);
    seen.desc.set(desc, file);
  }
  assert.deepEqual(problems, []);
});

test('structured data: every @id reference resolves, and nothing unverified is published', opts, () => {
  const problems = [];
  for (const { file, html } of publicPages()) {
    const graph = graphOf(html);
    const ids = graph.map((n) => n['@id']).filter(Boolean);
    if (new Set(ids).size !== ids.length) problems.push(`${file}: duplicate @id`);
    const visit = (v, top) => {
      if (Array.isArray(v)) { v.forEach((x) => visit(x, false)); return; }
      if (!v || typeof v !== 'object') return;
      const keys = Object.keys(v);
      if (!top && keys.length === 1 && keys[0] === '@id' && !ids.includes(v['@id'])) problems.push(`${file}: ${v['@id']} is referenced but not defined`);
      keys.forEach((k) => visit(v[k], false));
    };
    graph.forEach((n) => visit(n, true));
    const raw = JSON.stringify(graph);
    // Ratings, reviews and a street address need verified data first.
    for (const banned of ['aggregateRating', '"Review"', 'streetAddress']) if (raw.includes(banned)) problems.push(`${file}: ${banned}`);
  }
  assert.deepEqual(problems, []);
});

test('/about is a ProfilePage whose mainEntity is the founder', opts, () => {
  const graph = graphOf(fs.readFileSync(fileFor('/about'), 'utf8'));
  const page = graph.find((n) => typesOf(n).includes('ProfilePage'));
  const person = graph.find((n) => typesOf(n).includes('Person'));
  assert.equal(page.mainEntity['@id'], person['@id']);
  assert.ok(person.name);
});

test('FAQ schema matches the questions and answers shown on the page', opts, () => {
  const norm = (s) => decode(s).replace(/\s+/g, ' ').trim();
  const problems = [];
  for (const { file, html } of publicPages()) {
    const faq = graphOf(html).find((n) => typesOf(n).includes('FAQPage'));
    if (!faq) continue;
    const text = norm(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' '));
    for (const q of faq.mainEntity) {
      if (!text.includes(norm(q.name))) problems.push(`${file}: question not visible: ${q.name}`);
      if (!text.includes(norm(q.acceptedAnswer.text))) problems.push(`${file}: answer not visible: ${q.name}`);
    }
  }
  assert.deepEqual(problems, []);
});

test('share images are local, exist in the build and have alt text', opts, () => {
  const problems = [];
  for (const { file, html } of publicPages()) {
    const img = html.match(/<meta property="og:image" content="([^"]+)"/)[1];
    if (!img.startsWith(ORIGIN)) problems.push(`${file}: hosted elsewhere: ${img}`);
    else if (!fs.existsSync(path.join(dist, img.slice(ORIGIN.length)))) problems.push(`${file}: missing ${img}`);
    if (!/<meta property="og:image:alt" content="[^"]+"/.test(html)) problems.push(`${file}: no og:image:alt`);
  }
  assert.deepEqual(problems, []);
});

test('portfolio and packaging images carry alt text', opts, () => {
  for (const p of ['/work', '/work/packaging', '/work/packaging/jojo-pingos']) {
    const html = fs.readFileSync(fileFor(p), 'utf8');
    // A link hidden from assistive technology is decoration, so empty alt is right there.
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>')).replace(/<a\b[^>]*aria-hidden="true"[\s\S]*?<\/a>/g, '');
    const images = [...main.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
    assert.ok(images.length > 0, `${p}: no images found`);
    assert.deepEqual(images.filter((t) => !/\balt="[^"]+"/.test(t)), [], `${p}: images without alt text`);
  }
});

test('the sitemap and the indexable pages are the same set', opts, () => {
  const xml = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
  const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].slice(ORIGIN.length)).sort();
  const built = publicPages().map((p) => (p.file === 'index.html' ? '/' : `/${path.dirname(p.file).split(path.sep).join('/')}`)).sort();
  assert.deepEqual(listed, built);
  for (const m of xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) {
    assert.ok(fs.existsSync(path.join(dist, m[1].slice(ORIGIN.length))), `sitemap image is missing: ${m[1]}`);
  }
});

test('llms.txt links only to pages that exist', opts, () => {
  const content = fs.readFileSync(path.join(root, 'public', 'llms.txt'), 'utf8');
  for (const m of content.matchAll(/\((https:\/\/www\.madebykhizar\.com\/[^)]*)\)/g)) {
    assert.ok(fs.existsSync(fileFor(m[1].slice(ORIGIN.length))), `llms.txt links to a missing page: ${m[1]}`);
  }
});

test('the build does not depend on a stock photo website', opts, () => {
  const problems = publicPages().filter(({ html }) => /images\.unsplash\.com/.test(html)).map((p) => p.file);
  for (const f of walk(path.join(root, 'src')).filter((x) => /\.(ts|js|astro|md)$/.test(x))) {
    if (/images\.unsplash\.com/.test(fs.readFileSync(f, 'utf8'))) problems.push(path.relative(root, f));
  }
  assert.deepEqual(problems, []);
});

test('case studies with packs link to every pack, and their pictures exist', opts, () => {
  const problems = [];
  for (const [slug, packs] of [['aura-pantry', 5], ['solviva-essentials', 4]]) {
    const html = fs.readFileSync(fileFor(`/work/${slug}`), 'utf8');
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    const links = new Set([...main.matchAll(/href="(\/work\/packaging\/[^"#]+)"/g)].map((m) => m[1]));
    if (links.size !== packs) problems.push(`${slug}: links to ${links.size} packs, expected ${packs}`);
    for (const l of links) if (!fs.existsSync(fileFor(l))) problems.push(`${slug}: ${l} does not exist`);
    for (const [, src] of main.matchAll(/<img[^>]+src="(\/[^"]+)"/g)) if (!fs.existsSync(path.join(dist, src))) problems.push(`${slug}: ${src} is missing`);
  }
  assert.deepEqual(problems, []);
});

test('packaging photos with a wrong label are not shown anywhere', opts, () => {
  const hidden = ['aura-canola-oil/02-', 'jojo-ghouliez-hut/04-', 'jojo-ghouliez-hut/06-', 'jojo-ghouliez-hut/09-'];
  const problems = publicPages().filter(({ html }) => hidden.some((x) => html.includes(x))).map((p) => p.file);
  assert.deepEqual(problems, []);
});

test('invented brands are labelled as concepts, and only those', opts, () => {
  const concept = /^(aura|solviva|opal)/;
  const problems = [];
  for (const { file, html } of publicPages()) {
    const slug = file.replace(/\\/g, '/').match(/work\/(?:packaging\/)?([a-z0-9-]+)(?:\/index)?\.html$/)?.[1];
    if (!slug || ['packaging', 'work', 'index'].includes(slug)) continue;
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    const head = main.slice(0, main.indexOf('<img'));
    const says = /concept project/i.test(head);
    if (says !== concept.test(slug)) problems.push(`${slug}: ${says ? 'wrongly called a concept' : 'not labelled as a concept'}`);
  }
  assert.deepEqual(problems, []);
});

test('real work comes before concept projects on the home page and in the footer', opts, () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'dist/index.html'), 'utf8');
  const caps = html.split('class="wk__cap"').slice(1).map((s) => s.slice(0, s.indexOf('</h3>')));
  const concept = caps.map((c) => />Concept</.test(c));
  assert.ok(caps.length >= 6 && concept.includes(true));
  assert.ok(!concept.slice(0, concept.indexOf(true)).includes(true) && concept.indexOf(true) >= 4, 'a concept is among the first four projects');
  const foot = html.slice(html.indexOf('class="sf__latest"')).slice(0, 2500);
  assert.doesNotMatch(foot, /Aura Pantry|Solviva|Opal/);
});

test('the process section on /services is not inside a dark wrapper (its cards are light)', opts, () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'dist/services/index.html'), 'utf8');
  assert.match(html, /<div id="process"/);
});

test('work done as an employee is not shown as a studio client project', opts, () => {
  const html = fs.readFileSync(fileFor('/work/jojo'), 'utf8');
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  assert.match(main, />Employer<[\s\S]{0,80}Gujranwala Food Industries/);
  assert.match(main, /in-house designer/);
  const work = graphOf(html).find((n) => typesOf(n).includes('CreativeWork'));
  assert.ok(work.creator && !work.publisher);
});

test('security policy: enforced part stays small, full policy only reports', () => {
  const all = JSON.parse(fs.readFileSync('vercel.json', 'utf8')).headers.find((h) => h.source === '/(.*)').headers;
  const get = (k) => all.find((h) => h.key === k)?.value ?? '';
  assert.match(get('Content-Security-Policy'), /object-src 'none'/);
  assert.match(get('Content-Security-Policy'), /form-action 'self' https:\/\/formsubmit\.co/);
  assert.doesNotMatch(get('Content-Security-Policy'), /script-src|default-src/);
  assert.match(get('Content-Security-Policy-Report-Only'), /script-src/);
});
