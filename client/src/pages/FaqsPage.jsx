import { CtaBand } from '../components/CtaBand.jsx';
import { FaqList } from '../components/FaqList.jsx';
import { PageHeader } from '../components/PageHeader.jsx';
import { ReviewLine } from '../components/ReviewLine.jsx';
import { faqCategories, faqReview, faqsByCategory } from '../content/faqs.js';

export default function FaqsPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          ['Home', '/'],
          ['Questions & answers', '/faqs/'],
        ]}
        eyebrow="Questions & answers"
        title="Common questions, answered plainly"
        lead="General information about how enquiries work and about matrimonial and customs matters in India. It is not legal advice on your situation. Unfamiliar terms are defined in the legal glossary."
      >
        <ReviewLine review={faqReview} className="glass mt-10 inline-flex rounded-full px-5 py-2.5" />
      </PageHeader>
      <div className="bg-ivory-50">
        <div className="page-container space-y-20 py-16 md:py-24">
          {faqCategories.map((cat) => (
            <section key={cat.id} aria-labelledby={`cat-${cat.id}`} className="grid gap-8 lg:grid-cols-12">
              <h2 id={`cat-${cat.id}`} className="text-h3 text-navy lg:col-span-4">
                {cat.title}
              </h2>
              <div className="lg:col-span-8">
                <FaqList items={faqsByCategory(cat.id)} />
              </div>
            </section>
          ))}
        </div>
      </div>
      <CtaBand />
    </>
  );
}
