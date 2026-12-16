import { AdvocateCard } from '../components/AdvocateCard.jsx';
import { CtaBand } from '../components/CtaBand.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { advocates } from '../content/advocates.js';

export default function AdvocatesPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          ['Home', '/'],
          ['Advocates', '/advocates/'],
        ]}
        eyebrow="The advocates"
        title="Advocates"
        lead="Each profile shows only qualifications, roles and contact details that the advocate has supplied and approved for publication."
      />
      <div className="bg-ivory-50">
        <div className="page-container grid gap-x-8 gap-y-16 py-16 sm:grid-cols-2 md:py-24 lg:grid-cols-3">
          {advocates.map((a) => (
            <AdvocateCard key={a.slug} advocate={a} headingLevel="h2" />
          ))}
        </div>
      </div>
      <CtaBand />
    </>
  );
}
