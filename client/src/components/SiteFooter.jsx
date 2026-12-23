import { Link } from 'react-router';
import { disclaimer } from '../content/legal.js';
import { imageCredits } from '../content/credits.js';
import { firm } from '../content/firm.js';
import { practiceAreas } from '../content/practiceAreas.js';
import { enquireLink } from './navigation.js';
import { Wordmark } from './Wordmark.jsx';

/* global __BUILD_YEAR__ */
const YEAR = typeof __BUILD_YEAR__ !== 'undefined' ? __BUILD_YEAR__ : new Date().getFullYear();

const columns = [
  { title: 'Practice', links: [...practiceAreas.map((p) => [p.shortTitle, p.path]), ['All practice areas', '/practice-areas/']] },
  {
    title: 'The firm',
    links: [
      ['Advocates', '/advocates/'],
      ['Our approach', { pathname: '/', hash: '#approach' }],
      ['Questions & answers', '/faqs/'],
      ['Legal glossary', '/glossary/'],
      ['Make an enquiry', enquireLink],
    ],
  },
  { title: 'Legal', links: [['Privacy notice', '/privacy/'], ['Disclaimer', '/disclaimer/']] },
];

export function SiteFooter() {
  return (
    <footer className="on-dark relative z-10 -mt-10 overflow-hidden rounded-t-[2.5rem] bg-navy-950 text-ivory/80 md:rounded-t-[3.5rem]">
      <div className="page-container pt-20 pb-10 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Home" className="inline-block">
              <Wordmark tone="light" loading="lazy" />
            </Link>
            <p className="mt-6 max-w-xs text-[0.9375rem] leading-relaxed text-mist">{firm.summary}</p>
            <dl className="mt-8 space-y-3 text-sm">
              <div>
                <dt className="sr-only">Office address</dt>
                <dd>
                  <address className="not-italic text-ivory/85">
                    {firm.address.lines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Hours</dt>
                <dd>{firm.hours}</dd>
                <dd>{firm.enquiryHours}</dd>
              </div>
              <div>
                <dt className="sr-only">Phone</dt>
                <dd>
                  <a href={`tel:${firm.phone.value}`} className="text-ivory/90 underline decoration-ivory/30 underline-offset-4 hover:decoration-ivory">
                    {firm.phone.display}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <a href={`mailto:${firm.email}`} className="break-all text-ivory/90 underline decoration-ivory/30 underline-offset-4 hover:decoration-ivory">
                    {firm.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold">{col.title}</h2>
                <ul className="mt-5 space-y-3">
                  {col.links.map(([label, to]) => (
                    <li key={label}>
                      <Link to={to} className="text-[0.9375rem] text-ivory/80 transition-colors hover:text-ivory">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-20 border-t border-ivory/12 pt-8">
          <p className="max-w-4xl text-[0.8125rem] leading-relaxed text-mist">
            <span className="font-semibold text-ivory/85">Disclaimer. </span>
            {disclaimer.short} Outcomes depend on the facts and the applicable law; no result is guaranteed.{' '}
            <Link to="/disclaimer/" className="underline decoration-ivory/30 underline-offset-4 hover:decoration-ivory">
              Read the full disclaimer
            </Link>
            .
          </p>
          <div className="mt-8 flex flex-col gap-3 text-[0.8125rem] text-mist sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {YEAR} {firm.name}.
            </p>
            <p>No official, court or bar-association emblem is used or implied on this website.</p>
          </div>
          <p className="mt-4 text-[0.75rem] leading-relaxed text-mist/80">
            {imageCredits.map((c) => (
              <span key={c.source} className="block">
                {c.use}: “{c.title}” by {c.author},{' '}
                <a href={c.source} rel="noopener" className="underline decoration-ivory/30 underline-offset-2 hover:decoration-ivory">
                  Wikimedia Commons
                </a>
                ,{' '}
                <a href={c.licenceUrl} rel="license noopener" className="underline decoration-ivory/30 underline-offset-2 hover:decoration-ivory">
                  {c.licence}
                </a>
                . {c.changes}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
