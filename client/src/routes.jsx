import { advocates } from './content/advocates.js';
import { faqs } from './content/faqs.js';
import { firm } from './content/firm.js';
import { practiceAreas } from './content/practiceAreas.js';
import { glossary } from './content/glossary.js';
import { breadcrumbLd, definedTermSetLd, faqPageLd, legalServiceLd, personLd, serviceLd, webPageLd, websiteLd } from './lib/structuredData.js';
import { SHOW_PREVIEW } from './lib/siteEnv.js';
import AdvocateProfilePage from './pages/AdvocateProfilePage.jsx';
import AdvocatesPage from './pages/AdvocatesPage.jsx';
import FaqsPage from './pages/FaqsPage.jsx';
import GlossaryPage from './pages/GlossaryPage.jsx';
import HomePage from './pages/HomePage.jsx';
import { DisclaimerPage, PrivacyPage } from './pages/LegalPages.jsx';
import PracticeAreaPage from './pages/PracticeAreaPage.jsx';
import PracticeAreasPage from './pages/PracticeAreasPage.jsx';
import VerificationPage from './pages/VerificationPage.jsx';

/**
 * Every public, prerendered page with its metadata. This list drives routing, prerendering,
 * the sitemap and structured data, so URLs and titles stay consistent everywhere.
 * @typedef {{ path: string, element: React.ReactNode, meta: import('./lib/seo.js').PageMeta, sitemap?: boolean }} PublicRoute
 */

const crumbs = (...items) => [['Home', '/'], ...items];

/** @type {PublicRoute[]} */
export const publicRoutes = [
  {
    path: '/',
    element: <HomePage />,
    meta: {
      path: '/',
      title: `${firm.name} | Matrimonial, family & customs advocates`,
      description: 'Advocates for matrimonial, family and customs matters in India: divorce, maintenance, child custody, customs notices, seizures and appeals.',
      jsonLd: [legalServiceLd(), websiteLd()],
    },
  },
  {
    path: '/practice-areas/',
    element: <PracticeAreasPage />,
    meta: {
      path: '/practice-areas/',
      title: 'Practice areas',
      description: 'Matrimonial and family law and customs law: plain-language guides to the law and the process, and how to make an enquiry.',
      jsonLd: [breadcrumbLd(crumbs(['Practice areas', '/practice-areas/']))],
    },
  },
  ...practiceAreas.map((area) => ({
    path: area.path,
    element: <PracticeAreaPage slug={area.slug} />,
    meta: {
      path: area.path,
      title: area.metaTitle,
      description: area.description,
      ogType: 'article',
      jsonLd: [
        webPageLd({ path: area.path, title: area.title, description: area.description, review: area.review }),
        serviceLd(area),
        breadcrumbLd(crumbs(['Practice areas', '/practice-areas/'], [area.title, area.path])),
      ],
    },
  })),
  {
    path: '/advocates/',
    element: <AdvocatesPage />,
    meta: {
      path: '/advocates/',
      title: 'Advocates',
      description: `The advocates of ${firm.name}, with their confirmed qualifications and professional roles.`,
      jsonLd: [breadcrumbLd(crumbs(['Advocates', '/advocates/']))],
    },
  },
  // Profile pages exist in previews, and in production only once an advocate's details are verified.
  ...advocates
    .filter((a) => SHOW_PREVIEW || a.verified)
    .map((a) => ({
      path: `/advocates/${a.slug}/`,
      element: <AdvocateProfilePage slug={a.slug} />,
      meta: {
        path: `/advocates/${a.slug}/`,
        title: `${a.name}, ${a.designation}`,
        description: `${a.name}, ${a.designation.toLowerCase()} at ${firm.name}: confirmed qualifications, professional roles and how to make an enquiry.`,
        ogType: 'profile',
        jsonLd: [personLd(a), breadcrumbLd(crumbs(['Advocates', '/advocates/'], [a.name, `/advocates/${a.slug}/`]))],
      },
    })),
  {
    path: '/faqs/',
    element: <FaqsPage />,
    meta: {
      path: '/faqs/',
      title: 'Questions and answers',
      description: 'Plain answers to common questions about enquiries, mutual consent divorce, maintenance, custody, customs notices, seizures and appeals.',
      jsonLd: [faqPageLd(faqs), breadcrumbLd(crumbs(['Questions & answers', '/faqs/']))],
    },
  },
  {
    path: '/glossary/',
    element: <GlossaryPage />,
    meta: {
      path: '/glossary/',
      title: 'Legal glossary: family and customs terms',
      description: 'Plain-language definitions of Indian family and customs law terms, from mutual consent divorce to CESTAT and pre-deposit, with statutory sources.',
      jsonLd: [definedTermSetLd(glossary, '/glossary/'), breadcrumbLd(crumbs(['Legal glossary', '/glossary/']))],
    },
  },
  {
    path: '/privacy/',
    element: <PrivacyPage />,
    meta: {
      path: '/privacy/',
      title: 'Privacy notice',
      description: `How ${firm.name} collects, uses, stores and deletes personal data submitted through this website.`,
    },
  },
  {
    path: '/disclaimer/',
    element: <DisclaimerPage />,
    meta: {
      path: '/disclaimer/',
      title: 'Disclaimer',
      description: 'Important information about the use of this website. Nothing on it is legal advice or creates an advocate-client relationship.',
    },
  },
  ...(SHOW_PREVIEW
    ? [
        {
          path: '/preview/verification/',
          element: <VerificationPage />,
          sitemap: false,
          meta: { path: '/preview/verification/', title: 'Verification checklist', description: 'Preview-only checklist of every unverified content item and client confirmation required before production launch.', noindex: true },
        },
      ]
    : []),
];

export const notFoundMeta = {
  path: '/404/',
  title: 'Page not found',
  description: 'The page you were looking for could not be found.',
  noindex: true,
};
