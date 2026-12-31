'use client';

import * as React from 'react';
import { RefreshCw } from 'lucide-react';
import { AdminSectionTitle } from '@/components/admin/AdminShell';
import {
  AdminEmpty,
  AdminError,
  AdminTable,
  PillTabs,
  SearchField,
  StatusPill,
  Td,
  Th,
} from '@/components/admin/AdminUi';
import { useAdminData } from '@/components/admin/useAdminData';
import { formatAdminDate } from '@/lib/admin';
import { Button } from '@/components/ui/button';

export default function AdminLogsPage() {
  const { overview, loading, error, reload } = useAdminData();
  const [tab, setTab] = React.useState<'emails' | 'activity'>('emails');
  const [search, setSearch] = React.useState('');

  const emailLogs = overview?.data.emailLogs ?? [];
  const activityLogs = overview?.data.activityLogs ?? [];

  const filteredEmails = React.useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return emailLogs;
    return emailLogs.filter((log) =>
      [log.id, log.referenceId, log.type, log.recipientEmail, log.subject, log.status].join(' ').toLowerCase().includes(query),
    );
  }, [emailLogs, search]);

  const filteredActivity = React.useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return activityLogs;
    return activityLogs.filter((log) =>
      [log.id, log.action, log.actor, log.description].join(' ').toLowerCase().includes(query),
    );
  }, [activityLogs, search]);

  if (error) return <AdminError message={error} onRetry={reload} />;

  return (
    <div className="space-y-5">
      <AdminSectionTitle
        title="Email &amp; activity logs"
        description="Read-only audit records for confirmation emails and administrative activity."
        actions={
          <Button type="button" variant="outline" size="sm" onClick={reload} disabled={loading}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" /> Refresh
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <PillTabs
          label="Choose log type"
          value={tab}
          onChange={setTab}
          options={[
            { id: 'emails', label: 'Email logs', count: emailLogs.length },
            { id: 'activity', label: 'Activity logs', count: activityLogs.length },
          ]}
        />
        <SearchField value={search} onChange={setSearch} placeholder="Search logs…" />
      </div>

      {loading && emailLogs.length === 0 && activityLogs.length === 0 ? (
        <div className="h-48 animate-pulse rounded-card bg-paper-200" aria-label="Loading logs" />
      ) : tab === 'emails' ? (
        filteredEmails.length === 0 ? (
          <AdminEmpty title="No email logs found" description="SMTP delivery records will appear here." />
        ) : (
          <AdminTable caption="Email delivery logs">
            <thead>
              <tr>
                <Th>Reference</Th>
                <Th>Type</Th>
                <Th>Recipient</Th>
                <Th>Subject</Th>
                <Th>Status</Th>
                <Th>Created</Th>
              </tr>
            </thead>
            <tbody>
              {filteredEmails.slice(0, 200).map((log) => (
                <tr key={log.id}>
                  <Td className="font-mono text-[0.78rem] text-forest-900">{log.referenceId || log.id}</Td>
                  <Td className="text-muted">{log.type || '—'}</Td>
                  <Td className="text-muted">
                    {log.recipientEmail || '—'}
                    {log.recipientRole ? <span className="block text-[0.72rem]">{log.recipientRole}</span> : null}
                  </Td>
                  <Td className="max-w-[20rem] text-muted">{log.subject || '—'}</Td>
                  <Td>{log.status ? <StatusPill status={log.status} /> : '—'}</Td>
                  <Td className="whitespace-nowrap text-muted">{formatAdminDate(log.createdAt)}</Td>
                </tr>
              ))}
            </tbody>
          </AdminTable>
        )
      ) : filteredActivity.length === 0 ? (
        <AdminEmpty title="No activity logs found" description="Administrative actions are recorded here." />
      ) : (
        <AdminTable caption="Administrative activity logs">
          <thead>
            <tr>
              <Th>Action</Th>
              <Th>Actor</Th>
              <Th>Description</Th>
              <Th>Created</Th>
            </tr>
          </thead>
          <tbody>
            {filteredActivity.slice(0, 200).map((log) => (
              <tr key={log.id}>
                <Td className="font-semibold text-forest-900">{log.action || '—'}</Td>
                <Td className="text-muted">
                  {log.actorRole || '—'}
                  {log.actor ? <span className="block break-all text-[0.74rem]">{log.actor}</span> : null}
                </Td>
                <Td className="max-w-[28rem] text-muted">{log.description || '—'}</Td>
                <Td className="whitespace-nowrap text-muted">{formatAdminDate(log.createdAt)}</Td>
              </tr>
            ))}
          </tbody>
        </AdminTable>
      )}
    </div>
  );
}
