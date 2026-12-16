import { isPending } from '../lib/pending.js';
import { SHOW_PREVIEW } from '../lib/siteEnv.js';

/**
 * Render a value that may be unverified. Pending values show as a conspicuous placeholder
 * in previews and render nothing in production (where the build also fails if any remain).
 */
export function Pending({ value, tag = 'To verify', className = '' }) {
  if (!isPending(value)) return value ?? null;
  if (!SHOW_PREVIEW) return null;
  return (
    <span className={`pending-mark ${className}`} title={value.note} data-pending="">
      <span>{value.placeholder}</span>
      <span className="pending-tag">{tag}</span>
    </span>
  );
}

/** Just the small tag, for marking a nearby element (e.g. supplied but unapproved details). */
export function PendingTag({ value, label = 'To verify' }) {
  if (!isPending(value) || !SHOW_PREVIEW) return null;
  return (
    <span className="pending-tag" title={value.note} data-pending="">
      {label}
    </span>
  );
}

/** A block-level placeholder notice. */
export function PendingBlock({ value, children, tone = 'light', className = '' }) {
  if (!SHOW_PREVIEW || (value !== undefined && !isPending(value))) return null;
  const colours = tone === 'dark' ? 'border-gold/50 text-ivory/85' : 'border-warning/45 text-warning bg-warning-50/60';
  return (
    <div className={`rounded-2xl border border-dashed px-4 py-3 text-sm ${colours} ${className}`} data-pending="">
      <span className="pending-tag mr-2">Preview</span>
      {children ?? value?.note}
    </div>
  );
}
