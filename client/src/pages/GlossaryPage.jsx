import { Link } from 'react-router';
import { CtaBand } from '../components/CtaBand.jsx';
import { ArrowRight } from '../components/Icons.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { ReviewLine } from '../components/ReviewLine.jsx';
import { glossary, glossaryGroups, glossaryReview } from '../content/glossary.js';

/** Plain-language definitions, each anchored so it can be linked to and cited directly. */
export default function GlossaryPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          ['Home', '/'],
          ['Legal glossary', '/glossary/'],
        ]}
        eyebrow="Legal glossary"
        title="Legal terms, explained plainly"
        lead="Short definitions of terms used in Indian matrimonial and customs matters, with the statute each comes from. General information, not legal advice."
      >
        <ReviewLine review={glossaryReview} className="glass mt-10 inline-flex rounded-full px-5 py-2.5" />
      </PageHeader>
      <div className="bg-ivory-50">
        <div className="page-container space-y-20 py-16 md:py-24">
          {glossaryGroups.map((group) => (
            <section key={group.id} aria-labelledby={`g-${group.id}`} className="grid gap-8 lg:grid-cols-12">
              <h2 id={`g-${group.id}`} className="text-h3 text-navy lg:col-span-4">
                {group.title}
              </h2>
              <dl className="grid gap-4 lg:col-span-8">
                {glossary
                  .filter((t) => t.group === group.id)
                  .map((t) => (
                    <div key={t.id} id={t.id} className="glass scroll-mt-28 rounded-[1.5rem] p-6 sm:p-7">
                      <dt className="font-display text-[1.5rem] leading-tight text-navy">{t.term}</dt>
                      <dd className="mt-3 text-[1rem] leading-relaxed text-charcoal">{t.definition}</dd>
                      <dd className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[0.8125rem] text-slate">
                        <span>Source: {t.source}</span>
                        {t.link && (
                          <Link to={t.link} className="link-arrow text-[0.8125rem]">
                            Read more <ArrowRight size={14} />
                          </Link>
                        )}
                      </dd>
                    </div>
                  ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
      <CtaBand />
    </>
  );
}
