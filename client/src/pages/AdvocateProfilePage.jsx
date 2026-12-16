import { AdvocateContacts, Portrait } from '../components/AdvocateCard.jsx';
import { Breadcrumbs } from '../components/Breadcrumbs.jsx';
import { CtaBand } from '../components/CtaBand.jsx';
import { Pending, PendingBlock, PendingTag } from '../components/Pending.jsx';
import { advocates } from '../content/advocates.js';
import { isPending } from '../lib/pending.js';
import { SHOW_PREVIEW } from '../lib/siteEnv.js';

/** Profile template. Generated in production only for advocates whose details are verified. */
export default function AdvocateProfilePage({ slug }) {
  const a = advocates.find((x) => x.slug === slug);
  const rows = [
    ['Designation', a.designation],
    ['Qualifications', a.qualifications.length ? a.qualifications.join(', ') : a.qualificationStatus, a.qualifications.length ? a.qualificationStatus : null],
    ['Enrolment', a.enrolment],
    ['Practice focus', a.focus],
  ];

  return (
    <>
      <div className="ambient-light">
        <div className="page-container pt-28 pb-16 md:pt-36 md:pb-24">
          <Breadcrumbs
            items={[
              ['Home', '/'],
              ['Advocates', '/advocates/'],
              [a.name, `/advocates/${a.slug}/`],
            ]}
          />
          <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-5 lg:col-span-4">
              <Portrait advocate={a} eager sizes="(min-width: 768px) 33vw, 90vw" />
            </div>
            <div className="md:col-span-7 lg:col-span-8">
              <p className="eyebrow eyebrow-rule">{a.designation}</p>
              <h1 className="mt-5 text-h1 text-navy">{a.name}</h1>
              <div className="mt-8 max-w-2xl text-lead text-slate">
                <Pending value={a.bio} />
              </div>

              <dl className="glass mt-12 divide-y divide-stone/70 rounded-[1.75rem] px-6">
                {rows.map(([label, value, tag]) =>
                  !SHOW_PREVIEW && isPending(value) ? null : (
                    <div key={label} className="grid gap-1 py-4 sm:grid-cols-3">
                      <dt className="text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-slate">{label}</dt>
                      <dd className="flex flex-wrap items-center gap-2 text-charcoal sm:col-span-2">
                        <Pending value={value} />
                        {tag && <PendingTag value={tag} label="Verify" />}
                      </dd>
                    </div>
                  ),
                )}
                {a.roles.length > 0 && (
                  <div className="grid gap-1 py-4 sm:grid-cols-3">
                    <dt className="text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-slate">Professional roles</dt>
                    <dd className="space-y-2 text-charcoal sm:col-span-2">
                      {a.roles
                        .filter((r) => SHOW_PREVIEW || !isPending(r.status))
                        .map((r) => (
                          <p key={r.title} className="flex flex-wrap items-center gap-2">
                            {r.title} <PendingTag value={r.status} label="Verify" />
                          </p>
                        ))}
                    </dd>
                  </div>
                )}
              </dl>

              <AdvocateContacts advocate={a} className="mt-8 text-[0.9375rem]" />

              {SHOW_PREVIEW && a.notes.length > 0 && (
                <PendingBlock className="mt-10">
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {a.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </PendingBlock>
              )}
            </div>
          </div>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
