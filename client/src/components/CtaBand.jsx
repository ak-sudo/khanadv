import { Link } from 'react-router';
import { ArrowRight } from './Icons.jsx';

export function CtaBand({ title = 'Discuss your matter with an advocate.', body, matter }) {
  const to = { pathname: '/', search: matter ? `?matter=${matter}` : '', hash: '#enquire' };
  return (
    <section aria-label="Make an enquiry" className="page-container pb-16 md:pb-24">
      <div className="on-dark ambient-dark flex flex-col gap-8 overflow-hidden rounded-[2rem] px-7 py-12 text-ivory shadow-float sm:px-12 md:flex-row md:items-end md:justify-between md:py-16">
        <div className="max-w-2xl">
          <p className="font-display text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)] leading-tight">{title}</p>
          {body && <p className="mt-4 text-mist">{body}</p>}
        </div>
        <Link to={to} className="btn btn-gold shrink-0 self-start md:self-auto">
          Request a consultation <ArrowRight className="btn-icon" />
        </Link>
      </div>
    </section>
  );
}
