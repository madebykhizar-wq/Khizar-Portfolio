import { createHash } from 'node:crypto';
import sharp, { type Sharp } from 'sharp';
import { BRANDS_WORKED_ON, MORE_CLIENTS } from '../data/site';

export interface Brand {
  name: string;
  logo?: string;
  /** Display size in px (see fit), so the row never jumps while logos load. */
  w?: number;
  h?: number;
}

/*
 * Logos come from the `client_brands` table that the Studio admin manages
 * (logo_image_url). They are read once at build time with the public anon
 * key, the same read-only key the admin and the previous site use (RLS
 * protects the table). If Supabase cannot be reached, the names from
 * src/data/site.ts are shown as wordmarks instead, so the build never fails.
 */
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://ahmmjhubfwhazewptrad.supabase.co';
const SUPABASE_ANON_KEY =
  process.env.SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFobW1qaHViZndoYXpld3B0cmFkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA2OTA2MjAsImV4cCI6MjEwNjI2NjYyMH0.HE07tBLITbk_jSIpejeDolsLEb94_u9SsI6TGijIm0I';

let cache: Promise<Brand[]> | undefined;

/** Logo files made at build time, served by pages/assets/logos/[file].ts. */
export const logoFiles = new Map<string, Buffer>();

/** Same visual weight for every logo: a round badge gets more height than a long wordmark. */
const fit = (ratio: number) => {
  const h = Math.min(44, 108 / ratio, Math.sqrt(2500 / ratio));
  return { w: Math.round(h * ratio), h: Math.round(h) };
};

/** One dark ink on transparent: anything that is not white paper becomes ink, white details stay open. */
async function ink(art: Sharp) {
  const { data, info } = await art.flatten({ background: '#fff' }).toColourspace('srgb').removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < out.length / 4; i++) {
    const p = i * info.channels;
    out[i * 4] = 17; out[i * 4 + 1] = 17; out[i * 4 + 2] = 16;
    out[i * 4 + 3] = Math.max(0, Math.min(255, ((237 - Math.min(data[p], data[p + 1], data[p + 2])) * 255) / 110));
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).trim({ threshold: 10 }).png().toBuffer({ resolveWithObject: true });
}

/*
 * Supabase sends logos as "no-cache", so browsers fetched them again on every
 * visit. Each one becomes a small WebP on this site that browsers keep. If a
 * logo cannot be fetched or read, its Supabase URL is used as before.
 */
async function localLogo(b: Brand): Promise<Brand> {
  if (!b.logo) return b;
  try {
    const res = await fetch(b.logo, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return b;
    // Empty margins inside the file are cut first, so they do not shrink the mark.
    const art = await ink(sharp(Buffer.from(await res.arrayBuffer()), { density: 300 }));
    const { w, h } = fit(art.info.width / art.info.height);
    const data = await sharp(art.data).resize({ width: w * 4, height: h * 4, fit: 'fill' }).webp({ quality: 90, alphaQuality: 100 }).toBuffer();
    const file = `${createHash('sha256').update(data).digest('hex').slice(0, 12)}.webp`;
    logoFiles.set(file, data);
    return { name: b.name, logo: `/assets/logos/${file}`, w, h };
  } catch {
    return b;
  }
}

const more = (have: Brand[]): Brand[] => {
  const names = new Set(have.map((b) => b.name.toLowerCase()));
  return MORE_CLIENTS.filter((c) => !names.has(c.name.toLowerCase())).map(({ name, file, w, h }) => ({ name, logo: `/assets/clients/${file}.webp`, w, h }));
};

async function load(): Promise<Brand[]> {
  const fallback = BRANDS_WORKED_ON.map((name) => ({ name }));
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    const res = await fetch(`${SUPABASE_URL.replace(/\/+$/, '')}/rest/v1/client_brands?select=name,logo_image_url,sort_order&order=sort_order.asc`, {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return fallback;
    const rows = (await res.json()) as { name?: string; logo_image_url?: string | null }[];
    const brands = rows
      .filter((r) => r.name && r.name.trim())
      .map((r) => ({ name: r.name!.trim(), logo: r.logo_image_url?.trim() || undefined }))
      .filter((b) => !b.logo || /^https:\/\//.test(b.logo));
    return brands.length ? [...(await Promise.all(brands.map(localLogo))), ...more(brands)] : fallback;
  } catch {
    return fallback;
  }
}

export function getBrands(): Promise<Brand[]> {
  return (cache ??= load());
}
