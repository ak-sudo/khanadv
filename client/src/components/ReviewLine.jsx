import { Pending } from './Pending.jsx';

/** Reviewer attribution and last-reviewed date for legal explainers (AGENTS.md §8). */
export function ReviewLine({ review, className = '' }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8125rem] text-slate ${className}`}>
      <span>
        Reviewed by: <Pending value={review.reviewedBy} />
      </span>
      <span>
        Last reviewed: <Pending value={review.reviewedOn} />
      </span>
    </p>
  );
}
