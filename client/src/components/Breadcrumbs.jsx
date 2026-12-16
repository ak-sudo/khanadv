import { Link } from 'react-router';

/** @param {{ items: Array<[string, string]> }} props [label, path] pairs; the last is the current page. */
export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] text-slate">
        {items.map(([label, path], i) => {
          const last = i === items.length - 1;
          return (
            <li key={path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-charcoal">
                  {label}
                </span>
              ) : (
                <>
                  <Link to={path} className="underline decoration-stone-dark underline-offset-4 hover:text-navy hover:decoration-navy">
                    {label}
                  </Link>
                  <span aria-hidden="true" className="text-stone-dark">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
