import { CONTACT_METHODS, ENQUIRY_CATEGORIES, ENQUIRY_STATUSES, labelFor } from '@lawfirm/shared';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useEffect, useId, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { ArrowRight, Search } from '../../components/Icons.jsx';
import { api, qs } from '../api.js';
import { Pagination, StateMessage } from '../components/Pagination.jsx';
import { StatusBadge } from '../components/StatusBadge.jsx';
import { categoryLabel, formatDateTime, formatRelative } from '../format.js';
import { useLive } from '../live.js';

const PAGE_SIZE = 20;
// Polling fallback in case a socket event is missed; MongoDB is the source of truth.
const FALLBACK_REFRESH_MS = 60_000;

function Overview() {
  const { data } = useQuery({ queryKey: ['stats'], queryFn: () => api('/admin/stats'), refetchInterval: FALLBACK_REFRESH_MS });
  const figures = [
    ['Total enquiries', data?.total],
    ['New', data?.byStatus?.new ?? 0],
    ['In review', data?.byStatus?.in_review ?? 0],
    ['Last 7 days', data?.lastSevenDays],
  ];
  return (
    <dl className="grid grid-cols-2 overflow-hidden rounded-[1.75rem] border border-stone bg-white md:grid-cols-4">
      {figures.map(([label, value], i) => (
        <div key={label} className={`px-5 py-6 sm:px-7 ${i % 2 ? 'border-l border-stone' : ''} ${i === 2 ? 'border-t border-stone md:border-t-0 md:border-l' : ''} ${i === 3 ? 'border-t border-stone md:border-t-0' : ''}`}>
          <dt className="text-[0.8125rem] text-slate">{label}</dt>
          <dd className="mt-2 font-display text-[2.5rem] leading-none tabular-nums text-navy">{value ?? '—'}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function DashboardPage() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { recentIds } = useLive();
  const searchId = useId();
  const status = params.get('status') ?? '';
  const category = params.get('category') ?? '';
  const q = params.get('q') ?? '';
  const page = Math.max(1, Number(params.get('page')) || 1);
  const [search, setSearch] = useState(q);

  const update = (next) => {
    const merged = { status, category, q, page: String(page), ...next };
    if (!('page' in next)) merged.page = '1';
    setParams(Object.fromEntries(Object.entries(merged).filter(([k, v]) => v && !(k === 'page' && v === '1'))), { replace: true });
  };

  // Debounced search: keeps the URL (and so refresh/back) in sync with the filters.
  useEffect(() => {
    if (search === q) return undefined;
    const t = setTimeout(() => update({ q: search.trim() }), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const stats = useQuery({ queryKey: ['stats'], queryFn: () => api('/admin/stats'), refetchInterval: FALLBACK_REFRESH_MS });
  const list = useQuery({
    queryKey: ['enquiries', { status, category, q, page }],
    queryFn: ({ signal }) => api(`/admin/enquiries${qs({ status, category, q, page, pageSize: PAGE_SIZE })}`, { signal }),
    placeholderData: keepPreviousData,
    refetchInterval: FALLBACK_REFRESH_MS,
  });

  const tabs = [{ value: '', label: 'All', count: stats.data?.total }, ...ENQUIRY_STATUSES.map((s) => ({ ...s, count: stats.data?.byStatus?.[s.value] ?? 0 }))];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow eyebrow-rule">Dashboard</p>
          <h1 className="mt-3 text-h2 text-navy">Enquiries</h1>
        </div>
        <p className="text-sm text-slate">Updates arrive automatically. Every enquiry is stored before you are notified.</p>
      </div>

      <div className="mt-10">
        <Overview />
      </div>

      <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-stone bg-white">
        <div className="flex flex-col gap-4 border-b border-stone p-4 sm:p-6 xl:flex-row xl:items-center xl:justify-between">
          <div role="group" aria-label="Filter by status" className="-mx-1 flex gap-1 overflow-x-auto pb-1">
            {tabs.map((t) => {
              const active = status === t.value;
              return (
                <button
                  key={t.value || 'all'}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update({ status: t.value })}
                  className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xs px-3 text-sm transition-colors ${
                    active ? 'bg-navy text-ivory' : 'text-charcoal hover:bg-ivory'
                  }`}
                >
                  {t.label}
                  <span className={`tabular-nums text-xs ${active ? 'text-gold-light' : 'text-slate'}`}>{t.count ?? ''}</span>
                </button>
              );
            })}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor={`${searchId}-cat`}>
              Matter category
            </label>
            <select id={`${searchId}-cat`} value={category} onChange={(e) => update({ category: e.target.value })} className="field-control min-h-10 py-2 sm:w-48">
              <option value="">All matters</option>
              {ENQUIRY_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <div className="relative sm:w-72">
              <label className="sr-only" htmlFor={`${searchId}-q`}>
                Search by name or reference
              </label>
              <Search className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate" />
              <input
                id={`${searchId}-q`}
                type="search"
                placeholder="Name or ENQ- reference"
                maxLength={100}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="field-control min-h-10 py-2 pl-9"
              />
            </div>
          </div>
        </div>

        {list.isPending ? (
          <StateMessage title="Loading enquiries…" />
        ) : list.isError ? (
          <StateMessage role="alert" title="Enquiries could not be loaded" body={list.error.message} action={<button type="button" className="btn btn-outline" onClick={() => list.refetch()}>Try again</button>} />
        ) : list.data.items.length === 0 ? (
          <StateMessage title="No enquiries found" body={q || status || category ? 'Try clearing the filters or search.' : 'New enquiries will appear here as soon as they arrive.'} />
        ) : (
          <>
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Enquiries, newest first</caption>
              <thead className="hidden border-b border-stone text-[0.6875rem] uppercase tracking-[0.14em] text-slate md:table-header-group">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">Reference</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Name</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Matter</th>
                  <th scope="col" className="hidden px-3 py-3 font-semibold lg:table-cell">Contact by</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Received</th>
                  <th scope="col" className="px-3 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-6 py-3"><span className="sr-only">Open</span></th>
                </tr>
              </thead>
              <tbody className={`divide-y divide-stone/80 ${list.isFetching && list.isPlaceholderData ? 'opacity-60' : ''}`}>
                {list.data.items.map((e) => {
                  const fresh = recentIds.has(e.id);
                  return (
                    <tr
                      key={e.id}
                      onClick={(ev) => {
                        if (!ev.target.closest('a')) navigate(`/admin/enquiries/${e.id}`);
                      }}
                      className={`grid cursor-pointer grid-cols-[1fr_auto] gap-x-4 gap-y-1 px-4 py-4 transition-colors hover:bg-ivory-50 md:table-row md:p-0 ${fresh ? 'bg-gold/10 shadow-[inset_3px_0_0_var(--color-gold)]' : ''}`}
                    >
                      <td className="order-3 font-mono text-xs text-slate md:px-6 md:py-4">{e.reference}</td>
                      <td className="order-1 font-medium text-navy md:px-3 md:py-4">
                        <Link to={`/admin/enquiries/${e.id}`} className="hover:underline">
                          {e.name}
                        </Link>
                        {fresh && <span className="ml-2 rounded-xs bg-gold px-1.5 py-0.5 text-[0.625rem] font-semibold uppercase tracking-wider text-navy">Just in</span>}
                      </td>
                      <td className="order-4 text-charcoal md:px-3 md:py-4">{categoryLabel(e.category)}</td>
                      <td className="hidden text-slate md:px-3 md:py-4 lg:table-cell">{labelFor(CONTACT_METHODS, e.preferredContact)}</td>
                      <td className="order-5 text-slate md:px-3 md:py-4">
                        <time dateTime={e.createdAt} title={formatDateTime(e.createdAt)}>
                          {formatRelative(e.createdAt)}
                        </time>
                      </td>
                      <td className="order-2 justify-self-end md:px-3 md:py-4">
                        <StatusBadge status={e.status} />
                      </td>
                      <td className="hidden text-right md:table-cell md:px-6">
                        <ArrowRight className="inline text-slate" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <Pagination page={list.data.page} totalPages={list.data.totalPages} total={list.data.total} pageSize={list.data.pageSize} onPage={(p) => update({ page: String(p) })} label="enquiries" />
          </>
        )}
      </div>
    </div>
  );
}
