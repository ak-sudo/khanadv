import { advocates } from '../content/advocates.js';
import { firm } from '../content/firm.js';
import { otherPracticeAreas, practiceAreas } from '../content/practiceAreas.js';
import { isPending } from './pending.js';
import { absoluteUrl } from './siteEnv.js';

/**
 * JSON-LD builders. Only facts that are visible on the page and not pending are included.
 * No ratings, reviews, awards or case counts are ever emitted.
 */
const ORG_ID = () => `${absoluteUrl('/')}#organization`;
const known = (value) => (value == null || isPending(value) ? undefined : value);

export function legalServiceLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': ORG_ID(),
    name: firm.name,
    url: absoluteUrl('/'),
    description: firm.summary,
    logo: absoluteUrl('/logo/logo-square-light.png'),
    image: absoluteUrl('/og-image.png'),
    knowsAbout: ['Matrimonial law', 'Family law', 'Divorce', 'Maintenance', 'Child custody', 'Customs law', 'Customs appeals', ...otherPracticeAreas.map((p) => p.title)],
    // The advocates' names and designation are shown on the page; nothing unverified is added here.
    employee: advocates.map((a) => ({ '@type': 'Person', name: a.name, jobTitle: a.designation, url: absoluteUrl(`/advocates/${a.slug}/`) })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Practice areas',
      itemListElement: [
        ...practiceAreas.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.title, url: absoluteUrl(p.path) } })),
        ...otherPracticeAreas.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.title, description: p.summary } })),
      ],
    },
    telephone: firm.phone.value,
    email: firm.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: firm.address.streetAddress,
      addressLocality: firm.address.locality,
      addressRegion: firm.address.region,
      postalCode: firm.address.postalCode,
      addressCountry: firm.address.country,
    },
    areaServed: { '@type': 'City', name: 'Delhi' },
  };
}

export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: firm.name,
    url: absoluteUrl('/'),
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID() },
  };
}

/** @param {Array<[string, string]>} crumbs */
export function breadcrumbLd(crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absoluteUrl(path) })),
  };
}

/** A legal explainer page, with reviewer details only once they are confirmed. */
export function webPageLd({ path, title, description, review }) {
  const reviewer = known(review?.reviewedBy);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: absoluteUrl(path),
    inLanguage: 'en-IN',
    isPartOf: { '@type': 'WebSite', url: absoluteUrl('/') },
    publisher: { '@id': ORG_ID() },
    lastReviewed: known(review?.reviewedOn),
    reviewedBy: reviewer ? (reviewer === firm.name ? { '@id': ORG_ID() } : { '@type': 'Person', name: reviewer }) : undefined,
  };
}

export function faqPageLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer.join(' ') },
    })),
  };
}

export function personLd(advocate) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: advocate.name,
    jobTitle: advocate.designation,
    url: absoluteUrl(`/advocates/${advocate.slug}/`),
    telephone: advocate.phone?.approved ? advocate.phone.value : undefined,
    email: advocate.email?.approved ? advocate.email.value : undefined,
    image: advocate.portrait ? absoluteUrl(advocate.portrait.src) : undefined,
    worksFor: { '@id': ORG_ID() },
  };
}

/** A practice area as a legal service offered by the firm. */
export function serviceLd(area) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: area.title,
    serviceType: area.title,
    description: area.description,
    url: absoluteUrl(area.path),
    provider: { '@id': ORG_ID() },
    areaServed: { '@type': 'City', name: 'Delhi' },
  };
}

/** Glossary as a set of defined terms, each with its own anchor on the page. */
export function definedTermSetLd(terms, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'Legal glossary',
    url: absoluteUrl(path),
    hasDefinedTerm: terms.map((t) => ({
      '@type': 'DefinedTerm',
      '@id': `${absoluteUrl(path)}#${t.id}`,
      name: t.term,
      description: t.definition,
      inDefinedTermSet: absoluteUrl(path),
    })),
  };
}
