import { lazy, Suspense } from 'react';
import { Outlet, Route, Routes } from 'react-router';
import { BarCouncilNotice } from './components/BarCouncilNotice.jsx';
import { PreviewBanner } from './components/PreviewBanner.jsx';
import { RouteEffects, RouteMeta } from './components/RouteEffects.jsx';
import { SiteFooter } from './components/SiteFooter.jsx';
import { SiteHeader } from './components/SiteHeader.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { notFoundMeta, publicRoutes } from './routes.jsx';

// The admin dashboard is a separate, lazily loaded chunk; public visitors never download it.
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));

function PublicLayout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 bg-navy px-4 py-3 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <PreviewBanner />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <SiteFooter />
      <RouteEffects />
      <BarCouncilNotice />
    </>
  );
}

function AdminFallback() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-ivory text-sm text-slate" role="status">
      Loading…
    </div>
  );
}

export function App() {
  return (
    <Routes>
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<AdminFallback />}>
            <AdminApp />
          </Suspense>
        }
      />
      <Route element={<PublicLayout />}>
        {publicRoutes.map((r) => (
          <Route key={r.path} path={r.path} element={<RouteMeta meta={r.meta}>{r.element}</RouteMeta>} />
        ))}
        <Route
          path="*"
          element={
            <RouteMeta meta={notFoundMeta}>
              <NotFoundPage />
            </RouteMeta>
          }
        />
      </Route>
    </Routes>
  );
}
