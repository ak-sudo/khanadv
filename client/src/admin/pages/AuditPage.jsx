import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useId, useState } from 'react';
import { Link } from 'react-router';
import { api, qs } from '../api.js';
import { useMe } from '../auth.js';
import { Pagination, StateMessage } from '../components/Pagination.jsx';
import { AUDIT_LABELS, formatDateTime, statusLabel } from '../format.js';

const PAGE_SIZE = 50;

export default function AuditPage() {
  const { data: me } = useMe();
  const [page, setPage] = useState(1);
  const [action, setAction] = useState('');
  const uid = useId();
  const query = useQuery({
    queryKey: ['audit', { page, action }],
    queryFn: () => api(`/admin/audit-logs${qs({ page, action, pageSize: PAGE_SIZE })}`),
    placeholderData: keepPreviousData,
    enabled: me?.role === 'admin',
  });

  if (me?.role !== 'admin') return <StateMessage role="alert" title="Administrators only" body="The audit log is restricted to administrator accounts." />;

  return (
    <div>
      <p className="eyebrow eyebrow-rule">Security</p>
      <h1 className="mt-3 text-h2 text-navy">Audit log</h1>
      <p className="mt-3 max-w-2xl text-sm text-slate">Sign-ins, failed attempts, enquiry views, status changes and notes. Enquiry contents and credentials are never recorded here.</p>

      <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-stone bg-white">
        <div className="flex items-center gap-3 border-b border-stone p-4 sm:px-6">
          <label htmlFor={`${uid}-action`} className="text-sm text-slate">
            Event
          </label>
          <select
            id={`${uid}-action`}
            className="field-control min-h-10 w-auto py-2"
            value={action}
            onChange={(e) => {
              setAction(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All events</option>
            {Object.entries(AUDIT_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        {query.isPending ? (
          <StateMessage title="Loading audit log…" />
        ) : query.isError ? (
          <StateMessage role="alert" title="Audit log could not be loaded" body={query.error.message} />
        ) : query.data.items.length === 0 ? (
          <StateMessage title="No events recorded" />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[44rem] text-left text-sm">
                <caption className="sr-only">Audit events, newest first</caption>
                <thead className="border-b border-stone text-[0.6875rem] uppercase tracking-[0.14em] text-slate">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-semibold">When</th>
                    <th scope="col" className="px-3 py-3 font-semibold">Event</th>
                    <th scope="col" className="px-3 py-3 font-semibold">Account</th>
                    <th scope="col" className="px-3 py-3 font-semibold">Detail</th>
                    <th scope="col" className="px-6 py-3 font-semibold">IP address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone/80">
                  {query.data.items.map((a) => (
                    <tr key={a.id}>
                      <td className="whitespace-nowrap px-6 py-3 text-slate">{formatDateTime(a.createdAt)}</td>
                      <td className="px-3 py-3 text-charcoal">{AUDIT_LABELS[a.action] ?? a.action}</td>
                      <td className="px-3 py-3 text-charcoal">{a.actorEmail ?? '—'}</td>
                      <td className="px-3 py-3 text-slate">
                        {a.targetType === 'enquiry' && a.targetId ? (
                          <Link to={`/admin/enquiries/${a.targetId}`} className="underline underline-offset-4 hover:text-navy">
                            Enquiry
                          </Link>
                        ) : null}
                        {a.meta?.from && ` ${statusLabel(a.meta.from)} → ${statusLabel(a.meta.to)}`}
                      </td>
                      <td className="px-6 py-3 font-mono text-xs text-slate">{a.ip ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={query.data.page} totalPages={query.data.totalPages} total={query.data.total} pageSize={query.data.pageSize} onPage={setPage} label="events" />
          </>
        )}
      </div>
    </div>
  );
}
