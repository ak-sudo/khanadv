import { CONTACT_METHODS, ENQUIRY_LIMITS, ENQUIRY_STATUSES, labelFor } from '@lawfirm/shared';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useId, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Alert, ArrowLeft, Mail, Phone } from '../../components/Icons.jsx';
import { api } from '../api.js';
import { StateMessage } from '../components/Pagination.jsx';
import { StatusBadge } from '../components/StatusBadge.jsx';
import { AUDIT_LABELS, categoryLabel, formatDateTime, formatRelative, statusLabel } from '../format.js';

function Panel({ title, children, className = '' }) {
  return (
    <section aria-label={title} className={`overflow-hidden rounded-[1.5rem] border border-stone bg-white ${className}`}>
      <h2 className="border-b border-stone px-5 py-3 font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-slate">{title}</h2>
      <div className="p-5">{children}</div>
    </section>
  );
}

function StatusControl({ id, current }) {
  const qc = useQueryClient();
  const [value, setValue] = useState(current);
  const uid = useId();
  useEffect(() => setValue(current), [current]);
  const mutation = useMutation({
    mutationFn: (status) => api(`/admin/enquiries/${id}`, { method: 'PATCH', body: { status } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['enquiry', id] });
      qc.invalidateQueries({ queryKey: ['enquiries'] });
      qc.invalidateQueries({ queryKey: ['stats'] });
    },
  });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (value !== current) mutation.mutate(value);
      }}
    >
      <fieldset>
        <legend className="sr-only">Enquiry status</legend>
        <div className="space-y-1">
          {ENQUIRY_STATUSES.map((s) => (
            <label key={s.value} htmlFor={`${uid}-${s.value}`} className={`flex min-h-10 cursor-pointer items-center gap-3 rounded-xs px-2 text-sm ${value === s.value ? 'bg-ivory' : 'hover:bg-ivory-50'}`}>
              <input id={`${uid}-${s.value}`} type="radio" name="status" value={s.value} checked={value === s.value} onChange={() => setValue(s.value)} className="h-4 w-4 accent-navy" />
              {s.label}
              {s.value === current && <span className="ml-auto text-xs text-slate">Current</span>}
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="btn btn-primary mt-4 min-h-10 w-full text-sm" disabled={value === current || mutation.isPending}>
        {mutation.isPending ? 'Saving…' : 'Update status'}
      </button>
      <p role="status" className="mt-2 min-h-5 text-xs">
        {mutation.isError && <span className="text-error">{mutation.error.message}</span>}
        {mutation.isSuccess && value === current && <span className="text-success">Status updated to {statusLabel(current)}.</span>}
      </p>
    </form>
  );
}

function Notes({ id, notes }) {
  const qc = useQueryClient();
  const [body, setBody] = useState('');
  const uid = useId();
  const mutation = useMutation({
    mutationFn: (text) => api(`/admin/enquiries/${id}/notes`, { method: 'POST', body: { body: text } }),
    onSuccess: () => {
      setBody('');
      qc.invalidateQueries({ queryKey: ['enquiry', id] });
    },
  });
  return (
    <div>
      {notes.length === 0 ? (
        <p className="text-sm text-slate">No internal notes yet.</p>
      ) : (
        <ol className="space-y-4">
          {notes.map((n) => (
            <li key={n.id} className="border-l-2 border-stone pl-4">
              {/* Rendered as text: React escapes it, so notes can never inject markup. */}
              <p className="whitespace-pre-wrap text-sm text-charcoal">{n.body}</p>
              <p className="mt-1 text-xs text-slate">
                {n.authorName} · <time dateTime={n.createdAt}>{formatDateTime(n.createdAt)}</time>
              </p>
            </li>
          ))}
        </ol>
      )}
      <form
        className="mt-6 border-t border-stone pt-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (body.trim()) mutation.mutate(body.trim());
        }}
      >
        <label htmlFor={`${uid}-note`} className="field-label">
          Add an internal note
        </label>
        <textarea id={`${uid}-note`} rows={3} maxLength={ENQUIRY_LIMITS.note.max} value={body} onChange={(e) => setBody(e.target.value)} className="field-control min-h-24 text-sm" />
        <p className="field-hint">Visible to authorised staff only. Avoid recording more than you need.</p>
        {mutation.isError && (
          <p role="alert" className="field-error">
            <Alert size={14} /> {mutation.error.message}
          </p>
        )}
        <button type="submit" className="btn btn-outline mt-3 min-h-10 text-sm" disabled={!body.trim() || mutation.isPending}>
          {mutation.isPending ? 'Saving…' : 'Save note'}
        </button>
      </form>
    </div>
  );
}

