import { Link } from 'react-router';
import { CtaBand } from '../components/CtaBand.jsx';
import { FaqList } from '../components/FaqList.jsx';
import { Alert, ArrowRight, ArrowUpRight } from '../components/Icons.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { PendingTag } from '../components/Pending.jsx';
import { ReviewLine } from '../components/ReviewLine.jsx';
import { faqsByCategory } from '../content/faqs.js';
import { practiceAreaBySlug, practiceAreas } from '../content/practiceAreas.js';

export default function PracticeAreaPage({ slug }) {
  const area = practiceAreaBySlug(slug);
  const faqs = faqsByCategory(area.faqCategory);

  return (
    <>
      <PageHeader
        crumbs={[
          ['Home', '/'],
          ['Practice areas', '/practice-areas/'],
          [area.title, area.path],
        ]}
        eyebrow={`Practice area ${area.index}`}
        title={area.title}
        lead={area.intro[0]}
      >
        <ReviewLine review={area.review} className="glass mt-10 inline-flex rounded-full px-5 py-2.5" />
      </PageHeader>

      <div className="bg-ivory-50">
        <div className="page-container grid gap-14 py-16 md:py-24 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="space-y-10 lg:sticky lg:top-28">
              <nav aria-label="On this page">
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-ink">On this page</p>
                <ol className="mt-4 space-y-1 border-l border-stone">
                  {area.sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[0.9375rem] text-slate hover:border-navy hover:text-navy">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="#questions" className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[0.9375rem] text-slate hover:border-navy hover:text-navy">
                      Common questions
                    </a>
                  </li>
                </ol>
              </nav>
              <div className="glass rounded-[1.5rem] p-6">
                <p className="font-display text-xl text-navy">Need advice on a {area.shortTitle.toLowerCase()} matter?</p>
                <Link to={{ pathname: '/', search: `?matter=${area.enquiryCategory}`, hash: '#enquire' }} className="link-arrow mt-4 text-[0.9375rem]">
                  Make an enquiry <ArrowRight />
                </Link>
              </div>
            </div>
          </aside>

          <article className="lg:col-span-8">
            {area.safetyNote && (
              <div role="note" className="mb-12 flex gap-3 rounded-2xl bg-error-50 px-5 py-4 text-[0.9375rem] text-error">
                <Alert className="mt-0.5 shrink-0" />
                <p>{area.safetyNote}</p>
              </div>
            )}
            {area.keyPoints && (
              <section aria-labelledby="at-a-glance" className="mb-12 rounded-[1.75rem] bg-navy p-7 text-ivory sm:p-9">
                <h2 id="at-a-glance" className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold">
                  At a glance
                </h2>
                <ul className="mt-5 space-y-4">
                  {area.keyPoints.map((point) => (
                    <li key={point} className="flex gap-3 text-[1rem] leading-relaxed text-ivory/90">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {point}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <div className="prose-legal max-w-2xl text-[1.0625rem] leading-[1.75] text-charcoal">
              {area.intro.slice(1).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <section aria-labelledby="scope-title" className="glass mt-14 rounded-[1.75rem] p-7 sm:p-9">
              <h2 id="scope-title" className="flex flex-wrap items-center gap-3 text-h3 text-navy">
                Matters we can discuss <PendingTag value={area.scopeStatus} label="Scope to confirm" />
              </h2>
              <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
                {area.scope.map((item) => (
                  <li key={item} className="flex gap-3 border-b border-stone/70 py-3 text-[0.9375rem] text-charcoal">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-gold-ink" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {area.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28 pt-14">
                <h2 id={`${s.id}-h`} className="text-h3 text-navy">
                  {s.heading}
                </h2>
                <div className="prose-legal mt-5 max-w-2xl text-[1.0625rem] leading-[1.75] text-charcoal">
                  {s.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}

            <section id="questions" aria-labelledby="questions-h" className="scroll-mt-28 pt-20">
              <h2 id="questions-h" className="text-h3 text-navy">
                Common questions
              </h2>
              <div className="mt-6">
                <FaqList items={faqs} />
              </div>
            </section>

            <nav aria-labelledby="related-h" className="mt-16">
              <h2 id="related-h" className="text-h3 text-navy">
                Related guides
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  ...practiceAreas.filter((p) => p.slug !== area.slug).map((p) => [p.title, p.path, p.summary]),
                  ['Legal glossary', '/glossary/', 'Plain definitions of the terms used in these guides, with their statutory sources.'],
                  ['Questions and answers', '/faqs/', 'Short answers to common questions about enquiries, family and customs matters.'],
                ].map(([label, to, body]) => (
                  <li key={to}>
                    <Link to={to} className="glass group block h-full rounded-[1.5rem] p-6 transition-transform duration-300 hover:-translate-y-0.5">
                      <span className="flex items-center justify-between font-display text-xl text-navy">
                        {label} <ArrowRight className="transition-transform group-hover:translate-x-1" />
                      </span>
                      <span className="mt-2 block text-[0.9375rem] leading-relaxed text-slate">{body}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <section aria-labelledby="sources-h" className="mt-16 rounded-[1.75rem] bg-ivory p-6 sm:p-8">
              <h2 id="sources-h" className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                Primary sources
              </h2>
              <ul className="mt-4 space-y-2 text-[0.9375rem] text-slate">
                {area.sources.map((src) => (
                  <li key={src.label}>
                    {src.url ? (
                      <a href={src.url} rel="noopener noreferrer" target="_blank" className="inline-flex items-center gap-1.5 text-navy underline decoration-stone-dark underline-offset-4 hover:decoration-navy">
                        {src.label}
                        <ArrowUpRight />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      src.label
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[0.8125rem] leading-relaxed text-slate">
                This page is general information about Indian law and is not legal advice. The law changes; check current provisions and take
                advice on your own facts.
              </p>
            </section>
          </article>
        </div>
      </div>
      <CtaBand matter={area.enquiryCategory} body="Tell us briefly what has happened, and we will be in touch to arrange an initial conversation." />
    </>
  );
}
