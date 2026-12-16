import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api, setCsrfToken } from './api.js';

export const ME_KEY = ['me'];

/** True after an authenticated session is rejected, so the login page can explain why. */
export const sessionState = { expired: false };

async function fetchMe() {
  const data = await api('/auth/session');
  setCsrfToken(data.user ? data.csrfToken : null);
  return data.user;
}

export const useMe = () => useQuery({ queryKey: ME_KEY, queryFn: fetchMe, staleTime: 5 * 60_000, retry: 1 });

export function useLogin() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (credentials) => api('/auth/login', { method: 'POST', body: credentials }),
    onSuccess: (data) => {
      sessionState.expired = false;
      setCsrfToken(data.csrfToken);
      qc.setQueryData(ME_KEY, data.user);
    },
  });
}

export function useLogout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => api('/auth/logout', { method: 'POST' }),
    onSettled: () => {
      setCsrfToken(null);
      qc.clear();
      qc.setQueryData(ME_KEY, null);
    },
  });
}
