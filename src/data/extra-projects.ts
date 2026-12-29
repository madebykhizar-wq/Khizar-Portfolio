import type { RawProject } from '../lib/projects';

/**
 * Projects published on Behance that are not yet in the Portfolio Studio
 * export (public/content/projects.json). Images are Khizar's own Behance
 * presentation frames, saved in src/assets/projects/<slug>/.
 *
 * If the same slug is later added in the Studio admin, the Studio entry wins
 * and this one is ignored, so nothing is lost when the export is refreshed.
 */
export const EXTRA_PROJECTS: RawProject[] = [
  {
    slug: 'aura-pantry',
    title: 'Aura Pantry',
    category: 'FMCG Brand Identity & Packaging',
    year: '2026',
    client: 'Aura Pantry',
    description: 'Brand identity and a five-SKU packaging system for everyday pantry staples.',
    cover: '/assets/projects/aura-pantry/cover.jpg',
    thumbnail: '/assets/projects/aura-pantry/cover.jpg',
    images: [
      '/assets/projects/aura-pantry/cover.jpg',
      '/assets/projects/aura-pantry/vision.jpg',
      '/assets/projects/aura-pantry/identity.jpg',
      '/assets/projects/aura-pantry/spaghetti.jpg',
      '/assets/projects/aura-pantry/flour.jpg',
      '/assets/projects/aura-pantry/sauce.jpg',
      '/assets/projects/aura-pantry/oil.jpg',
      '/assets/projects/aura-pantry/cleaner.jpg',
      '/assets/projects/aura-pantry/applications-1.jpg',
      '/assets/projects/aura-pantry/applications-2.jpg',
    ],
    behanceLink: 'https://www.behance.net/gallery/257450687/Aura-Pantry-Brand-Identity-Packaging-Design',
    featured: true,
  },
  {
    slug: 'solviva-essentials',
    title: 'Solviva Essentials',
    category: 'Retail Staple Packaging System',
    year: '2026',
    client: 'Solviva',
    description: 'Private-label identity and a cross-format packaging system for retail staples.',
    cover: '/assets/projects/solviva-essentials/cover.jpg',
    thumbnail: '/assets/projects/solviva-essentials/cover.jpg',
    images: [
      '/assets/projects/solviva-essentials/cover.jpg',
      '/assets/projects/solviva-essentials/lineup.jpg',
      '/assets/projects/solviva-essentials/rice.jpg',
    ],
    behanceLink: 'https://www.behance.net/gallery/257400441/Solviva-Essentials-Retail-Staple-Packaging-System',
    featured: true,
  },
];
