'use client';

import * as React from 'react';
import { useAdmin } from '@/components/admin/AdminProvider';
import { ApiError } from '@/lib/http';
import { fetchAdminData, type AdminOverview } from '@/lib/admin';

export function useAdminData() {
  const { token, logout } = useAdmin();
  const [overview, setOverview] = React.useState<AdminOverview | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const reload = React.useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAdminData(token);
      setOverview(data);
    } catch (cause) {
      if (cause instanceof ApiError && cause.status === 401) {
        await logout();
        return;
      }
      setError(cause instanceof Error ? cause.message : 'Unable to load admin data.');
    } finally {
      setLoading(false);
    }
  }, [token, logout]);

  React.useEffect(() => {
    if (!token) return;
    reload();
  }, [token, reload]);

  return { overview, loading, error, reload, token };
}
