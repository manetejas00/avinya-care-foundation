'use client';

import * as React from 'react';
import {
  adminLogin,
  adminLogout,
  adminVerify,
  clearAdminToken,
  getAdminToken,
  setAdminToken,
  type AdminUser,
} from '@/lib/admin';

type Status = 'checking' | 'anonymous' | 'authenticated';

interface AdminContextValue {
  status: Status;
  user: AdminUser | null;
  token: string;
  login: (email: string, password: string, remember: boolean) => Promise<AdminUser>;
  establishSession: (token: string, user: AdminUser, remember: boolean) => void;
  refreshUser: (user: AdminUser) => void;
  logout: () => Promise<void>;
}

const AdminContext = React.createContext<AdminContextValue | null>(null);

export function useAdmin(): AdminContextValue {
  const context = React.useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used inside AdminProvider');
  return context;
}

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = React.useState<Status>('checking');
  const [user, setUser] = React.useState<AdminUser | null>(null);
  const [token, setToken] = React.useState('');

  React.useEffect(() => {
    let cancelled = false;
    const saved = getAdminToken();
    if (!saved) {
      setStatus('anonymous');
      return;
    }

    const attempt = async (retry: number) => {
      try {
        const verified = await adminVerify(saved);
        if (cancelled) return;
        if (verified) {
          setToken(saved);
          setUser(verified);
          setStatus('authenticated');
        } else {
          clearAdminToken();
          setStatus('anonymous');
        }
      } catch {
        if (cancelled) return;
        // Transient failures (rate limiting, network) must not destroy the session.
        if (retry < 2) {
          window.setTimeout(() => {
            if (!cancelled) attempt(retry + 1);
          }, 900 * (retry + 1));
        } else {
          setStatus('anonymous');
        }
      }
    };
    attempt(0);

    return () => {
      cancelled = true;
    };
  }, []);

  const establishSession = React.useCallback((nextToken: string, nextUser: AdminUser, remember: boolean) => {
    setAdminToken(nextToken, remember);
    setToken(nextToken);
    setUser(nextUser);
    setStatus('authenticated');
  }, []);

  const login = React.useCallback(
    async (email: string, password: string, remember: boolean) => {
      const result = await adminLogin(email, password);
      establishSession(result.token, result.user, remember);
      return result.user;
    },
    [establishSession],
  );

  const refreshUser = React.useCallback((nextUser: AdminUser) => setUser(nextUser), []);

  const logout = React.useCallback(async () => {
    const current = getAdminToken() || token;
    if (current) await adminLogout(current);
    clearAdminToken();
    setToken('');
    setUser(null);
    setStatus('anonymous');
  }, [token]);

  const value = React.useMemo(
    () => ({ status, user, token, login, establishSession, refreshUser, logout }),
    [status, user, token, login, establishSession, refreshUser, logout],
  );

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}
