'use client';

import * as React from 'react';
import Link from 'next/link';
import { CalendarDays, Download, RefreshCw, Users } from 'lucide-react';
import { AdminSectionTitle } from '@/components/admin/AdminShell';
import {
  AdminEmpty,
  AdminError,
  AdminPanel,
  AdminTable,
  DetailRow,
  ExportCsvButton,
  Pagination,
  SearchField,
  SortableTh,
  StatusPill,
  Td,
  Th,
  useSortedRows,
} from '@/components/admin/AdminUi';
import { useAdminData } from '@/components/admin/useAdminData';
import { formatAdminDate, type AdminSubmission } from '@/lib/admin';
import { HEALTH_CAMPS } from '@/content/camps';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { CampManager } from '@/components/admin/CampManager';

interface CampRegistrationRow {
  id: string;
  camp: string;
  campId: string;
  name: string;
  phone: string;
  email: string;
  source: string;
  registrationStatus: string;
  attendanceStatus: string;
  reference: string;
  createdAt: string;
  raw: AdminSubmission;
}

function textOf(raw: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const value = raw[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '';
}

function shortReference(reference: string): string {
  return reference.length > 20 ? `${reference.slice(0, 10)}…${reference.slice(-5)}` : reference;
}

function toRow(item: AdminSubmission): CampRegistrationRow {
  const raw = item.raw || {};
  const camp = textOf(raw, ['camp_title', 'campTitle', 'camp', 'camp_name', 'campName']) || item.interest || 'Health camp';
  const campId = textOf(raw, ['camp_id', 'campId', 'camp_slug', 'campSlug']) || (camp.toLowerCase().includes('mega') ? 'mega-health-2026-11-29' : '');
  const attendance = textOf(raw, ['attendance_status', 'attendanceStatus', 'attended']) || 'Not marked';
  const registrationStatus = textOf(raw, ['registration_status', 'registrationStatus', 'status']) || (item.paymentStatus && item.paymentStatus !== 'N/A' ? item.paymentStatus : 'Registered');
  return {
    id: item.id,
    camp,
    campId,
    name: item.name || '—',
    phone: item.phone || '—',
    email: item.email || '',
    source: textOf(raw, ['source', 'registration_source', 'registrationSource']) || (item.formType === 'preregistration' ? 'Google Form / pre-registration' : 'Website form'),
    registrationStatus,
    attendanceStatus: attendance,
    reference: textOf(raw, ['reference', 'registration_reference', 'camp_reference']) || item.id,
    createdAt: item.createdAt,
    raw: item,
  };
}

export default function AdminCampsPage() {
  const { overview, loading, error, reload } = useAdminData();
  const [search, setSearch] = React.useState('');
  const [campFilter, setCampFilter] = React.useState('all');
  const [statusFilter, setStatusFilter] = React.useState('all');
  const [attendanceFilter, setAttendanceFilter] = React.useState('all');
  const [selected, setSelected] = React.useState<CampRegistrationRow | null>(null);
  const [page, setPage] = React.useState(1);
  const PAGE_SIZE = 20;

  const allRows = React.useMemo(() => {
    const items = overview?.data.formSubmissions ?? [];
    return items
      .filter((item) => ['camp_registration', 'preregistration'].includes(String(item.formType || '').toLowerCase()))
      .map(toRow);
  }, [overview]);

  const campOptions = React.useMemo(() => {
    const names = new Set<string>();
    HEALTH_CAMPS.forEach((camp) => names.add(camp.title));
    allRows.forEach((row) => { if (row.camp) names.add(row.camp); });
    return Array.from(names).sort();
  }, [allRows]);

  const statuses = React.useMemo(() => Array.from(new Set(allRows.map((row) => row.registrationStatus))).sort(), [allRows]);
  const attendanceOptions = React.useMemo(() => Array.from(new Set(allRows.map((row) => row.attendanceStatus))).sort(), [allRows]);

  const filtered = React.useMemo(() => {
    const query = search.trim().toLowerCase();
    return allRows.filter((row) => {
      if (campFilter !== 'all' && row.camp !== campFilter && row.campId !== campFilter) return false;
      if (statusFilter !== 'all' && row.registrationStatus !== statusFilter) return false;
      if (attendanceFilter !== 'all' && row.attendanceStatus !== attendanceFilter) return false;
      if (!query) return true;
      return [row.id, row.reference, row.camp, row.name, row.phone, row.email, row.source].join(' ').toLowerCase().includes(query);
    });
  }, [allRows, search, campFilter, statusFilter, attendanceFilter]);

  const { sorted, sort, toggleSort, setSort } = useSortedRows(
    filtered,
    {
      reference: (row) => row.reference,
      camp: (row) => row.camp,
      name: (row) => row.name,
      phone: (row) => row.phone,
      status: (row) => row.registrationStatus,
      attendance: (row) => row.attendanceStatus,
      created: (row) => (row.createdAt ? new Date(row.createdAt).getTime() : 0),
    },
    { key: 'created', dir: 'desc' },
  );
  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  React.useEffect(() => { setPage(1); }, [search, campFilter, statusFilter, attendanceFilter]);
  React.useEffect(() => { if (page > pageCount) setPage(pageCount); }, [page, pageCount]);
  const pageRows = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (error) return <AdminError message={error} onRetry={reload} />;

  const total = allRows.length;
  const upcomingCamps = HEALTH_CAMPS.length;

  return (
    <div className="space-y-5">
      <AdminSectionTitle
        title="Our Health Camps"
        description="Camp registrations collected through the website and Google Form sync. Filter participants by camp, status or attendance. Camp details and Google Form links are managed in the camps page."
        actions={
          <>
            <ExportCsvButton
              rows={sorted}
              filename="camp-registrations.csv"
              disabled={loading}
              columns={[
                { label: 'Reference', value: (row) => row.reference },
                { label: 'Camp', value: (row) => row.camp },
                { label: 'Camp ID', value: (row) => row.campId },
                { label: 'Participant', value: (row) => row.name },
                { label: 'Phone', value: (row) => row.phone },
                { label: 'Email', value: (row) => row.email },
                { label: 'Source', value: (row) => row.source },
                { label: 'Registration status', value: (row) => row.registrationStatus },
                { label: 'Attendance', value: (row) => row.attendanceStatus },
                { label: 'Registered on', value: (row) => formatAdminDate(row.createdAt) },
              ]}
            />
            <Button type="button" variant="outline" size="sm" onClick={reload} disabled={loading}>
              <RefreshCw className="h-4 w-4" aria-hidden="true" /> Refresh
            </Button>
            <Button asChild type="button" variant="primary" size="sm">
              <Link href="/camps">
                <CalendarDays className="h-4 w-4" aria-hidden="true" /> View camps page
              </Link>
            </Button>
          </>
        }
      />

      <CampManager onChanged={reload} />

      <div className="grid gap-4 sm:grid-cols-3">
        <AdminPanel className="!p-4">
          <p className="text-[0.78rem] font-semibold text-muted">Camp registrations loaded</p>
          <p className="mt-1 flex items-center gap-2 text-[1.5rem] font-extrabold leading-none text-navy-900">
            <Users className="h-5 w-5 text-orange-500" aria-hidden="true" /> {total}
          </p>
        </AdminPanel>
        <AdminPanel className="!p-4">
          <p className="text-[0.78rem] font-semibold text-muted">Camps in registry</p>
          <p className="mt-1 text-[1.5rem] font-extrabold leading-none text-navy-900">{upcomingCamps}</p>
        </AdminPanel>
        <AdminPanel className="!p-4">
          <p className="text-[0.78rem] font-semibold text-muted">Matching current filters</p>
          <p className="mt-1 text-[1.5rem] font-extrabold leading-none text-navy-900">{sorted.length}</p>
        </AdminPanel>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SearchField value={search} onChange={setSearch} placeholder="Search participant, phone, reference or camp…" />
        <label htmlFor="camp-filter" className="sr-only">Filter by camp</label>
        <select id="camp-filter" value={campFilter} onChange={(event) => setCampFilter(event.target.value)} className="field-input h-11 w-auto rounded-[10px]">
          <option value="all">All camps ({total})</option>
          {HEALTH_CAMPS.map((camp) => (
            <option key={camp.id} value={camp.title}>{camp.title}</option>
          ))}
          {campOptions.filter((name) => !HEALTH_CAMPS.some((camp) => camp.title === name)).map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
        <label htmlFor="camp-status-filter" className="sr-only">Filter by registration status</label>
        <select id="camp-status-filter" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="field-input h-11 w-auto rounded-[10px]">
          <option value="all">All registration statuses</option>
          {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <label htmlFor="camp-attendance-filter" className="sr-only">Filter by attendance</label>
        <select id="camp-attendance-filter" value={attendanceFilter} onChange={(event) => setAttendanceFilter(event.target.value)} className="field-input h-11 w-auto rounded-[10px]">
          <option value="all">All attendance</option>
          {attendanceOptions.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>

      {loading && allRows.length === 0 ? (
        <div className="h-48 animate-pulse rounded-card bg-paper-200" aria-label="Loading camp registrations" />
      ) : sorted.length === 0 ? (
        <AdminEmpty
          title={allRows.length === 0 ? 'No camp registrations yet' : 'No registrations match these filters'}
          description={
            allRows.length === 0
              ? 'Registrations submitted through the camp Google Form or website pre-registration will appear here once synced.'
              : 'Try clearing the search or choosing a different camp, status or attendance filter.'
          }
        />
      ) : (
        <>
          <div className="space-y-3 md:hidden">
            <div className="flex flex-wrap items-end gap-2">
              <label htmlFor="camp-mobile-sort" className="flex min-w-0 flex-1 flex-col gap-1 text-xs font-semibold text-muted">
                Sort registrations
                <select
                  id="camp-mobile-sort"
                  value={sort?.key ?? 'created'}
                  onChange={(event) => setSort({
                    key: event.target.value,
                    dir: event.target.value === 'created' ? 'desc' : 'asc',
                  })}
                  className="field-input h-11 w-full rounded-[10px]"
                >
                  <option value="created">Registered</option>
                  <option value="reference">Reference</option>
                  <option value="camp">Camp</option>
                  <option value="name">Participant</option>
                  <option value="phone">Phone</option>
                  <option value="status">Registration status</option>
                  <option value="attendance">Attendance</option>
                </select>
              </label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="min-h-11"
                onClick={() => toggleSort(sort?.key ?? 'created')}
                aria-label={`Sort ${sort?.dir === 'asc' ? 'descending' : 'ascending'}`}
              >
                {sort?.dir === 'asc' ? 'Ascending' : 'Descending'}
              </Button>
            </div>
            <div className="space-y-3">
              {pageRows.map((row) => (
                <article key={row.id} className="min-w-0 rounded-card border border-line bg-white p-4 shadow-soft">
                  <p className="text-xs font-bold text-muted">Reference</p>
                  <p className="mt-1 min-w-0 truncate font-mono text-[0.82rem] text-navy-900" title={row.reference}>
                    <span aria-hidden="true">{shortReference(row.reference)}</span>
                    <span className="sr-only">{row.reference}</span>
                  </p>
                  <dl className="mt-4 grid min-w-0 gap-3 text-sm">
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold text-muted">Camp</dt>
                      <dd className="mt-0.5 break-words text-navy-900">{row.camp}</dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold text-muted">Participant</dt>
                      <dd className="mt-0.5 break-words font-semibold text-navy-900">{row.name}</dd>
                      {row.email ? <dd className="break-all text-muted">{row.email}</dd> : null}
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-muted">Phone</dt>
                      <dd className="mt-0.5 break-all text-navy-900">{row.phone}</dd>
                    </div>
                    <div>
                      <dt className="mb-1 text-xs font-semibold text-muted">Registration status</dt>
                      <dd><StatusPill status={row.registrationStatus} /></dd>
                    </div>
                    <div>
                      <dt className="mb-1 text-xs font-semibold text-muted">Attendance</dt>
                      <dd><StatusPill status={row.attendanceStatus} /></dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-muted">Registered</dt>
                      <dd className="mt-0.5 text-navy-900">{formatAdminDate(row.createdAt)}</dd>
                    </div>
                  </dl>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="mt-4 min-h-11"
                    onClick={() => setSelected(row)}
                    aria-label={`View registration ${row.reference}`}
                  >
                    View full registration
                  </Button>
                </article>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
            <AdminTable caption="Health camp registrations">
              <thead>
                <tr>
                  <SortableTh label="Reference" sortKey="reference" sort={sort} onSort={toggleSort} />
                  <SortableTh label="Camp" sortKey="camp" sort={sort} onSort={toggleSort} />
                  <SortableTh label="Participant" sortKey="name" sort={sort} onSort={toggleSort} />
                  <SortableTh label="Phone" sortKey="phone" sort={sort} onSort={toggleSort} />
                  <SortableTh label="Registration status" sortKey="status" sort={sort} onSort={toggleSort} />
                  <SortableTh label="Attendance" sortKey="attendance" sort={sort} onSort={toggleSort} />
                  <SortableTh label="Registered" sortKey="created" sort={sort} onSort={toggleSort} />
                  <Th><span className="sr-only">Actions</span></Th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((row) => (
                  <tr key={row.id}>
                    <Td className="w-36 max-w-36 text-navy-900">
                      <span className="block max-w-28 truncate font-mono text-[0.78rem]" title={row.reference}>
                        {row.reference}
                      </span>
                    </Td>
                    <Td className="max-w-[14rem] text-muted">{row.camp}</Td>
                    <Td>
                      <span className="block font-semibold text-navy-900">{row.name}</span>
                      {row.email ? <span className="block break-all text-[0.78rem] text-muted">{row.email}</span> : null}
                    </Td>
                    <Td className="whitespace-nowrap text-muted">{row.phone}</Td>
                    <Td><StatusPill status={row.registrationStatus} /></Td>
                    <Td><StatusPill status={row.attendanceStatus} /></Td>
                    <Td className="whitespace-nowrap text-muted">{formatAdminDate(row.createdAt)}</Td>
                    <Td>
                      <Button type="button" variant="outline" size="sm" onClick={() => setSelected(row)} aria-label={`View registration ${row.reference}`}>
                        View
                      </Button>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </AdminTable>
          </div>
          <Pagination page={page} pageCount={pageCount} total={sorted.length} pageSize={PAGE_SIZE} onPageChange={setPage} />
        </>
      )}

      <Dialog open={Boolean(selected)} onOpenChange={(open) => (!open ? setSelected(null) : undefined)}>
        {selected ? (
          <DialogContent className="max-w-2xl">
            <div className="border-b border-line/80 bg-paper-50 px-6 pb-5 pt-6">
              <DialogHeader>
                <DialogTitle className="break-all">Camp registration {selected.reference}</DialogTitle>
                <DialogDescription>{selected.camp} · Registered {formatAdminDate(selected.createdAt)}</DialogDescription>
              </DialogHeader>
            </div>
            <div className="overflow-y-auto px-6 py-5">
              <dl className="text-sm">
                <DetailRow label="Camp">{selected.camp}</DetailRow>
                <DetailRow label="Participant">{selected.name}</DetailRow>
                <DetailRow label="Phone">{selected.phone}</DetailRow>
                <DetailRow label="Email">{selected.email || '—'}</DetailRow>
                <DetailRow label="Source">{selected.source}</DetailRow>
                <DetailRow label="Registration status"><StatusPill status={selected.registrationStatus} /></DetailRow>
                <DetailRow label="Attendance"><StatusPill status={selected.attendanceStatus} /></DetailRow>
                <DetailRow label="Submission reference"><span className="break-all">{selected.id}</span></DetailRow>
              </dl>
              <p className="mt-4 rounded-xl border border-line bg-paper-50 p-4 text-[0.82rem] text-muted">
                Attendance and confirmation updates are managed through the existing camp registration workflow. Google Form
                responses sync into this list with the camp identifier.
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/admin/submissions?type=camp_registration`}>Open in submissions</Link>
                </Button>
                <Button type="button" variant="primary" size="sm" onClick={() => setSelected(null)}>Close</Button>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </div>
  );
}
