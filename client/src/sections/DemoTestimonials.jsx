import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion';
import { useState } from 'react';
import { ArrowLeft, ArrowRight } from '../components/Icons.jsx';
import { demoTestimonials } from '../content/testimonials.demo.js';

/**
 * PREVIEW ONLY. Shows the layout of a consent-based testimonials section using clearly labelled
 * demo text. Rendered only when SHOW_PREVIEW is true; excluded from production builds.
 * Accessible carousel: no autoplay, labelled buttons, arrow-key support, polite announcements,
 * reduced-motion respected via MotionConfig.
 */
export function DemoTestimonials() {
  const [[index, direction], setState] = useState([0, 0]);
  const total = demoTestimonials.length;
  const go = (delta) => setState(([i]) => [(i + delta + total) % total, delta]);
  const item = demoTestimonials[index];

  return (
    <section aria-labelledby="demo-reviews-title" className="ambient-light" data-pending="">
      <div className="page-container py-section">
        <div className="mb-10 rounded-2xl border border-dashed border-warning/50 bg-warning-50/60 px-4 py-3 text-sm text-warning">
          <span className="pending-tag mr-2">Demo only</span>
          Not real client reviews. This section is excluded from production. Publish testimonials only with written consent and
          where Bar Council of India rules permit; otherwise the “What you can expect” section replaces it.
        </div>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow eyebrow-rule">Client feedback</p>
            <h2 id="demo-reviews-title" className="mt-5 text-h2 text-navy">
              Layout preview
            </h2>
          </div>

          <div
            className="glass rounded-[2rem] p-7 sm:p-10 lg:col-span-8"
            role="region"
            aria-roledescription="carousel"
            aria-label="Demo testimonials"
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
                      custom={direction}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${index + 1} of ${total}`}
                      initial={{ opacity: 0, x: direction * 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -40 }}
                      transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
                    >
                      <figure><blockquote className="font-display text-[clamp(1.375rem,1.1rem+1.2vw,2.125rem)] leading-snug text-navy">
                        “{item.quote}”
                      </blockquote>
                      <figcaption className="mt-6 text-sm font-medium uppercase tracking-[0.14em] text-warning">{item.attribution}</figcaption></figure>
                    </m.div>
                  </AnimatePresence>
                </div>
              </LazyMotion>
            </MotionConfig>
            <div className="mt-8 flex items-center gap-3 border-t border-stone/70 pt-6">
              <button type="button" onClick={() => go(-1)} className="btn btn-outline h-11 min-h-11 w-11 px-0" aria-label="Previous demo testimonial">
                <ArrowLeft />
              </button>
              <button type="button" onClick={() => go(1)} className="btn btn-outline h-11 min-h-11 w-11 px-0" aria-label="Next demo testimonial">
                <ArrowRight />
              </button>
              <p className="ml-2 text-sm tabular-nums text-slate">
                {index + 1} / {total}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
