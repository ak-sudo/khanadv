import { useEffect, useRef } from 'react';

/**
 * Subtle entrance for content below the fold. Rendered HTML is fully visible without JS;
 * after hydration only elements that are still off-screen are hidden and then revealed.
 * Respects prefers-reduced-motion.
 */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return undefined;

    el.dataset.reveal = 'pending';
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.reveal = 'shown';
            observer.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    observer.observe(el);
    // Never leave content hidden, for example when printing or if the observer misfires.
    const failsafe = window.setTimeout(() => {
      if (el.dataset.reveal === 'pending' && el.getBoundingClientRect().top < window.innerHeight) el.dataset.reveal = 'shown';
    }, 4000);
    return () => {
      observer.disconnect();
      window.clearTimeout(failsafe);
    };
  }, [delay]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
