import { PageHeader } from '../components/PageHeader.jsx';
import { advocates } from '../content/advocates.js';
import { clientChecklist } from '../content/checklist.js';
import { faqReview } from '../content/faqs.js';
import { glossaryReview } from '../content/glossary.js';
import { firm } from '../content/firm.js';
import { home } from '../content/home.js';
import { disclaimer, privacyNotice } from '../content/legal.js';
import { practiceAreas } from '../content/practiceAreas.js';
import { collectPending } from '../lib/collectPending.js';

/** PREVIEW ONLY: every unverified item in the content files, for client review. Never built for production. */
export default function VerificationPage() {
  const items = collectPending({ firm, home, advocates, practiceAreas, faqReview, glossaryReview, disclaimer, privacyNotice });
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
              Client confirmations ({clientChecklist.filter((c) => c.done).length} of {clientChecklist.length} done)
            </h2>
            <ul className="mt-6 space-y-4">
              {clientChecklist.map((c) => (
                <li key={c.item} className="flex min-w-0 gap-3 text-[0.9375rem]">
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs ${c.done ? 'border-success bg-success text-white' : 'border-warning bg-white text-warning'}`}
                  >
                    {c.done ? '✓' : '!'}
                  </span>
                  <span>
                    <span className="font-medium text-charcoal">
                      {c.item}
                      <span className="sr-only">{c.done ? ' (done)' : ' (open)'}</span>
                    </span>
                    <span className="mt-0.5 block break-words text-slate">{c.note}</span>
                  </span>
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
                  <p className="mt-1 break-words text-[0.9375rem] text-charcoal">{item.note}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </>
  );
}
