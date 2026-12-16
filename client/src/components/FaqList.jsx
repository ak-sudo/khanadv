import { ChevronDown } from './Icons.jsx';

/**
 * Native <details> disclosure list: keyboard accessible and fully readable without JavaScript,
 * so answers are present in the prerendered HTML for crawlers and answer engines.
 */
export function FaqList({ items, headingLevel: H = 'h3' }) {
  return (
    <div className="space-y-3">
      {items.map((faq) => (
        <details key={faq.id} id={`faq-${faq.id}`} className="group scroll-mt-28 rounded-[1.5rem] border border-white bg-white/65 px-6 shadow-[0_16px_36px_-28px_rgb(16_27_42/0.35)] transition-colors open:bg-white/90">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <H className="font-display text-[1.25rem] leading-snug text-navy sm:text-[1.375rem]">{faq.question}</H>
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-ivory transition-transform duration-300 group-open:rotate-180">
              <ChevronDown size={14} />
            </span>
          </summary>
          <div className="max-w-3xl pb-7 pr-10 text-[1rem] leading-relaxed text-slate">
            {faq.answer.map((p, i) => (
              <p key={i} className={i ? 'mt-4' : ''}>
                {p}
              </p>
            ))}
            {faq.source && <p className="mt-4 text-[0.8125rem] text-slate/90">Source: {faq.source}</p>}
          </div>
        </details>
      ))}
    </div>
  );
}
