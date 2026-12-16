import { PageHeader } from '../components/PageHeader.jsx';
import { Pending, PendingBlock } from '../components/Pending.jsx';
import { firm } from '../content/firm.js';
import { disclaimer, privacyNotice } from '../content/legal.js';

const Prose = ({ children }) => (
  <div className="bg-ivory-50">
    <div className="page-container py-16 md:py-24">
      <div className="max-w-3xl text-[1.0625rem] leading-[1.75] text-charcoal">{children}</div>
    </div>
  </div>
);

export function PrivacyPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          ['Home', '/'],
          ['Privacy notice', '/privacy/'],
        ]}
        eyebrow="Legal"
        title="Privacy notice"
        lead={`How ${firm.name} handles the personal data you share through this website.`}
      >
        <p className="mt-8 text-[0.8125rem] text-slate">
          Last updated: <Pending value={privacyNotice.lastUpdated} />
        </p>
      </PageHeader>
      <Prose>
        <PendingBlock value={privacyNotice.approval} className="mb-12" />
        {privacyNotice.sections.map((s) => (
          <section key={s.heading} className="mb-12">
            <h2 className="text-h3 text-navy">{s.heading}</h2>
            <div className="prose-legal mt-4">
              {s.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        ))}
        <section className="mb-12">
          <h2 className="text-h3 text-navy">How long we keep it</h2>
          <p className="mt-4">
            Enquiries are kept for <Pending value={privacyNotice.retention} /> after they are closed, and are then deleted, unless the firm is
            required to keep them for longer.
          </p>
        </section>
        <section>
          <h2 className="text-h3 text-navy">Contact for privacy requests</h2>
          <p className="mt-4">
            <Pending value={firm.privacyContact} />
          </p>
        </section>
      </Prose>
    </>
  );
}

export function DisclaimerPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          ['Home', '/'],
          ['Disclaimer', '/disclaimer/'],
        ]}
        eyebrow="Legal"
        title="Disclaimer"
      />
      <Prose>
        <PendingBlock value={disclaimer.approval} className="mb-12" />
        <div className="prose-legal">
          {disclaimer.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Prose>
    </>
  );
}
