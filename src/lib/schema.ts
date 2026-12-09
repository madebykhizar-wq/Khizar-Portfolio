import { SITE } from '../data/site';

export const ORG_ID = `${SITE.url}/#organization`;
export const PERSON_ID = `${SITE.url}/#founder`;
export const WEBSITE_ID = `${SITE.url}/#website`;

const abs = (p: string) => new URL(p, SITE.url).href.replace(/\/$/, p === '/' ? '/' : '');

export const organization = () => ({
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: SITE.name,
  alternateName: SITE.shortName,
  url: `${SITE.url}/`,
  logo: abs(SITE.logo),
  image: abs(SITE.ogImage),
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phone,
  founder: { '@id': PERSON_ID },
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE.location.city,
    addressRegion: SITE.location.region,
    addressCountry: SITE.location.countryCode,
  },
  areaServed: SITE.markets.map((name) => ({ '@type': 'Place', name })),
  sameAs: Object.values(SITE.social),
});

export const person = () => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.founder,
  jobTitle: SITE.founderRole,
  worksFor: { '@id': ORG_ID },
  url: abs('/about'),
  image: abs('/assets/my-photo.jpg'),
  sameAs: [SITE.social.linkedin, SITE.social.behance],
  knowsAbout: ['Brand identity', 'Packaging design', 'FMCG packaging', 'Graphic design', 'Website design', 'Content production'],
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE.url}/`,
  name: SITE.name,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en',
});

export const webPage = (path: string, name: string, description: string, type = 'WebPage') => ({
  '@type': type,
  '@id': `${abs(path)}#webpage`,
  url: abs(path),
  name,
  description,
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': ORG_ID },
  inLanguage: 'en',
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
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
  areaServed: SITE.markets.map((n) => ({ '@type': 'Place', name: n })),
});
