import { Link } from 'react-router';
import { SHOW_PREVIEW, SITE_ENV } from '../lib/siteEnv.js';

/** Visible on development and staging builds only. */
export function PreviewBanner() {
  if (!SHOW_PREVIEW) return null;
  return (
    <div className="bg-navy-950 text-[0.75rem] text-ivory/85" role="note" aria-label="Preview build notice">
      <div className="page-container flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2">
        <p>
          <span className="mr-2 font-semibold uppercase tracking-[0.14em] text-gold">{SITE_ENV} preview</span>
          Not for publication. Working name, placeholders and demo content are marked and await client verification.
        </p>
        <Link to="/preview/verification/" className="underline decoration-ivory/40 underline-offset-4 hover:decoration-ivory">
          Verification checklist
        </Link>
      </div>
    </div>
  );
}
