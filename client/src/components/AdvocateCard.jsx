import { Link } from 'react-router';
import { isPending } from '../lib/pending.js';
import { SHOW_PREVIEW } from '../lib/siteEnv.js';
import { ArrowRight, Mail, Phone } from './Icons.jsx';
import { Pending, PendingTag } from './Pending.jsx';

/** True when an advocate profile page is generated (always in previews; in production only when verified). */
export const hasProfilePage = (a) => SHOW_PREVIEW || a.verified;

/**
 * Portrait slot. Uses an approved photograph when supplied (responsive AVIF/WebP with fixed dimensions);
 * otherwise a typographic monogram. Synthetic portraits of real people are never generated.
 */
export function Portrait({ advocate, sizes = '(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw', eager = false }) {
  const p = advocate.portrait;
  if (p) {
    return (
      <picture>
        {p.avif && <source type="image/avif" srcSet={p.avif} sizes={sizes} />}
        {p.webp && <source type="image/webp" srcSet={p.webp} sizes={sizes} />}
        <img
          src={p.src}
          width={p.width}
          height={p.height}
          alt={`Portrait of ${advocate.name}`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="aspect-[4/5] w-full rounded-[1.75rem] object-cover"
        />
      </picture>
    );
  }
  return (
    <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-[1.75rem] bg-gradient-to-b from-[#efe9de] to-[#e6dfd1] ring-1 ring-white" role="img" aria-label={`Monogram for ${advocate.name}; portrait not yet supplied`}>
      <svg viewBox="0 0 200 250" className="absolute inset-0 h-full w-full text-stone-dark/60" aria-hidden="true" preserveAspectRatio="xMidYMax slice">
        <path d="M30 250V120A70 70 0 0 1 100 40a70 70 0 0 1 70 80v130" fill="none" stroke="currentColor" strokeWidth="0.75" />
        <path d="M42 250V122A58 58 0 0 1 100 52a58 58 0 0 1 58 70v128" fill="none" stroke="currentColor" strokeWidth="0.5" />
      </svg>
      <span className="relative font-display text-[clamp(3.5rem,2.5rem+3vw,5rem)] italic text-gold-ink">{advocate.initials}</span>
      {SHOW_PREVIEW && (
        <span className="pending-tag absolute bottom-4 left-4" title="An approved professional portrait is required from the advocate." data-pending="">
          Portrait awaited
        </span>
      )}
    </div>
  );
}

/** Contact details appear only once the advocate approves them for public display. */
export function AdvocateContacts({ advocate, className = '' }) {
  const items = [
    { kind: 'phone', data: advocate.phone, href: `tel:${advocate.phone?.value}`, label: advocate.phone?.display, Icon: Phone },
    { kind: 'email', data: advocate.email, href: `mailto:${advocate.email?.value}`, label: advocate.email?.value, Icon: Mail },
  ].filter((i) => i.data && (i.data.approved || SHOW_PREVIEW));
  if (!items.length) return null;
  return (
    <ul className={`space-y-2 text-[0.875rem] ${className}`}>
      {items.map(({ kind, data, href, label, Icon }) => (
        <li key={kind} className="flex flex-wrap items-center gap-2">
          <a href={href} className="inline-flex min-h-6 items-center gap-2 break-all text-charcoal underline decoration-stone-dark underline-offset-4 hover:decoration-navy">
            <Icon className="shrink-0 text-gold-ink" />
            <span className="sr-only">{kind === 'phone' ? 'Phone: ' : 'Email: '}</span>
            {label}
          </a>
          {!data.approved && (
            <span className="pending-tag" title="Supplied in the brief; not yet approved by the advocate for public display." data-pending="">
              Approval needed
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function AdvocateCard({ advocate, headingLevel: H = 'h3' }) {
  return (
    <article aria-labelledby={`adv-${advocate.slug}`} className="group flex flex-col">
      <Portrait advocate={advocate} />
      <div className="mt-6 flex flex-1 flex-col">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold-ink">{advocate.designation}</p>
        <H id={`adv-${advocate.slug}`} className="mt-2 text-[1.75rem] leading-tight text-navy">
          {advocate.name}
        </H>
        <dl className="mt-4 space-y-2 text-[0.9375rem] text-slate">
          <div>
            <dt className="sr-only">Qualifications</dt>
            <dd className="flex flex-wrap items-center gap-2">
              {advocate.qualifications.length ? advocate.qualifications.join(', ') : <Pending value={advocate.qualificationStatus} />}
              {advocate.qualifications.length > 0 && <PendingTag value={advocate.qualificationStatus} label="Verify" />}
            </dd>
          </div>
          {advocate.roles
            .filter((role) => SHOW_PREVIEW || !isPending(role.status))
            .map((role) => (
              <div key={role.title}>
                <dt className="sr-only">Professional role</dt>
                <dd className="flex flex-wrap items-center gap-2">
                  {role.title} <PendingTag value={role.status} label="Verify" />
                </dd>
              </div>
            ))}
        </dl>
        <AdvocateContacts advocate={advocate} className="mt-5" />
        {hasProfilePage(advocate) && (
          <Link to={`/advocates/${advocate.slug}/`} className="btn btn-glass mt-6 min-h-10 self-start px-4 text-sm">
            View profile <span className="sr-only">of {advocate.name}</span>
            <ArrowRight />
          </Link>
        )}
      </div>
    </article>
  );
}
