import { JaliArch } from '../components/JaliArch.jsx';
import { PendingTag } from '../components/Pending.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { home } from '../content/home.js';

/** "What to expect": commitments rather than testimonials. This is the production default. */
export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" tabIndex={-1} className="on-dark ambient-dark relative isolate scroll-mt-24 overflow-hidden text-ivory outline-none">
      <JaliArch animate={false} className="pointer-events-none absolute -bottom-24 left-1/2 -z-10 h-[40rem] w-auto -translate-x-1/2 text-gold opacity-20" />
      <div className="page-container py-section">
        <SectionHeading
          index="04"
          eyebrow="Our approach"
          id="approach-title"
          title="What you can expect from us."
          intro={
            <>
              Legal problems are stressful enough. These are the standards we hold ourselves to with every client.{' '}
              <PendingTag value={home.approval} label="Draft copy" />
            </>
          }
        />
        <ol className="mt-16 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {home.principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 110} className="glass-dark flex flex-col rounded-[1.75rem] p-8 lg:min-h-[19rem] lg:p-9">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 font-display text-sm text-gold ring-1 ring-gold/30">0{i + 1}</span>
              <h3 className="mt-14 text-[1.625rem] leading-tight text-ivory">{p.title}</h3>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-mist">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
