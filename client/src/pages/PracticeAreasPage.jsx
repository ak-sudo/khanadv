import { Link } from 'react-router';
import { CtaBand } from '../components/CtaBand.jsx';
import { ArrowRight } from '../components/Icons.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { Pending } from '../components/Pending.jsx';
import { otherPracticeAreas, practiceAreas } from '../content/practiceAreas.js';
import { isPending } from '../lib/pending.js';
import { SHOW_PREVIEW } from '../lib/siteEnv.js';

export default function PracticeAreasPage() {
  const others = otherPracticeAreas.filter((a) => SHOW_PREVIEW || !isPending(a));
  return (
    <>
      <PageHeader
        crumbs={[
          ['Home', '/'],
          ['Practice areas', '/practice-areas/'],
        ]}
        eyebrow="Practice areas"
        title="Where we can help"
        lead="The firm concentrates on matrimonial and family matters and on customs law. Each guide explains the law and the process in plain language."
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
            {others.map((area, i) => (
              <li key={i} className="grid gap-4 rounded-[2rem] border border-dashed border-stone-dark px-8 py-7 md:grid-cols-12">
                <span className="font-display text-lg text-stone-dark md:col-span-1">0{practiceAreas.length + i + 1}</span>
                <span className="font-display text-2xl text-navy md:col-span-11">
                  <Pending value={area} tag="Unconfirmed" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <CtaBand />
    </>
  );
}
