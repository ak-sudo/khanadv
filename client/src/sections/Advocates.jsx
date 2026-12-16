import { Link } from 'react-router';
import { AdvocateCard } from '../components/AdvocateCard.jsx';
import { ArrowRight } from '../components/Icons.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { advocates } from '../content/advocates.js';

export function Advocates() {
  return (
    <section id="advocates" aria-labelledby="advocates-title" tabIndex={-1} className="ambient-light scroll-mt-24 outline-none">
      <div className="page-container py-section">
        <SectionHeading
          index="03"
          eyebrow="The advocates"
          id="advocates-title"
          title="The people who will handle your matter."
          intro="You deal directly with the advocates responsible for your case. Profiles show only details each advocate has confirmed."
        />
        <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {advocates.map((a, i) => (
            <Reveal key={a.slug} delay={i * 100}>
              <AdvocateCard advocate={a} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 flex justify-center">
          <Link to="/advocates/" className="btn btn-glass">
            About the advocates <ArrowRight className="btn-icon" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
