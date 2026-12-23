import { AdvocateContacts, Portrait } from '../components/AdvocateCard.jsx';
import { Breadcrumbs } from '../components/Breadcrumbs.jsx';
import { CtaBand } from '../components/CtaBand.jsx';
import { advocates } from '../content/advocates.js';

/** Profile template. Generated in production only for advocates whose details are verified. */
export default function AdvocateProfilePage({ slug }) {
  const a = advocates.find((x) => x.slug === slug);
  const rows = [
    ['Designation', [a.designation]],
    ['Qualifications', a.qualifications],
    ['Member', a.memberships],
    ['Professional roles', a.roles],
    ['Notable matters', a.notableMatters],
  ].filter(([, values]) => values.length > 0);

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
              <dl className="glass mt-12 divide-y divide-stone/70 rounded-[1.75rem] px-6">
                {rows.map(([label, values]) => (
                  <div key={label} className="grid gap-1 py-4 sm:grid-cols-3">
                    <dt className="text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-slate">{label}</dt>
                    <dd className="space-y-1 text-charcoal sm:col-span-2">
                      {values.map((v) => (
                        <p key={v}>{v}</p>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>

              <AdvocateContacts advocate={a} className="mt-8 text-[0.9375rem]" />

            </div>
          </div>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
