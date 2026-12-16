import { Reveal } from './Reveal.jsx';

/**
 * Editorial section opener: a numbered section mark, a display heading and optional intro.
 * @param {{ index?: string, eyebrow: string, title: React.ReactNode, intro?: React.ReactNode, id?: string, align?: 'split'|'stack', className?: string }} props
 */
export function SectionHeading({ index, eyebrow, title, intro, id, align = 'split', className = '' }) {
  return (
    <Reveal className={`grid gap-6 ${align === 'split' ? 'lg:grid-cols-12 lg:items-end' : ''} ${className}`}>
      <div className={align === 'split' ? 'lg:col-span-7' : ''}>
        <p className="eyebrow">
          {index && <span className="font-display text-[0.9375rem] normal-case tracking-normal">§ {index}</span>}
          <span className="eyebrow-rule">{eyebrow}</span>
        </p>
        <h2 id={id} className="mt-5 text-h2 text-navy [.on-dark_&]:text-ivory">
          {title}
        </h2>
      </div>
      {intro && (
        <div className={align === 'split' ? 'lg:col-span-5 lg:pb-2' : 'max-w-2xl'}>
          <p className="text-lead text-slate [.on-dark_&]:text-mist">{intro}</p>
        </div>
      )}
    </Reveal>
  );
}