export default function EnquiryPage() {
  const { id } = useParams();
  const query = useQuery({ queryKey: ['enquiry', id], queryFn: () => api(`/admin/enquiries/${id}`), retry: (n, err) => err.status >= 500 && n < 2 });

  if (query.isPending) return <StateMessage title="Loading enquiry…" />;
  if (query.isError)
    return (
      <StateMessage
        role="alert"
        title={query.error.status === 404 || query.error.status === 400 ? 'Enquiry not found' : 'The enquiry could not be loaded'}
        body={query.error.message}
        action={
          <Link to="/admin" className="link-arrow">
            Back to all enquiries
          </Link>
        }
      />
    );

  const { enquiry: e, notes, activity } = query.data;
  return (
    <div>
      <Link to="/admin" className="inline-flex items-center gap-2 text-sm text-slate hover:text-navy">
        <ArrowLeft size={14} /> All enquiries
      </Link>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-6 border-b border-stone pb-8">
        <div>
          <p className="font-mono text-xs text-slate">{e.reference}</p>
          <h1 className="mt-2 text-h2 text-navy">{e.name}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate">
            <span>{categoryLabel(e.category)}</span>
            <span aria-hidden="true">·</span>
            <span>
              Received <time dateTime={e.createdAt}>{formatDateTime(e.createdAt)}</time>
            </span>
            <StatusBadge status={e.status} />
          </p>
        </div>
      </div>

      {e.flaggedReason && (
        <p role="note" className="mt-6 flex gap-3 border-l-2 border-warning bg-warning-50 px-4 py-3 text-sm text-warning">
          <Alert className="mt-0.5 shrink-0" /> Flagged automatically as possible spam: the form was submitted unusually quickly. Review before contacting.
        </p>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <Panel title="Message">
            <p className="whitespace-pre-wrap text-[0.9375rem] leading-relaxed text-charcoal">{e.message}</p>
          </Panel>
          <Panel title="Contact details">
            <dl className="grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-slate">Phone</dt>
                <dd className="mt-1">
                  <a href={`tel:${e.phone.replace(/[^\d+]/g, '')}`} className="inline-flex items-center gap-2 text-navy underline underline-offset-4">
                    <Phone className="text-gold-ink" /> {e.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-slate">Email</dt>
                <dd className="mt-1 break-all">
                  {e.email ? (
                    <a href={`mailto:${e.email}`} className="inline-flex items-center gap-2 text-navy underline underline-offset-4">
                      <Mail className="shrink-0 text-gold-ink" /> {e.email}
                    </a>
                  ) : (
                    '—'
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-slate">Preferred contact</dt>
                <dd className="mt-1 text-charcoal">{labelFor(CONTACT_METHODS, e.preferredContact)}</dd>
              </div>
              <div>
                <dt className="text-slate">City / state</dt>
                <dd className="mt-1 text-charcoal">{e.location || '—'}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-slate">Consent recorded</dt>
                <dd className="mt-1 text-charcoal">{formatDateTime(e.consentAt)}</dd>
              </div>
            </dl>
          </Panel>
          <Panel title="Internal notes">
            <Notes id={e.id} notes={notes} />
          </Panel>
        </div>
        <div className="space-y-6 lg:col-span-4">
          <Panel title="Status">
            <StatusControl id={e.id} current={e.status} />
          </Panel>
          <Panel title="Activity">
            {activity.length === 0 ? (
              <p className="text-sm text-slate">No changes yet.</p>
            ) : (
              <ol className="space-y-4">
                {activity.map((a) => (
                  <li key={a.id} className="text-sm">
                    <p className="text-charcoal">
                      {AUDIT_LABELS[a.action] ?? a.action}
                      {a.meta?.from && (
                        <span className="text-slate">
                          {' '}
                          from {statusLabel(a.meta.from)} to {statusLabel(a.meta.to)}
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-xs text-slate">
                      {a.actorEmail} · <time dateTime={a.createdAt} title={formatDateTime(a.createdAt)}>{formatRelative(a.createdAt)}</time>
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}
