import { NavLink, Outlet, useNavigate } from 'react-router';
import { Wordmark } from '../../components/Wordmark.jsx';
import { useLogout, useMe } from '../auth.js';
import { LiveContext, useLiveEnquiries } from '../live.js';
import { Toasts } from './Toasts.jsx';

const LIVE_TEXT = {
  connecting: 'Connecting…',
  live: 'Live updates on',
  reconnecting: 'Reconnecting…',
  offline: 'Live updates off: refresh to reconnect',
};

function LiveIndicator({ status }) {
  const on = status === 'live';
  return (
    <span className="inline-flex items-center gap-2 text-xs text-mist" role="status">
      <span aria-hidden="true" className={`relative flex h-2 w-2 ${on ? '' : 'opacity-60'}`}>
        {on && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60 motion-reduce:hidden" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${on ? 'bg-gold' : 'border border-mist'}`} />
      </span>
      {LIVE_TEXT[status]}
    </span>
  );
}

export function AdminShell() {
  const { data: me } = useMe();
  const logout = useLogout();
  const navigate = useNavigate();
  const live = useLiveEnquiries(!!me);

  const navCls = ({ isActive }) =>
    `relative py-2 text-sm transition-colors ${isActive ? 'text-ivory after:absolute after:inset-x-0 after:-bottom-[1.15rem] after:h-0.5 after:bg-gold' : 'text-mist hover:text-ivory'}`;

  return (
    <LiveContext.Provider value={live}>
      <div className="min-h-svh bg-ivory">
        <a href="#admin-main" className="sr-only z-50 bg-navy px-4 py-3 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <header className="on-dark sticky top-0 z-40 bg-navy text-ivory">
          <div className="mx-auto flex h-16 max-w-[90rem] items-center gap-6 px-4 sm:px-6 lg:px-10">
            <NavLink to="/admin" end aria-label="Enquiries dashboard" className="shrink-0">
              <Wordmark tone="light" className="scale-90 origin-left" />
            </NavLink>
            <nav aria-label="Dashboard" className="hidden items-center gap-7 md:flex">
              <NavLink to="/admin" end className={navCls}>
                Enquiries
              </NavLink>
              {me?.role === 'admin' && (
                <NavLink to="/admin/audit" className={navCls}>
                  Audit log
                </NavLink>
              )}
            </nav>
            <div className="ml-auto flex items-center gap-5">
              <span className="hidden lg:inline-flex">
                <LiveIndicator status={live.status} />
              </span>
              <span className="hidden text-right text-xs leading-tight sm:block">
                <span className="block text-ivory">{me?.name}</span>
                <span className="block capitalize text-mist">{me?.role}</span>
              </span>
              <button
                type="button"
                className="btn btn-outline min-h-10 px-4 text-sm"
                disabled={logout.isPending}
                onClick={() => logout.mutate(undefined, { onSettled: () => navigate('/admin/login', { replace: true }) })}
              >
                Sign out
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-ivory/10 px-4 py-2 md:hidden">
            <nav aria-label="Dashboard (mobile)" className="flex gap-5">
              <NavLink to="/admin" end className={({ isActive }) => `text-sm ${isActive ? 'text-ivory' : 'text-mist'}`}>
                Enquiries
              </NavLink>
              {me?.role === 'admin' && (
                <NavLink to="/admin/audit" className={({ isActive }) => `text-sm ${isActive ? 'text-ivory' : 'text-mist'}`}>
                  Audit log
                </NavLink>
              )}
            </nav>
            <LiveIndicator status={live.status} />
          </div>
        </header>
        <main id="admin-main" tabIndex={-1} className="mx-auto max-w-[90rem] px-4 py-8 outline-none sm:px-6 md:py-12 lg:px-10">
          <Outlet />
        </main>
        <Toasts toasts={live.toasts} dismiss={live.dismiss} />
      </div>
    </LiveContext.Provider>
  );
}
