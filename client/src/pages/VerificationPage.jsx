import { PageHeader } from '../components/PageHeader.jsx';
import { advocates, fourthAdvocate } from '../content/advocates.js';
import { clientChecklist } from '../content/checklist.js';
import { faqReview } from '../content/faqs.js';
import { glossaryReview } from '../content/glossary.js';
import { firm } from '../content/firm.js';
import { home } from '../content/home.js';
import { disclaimer, privacyNotice } from '../content/legal.js';
import { otherPracticeAreas, practiceAreas } from '../content/practiceAreas.js';
import { collectPending } from '../lib/collectPending.js';

/** PREVIEW ONLY: every unverified item in the content files, for client review. Never built for production. */
export default function VerificationPage() {
  const items = collectPending({ firm, home, advocates, fourthAdvocate, practiceAreas, otherPracticeAreas, faqReview, glossaryReview, disclaimer, privacyNotice });
  return (
    <>
      <PageHeader
        crumbs={[
          ['Home', '/'],
          ['Verification checklist', '/preview/verification/'],
        ]}
        eyebrow="Preview only"
        title="Verification checklist"
        lead={`Production builds fail until every item below is confirmed or removed. ${items.length} content items are currently unverified.`}
      />
      <div className="bg-ivory-50">
        <div className="page-container grid gap-16 py-16 md:py-24 lg:grid-cols-12">
          <section aria-labelledby="client-confirmations" className="lg:col-span-5">
            <h2 id="client-confirmations" className="text-h3 text-navy">
              Client confirmations
            </h2>
            <ul className="mt-6 space-y-3">
              {clientChecklist.map((c) => (
                <li key={c} className="flex gap-3 text-[0.9375rem] text-charcoal">
                  <span aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 border border-stone-dark bg-white" />
                  {c}
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="content-items" className="lg:col-span-7">
            <h2 id="content-items" className="text-h3 text-navy">
              Unverified content
            </h2>
            <ol className="glass mt-6 divide-y divide-stone/70 rounded-[1.75rem] px-6">
              {items.map((item) => (
                <li key={item.path} className="py-4">
                  <p className="font-mono text-xs text-slate">{item.path}</p>
                  <p className="mt-1 text-[0.9375rem] text-charcoal">{item.note}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </>
  );
}
