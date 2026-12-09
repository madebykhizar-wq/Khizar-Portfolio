import { BRANDS_WORKED_ON } from '../data/site';

export interface Brand {
  name: string;
  logo?: string;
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
    return brands.length ? brands : fallback;
  } catch {
    return fallback;
  }
}

export function getBrands(): Promise<Brand[]> {
  return (cache ??= load());
}
