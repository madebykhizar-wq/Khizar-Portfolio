/**
 * Reads the real pixel size of every remote project image listed in
 * public/content/projects.json (Supabase Storage, Behance CDN) and stores it
 * in src/data/image-sizes.json, so pages can give each image box its own
 * aspect ratio (no cropping, no letterboxing, no layout shift).
 *
 * Runs before every build (npm "prebuild"). It never fails the build: images
 * that cannot be fetched keep their previous entry, or have none, in which
 * case the page lets the image keep its natural shape once it loads.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const outFile = path.join(root, 'src/data/image-sizes.json');
const projects = JSON.parse(fs.readFileSync(path.join(root, 'public/content/projects.json'), 'utf8'));

const urls = new Set();
const walk = (o) => {
  if (typeof o === 'string') {
    if (/^https:\/\//.test(o) && /\.(jpe?g|png|webp|gif|avif)(\?|$)/i.test(o)) urls.add(o);
  } else if (Array.isArray(o)) o.forEach(walk);
  else if (o && typeof o === 'object') Object.values(o).forEach(walk);
};
walk(projects);

let sizes = {};
try { sizes = JSON.parse(fs.readFileSync(outFile, 'utf8')); } catch {}

async function probe(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) return null;
    const meta = await sharp(Buffer.from(await res.arrayBuffer())).metadata();
    return meta.width && meta.height ? { w: meta.width, h: meta.height } : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

const todo = [...urls].filter((u) => !sizes[u]);
let ok = 0;
for (let i = 0; i < todo.length; i += 6) {
  const batch = todo.slice(i, i + 6);
  const results = await Promise.all(batch.map(probe));
  results.forEach((r, j) => { if (r) { sizes[batch[j]] = r; ok++; } });
}
const sorted = Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(outFile, JSON.stringify(sorted, null, 2) + '\n');
console.log(`image-sizes: ${urls.size} remote images, ${ok} newly measured, ${todo.length - ok} unreachable`);
