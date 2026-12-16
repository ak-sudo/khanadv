import { Link } from 'react-router';
import { FaqList } from '../components/FaqList.jsx';
import { ArrowRight } from '../components/Icons.jsx';
import { PendingTag } from '../components/Pending.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { faqReview, faqs } from '../content/faqs.js';

const FEATURED = ['relationship', 'mutual-consent-duration', 'show-cause-notice', 'airport-detention'];

export function FaqPreview() {
  const items = FEATURED.map((id) => faqs.find((f) => f.id === id)).filter(Boolean);
  return (
    <section aria-labelledby="faq-preview-title" className="ambient-light">
      <div className="page-container grid gap-12 py-section lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">
            <span className="font-display text-[0.9375rem] normal-case tracking-normal">§ 05</span>
            <span className="eyebrow-rule">Questions</span>
          </p>
          <h2 id="faq-preview-title" className="mt-5 text-h2 text-navy">
            Straight answers to common questions.
          </h2>
          <p className="mt-6 text-[0.9375rem] leading-relaxed text-slate">
            General information, not legal advice. <PendingTag value={faqReview.reviewedBy} label="Awaiting advocate review" />
          </p>
          <Link to="/faqs/" className="btn btn-glass mt-8">
            All questions <ArrowRight className="btn-icon" />
          </Link>
        </Reveal>
        <Reveal className="lg:col-span-8" delay={120}>
          <FaqList items={items} />
        </Reveal>
      </div>
    </section>
  );
}
