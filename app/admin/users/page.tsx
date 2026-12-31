'use client';

import * as React from 'react';
import { RefreshCw } from 'lucide-react';
import { AdminSectionTitle } from '@/components/admin/AdminShell';
import {
  AdminEmpty,
  AdminError,
  AdminTable,
  ConfirmButton,
  SearchField,
  StatusPill,
  Td,
  Th,
} from '@/components/admin/AdminUi';
import { useAdminData } from '@/components/admin/useAdminData';
import { useAdmin } from '@/components/admin/AdminProvider';
import { adminDataAction, formatAdminDate } from '@/lib/admin';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function AdminUsersPage() {
  const { overview, loading, error, reload, token } = useAdminData();
  const { user } = useAdmin();
  const [search, setSearch] = React.useState('');
  const [roleFilter, setRoleFilter] = React.useState('all');

  const isAdmin = String(user?.role || '').toLowerCase() === 'admin';
  const users = overview?.data.usersCatalog ?? [];

  const roles = React.useMemo(() => {
    const set = new Set<string>();
    users.forEach((item) => set.add(item.role || 'user'));
    return Array.from(set).sort();
  }, [users]);

  const filtered = React.useMemo(() => {
    const query = search.trim().toLowerCase();
    return users.filter((item) => {
      if (roleFilter !== 'all' && (item.role || 'user') !== roleFilter) return false;
      if (!query) return true;
      return [item.name, item.email, item.phone, item.role, item.status, item.userId].join(' ').toLowerCase().includes(query);
    });
  }, [users, search, roleFilter]);

  const deactivate = async (userId: string, name: string) => {
    if (!token) return;
    try {
      await adminDataAction(token, 'delete_user', { id: userId });
      toast.success(`${name || userId} deactivated.`);
      await reload();
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : 'Unable to deactivate the user.');
    }
  };

  if (error) return <AdminError message={error} onRetry={reload} />;

  return (
    <div className="space-y-5">
      <AdminSectionTitle
        title="Users"
        description="Staff and patient accounts stored in the backend. Accounts are created through the backend workflows; deactivating a user prevents sign-in."
        actions={
          <Button type="button" variant="outline" size="sm" onClick={reload} disabled={loading}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" /> Refresh
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <SearchField value={search} onChange={setSearch} placeholder="Search name, email, role or ID…" />
        <label htmlFor="user-role-filter" className="sr-only">
          Filter by role
        </label>
        <select
          id="user-role-filter"
          value={roleFilter}
          onChange={(event) => setRoleFilter(event.target.value)}
          className="field-input h-11 w-auto rounded-[10px]"
        >
          <option value="all">All roles ({users.length})</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </div>

      {!isAdmin ? (
        <p className="text-[0.82rem] text-muted">Only administrators can deactivate user accounts.</p>
      ) : null}

      {loading && users.length === 0 ? (
        <div className="h-48 animate-pulse rounded-card bg-paper-200" aria-label="Loading users" />
      ) : filtered.length === 0 ? (
        <AdminEmpty title="No users match your filters" description="Try clearing the search or choosing another role." />
      ) : (
        <AdminTable caption="System users">
          <thead>
            <tr>
              <Th>User</Th>
              <Th>Role</Th>
              <Th>Status</Th>
              <Th>Last login</Th>
              <Th><span className="sr-only">Actions</span></Th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 200).map((item) => {
              const isSelf = Boolean(user?.userId && item.userId === user.userId);
              return (
                <tr key={item.userId || item.email}>
                  <Td>
                    <span className="block font-semibold text-forest-900">{item.name || '—'}</span>
                    <span className="block break-all text-[0.8rem] text-muted">{item.email}</span>
                    {item.phone ? <span className="block text-[0.78rem] text-muted">{item.phone}</span> : null}
                    <span className="block font-mono text-[0.7rem] text-muted">{item.userId}</span>
                  </Td>
                  <Td className="capitalize text-muted">{item.role}</Td>
                  <Td>
                    <StatusPill status={item.status || 'active'} />
                    {item.must_change_password ? (
                      <span className="mt-1 block text-[0.72rem] font-semibold text-orange-700">Temporary password</span>
                    ) : null}
                  </Td>
                  <Td className="whitespace-nowrap text-muted">{item.last_login ? formatAdminDate(item.last_login) : '—'}</Td>
                  <Td>
                    {isAdmin && item.status !== 'inactive' && !isSelf ? (
                      <ConfirmButton onConfirm={() => deactivate(item.userId || '', item.name || '')} confirmLabel="Confirm deactivate">
                        Deactivate
                      </ConfirmButton>
                    ) : (
                      <span className="text-muted">{isSelf ? 'Signed in' : '—'}</span>
                    )}
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </AdminTable>
      )}
    </div>
  );
}
