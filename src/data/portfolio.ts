/**
 * The full 2026 portfolio document, shown slide by slide on /portfolio and
 * offered there as the original PDF.
 *
 * To publish a new edition:
 *  1. Put the PDF in public/assets/portfolio/ and update `pdf` below.
 *  2. Export every page to a new folder (dir) as NNN-1920.webp and NNN-960.webp.
 *  3. Update `total` and the start pages in CHAPTERS.
 */
import fs from 'node:fs';
import path from 'node:path';

const pdf = '/assets/portfolio/Made-by-Khizar-Portfolio-2026.pdf';
const bytes = fs.statSync(path.join(process.cwd(), 'public', pdf)).size;

export const PORTFOLIO = {
  path: '/portfolio',
  pdf,
  fileName: 'Made-by-Khizar-Portfolio-2026.pdf',
  /** Real size of the PDF, read at build time. */
  size: `${(bytes / 1e6).toFixed(1)} MB`,
  dir: '/assets/portfolio/2026',
  total: 106,
  ogImage: '/og/portfolio-2026.jpg',
} as const;

// ?v changes when slides are re-exported in place, so browsers drop the old copies.
export const slide = (n: number, w: 960 | 1920) => `${PORTFOLIO.dir}/${String(n).padStart(3, '0')}-${w}.webp?v=2`;

type Chapter = {
  id: string;
  name: string;
  title: string;
  intro: string;
  from: number;
  to: number;
  /** [first slide, project name]; a project runs until the next one starts. */
  projects: [number, string][];
};

export const CHAPTERS: Chapter[] = [
  {
    id: 'introduction', name: 'Intro', title: 'About, experience <em>and services.</em>', intro: 'Who I am, what I do and what is inside.', from: 1, to: 6,
    projects: [[1, 'Portfolio 2026 cover'], [2, 'About Khizar Hayat'], [3, 'Selected work at a glance'], [4, 'Experience, education and skills'], [5, 'Services'], [6, 'Index']],
  },
  {
    id: 'logos', name: 'Logos', title: 'Logos <em>and marks.</em>', intro: '36 commercial marks, monograms and symbols.', from: 7, to: 10,
    projects: [[7, 'Logos and Marks, section opener'], [8, 'Client identities'], [9, 'Health, property and hospitality logos'], [10, 'Digital, retail and community logos']],
  },
  {
    id: 'brand-identity', name: 'Brand identity', title: 'Brand <em>identity.</em>', intro: 'Ten identity systems, from logo geometry to signage and stationery.', from: 11, to: 48,
    projects: [[11, 'Brand Identity, section opener'], [12, 'Bioxy'], [21, 'Synvora'], [25, 'Table Nest'], [32, 'Move Energy'], [38, 'Alpha Trading'], [42, 'Staks'], [45, 'IK Marketing'], [46, 'Sequoia Outdoor'], [47, 'Stacktonic'], [48, 'Bernini’s Bistro']],
  },
  {
    id: 'packaging', name: 'Packaging', title: 'Packaging <em>design.</em>', intro: 'Ten FMCG and consumer product lines: pouches, cartons, jars, bottles and displays.', from: 49, to: 77,
    projects: [[49, 'Packaging Design, section opener'], [50, 'AR Cookware'], [53, 'Aura Pantry (concept)'], [56, 'Solviva (concept)'], [59, 'Opal & Ember (concept)'], [62, 'Smash'], [66, 'Pingos'], [69, 'Qatar Box & Ghouliez'], [72, 'JOJO Confectionery'], [74, 'Yes'], [76, 'Habibi']],
  },
  {
    id: 'fashion', name: 'Fashion', title: 'Fashion <em>campaigns.</em>', intro: 'Campaign, catalogue and social visuals for a groom and bridal wear house.', from: 78, to: 90,
    projects: [[78, 'Fashion, section opener'], [79, 'Roopam Studio'], [81, 'Bridal wear'], [83, 'Hand embroidery'], [84, 'Groom sherwanis'], [86, 'Prince coats'], [87, 'Tuxedos and suits'], [88, 'Mehndi waistcoats'], [89, 'Embroidered loafers'], [90, 'Customer stories']],
  },
  {
    id: 'social-media', name: 'Social media', title: 'Social <em>media.</em>', intro: '48 campaign posts for automotive, food, beauty, energy, property and retail brands.', from: 91, to: 106,
    projects: [[91, 'Social Media, section opener'], [92, 'Hammé Naturals'], [94, 'Hyundai Gujranwala'], [96, 'Burger Station'], [98, 'Suzuki Gujranwala'], [100, 'Move Energy'], [101, 'Wheels & Zameen'], [102, 'Alpha Trading'], [103, 'Virsa Restaurant'], [104, 'Haroon Yousaf & Mughal'], [105, 'Al-Haram & AR Cookware'], [106, 'Contact']],
  },
];

export type Slide = { n: number; name: string; part: number; parts: number };
export const slidesOf = (c: Chapter): Slide[] =>
  c.projects.flatMap(([start, name], i) => {
    const end = i + 1 < c.projects.length ? c.projects[i + 1][0] - 1 : c.to;
    const parts = end - start + 1;
    return Array.from({ length: parts }, (_, k) => ({ n: start + k, name, part: k + 1, parts }));
  });
