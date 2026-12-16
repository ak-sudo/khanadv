import { ArrowLeft, ArrowRight } from '../../components/Icons.jsx';

export function Pagination({ page, totalPages, total, pageSize, onPage, label = 'results' }) {
  if (!total) return null;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-between gap-4 border-t border-stone px-4 py-4 text-sm text-slate sm:px-6">
      <p className="tabular-nums">
        {from}–{to} of {total} {label}
      </p>
      <div className="flex items-center gap-2">
        <button type="button" className="btn btn-outline min-h-10 px-3 text-sm" disabled={page <= 1} onClick={() => onPage(page - 1)}>
          <ArrowLeft size={14} /> Previous
        </button>
        <span className="px-2 tabular-nums" aria-current="page">
          Page {page} of {totalPages}
        </span>
        <button type="button" className="btn btn-outline min-h-10 px-3 text-sm" disabled={page >= totalPages} onClick={() => onPage(page + 1)}>
          Next <ArrowRight size={14} />
        </button>
      </div>
    </nav>
  );
}

export function StateMessage({ title, body, action, role = 'status' }) {
  return (
    <div role={role} className="flex flex-col items-center px-6 py-20 text-center">
      <p className="font-display text-2xl text-navy">{title}</p>
      {body && <p className="mt-2 max-w-sm text-sm text-slate">{body}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
