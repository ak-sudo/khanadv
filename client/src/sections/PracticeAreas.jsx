import { Link } from 'react-router';
import { ArrowRight } from '../components/Icons.jsx';
import { JaliArch } from '../components/JaliArch.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { OtherPracticeAreas } from '../components/OtherPracticeAreas.jsx';
import { practiceAreas } from '../content/practiceAreas.js';

export function PracticeAreas() {
  return (
    <section id="practice" aria-labelledby="practice-title" tabIndex={-1} className="scroll-mt-24 bg-ivory outline-none">
      <div className="page-container py-section">
        <SectionHeading
          index="02"
          eyebrow="Practice areas"
          id="practice-title"
          title={
            <>
              Two areas of focus,
              <br className="hidden sm:block" /> practised in depth.
            </>
          }
          intro="We act in legal matters of every kind. Our priority is family matters that need care and judgement, and customs proceedings that turn on detail and deadlines."
        />

        <div className="mt-16 grid gap-5 md:mt-20 lg:grid-cols-2">
          {practiceAreas.map((area, i) => {
            const dark = i === 1;
            return (
              <Reveal
                as="article"
                key={area.slug}
                delay={i * 140}
                aria-labelledby={`pa-${area.slug}`}
                className={`relative flex flex-col overflow-hidden rounded-[2rem] p-8 sm:p-12 lg:p-14 ${
                  dark ? 'on-dark ambient-dark text-ivory shadow-float' : 'glass'
                }`}
              >
                {dark && <JaliArch animate={false} className="pointer-events-none absolute -right-24 -bottom-10 h-[26rem] w-auto text-gold opacity-25" />}
                <div className="relative flex items-baseline justify-between">
                  <span className={`font-display text-lg ${dark ? 'text-gold' : 'text-gold-ink'}`}>{area.index}</span>
                  <span className={`rounded-full px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] ${dark ? 'bg-white/10 text-ivory/85' : 'bg-navy/5 text-slate'}`}>Priority practice</span>
                </div>
                <h3 id={`pa-${area.slug}`} className={`relative mt-10 text-h2 ${dark ? 'text-ivory' : 'text-navy'}`}>
                  {area.title}
                </h3>
                <p className={`relative mt-6 max-w-lg text-lead ${dark ? 'text-mist' : 'text-slate'}`}>{area.summary}</p>

                <div className="relative mt-10">
                  <p className={`flex flex-wrap items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] ${dark ? 'text-gold' : 'text-gold-ink'}`}>
                    Matters we can discuss
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2 text-[0.875rem]">
                    {area.scope.slice(0, 5).map((item) => (
                      <li key={item} className={`rounded-full px-3.5 py-2 ${dark ? 'bg-white/8 text-ivory/90 ring-1 ring-white/10' : 'bg-white/80 text-charcoal ring-1 ring-stone/70'}`}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-auto flex flex-wrap items-center gap-x-8 gap-y-4 pt-10">
                  <Link to={area.path} className={`btn ${dark ? 'btn-gold' : 'btn-primary'} min-h-11 text-sm`}>
                    Read the guide <ArrowRight className="btn-icon" />
                  </Link>
                  <Link to={{ pathname: '/', search: `?matter=${area.enquiryCategory}`, hash: '#enquire' }} className={`text-[0.9375rem] underline-offset-4 hover:underline ${dark ? 'text-mist hover:text-ivory' : 'text-slate hover:text-navy'}`}>
                    Enquire about {area.shortTitle.toLowerCase()}
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        <OtherPracticeAreas className="mt-20 md:mt-28" />
      </div>
    </section>
  );
}
