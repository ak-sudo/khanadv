import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { ME_KEY, sessionState, useMe } from './auth.js';
import { AdminShell } from './components/AdminShell.jsx';
import { StateMessage } from './components/Pagination.jsx';
import AuditPage from './pages/AuditPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import EnquiryPage from './pages/EnquiryPage.jsx';
import LoginPage from './pages/LoginPage.jsx';

function createClient() {
  /** @type {QueryClient} */
  let client;
  // Any 401 means the session has expired or been revoked: drop back to the sign-in page.
  const onError = (err) => {
    if (err?.status === 401 && client.getQueryData(ME_KEY)) {
      sessionState.expired = true;
      client.setQueryData(ME_KEY, null);
    }
  };
  client = new QueryClient({
    queryCache: new QueryCache({ onError }),
    mutationCache: new MutationCache({ onError }),
    defaultOptions: {
      queries: {
        staleTime: 15_000,
        refetchOnWindowFocus: true,
        retry: (count, err) => (err?.status === 0 || err?.status >= 500) && count < 2,
      },
    },
  });
  return client;
}

function RequireAuth({ children }) {
  const { data: me, isPending, isError } = useMe();
  const location = useLocation();
  if (isPending) return <StateMessage title="Checking your session…" />;
  if (isError) return <StateMessage role="alert" title="The server could not be reached" body="Please check your connection and refresh the page." />;
  if (!me) return <Navigate to="/admin/login" replace state={{ from: location }} />;
  return children;
}

export default function AdminApp() {
  const [client] = useState(createClient);

  useEffect(() => {
    // Keep the staff area out of search engines even if a crawler executes JavaScript.
    const meta = document.querySelector('meta[name="robots"]') ?? Object.assign(document.createElement('meta'), { name: 'robots' });
    meta.setAttribute('content', 'noindex, nofollow');
    document.head.appendChild(meta);
  }, []);

  return (
    <QueryClientProvider client={client}>
      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route
          element={
            <RequireAuth>
              <AdminShell />
            </RequireAuth>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="enquiries/:id" element={<EnquiryPage />} />
          <Route path="audit" element={<AuditPage />} />
          <Route path="*" element={<StateMessage title="Page not found" />} />
        </Route>
      </Routes>
    </QueryClientProvider>
  );
}
