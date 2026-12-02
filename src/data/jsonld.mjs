// Dane strukturalne (schema.org). Adresy bezwzględne budowane z site.url.
import { site } from './site.mjs';
import { videos, udrp } from './content.mjs';

const abs = (p) => site.url + p;
const iso = (s) => `PT${Math.floor(s / 60)}M${s % 60}S`;

export const business = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  logo: abs('assets/brand/mega-tech-logo.png'),
  image: abs('assets/og-image.jpg'),
  telephone: site.phone,
  email: site.email,
  foundingDate: String(site.founded),
  vatID: site.nipRaw,
  taxID: site.nip,
  openingHours: 'Mo-Fr 08:00-16:00',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.street,
    postalCode: site.zip,
    addressLocality: site.city,
    addressCountry: 'PL',
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  sameAs: [site.youtube],
  inLanguage: 'pl',
});

export const breadcrumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

export const product = () => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'UDRP-1',
  sku: 'UDRP-1',
  model: 'UDRP-1 (2026)',
  url: abs('udrp-1/'),
  image: [abs('assets/img/udrp1-hero-1000.webp'), abs('assets/img/udrp1-cad-1100.webp')],
  description: udrp.description,
  brand: { '@type': 'Brand', name: 'Mega-Tech' },
  manufacturer: { '@type': 'Organization', name: site.legalName },
  additionalProperty: [
    ['Pallet Standard', 'Düsseldorf (DHP) 800 × 600 × 170 mm'],
    ['Dimensions', '~1120 × 1050 × 2020 mm'],
    ['Weight', '~800 kg'],
    ['Power Supply', '3 × 400 V + N + PE, 50 Hz'],
    ['Rated Power', '6,55 kW'],
    ['PLC Control', 'Siemens LOGO! (PLC + HMI)'],
    ['Compliance', 'CE: 2006/42/EC (2006/42/WE), 2009/104/EC'],
  ].map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
});

export const faq = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: udrp.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export const video = (key, name, description) => {
  const v = videos[key];
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl: `https://img.youtube.com/vi/${v.id}/maxresdefault.jpg`,
    uploadDate: v.uploaded,              // dane zweryfikowane na YouTube (stara strona miała błędne)
    duration: iso(v.seconds),
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    publisher: { '@type': 'Organization', name: 'Mega-Tech', logo: { '@type': 'ImageObject', url: abs('assets/brand/mega-tech-logo.png') } },
  };
};
