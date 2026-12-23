import { Link } from 'react-router';
import { CtaBand } from '../components/CtaBand.jsx';
import { ArrowRight } from '../components/Icons.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { OtherPracticeAreas } from '../components/OtherPracticeAreas.jsx';
import { practiceAreas } from '../content/practiceAreas.js';

export default function PracticeAreasPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          ['Home', '/'],
          ['Practice areas', '/practice-areas/'],
        ]}
        eyebrow="Practice areas"
        title="Where we can help"
        lead="The firm acts in legal matters of every kind, with priority to matrimonial and family matters and customs law. Each guide explains the law and the process in plain language."
      />
      <div className="bg-ivory-50">
        <div className="page-container py-16 md:py-24">
          <ul className="space-y-4">
            {practiceAreas.map((area) => (
              <li key={area.slug}>
                <Link to={area.path} className="glass group grid gap-4 rounded-[2rem] p-8 transition-transform duration-300 hover:-translate-y-1 md:grid-cols-12 md:items-baseline md:p-12">
                  <span className="font-display text-lg text-gold-ink md:col-span-1">{area.index}</span>
                  <span className="font-display text-h2 text-navy md:col-span-5">{area.title}</span>
                  <span className="text-[1.0625rem] leading-relaxed text-slate md:col-span-5">{area.summary}</span>
                  <ArrowRight size={20} className="hidden text-navy transition-transform duration-300 group-hover:translate-x-1 md:col-span-1 md:block md:justify-self-end" />
                </Link>
              </li>
            ))}
          </ul>
          <OtherPracticeAreas headingLevel={2} className="mt-20 md:mt-28" />
        </div>
      </div>
      <CtaBand />
    </>
  );
}
