import { Pending, PendingBlock } from '../components/Pending.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { home } from '../content/home.js';
import { isPending } from '../lib/pending.js';
import { SHOW_PREVIEW } from '../lib/siteEnv.js';

export function About() {
  const { about, stats, process } = home;
  // Only verified figures are ever shown in production; unverified ones appear as marked XX placeholders in previews.
  const visibleStats = stats.filter((s) => SHOW_PREVIEW || !isPending(s.value));

  return (
    <section id="about" aria-labelledby="about-title" tabIndex={-1} className="scroll-mt-24 bg-ivory outline-none">
      <div className="page-container py-section">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow">
              <span className="font-display text-[0.9375rem] normal-case tracking-normal">§ 01</span>
              <span className="eyebrow-rule">The firm</span>
            </p>
          </Reveal>
          <div className="lg:col-span-9">
            <Reveal as="h2" id="about-title" className="text-statement text-navy">
              {about.statement[0]} <span className="text-slate">{about.statement[1]}</span>
            </Reveal>
            <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-12">
              {about.body.map((p, i) => (
                <Reveal as="p" key={i} delay={i * 120} className="text-[1.0625rem] leading-relaxed text-slate">
                  {p}
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {visibleStats.length > 0 && (
          <Reveal className="mt-20 md:mt-28">
            <dl className="glass grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] p-2 lg:grid-cols-4">
              {visibleStats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse gap-3 rounded-[1.5rem] px-5 py-7 sm:px-7 md:py-9">
                  <dt className="text-[0.8125rem] leading-snug text-slate">{s.label}</dt>
                  <dd className="font-display text-[clamp(2.5rem,1.8rem+2.6vw,4rem)] leading-none text-navy">
                    {isPending(s.value) ? (
                      <span className="inline-flex items-start gap-2 text-stone-dark" title={s.value.note} data-pending="">
                        {s.value.placeholder}
                        <span className="pending-tag mt-2">Unverified</span>
                      </span>
                    ) : (
                      s.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <PendingBlock className="mt-4 rounded-2xl">
              Figures are placeholders. Counters will show only verified, documented numbers, or be removed.
            </PendingBlock>
          </Reveal>
        )}

        <div className="mt-20 grid gap-12 md:mt-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <h3 className="text-h3 text-navy">How an enquiry works</h3>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-slate">
              Three steps, with no obligation until terms are agreed. <Pending value={home.approval} tag="Draft" />
            </p>
          </Reveal>
          <ol className="grid gap-10 sm:grid-cols-3 sm:gap-8 lg:col-span-9">
            {process.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 120} className="rounded-[1.75rem] border border-white bg-white/60 p-7 shadow-[0_20px_40px_-30px_rgb(16_27_42/0.35)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy font-display text-lg text-ivory">{String(i + 1).padStart(2, '0')}</span>
                <h4 className="mt-6 font-sans text-base font-semibold text-navy">{step.title}</h4>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
