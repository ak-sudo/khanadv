import { Link } from 'react-router';
import { ArrowRight } from './Icons.jsx';
import { Reveal } from './Reveal.jsx';
import { otherPracticeAreas, otherPracticeIntro } from '../content/practiceAreas.js';

/** Cards for the firm's other areas of practice, each linking to the enquiry form with the matter preselected. */
export function OtherPracticeAreas({ headingLevel = 3, className = '' }) {
  const H = `h${headingLevel}`;
  const Card = `h${headingLevel + 1}`;
  return (
    <div className={className}>
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-ink">General practice</p>
          <H id="other-practice-title" className="mt-4 text-h3 text-navy">
            {otherPracticeIntro.title}
          </H>
        </div>
        <p className="text-[1.0625rem] leading-relaxed text-slate lg:col-span-7">{otherPracticeIntro.body}</p>
      </div>

      <ul aria-labelledby="other-practice-title" className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {otherPracticeAreas.map((area, i) => (
          <Reveal as="li" key={area.category} delay={(i % 3) * 100} className="glass flex min-w-0 flex-col rounded-[1.75rem] p-6 xs:p-8">
            <span aria-hidden="true" className="font-display text-sm text-gold-ink">
              {String(i + 3).padStart(2, '0')}
            </span>
            <Card className="mt-4 font-display text-[1.5rem] leading-tight text-navy">{area.title}</Card>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">{area.summary}</p>
            <ul className="mt-5 space-y-2 text-[0.875rem] text-charcoal">
              {area.examples.map((ex) => (
                <li key={ex} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {ex}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.75rem] leading-relaxed text-slate">{area.law}</p>
            <Link
              to={{ pathname: '/', search: `?matter=${area.category}`, hash: '#enquire' }}
              className="link-arrow mt-auto pt-6 text-[0.9375rem]"
              aria-label={`Enquire about ${area.title.toLowerCase()}`}
            >
              Enquire <ArrowRight />
            </Link>
          </Reveal>
        ))}
      </ul>

      <div className="mt-8 flex justify-center">
        <Link to={{ pathname: '/', hash: '#enquire' }} className="btn btn-primary whitespace-normal text-center">
          {otherPracticeIntro.cta} <ArrowRight className="btn-icon" />
        </Link>
      </div>
    </div>
  );
}
