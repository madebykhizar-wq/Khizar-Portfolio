import fs from 'node:fs';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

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
}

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
  return match ? { local: match.default, src: clean } : { src: clean };
}

function readRaw(): RawProject[] {
  const file = path.resolve(process.cwd(), 'public/content/projects.json');
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  return Array.isArray(data.projects) ? data.projects : [];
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
 * covers are text slides, so a stronger gallery shot can be named here.
 */
const LEAD_IMAGES: Record<string, string> = {
  bioxy: '/assets/projects/bioxy/9.jpg',
};
export const leadImage = (p: Project): Media => (LEAD_IMAGES[p.slug] ? resolveMedia(LEAD_IMAGES[p.slug]) : p.cover);
