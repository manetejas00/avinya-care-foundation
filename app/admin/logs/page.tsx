'use client';

import * as React from 'react';
import { RefreshCw } from 'lucide-react';
import { AdminSectionTitle } from '@/components/admin/AdminShell';
import {
  AdminEmpty,
  AdminError,
  AdminTable,
  ExportCsvButton,
  Pagination,
  PillTabs,
  SearchField,
  SortableTh,
  StatusPill,
  Td,
  Th,
  useSortedRows,
} from '@/components/admin/AdminUi';
import { useAdminData } from '@/components/admin/useAdminData';
import { formatAdminDate } from '@/lib/admin';
import { Button } from '@/components/ui/button';

export default function AdminLogsPage() {
  const { overview, loading, error, reload } = useAdminData();
  const [tab, setTab] = React.useState<'emails' | 'activity'>('emails');
  const [search, setSearch] = React.useState('');
  const [page, setPage] = React.useState(1);
  const PAGE_SIZE = 25;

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

  const emailTable = useSortedRows(
    filteredEmails,
    {
      created: (log) => (log.createdAt ? new Date(log.createdAt).getTime() : 0),
      status: (log) => log.status || '',
      recipient: (log) => log.recipientEmail || '',
      type: (log) => log.type || '',
    },
    { key: 'created', dir: 'desc' },
  );
  const activityTable = useSortedRows(
    filteredActivity,
    {
      created: (log) => (log.createdAt ? new Date(log.createdAt).getTime() : 0),
      action: (log) => log.action || '',
      actor: (log) => log.actor || '',
    },
    { key: 'created', dir: 'desc' },
  );
  const activeRows = tab === 'emails' ? emailTable.sorted : activityTable.sorted;
  const activeSort = tab === 'emails' ? emailTable.sort : activityTable.sort;
  const activeToggle = tab === 'emails' ? emailTable.toggleSort : activityTable.toggleSort;
  const pageCount = Math.max(1, Math.ceil(activeRows.length / PAGE_SIZE));
  React.useEffect(() => { setPage(1); }, [tab, search]);
  React.useEffect(() => { if (page > pageCount) setPage(pageCount); }, [page, pageCount]);
  const emailRows = emailTable.sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const activityRows = activityTable.sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (error) return <AdminError message={error} onRetry={reload} />;

  return (
    <div className="space-y-5">
      <AdminSectionTitle
        title="Email &amp; activity logs"
        description="Read-only audit records for confirmation emails and administrative activity."
        actions={
          <>
            {tab === 'emails' ? (
              <ExportCsvButton
                rows={emailTable.sorted}
                filename="email-logs.csv"
                disabled={loading}
                columns={[
                  { label: 'Reference', value: (log) => log.referenceId || log.id },
                  { label: 'Type', value: (log) => log.type || '' },
                  { label: 'Recipient', value: (log) => log.recipientEmail || '' },
                  { label: 'Subject', value: (log) => log.subject || '' },
                  { label: 'Status', value: (log) => log.status || '' },
                  { label: 'Created', value: (log) => formatAdminDate(log.createdAt) },
                ]}
              />
            ) : (
              <ExportCsvButton
                rows={activityTable.sorted}
                filename="activity-logs.csv"
                disabled={loading}
                columns={[
                  { label: 'Action', value: (log) => log.action || '' },
                  { label: 'Actor', value: (log) => log.actor || '' },
                  { label: 'Role', value: (log) => log.actorRole || '' },
                  { label: 'Description', value: (log) => log.description || '' },
                  { label: 'Created', value: (log) => formatAdminDate(log.createdAt) },
                ]}
              />
            )}
            <Button type="button" variant="outline" size="sm" onClick={reload} disabled={loading}>
              <RefreshCw className="h-4 w-4" aria-hidden="true" /> Refresh
            </Button>
          </>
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
                <SortableTh label="Type" sortKey="type" sort={activeSort} onSort={activeToggle} />
                <SortableTh label="Recipient" sortKey="recipient" sort={activeSort} onSort={activeToggle} />
                <Th>Subject</Th>
                <SortableTh label="Status" sortKey="status" sort={activeSort} onSort={activeToggle} />
                <SortableTh label="Created" sortKey="created" sort={activeSort} onSort={activeToggle} />
              </tr>
            </thead>
            <tbody>
              {emailRows.map((log) => (
                <tr key={log.id}>
                  <Td className="max-w-36 break-all font-mono text-[0.78rem] text-navy-900">{log.referenceId || log.id}</Td>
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
              <SortableTh label="Action" sortKey="action" sort={activeSort} onSort={activeToggle} />
              <SortableTh label="Actor" sortKey="actor" sort={activeSort} onSort={activeToggle} />
              <Th>Description</Th>
              <SortableTh label="Created" sortKey="created" sort={activeSort} onSort={activeToggle} />
            </tr>
          </thead>
          <tbody>
            {activityRows.map((log) => (
              <tr key={log.id}>
                <Td className="font-semibold text-navy-900">{log.action || '—'}</Td>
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
      {!loading && activeRows.length > 0 ? (
        <Pagination page={page} pageCount={pageCount} total={activeRows.length} pageSize={PAGE_SIZE} onPageChange={setPage} />
      ) : null}
    </div>
  );
}
