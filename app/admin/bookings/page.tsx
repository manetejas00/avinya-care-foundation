'use client';

import * as React from 'react';
import { Eye, RefreshCw } from 'lucide-react';
import { AdminSectionTitle } from '@/components/admin/AdminShell';
import {
  AdminEmpty,
  AdminError,
  AdminTable,
  DetailRow,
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
import { useAdmin } from '@/components/admin/AdminProvider';
import { adminDataAction, DIAGNOSTIC_BOOKING_STATUSES, formatAdminDate, type AdminDiagnosticBooking } from '@/lib/admin';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select } from '@/components/ui/field';
import { formatCurrency } from '@/lib/format';
import { toast } from 'sonner';

export default function AdminBookingsPage() {
  const { overview, loading, error, reload, token } = useAdminData();
  const { user } = useAdmin();
  const [search, setSearch] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('all');
  const [selected, setSelected] = React.useState<AdminDiagnosticBooking | null>(null);
  const [updating, setUpdating] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const PAGE_SIZE = 20;

  const canManage = ['admin', 'manager'].includes(String(user?.role || '').toLowerCase());
  const bookings = overview?.data.diagnosticBookings ?? [];

  const statusCounts = React.useMemo(() => {
    const counts: Record<string, number> = { all: bookings.length };
    bookings.forEach((booking) => {
      counts[booking.status] = (counts[booking.status] ?? 0) + 1;
    });
    return counts;
  }, [bookings]);

  const filtered = React.useMemo(() => {
    const query = search.trim().toLowerCase();
    return bookings.filter((booking) => {
      if (statusFilter !== 'all' && booking.status !== statusFilter) return false;
      if (!query) return true;
      return [
        booking.id,
        booking.testName,
        booking.patientName,
        booking.patientEmail,
        booking.patientPhone,
        booking.city,
        booking.pincode,
      ]
        .join(' ')
        .toLowerCase()
        .includes(query);
    });
  }, [bookings, search, statusFilter]);

  const { sorted, sort, toggleSort } = useSortedRows(
    filtered,
    {
      id: (b) => b.id,
      patient: (b) => b.patientName || '',
      test: (b) => b.testName || '',
      date: (b) => b.date || '',
      price: (b) => Number(b.price) || 0,
      status: (b) => b.status || '',
    },
    { key: 'date', dir: 'desc' },
  );
  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  React.useEffect(() => { setPage(1); }, [search, statusFilter]);
  React.useEffect(() => { if (page > pageCount) setPage(pageCount); }, [page, pageCount]);
  const pageRows = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const updateStatus = async (booking: AdminDiagnosticBooking, status: string) => {
    if (!token || status === booking.status) return;
    setUpdating(true);
    try {
      await adminDataAction(token, 'update_status', { type: 'diagnostic', id: booking.id, status });
      toast.success(`Booking ${booking.id} marked ${status}.`);
      setSelected((current) => (current && current.id === booking.id ? { ...current, status } : current));
      await reload();
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : 'Unable to update booking status.');
    } finally {
      setUpdating(false);
    }
  };

  if (error) return <AdminError message={error} onRetry={reload} />;

  return (
    <div className="space-y-5">
      <AdminSectionTitle
        title="Diagnostic bookings"
        description="Test booking requests submitted from the diagnostics page. Confirm the provider, slot and final charges before a patient attends."
        actions={
          <>
            <ExportCsvButton
              rows={sorted}
              filename="diagnostic-bookings.csv"
              disabled={loading}
              columns={[
                { label: 'Booking ID', value: (b) => b.id },
                { label: 'Patient', value: (b) => b.patientName || '' },
                { label: 'Phone', value: (b) => b.patientPhone || '' },
                { label: 'Email', value: (b) => b.patientEmail || '' },
                { label: 'Test', value: (b) => b.testName || '' },
                { label: 'Date', value: (b) => b.date || '' },
                { label: 'Slot', value: (b) => b.timeSlot || '' },
                { label: 'Collection', value: (b) => b.collectionMethod || '' },
                { label: 'City', value: (b) => b.city || '' },
                { label: 'Price', value: (b) => b.price },
                { label: 'Status', value: (b) => b.status || '' },
                { label: 'Received', value: (b) => formatAdminDate(b.createdAt) },
              ]}
            />
            <Button type="button" variant="outline" size="sm" onClick={reload} disabled={loading}>
              <RefreshCw className="h-4 w-4" aria-hidden="true" /> Refresh
            </Button>
          </>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <SearchField value={search} onChange={setSearch} placeholder="Search booking, patient, test or city…" />
        <PillTabs
          label="Filter bookings by status"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { id: 'all', label: 'All', count: statusCounts.all },
            ...DIAGNOSTIC_BOOKING_STATUSES.map((status) => ({
              id: status,
              label: status.charAt(0).toUpperCase() + status.slice(1),
              count: statusCounts[status] ?? 0,
            })),
          ]}
        />
      </div>

      {loading && bookings.length === 0 ? (
        <div className="h-48 animate-pulse rounded-card bg-paper-200" aria-label="Loading bookings" />
      ) : filtered.length === 0 ? (
        <AdminEmpty
          title={bookings.length === 0 ? 'No diagnostic bookings yet' : 'No bookings match your filters'}
          description={
            bookings.length === 0
              ? 'Booking requests submitted from the diagnostic tests page will appear here.'
              : 'Try clearing the search or choosing a different status.'
          }
        />
      ) : (
        <AdminTable caption="Diagnostic bookings">
          <thead>
            <tr>
              <SortableTh label="Booking" sortKey="id" sort={sort} onSort={toggleSort} />
              <SortableTh label="Patient" sortKey="patient" sort={sort} onSort={toggleSort} />
              <SortableTh label="Test" sortKey="test" sort={sort} onSort={toggleSort} />
              <SortableTh label="Date & slot" sortKey="date" sort={sort} onSort={toggleSort} />
              <Th>Collection</Th>
              <SortableTh label="Price" sortKey="price" sort={sort} onSort={toggleSort} />
              <SortableTh label="Status" sortKey="status" sort={sort} onSort={toggleSort} />
              <Th><span className="sr-only">Actions</span></Th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((booking) => (
              <tr key={booking.id}>
                <Td className="font-mono text-[0.8rem] text-navy-900">
                  {booking.id}
                  <span className="mt-1 block text-[0.72rem] text-muted">{formatAdminDate(booking.createdAt)}</span>
                </Td>
                <Td>
                  <span className="block font-semibold text-navy-900">{booking.patientName || '—'}</span>
                  <span className="block text-[0.78rem] text-muted">{booking.patientPhone}</span>
                  <span className="block break-all text-[0.78rem] text-muted">{booking.patientEmail}</span>
                </Td>
                <Td className="text-muted">{booking.testName || '—'}</Td>
                <Td className="whitespace-nowrap text-muted">
                  {booking.date || '—'}
                  <span className="block text-[0.78rem]">{booking.timeSlot}</span>
                </Td>
                <Td className="text-muted">
                  {booking.collectionMethod === 'home_collection' ? 'Home sample' : 'Centre visit'}
                  {booking.city ? <span className="block text-[0.78rem]">{booking.city}{booking.pincode ? ` · ${booking.pincode}` : ''}</span> : null}
                </Td>
                <Td className="whitespace-nowrap font-semibold text-navy-900">{formatCurrency(booking.price)}</Td>
                <Td><StatusPill status={booking.status} /></Td>
                <Td>
                  <Button type="button" variant="outline" size="sm" onClick={() => setSelected(booking)} aria-label={`View booking ${booking.id}`}>
                    <Eye className="h-4 w-4" aria-hidden="true" /> View
                  </Button>
                </Td>
              </tr>
            ))}
          </tbody>
        </AdminTable>
      )}
      {!loading && filtered.length > 0 ? (
        <Pagination page={page} pageCount={pageCount} total={sorted.length} pageSize={PAGE_SIZE} onPageChange={setPage} />
      ) : null}

      <Dialog open={Boolean(selected)} onOpenChange={(open) => (!open ? setSelected(null) : undefined)}>
        {selected ? (
          <DialogContent className="max-w-2xl">
            <div className="border-b border-line/80 bg-paper-50 px-6 pb-5 pt-6">
              <DialogHeader>
                <DialogTitle>Booking {selected.id}</DialogTitle>
                <DialogDescription>
                  Requested {formatAdminDate(selected.createdAt)} · {selected.testName}
                </DialogDescription>
              </DialogHeader>
            </div>
            <div className="overflow-y-auto px-6 py-5">
              <dl className="text-sm">
                <DetailRow label="Status"><StatusPill status={selected.status} /></DetailRow>
                <DetailRow label="Test">{selected.testName} ({selected.testId})</DetailRow>
                <DetailRow label="Price">{formatCurrency(selected.price)}</DetailRow>
                <DetailRow label="Patient">{selected.patientName}</DetailRow>
                <DetailRow label="Contact">{selected.patientPhone} · {selected.patientEmail}</DetailRow>
                <DetailRow label="Age / gender">{selected.patientAge || '—'} · {selected.patientGender || '—'}</DetailRow>
                <DetailRow label="Collection">
                  {selected.collectionMethod === 'home_collection' ? 'Home sample collection' : 'Diagnostic centre visit'}
                </DetailRow>
                <DetailRow label="Address">
                  {selected.homeAddress || '—'}
                  {selected.city || selected.pincode ? (
                    <span className="block text-muted">{selected.city} {selected.pincode}</span>
                  ) : null}
                </DetailRow>
                <DetailRow label="Date & slot">{selected.date} · {selected.timeSlot}</DetailRow>
                <DetailRow label="Confirmation email">
                  {selected.emailSent === null ? 'Unknown' : selected.emailSent ? 'Sent' : 'Not sent'}
                </DetailRow>
              </dl>

              {canManage ? (
                <div className="mt-5 rounded-xl border border-line bg-paper-50 p-4">
                  <label htmlFor="booking-status-update" className="field-label">
                    Update booking status
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <Select
                      id="booking-status-update"
                      value={selected.status}
                      disabled={updating}
                      onChange={(event) => updateStatus(selected, event.target.value)}
                      className="max-w-[14rem]"
                    >
                      {DIAGNOSTIC_BOOKING_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </option>
                      ))}
                    </Select>
                    {updating ? <span className="text-sm text-muted" role="status">Saving…</span> : null}
                  </div>
                  <p className="mt-2 text-[0.8rem] text-muted">
                    Status changes are recorded through the existing admin API. The team must still confirm the
                    provider, slot and final charges with the patient.
                  </p>
                </div>
              ) : (
                <p className="mt-4 text-[0.82rem] text-muted">
                  Only administrators and managers can change booking status.
                </p>
              )}

              <div className="mt-5 flex justify-end">
                <Button type="button" variant="primary" onClick={() => setSelected(null)}>
                  Close
                </Button>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </div>
  );
}
