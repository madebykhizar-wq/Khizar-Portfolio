import type { RawProject } from '../lib/projects';

/**
 * Projects published on Behance that are not yet in the Portfolio Studio
 * export (public/content/projects.json). Images are Khizar's own Behance
 * presentation frames, saved in src/assets/projects/<slug>/. JOJO uses the
 * packaging library's pictures.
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
      // Cut from the two Behance application boards; the boards have a caption printed over another.
      '/assets/projects/aura-pantry/app-storefront.jpg',
      '/assets/projects/aura-pantry/app-tablet.jpg',
      '/assets/projects/aura-pantry/app-reception.jpg',
      '/assets/projects/aura-pantry/app-tote.jpg',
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
  {
    slug: 'jojo',
    title: 'JOJO',
    category: 'FMCG Packaging',
    year: '2023–2026',
    client: 'Gujranwala Food Industries',
    description: 'Confectionery, snack and drink packaging designed in-house at Gujranwala Food Industries.',
    cover: '/assets/packaging/jojo-smash/01-1344.webp',
    thumbnail: '/assets/packaging/jojo-smash/01-1344.webp',
    images: ['/assets/packaging/jojo-smash/01-1344.webp'],
  },
  {
    slug: 'mbk-website',
    title: 'Made By Khizar website',
    category: 'Website Design & Development',
    year: '2026',
    client: 'Made By Khizar',
    description: 'Design and build of the studio’s own website.',
    cover: '/assets/projects/mbk-website/cover.jpg',
    thumbnail: '/assets/projects/mbk-website/cover.jpg',
    images: ['/assets/projects/mbk-website/cover.jpg'],
    websiteLink: 'https://www.madebykhizar.com',
  },
];
