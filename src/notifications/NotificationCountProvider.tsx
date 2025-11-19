import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';

type Ctx = {
  count: number;
  loading: boolean;
  refresh: () => Promise<void>;
};

const C = createContext<Ctx>({ count: 0, loading: false, refresh: async () => {} });

type Props = {
  children: React.ReactNode;
};
export function NotificationCountProvider({ children }: Props) {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const appState = useRef<AppStateStatus>(AppState.currentState);

  const fetchCount = useCallback(async () => {
    try {
      setLoading(true);
      // TODO: replace with your real endpoint + auth header if needed
      const res = await fetch('https://api.yourapp.com/v1/notifications/unread-count', {
        headers: { 'Content-Type': 'application/json' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setCount(Number(data?.count ?? 0));
    } catch (e) {
      // console.log('notif count error', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCount(); }, [fetchCount]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (nextState) => {
      if (appState.current.match(/inactive|background/) && nextState === 'active') {
        fetchCount();
      }
      appState.current = nextState;
    });
    return () => sub.remove();
  }, [fetchCount]);

  return <C.Provider value={{ count, loading, refresh: fetchCount }}>{children}</C.Provider>;
}

export const useNotificationCount = () => useContext(C);
