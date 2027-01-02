import { SITE } from '../data/site';
import { SERVICES } from '../data/services';

/**
 * JSON-LD helpers. Every page prints one @graph that starts with the same
 * Organization, Person and WebSite nodes, so search engines and AI assistants
 * always see one consistent entity. Only put facts here that a visitor can
 * also read on the site.
 */
export const ORG_ID = `${SITE.url}/#organization`;
export const PERSON_ID = `${SITE.url}/#founder`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export const abs = (p: string) => new URL(p, SITE.url).href.replace(/\/$/, p === '/' ? '/' : '');

/** Markets as real places: cities and countries, with "Europe" left as a plain Place. */
const COUNTRY = new Set(['Pakistan', 'UAE', 'Saudi Arabia', 'United Kingdom', 'United States']);
const CITIES = ['Gujranwala', 'Lahore'];
const countries = () => SITE.markets.map((name) => ({ '@type': COUNTRY.has(name) ? 'Country' : 'Place', name: name === 'UAE' ? 'United Arab Emirates' : name }));
export const areaServed = () => [...CITIES.map((name) => ({ '@type': 'City', name })), ...countries()];

export const address = () => ({
  '@type': 'PostalAddress',
  addressLocality: SITE.location.city,
  addressRegion: SITE.location.region,
  addressCountry: SITE.location.countryCode,
});

export const organization = () => ({
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: SITE.name,
  alternateName: [SITE.shortName, `${SITE.name} (${SITE.shortName})`],
  url: `${SITE.url}/`,
  logo: { '@type': 'ImageObject', url: abs('/assets/favicon-512.png'), width: 512, height: 512 },
  image: abs(SITE.ogImage),
  description: SITE.description,
  slogan: SITE.tagline,
  email: SITE.email,
  telephone: SITE.phone,
  founder: { '@id': PERSON_ID },
  address: address(),
  areaServed: areaServed(),
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: SITE.phone,
    email: SITE.email,
    url: abs('/contact'),
    availableLanguage: [...SITE.languages],
  },
  knowsAbout: ['Brand identity design', 'Packaging design', 'FMCG packaging', 'Label design', 'Website design', 'Search engine optimisation', 'Product video and photography', 'Social media content'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': `${abs(`/services/${s.slug}`)}#service`, name: s.name, url: abs(`/services/${s.slug}`) } })),
  },
  sameAs: Object.values(SITE.social),
});

export const person = () => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.founder,
  jobTitle: SITE.founderRole,
  description: 'Brand identity and packaging designer based in Gujranwala, Pakistan, and founder of Made By Khizar. Designed packaging for 450+ product SKUs as an in-house designer at a confectionery manufacturer.',
  worksFor: { '@id': ORG_ID },
  url: abs('/about'),
  image: abs('/assets/my-photo.jpg'),
  workLocation: { '@type': 'City', name: `${SITE.location.city}, ${SITE.location.country}` },
  knowsLanguage: [...SITE.languages],
  sameAs: [SITE.social.linkedin, SITE.social.behance],
  knowsAbout: ['Brand identity', 'Packaging design', 'FMCG packaging', 'Graphic design', 'Website design', 'Content production'],
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE.url}/`,
  name: SITE.name,
  alternateName: SITE.shortName,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en',
});

interface PageExtras {
  /** @id of the thing this page is mainly about (a Person, Service, CreativeWork, Article or list). */
  mainEntity?: string;
  [key: string]: unknown;
}
export const webPage = (path: string, name: string, description: string, type = 'WebPage', { mainEntity, ...extra }: PageExtras = {}) => ({
  '@type': type,
  '@id': `${abs(path)}#webpage`,
  url: abs(path),
  name,
  description,
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': mainEntity ?? ORG_ID },
  ...(mainEntity ? { mainEntity: { '@id': mainEntity } } : {}),
  ...(path === '/' ? {} : { breadcrumb: { '@id': `${abs(path)}#breadcrumb` } }),
  inLanguage: 'en',
  ...extra,
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  '@id': `${abs(items[items.length - 1].path)}#breadcrumb`,
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

export const service = (path: string, name: string, description: string, serviceType: string) => ({
  '@type': 'Service',
  '@id': `${abs(path)}#service`,
  name,
  description,
  serviceType,
  url: abs(path),
  provider: { '@id': ORG_ID },
  areaServed: areaServed(),
});

/** A list page's items, in the order they are shown. */
export const itemList = (path: string, name: string, items: { name: string; path: string }[]) => ({
  '@type': 'ItemList',
  '@id': `${abs(path)}#list`,
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(it.path) })),
});

/**
 * Questions and answers that are visible on the page. Google retired the FAQ
 * rich result in 2026, so this is for machine readability, not for a snippet.
 */
export const faqPage = (path: string, items: readonly { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  '@id': `${abs(path)}#faq`,
  isPartOf: { '@id': `${abs(path)}#webpage` },
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
