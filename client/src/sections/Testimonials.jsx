import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion';
import { useState } from 'react';
import { ArrowLeft, ArrowRight } from '../components/Icons.jsx';
import { testimonials } from '../content/testimonials.js';

function Stars({ rating }) {
  const pct = Math.max(0, Math.min(5, rating)) * 20;
  return (
    <p className="flex items-center gap-2 text-sm text-slate">
      <span className="relative inline-block font-sans text-lg leading-none tracking-[0.1em]" aria-hidden="true">
        <span className="text-stone-dark">★★★★★</span>
        <span className="absolute inset-0 overflow-hidden whitespace-nowrap text-gold" style={{ width: `${pct}%` }}>
          ★★★★★
        </span>
      </span>
      <span>
        <span className="sr-only">Rated </span>
        {rating.toFixed(1)} out of 5
      </span>
    </p>
  );
}

/**
 * Genuine client testimonials (content/testimonials.js). Renders nothing until real entries exist.
 * Accessible carousel: no autoplay, labelled buttons, arrow keys, polite announcements, reduced motion.
 */
export function Testimonials() {
  const [[index, direction], setState] = useState([0, 0]);
  const total = testimonials.length;
  if (!total) return null;
  const go = (delta) => setState(([i]) => [(i + delta + total) % total, delta]);
  const item = testimonials[index];

  return (
    <section aria-labelledby="testimonials-title" className="ambient-light">
      <div className="page-container py-section">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow eyebrow-rule">Client feedback</p>
            <h2 id="testimonials-title" className="mt-5 text-h2 text-navy">
              In our clients’ words
            </h2>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-slate">Shared with each client’s consent. Every matter is different, and no outcome is guaranteed.</p>
          </div>
          <div
            className="glass rounded-[2rem] p-7 sm:p-10 lg:col-span-8"
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') go(1);
              if (e.key === 'ArrowLeft') go(-1);
            }}
          >
            <MotionConfig reducedMotion="user">
              <LazyMotion features={domAnimation}>
                <div className="relative min-h-[15rem] overflow-hidden sm:min-h-[13rem]" aria-live="polite">
                  <AnimatePresence mode="wait" initial={false} custom={direction}>
                    <m.div
                      key={item.id}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${index + 1} of ${total}`}
                      initial={{ opacity: 0, x: direction * 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -40 }}
                      transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
                    >
                      <figure>
                        {typeof item.rating === 'number' && <Stars rating={item.rating} />}
                        <blockquote className="mt-4 font-display text-[clamp(1.375rem,1.1rem+1.2vw,2.125rem)] leading-snug text-navy">“{item.quote}”</blockquote>
                        <figcaption className="mt-6 text-sm font-medium uppercase tracking-[0.14em] text-gold-ink">{item.attribution}</figcaption>
                      </figure>
                    </m.div>
                  </AnimatePresence>
                </div>
              </LazyMotion>
            </MotionConfig>
            {total > 1 && (
              <div className="mt-8 flex items-center gap-3 border-t border-stone/70 pt-6">
                <button type="button" onClick={() => go(-1)} className="btn btn-outline h-11 min-h-11 w-11 px-0" aria-label="Previous testimonial">
                  <ArrowLeft />
                </button>
                <button type="button" onClick={() => go(1)} className="btn btn-outline h-11 min-h-11 w-11 px-0" aria-label="Next testimonial">
                  <ArrowRight />
                </button>
                <p className="ml-2 text-sm tabular-nums text-slate">
                  {index + 1} / {total}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
