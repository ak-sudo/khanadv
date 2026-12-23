import { useEffect, useRef, useState } from 'react';
import { barCouncilNotice as notice } from '../content/legal.js';

const STORAGE_KEY = 'kbla-bci-disclaimer-accepted-v1';

/**
 * Bar Council of India click-through disclaimer, shown once per browser before the public site is used.
 * Rendered only after hydration, so the prerendered page content stays fully readable by crawlers.
 * Uses the native <dialog> (focus is trapped and the page behind is inert); Escape does not dismiss it.
 */
export function BarCouncilNotice() {
  const ref = useRef(/** @type {HTMLDialogElement|null} */ (null));
  const agreeRef = useRef(/** @type {HTMLButtonElement|null} */ (null));
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let accepted = false;
    try {
      accepted = window.localStorage.getItem(STORAGE_KEY) === 'yes';
    } catch {
      // Storage blocked: show the notice each visit.
    }
    if (!accepted) setOpen(true);
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return undefined;
    if (!dialog.open) dialog.showModal();
    agreeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  if (!open) return null;

  const agree = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, 'yes');
    } catch {
      // Ignore: the visitor will simply see the notice again next time.
    }
    ref.current?.close();
    setOpen(false);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="bci-title"
      aria-describedby="bci-body"
      onCancel={(e) => e.preventDefault()}
      className="m-auto w-[min(40rem,calc(100vw-2rem))] max-h-[calc(100svh-2rem)] overflow-y-auto rounded-[2rem] border border-white bg-ivory-50 p-0 text-charcoal shadow-float backdrop:bg-navy-950/70 backdrop:backdrop-blur-sm"
    >
      <div className="rise-in p-7 sm:p-10">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-ink">Bar Council of India rules</p>
        <h2 id="bci-title" className="mt-3 font-display text-[2rem] leading-tight text-navy">
          {notice.title}
        </h2>
        <div id="bci-body" className="mt-5 text-[0.9375rem] leading-relaxed text-slate">
          {notice.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className="mt-4 space-y-2.5">
            {notice.points.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-4">
            Read the full{' '}
            <a href="/disclaimer/" target="_blank" rel="noopener" className="text-navy underline underline-offset-4">
              disclaimer
              <span className="sr-only"> (opens in a new tab)</span>
            </a>{' '}
            and{' '}
            <a href="/privacy/" target="_blank" rel="noopener" className="text-navy underline underline-offset-4">
              privacy notice
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </div>
        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <a href="https://www.google.com/" className="btn btn-outline">
            {notice.decline}
          </a>
          <button ref={agreeRef} type="button" onClick={agree} className="btn btn-primary">
            {notice.agree}
          </button>
        </div>
      </div>
    </dialog>
  );
}
