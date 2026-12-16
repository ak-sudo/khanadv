import { useQueryClient } from '@tanstack/react-query';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { API_BASE } from '../lib/siteEnv.js';
import { ME_KEY } from './auth.js';

export const LiveContext = createContext({ status: 'connecting', recentIds: new Set(), toasts: [], dismiss: () => {} });
export const useLive = () => useContext(LiveContext);

/**
 * Real-time notifications over Socket.IO, authenticated by the session cookie.
 * Socket events only trigger refetches: the API (MongoDB) remains the source of truth, so a
 * missed event never loses an enquiry. On reconnect, lists are refetched to catch up.
 */
export function useLiveEnquiries(enabled) {
  const qc = useQueryClient();
  const [status, setStatus] = useState(/** @type {'connecting'|'live'|'reconnecting'|'offline'} */ ('connecting'));
  const [toasts, setToasts] = useState([]);
  const [recentIds, setRecentIds] = useState(() => new Set());

  const refresh = useCallback(() => {
    qc.invalidateQueries({ queryKey: ['enquiries'] });
    qc.invalidateQueries({ queryKey: ['stats'] });
  }, [qc]);

  useEffect(() => {
    if (!enabled) return undefined;
    const socket = io(API_BASE || undefined, {
      path: '/socket.io',
      withCredentials: true,
      transports: ['websocket', 'polling'],
      reconnectionDelayMax: 15_000,
    });
    socket.on('connect', () => {
      setStatus('live');
      refresh();
    });
    socket.on('disconnect', () => setStatus('reconnecting'));
    socket.on('connect_error', (err) => {
      if (err.message === 'unauthorized') {
        setStatus('offline');
        qc.invalidateQueries({ queryKey: ME_KEY });
      } else {
        setStatus('reconnecting');
      }
    });
    socket.on('enquiry:new', (summary) => {
      setToasts((t) => [summary, ...t.filter((x) => x.id !== summary.id)].slice(0, 4));
      setRecentIds((s) => new Set(s).add(summary.id));
      refresh();
    });
    socket.on('enquiry:updated', (change) => {
      refresh();
      qc.invalidateQueries({ queryKey: ['enquiry', change.id] });
    });
    return () => {
      socket.removeAllListeners();
      socket.disconnect();
    };
  }, [enabled, qc, refresh]);

  // Show the number of unseen notifications in the tab title.
  useEffect(() => {
    const base = 'Enquiries · Staff';
    document.title = toasts.length ? `(${toasts.length}) ${base}` : base;
  }, [toasts.length]);

  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  return { status, toasts, dismiss, recentIds };
}
