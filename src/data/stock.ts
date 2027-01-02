/**
 * Photos for service, industry and home sections, keyed by page.
 *
 * Own work comes first: where Khizar has a finished piece that shows the
 * subject, that is the picture (src/assets/own, src/assets/work-wide). The rest
 * are free-licence photos (Unsplash License: commercial use, no attribution),
 * stored in src/assets/stock so a build never depends on another website.
 * Replace a stock photo by pointing its key at a picture of real work.
 */
import type { ImageMetadata } from 'astro';
import manufacturing from '../assets/stock/manufacturing.webp';
import fashion from '../assets/stock/fashion-textile.webp';
import retail from '../assets/stock/ecommerce-retail.webp';
import professional from '../assets/stock/professional-services.webp';
import website from '../assets/stock/website-design-development.webp';
import ecommerce from '../assets/stock/ecommerce-development.webp';
import seo from '../assets/stock/seo.webp';
import video from '../assets/stock/video-production.webp';
import crew from '../assets/stock/crew.webp';
import auraCrate from '../assets/work-wide/aura-pantry.jpg';
import bioxyDesk from '../assets/work-wide/bioxy.jpg';
import auraShelf from '../assets/own/aura-flour-shelf.webp';
import solvivaShelf from '../assets/own/solviva-sugar-shelf.webp';
import socialPosts from '../assets/own/social-posts.jpg';

export interface StockPhoto {
  src: ImageMetadata;
  alt: string;
  /** CSS object-position, when the subject is not in the middle. */
  position?: string;
}

export const STOCK = {
  // Industries
  manufacturing: { src: manufacturing, alt: 'Inside a large industrial factory hall with machinery' },
  'fmcg-food': { src: solvivaShelf, alt: 'Solviva cane sugar pouches in a row on a grocery shelf, packaging designed by Khizar Hayat', position: '50% 62%' },
  'fashion-textile': { src: fashion, alt: 'Rows of textile machines and thread spools in a mill' },
  'ecommerce-retail': { src: retail, alt: 'A large pile of shipping boxes sealed with blue tape' },
  'professional-services': { src: professional, alt: 'A bright, modern office meeting room' },

  // Services
  'brand-identity': { src: bioxyDesk, alt: 'BIOXY notebook, lanyard and ID card, brand identity designed by Khizar Hayat', position: '50% 64%' },
  'packaging-design': { src: auraCrate, alt: 'Aura Pantry spaghetti packs in a wooden crate, packaging designed by Khizar Hayat', position: '50% 30%' },
  'website-design-development': { src: website, alt: 'A monitor showing a website design system on a studio desk' },
  'ecommerce-development': { src: ecommerce, alt: 'Open cardboard boxes ready for packing online orders' },
  seo: { src: seo, alt: 'Performance analytics charts on a laptop screen' },
  'video-production': { src: video, alt: 'A camera on set in a lit production studio' },
  'content-social-media': { src: socialPosts, alt: 'Four social media posts designed by Khizar Hayat, for Hyundai Gujranwala, Burger Station, Move Energy and Alpha Trading' },

  // Home photo strip
  shelf: { src: auraShelf, alt: 'Aura Pantry flour bags in a row on a grocery shelf, packaging designed by Khizar Hayat' },
  desk: { src: bioxyDesk, alt: 'BIOXY notebook and ID card, brand identity designed by Khizar Hayat', position: '42% 50%' },
  crew: { src: crew, alt: 'Video cameras and crew working on a studio set' },
} satisfies Record<string, StockPhoto>;

export type StockKey = keyof typeof STOCK;
export const stock = (k: string): StockPhoto | undefined => (STOCK as Record<string, StockPhoto>)[k];
