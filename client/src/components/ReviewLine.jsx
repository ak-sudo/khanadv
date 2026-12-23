import { Pending } from './Pending.jsx';
import { isPending } from '../lib/pending.js';

/** "2026-12-23" → "23 December 2026"; other values pass through unchanged. */
const formatDate = (value) =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`))
    : value;

/** Reviewer attribution and last-reviewed date for legal explainers (AGENTS.md §8). */
export function ReviewLine({ review, className = '' }) {
  const date = review.reviewedOn;
  return (
    <p className={`flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8125rem] text-slate ${className}`}>
      <span>
        Reviewed by: <Pending value={review.reviewedBy} />
      </span>
      <span>
        Last reviewed:{' '}
        {isPending(date) ? <Pending value={date} /> : <time dateTime={date}>{formatDate(date)}</time>}
      </span>
    </p>
  );
}
