import fs from 'node:fs';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import remoteSizes from '../data/image-sizes.json';
import { EXTRA_PROJECTS } from '../data/extra-projects';

/**
 * Projects = media/metadata from public/content/projects.json (exported by
 * the Supabase Portfolio Studio at /admin) + editorial narrative from the
 * `work` content collection. Slugs join the two.
 */
export interface RawProject {
  slug: string;
  title: string;
  category?: string;
  tag?: string;
  year?: string;
  client?: string;
  description?: string;
  thumbnail?: string;
  cover?: string;
  images?: string[];
  behanceLink?: string;
  websiteLink?: string;
  featured?: boolean;
  sortOrder?: number;
}

export interface Media {
  /** Local optimisable image when available. */
  local?: ImageMetadata;
  /** Fallback/remote URL. */
  src: string;
  /** Ready-made smaller file, for images that do not go through Astro's image service. */
  srcset?: string;
  /** Pixel size of the file (local metadata, or measured by scripts/image-sizes.mjs). */
  w?: number;
  h?: number;
}

/** CSS aspect-ratio for a media item's own shape, e.g. "2800 / 1575". */
export const ratio = (m?: Media) => (m?.w && m?.h ? `${m.w} / ${m.h}` : undefined);
/** Inline style that sizes a box to the image's own shape (no crop, no letterbox). */
export const ratioStyle = (m?: Media, extra = '') => {
  const r = ratio(m);
  return [r && `aspect-ratio:${r}`, extra].filter(Boolean).join(';') || undefined;
};

export interface Project {
  slug: string;
  title: string;
  year: string;
  client: string;
  raw: RawProject;
  entry: CollectionEntry<'work'>;
  cover: Media;
  thumb: Media;
  gallery: Media[];
  behance?: string;
  /** Featured in the Studio export or in the work entry. */
  featured: boolean;
}

const localImages = import.meta.glob<{ default: ImageMetadata }>('/src/assets/projects/**/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

export function resolveMedia(src: string): Media {
  const clean = (src || '').trim();
  const match = clean.startsWith('/assets/projects/') ? localImages[`/src${clean}`] : undefined;
  if (match) return { local: match.default, src: clean, w: match.default.width, h: match.default.height };
  // Packaging shots are already exported as 1344 and 720 px WebP, all 16:9
  if (/^\/assets\/packaging\/.+-1344\.webp$/.test(clean)) {
    return { src: clean, w: 1344, h: 756, srcset: `${clean.replace('-1344.webp', '-720.webp')} 720w, ${clean} 1344w` };
  }
  const size = (remoteSizes as Record<string, { w: number; h: number }>)[clean];
  return size ? { src: clean, w: size.w, h: size.h } : { src: clean };
}

function readRaw(): RawProject[] {
  const file = path.resolve(process.cwd(), 'public/content/projects.json');
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const studio: RawProject[] = Array.isArray(data.projects) ? data.projects : [];
  // Behance projects not yet in the Studio export; a Studio entry with the same slug wins.
  return [...studio, ...EXTRA_PROJECTS.filter((x) => !studio.some((p) => p.slug === x.slug))];
}

export async function getProjects(): Promise<Project[]> {
  const raw = readRaw();
  const entries = await getCollection('work');
  const projects: Project[] = [];
  for (const entry of entries) {
    const r = raw.find((p) => p.slug === entry.id);
    if (!r) continue;
    const images = (r.images?.length ? r.images : [r.cover, r.thumbnail]).filter(Boolean) as string[];
    projects.push({
      slug: entry.id,
      title: entry.data.title,
      year: String(r.year || ''),
      client: r.client || entry.data.title,
      raw: r,
      entry,
      cover: resolveMedia(r.cover || images[0] || ''),
      thumb: resolveMedia(r.thumbnail || r.cover || images[0] || ''),
      gallery: [...new Set(images)].map(resolveMedia),
      behance: r.behanceLink || undefined,
      featured: Boolean(entry.data.featured || r.featured),
    });
  }
  return projects.sort((a, b) => a.entry.data.order - b.entry.data.order);
}

export const caseStudies = async () => (await getProjects()).filter((p) => p.entry.data.caseStudy);
export const archive = async () => (await getProjects()).filter((p) => !p.entry.data.caseStudy);

/**
 * Lead image for image-led layouts (home showcase, division cards). Some
 * covers are text slides or low resolution, so a stronger image can be named
 * here. `fit: 'contain'` shows the whole image (e.g. a wide logo on a tall
 * card) on `bg`, a colour matched to the image's own background.
 */
const LEAD_IMAGES: Record<string, { src: string; fit?: 'cover' | 'contain'; bg?: string }> = {
  bioxy: { src: '/assets/projects/bioxy/9.jpg' },
  synvora: {
    src: 'https://ahmmjhubfwhazewptrad.supabase.co/storage/v1/object/public/site-assets/uploads/1791200846181-4b8r6y.jpg',
    fit: 'contain',
    bg: '#09090b',
  },
};
export const leadImage = (p: Project): Media => (LEAD_IMAGES[p.slug] ? resolveMedia(LEAD_IMAGES[p.slug].src) : p.cover);
export const leadFit = (p: Project): 'cover' | 'contain' => LEAD_IMAGES[p.slug]?.fit ?? 'cover';
export const leadBg = (p: Project): string | undefined => LEAD_IMAGES[p.slug]?.bg;
