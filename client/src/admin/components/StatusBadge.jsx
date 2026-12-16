import { statusLabel } from '../format.js';

/** Status is conveyed by text and shape, never colour alone. */
const STYLES = {
  new: { cls: 'bg-gold/20 text-[#5c4a22] border-gold/60', mark: '●' },
  contacted: { cls: 'bg-info-50 text-info border-info/30', mark: '◐' },
  in_review: { cls: 'bg-warning-50 text-warning border-warning/30', mark: '◑' },
  closed: { cls: 'bg-stone/40 text-slate border-stone-dark', mark: '○' },
  spam: { cls: 'bg-error-50 text-error border-error/30', mark: '⊘' },
};

export function StatusBadge({ status }) {
  const s = STYLES[status] ?? STYLES.closed;
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xs border px-2 py-0.5 text-[0.75rem] font-medium ${s.cls}`}>
      <span aria-hidden="true" className="text-[0.625rem]">
        {s.mark}
      </span>
      {statusLabel(status)}
    </span>
  );
}
