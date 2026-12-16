import { firm } from '../content/firm.js';

/** Original typographic wordmark with a small pointed-arch mark. No institutional emblems. */
export function ArchMark({ className = '', title }) {
  return (
    <svg viewBox="0 0 24 30" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d="M2 29V12.5A11.5 11.5 0 0 1 12 1a11.5 11.5 0 0 1 10 11.5V29" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M6.5 29V13.6A7.4 7.4 0 0 1 12 6.2a7.4 7.4 0 0 1 5.5 7.4V29" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <path d="M12 15.5l2.2 2.2L12 19.9l-2.2-2.2z" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ tone = 'dark', className = '' }) {
  const text = tone === 'light' ? 'text-ivory' : 'text-navy';
  const accent = tone === 'light' ? 'text-gold' : 'text-gold-ink';
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <ArchMark className={`h-8 w-auto shrink-0 ${accent}`} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.375rem] tracking-[-0.01em] ${text}`}>{firm.wordmark.primary}</span>
        <span className={`mt-1 text-[0.625rem] font-semibold uppercase tracking-[0.32em] ${accent}`}>{firm.wordmark.secondary}</span>
      </span>
    </span>
  );
}
