import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion';
import { Link } from 'react-router';
import { Close } from '../../components/Icons.jsx';
import { categoryLabel } from '../format.js';

/** New-enquiry notifications. They stay until dismissed (no timed disappearance). */
export function Toasts({ toasts, dismiss }) {
  return (
    <div aria-live="polite" aria-label="Notifications" className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-3 sm:top-24 sm:bottom-auto">
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation}>
          <AnimatePresence initial={false}>
            {toasts.map((t) => (
              <m.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                role="status"
                className="pointer-events-auto rounded-2xl border border-white/10 bg-navy/95 p-4 pr-3 text-ivory shadow-float backdrop-blur-xl"
              >
                <div className="flex items-start gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold">New enquiry · {categoryLabel(t.category)}</p>
                    <p className="mt-1.5 truncate font-display text-lg">{t.name}</p>
                    <p className="font-mono text-xs text-mist">{t.reference}</p>
                    <Link to={`/admin/enquiries/${t.id}`} onClick={() => dismiss(t.id)} className="mt-3 inline-block text-sm text-ivory underline underline-offset-4">
                      Open enquiry
                    </Link>
                  </div>
                  <button type="button" onClick={() => dismiss(t.id)} className="flex h-9 w-9 items-center justify-center text-mist hover:text-ivory" aria-label={`Dismiss notification for ${t.name}`}>
                    <Close size={16} />
                  </button>
                </div>
              </m.div>
            ))}
          </AnimatePresence>
        </LazyMotion>
      </MotionConfig>
    </div>
  );
}
