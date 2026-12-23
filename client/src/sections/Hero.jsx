import { Link } from 'react-router';
import { ArrowRight } from '../components/Icons.jsx';
import { home } from '../content/home.js';
import { practiceAreas } from '../content/practiceAreas.js';

/**
 * Dark hero: headline on the left, a Lady Justice photograph emerging from the dark on the right,
 * with frosted-glass practice cards resting at its base.
 */
export function Hero() {
  const { hero } = home;
  // Two decorative copies of the statue: a small faded backdrop for phones and tablets, and the full image
  // beside the text on large screens. Each <picture> swaps in a 1-pixel GIF at the other breakpoint, so a
  // device downloads only the copy it shows. The image is the largest paint, so it loads at high priority.
  const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  const photo = (size, className) => (
    <picture>
      <source media={size === 'small' ? '(min-width: 1024px)' : '(max-width: 1023.98px)'} srcSet={BLANK} />
      <img
        src={size === 'small' ? '/images/hero-lady-justice-400.webp' : '/images/hero-lady-justice-720.webp'}
        alt=""
        width={size === 'small' ? 400 : 720}
        height={size === 'small' ? 392 : 706}
        decoding="async"
        fetchPriority="high"
        className={className}
      />
    </picture>
  );

  return (
    <section aria-labelledby="hero-title" className="on-dark ambient-dark relative isolate overflow-hidden rounded-b-[2.5rem] text-ivory md:rounded-b-[3.5rem]">
      {/* Small screens: the statue sits off to the side as a faint backdrop, clear of the text. */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-20 -z-10 sm:-right-24 lg:hidden">
        {photo('small', 'h-auto w-[30rem] max-w-none opacity-30')}
      </div>

      <div className="page-container pt-32 pb-16 md:pt-40 md:pb-24 lg:pt-36">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="text-center lg:col-span-7 lg:text-left">
            {/* The H1 states plainly who the firm is and what it does; the tagline is display text. */}
            <h1 id="hero-title" className="glass-dark inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-gold-light">
              <span aria-hidden="true" className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-gold sm:block" />
              {hero.h1}
            </h1>

            <p className="mt-8 font-display text-display text-ivory">
              {hero.headline[0]} <span className="block italic text-gold-light">{hero.headline[1]}</span>
            </p>

            <p className="mx-auto mt-8 max-w-xl text-lead text-ivory/80 lg:mx-0">
              {hero.lead}
            </p>

            <div className="mt-10 flex w-full flex-col items-center gap-3 xs:w-auto xs:flex-row xs:justify-center lg:justify-start">
              {/* Plain in-page anchors: work without JavaScript and scroll smoothly via CSS. */}
              <a href="#enquire" className="btn btn-gold w-full xs:w-auto">
                Request a consultation <ArrowRight className="btn-icon" />
              </a>
              <a href="#practice" className="btn btn-outline glass-dark w-full xs:w-auto">
                Explore practice areas
              </a>
            </div>
          </div>

          {/* Large screens: the statue stands beside the text, lit by a soft gold glow. Decorative. */}
          <div aria-hidden="true" className="relative hidden justify-end lg:col-span-5 lg:-mr-6 lg:flex xl:-mr-16">
            <div className="absolute top-[40%] left-[58%] h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(182_154_98/0.2),transparent_65%)]" />
            {photo('large', 'relative h-auto w-[32rem] max-w-none xl:w-[36rem] 2xl:w-[38rem]')}
          </div>
        </div>

        <ul className="mx-auto mt-16 grid max-w-5xl gap-4 text-left sm:grid-cols-2 lg:mt-10">
          {practiceAreas.map((area) => (
            <li key={area.slug}>
              <Link to={area.path} className="glass-dark group flex h-full items-start gap-5 rounded-[1.75rem] p-6 transition-[transform,background-color] duration-300 hover:-translate-y-1 hover:bg-white/10 sm:p-7">
                <span className="mt-1 font-display text-sm text-gold">{area.index}</span>
                <span className="flex-1">
                  <span className="block font-display text-[1.5rem] leading-tight text-ivory">{area.title}</span>
                  <span className="mt-2 block text-[0.9375rem] leading-relaxed text-mist">{area.description.split('.')[0]}.</span>
                </span>
                <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-navy transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
