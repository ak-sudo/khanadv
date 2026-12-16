import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { applyHead } from '../lib/seo.js';

/** Update the document head for client-side navigations. */
export function RouteMeta({ meta, children }) {
  useEffect(() => applyHead(meta), [meta]);
  return children;
}

/**
 * Scroll and focus management for client-side navigation:
 * hash links scroll to their section; page changes return to the top and move focus to <main>.
 */
export function RouteEffects() {
  const { pathname, hash, key } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (hash) {
      // Wait a frame so the target section exists after a route change.
      requestAnimationFrame(() => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (!el) return;
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        if (el.hasAttribute('tabindex')) el.focus({ preventScroll: true });
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, hash, key]);

  return null;
}
