import { Link } from 'react-router';
import { ArrowRight } from '../components/Icons.jsx';
import { JaliArch } from '../components/JaliArch.jsx';

export default function NotFoundPage() {
  return (
    <section className="ambient-light relative overflow-hidden">
      <JaliArch animate={false} className="pointer-events-none absolute -right-20 bottom-0 hidden h-[34rem] w-auto text-gold opacity-30 md:block" />
      <div className="page-container relative pt-36 pb-32 md:pt-48 md:pb-44">
        <p className="eyebrow eyebrow-rule">Page not found</p>
        <h1 className="mt-6 max-w-2xl text-h1 text-navy">We could not find that page.</h1>
        <p className="mt-6 max-w-xl text-lead text-slate">It may have moved, or the address may be mistyped.</p>
        <div className="mt-10 flex flex-wrap gap-6">
          <Link to="/" className="btn btn-primary">
            Go to the homepage <ArrowRight className="btn-icon" />
          </Link>
          <Link to="/faqs/" className="link-arrow self-center">
            Questions & answers <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
