import { Breadcrumbs } from './Breadcrumbs.jsx';
import { JaliArch } from './JaliArch.jsx';

/** Header for inner pages: breadcrumb trail, eyebrow, the page's single H1 and an optional lead. */
export function PageHeader({ crumbs, eyebrow, title, lead, children }) {
  return (
    <header className="ambient-light relative isolate overflow-hidden">
      <JaliArch animate={false} className="pointer-events-none absolute -right-10 top-16 -z-10 hidden h-[34rem] w-auto text-gold opacity-30 lg:block" />
      <div className="page-container relative pt-28 pb-14 md:pt-36 md:pb-20">
        <Breadcrumbs items={crumbs} />
        <div className="mt-12 max-w-4xl md:mt-16">
          {eyebrow && <p className="eyebrow eyebrow-rule">{eyebrow}</p>}
          <h1 className="mt-5 text-h1 text-navy">{title}</h1>
          {lead && <p className="mt-7 max-w-2xl text-lead text-slate">{lead}</p>}
          {children}
        </div>
      </div>
    </header>
  );
}
