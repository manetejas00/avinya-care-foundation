'use client';

import * as React from 'react';
import { Eye, RefreshCw } from 'lucide-react';
import { AdminSectionTitle } from '@/components/admin/AdminShell';
import {
  AdminEmpty,
  AdminError,
  AdminTable,
  ConfirmButton,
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
import {
  adminDataAction,
  DONATION_PAYMENT_STATUSES,
  formatAdminDate,
  SUBMISSION_TYPES,
  submissionTypeLabel,
  type AdminSubmission,
} from '@/lib/admin';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { formatCurrency } from '@/lib/format';
import { toast } from 'sonner';

function summaryOf(item: AdminSubmission): string {
  if (item.formType === 'donation') {
    return `${formatCurrency(item.amount, { maximumFractionDigits: 0 })}${item.category || item.interest ? ` · ${item.category || item.interest}` : ''}`;
  }
  return item.interest || item.organization || item.message || '—';
}

export default function AdminSubmissionsPage() {
  const { overview, loading, error, reload, token } = useAdminData();
  const { user } = useAdmin();
  const [search, setSearch] = React.useState('');
  const [type, setType] = React.useState('all');
  const [selected, setSelected] = React.useState<AdminSubmission | null>(null);
  const [updating, setUpdating] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const PAGE_SIZE = 25;

  const role = String(user?.role || '').toLowerCase();
  const canDelete = ['admin', 'manager'].includes(role);
  const canVerifyDonations = role === 'admin';

  const submissions = overview?.data.formSubmissions ?? [];

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = (params.get('type') || '').toLowerCase();
    if (requested) setType(requested);
  }, []);

  const counts = React.useMemo(() => {
    const map: Record<string, number> = {};
    submissions.forEach((item) => {
      const key = (item.formType === 'volunteer') ? 'membership' : item.formType;
      map[key] = (map[key] ?? 0) + 1;
    });
    return map;
  }, [submissions]);

  const tabs = React.useMemo(() => {
    const options: { id: string; label: string; count: number }[] = [{ id: 'all', label: 'All submissions', count: submissions.length }];
    const seen = new Set<string>(['volunteer']);
    SUBMISSION_TYPES.forEach((item) => {
      if (item.id !== 'all' && (counts[item.id] ?? 0) > 0) {
        options.push({ id: item.id, label: item.label, count: counts[item.id] });
        seen.add(item.id);
      }
    });
    // Any form types not listed above still get a tab so nothing is hidden.
    Object.keys(counts).forEach((key) => {
      if (!seen.has(key) && key !== 'all') {
        options.push({ id: key, label: submissionTypeLabel(key), count: counts[key] });
      }
    });
    return options;
  }, [counts, submissions.length]);

  const filtered = React.useMemo(() => {
    const query = search.trim().toLowerCase();
    return submissions.filter((item) => {
      if (type !== 'all') {
        const same = item.formType === type;
        const memberVolunteer = type === 'membership' && (item.formType === 'membership' || item.formType === 'volunteer');
        if (!same && !memberVolunteer) return false;
      }
      if (!query) return true;
      return [item.id, item.name, item.email, item.phone, item.organization, item.message, item.interest, item.category, item.formType]
        .join(' ')
        .toLowerCase()
        .includes(query);
    });
  }, [submissions, search, type]);

  const { sorted, sort, toggleSort } = useSortedRows(
    filtered,
    {
      type: (item) => submissionTypeLabel(item.formType),
      id: (item) => item.id,
      name: (item) => item.name || '',
      contact: (item) => [item.email, item.phone].filter(Boolean).join(' '),
      status: (item) => (item.formType === 'donation' ? item.paymentStatus || 'PENDING' : item.deliveryStatus || ''),
      created: (item) => (item.createdAt ? new Date(item.createdAt).getTime() : 0),
    },
    { key: 'created', dir: 'desc' },
  );
  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  React.useEffect(() => { setPage(1); }, [search, type]);
  React.useEffect(() => { if (page > pageCount) setPage(pageCount); }, [page, pageCount]);
  const pageRows = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const deleteSubmission = async (item: AdminSubmission) => {
    if (!token) return;
    try {
      await adminDataAction(token, 'delete_record', { type: 'form', id: item.id });
      toast.success(`Submission ${item.id} deleted.`);
      setSelected(null);
      await reload();
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : 'Unable to delete the submission.');
    }
  };

  const setPaymentStatus = async (item: AdminSubmission, paymentStatus: string) => {
    if (!token || paymentStatus === item.paymentStatus) return;
    setUpdating(true);
    try {
      await adminDataAction(token, 'update_donation_payment_status', { id: item.id, paymentStatus });
      toast.success(`Donation ${item.id} marked ${paymentStatus}.`);
      setSelected((current) => (current && current.id === item.id ? { ...current, paymentStatus } : current));
      await reload();
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : 'Unable to update the payment status.');
    } finally {
      setUpdating(false);
    }
  };

  if (error) return <AdminError message={error} onRetry={reload} />;

  return (
    <div className="space-y-5">
      <AdminSectionTitle
        title="Form submissions"
        description="Contact enquiries, support requests, membership/volunteer registrations, donation records and other website forms."
        actions={
          <Button type="button" variant="outline" size="sm" onClick={reload} disabled={loading}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" /> Refresh
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchField value={search} onChange={setSearch} placeholder="Search name, email, phone, message…" />
        <ExportCsvButton
          rows={sorted}
          filename="form-submissions.csv"
          disabled={loading}
          columns={[
            { label: 'Reference', value: (item) => item.id },
            { label: 'Type', value: (item) => submissionTypeLabel(item.formType) },
            { label: 'Name', value: (item) => item.name || '' },
            { label: 'Email', value: (item) => item.email || '' },
            { label: 'Phone', value: (item) => item.phone || '' },
            { label: 'Category', value: (item) => item.category || item.interest || '' },
            { label: 'Amount', value: (item) => (item.formType === 'donation' ? item.amount : '') },
            { label: 'Payment status', value: (item) => (item.formType === 'donation' ? item.paymentStatus || 'PENDING' : '') },
            { label: 'Received', value: (item) => formatAdminDate(item.createdAt) },
          ]}
        />
      </div>
      <PillTabs
        label="Filter submissions by type"
        value={type}
        onChange={(value) => {
          setType(value);
        }}
        options={tabs}
      />

      {loading && submissions.length === 0 ? (
        <div className="h-48 animate-pulse rounded-card bg-paper-200" aria-label="Loading submissions" />
      ) : filtered.length === 0 ? (
        <AdminEmpty
          title={submissions.length === 0 ? 'No form submissions yet' : 'No submissions match your filters'}
          description={
            submissions.length === 0
              ? 'Enquiries submitted through the website forms will appear here.'
              : 'Try clearing the search or choosing a different submission type.'
          }
        />
      ) : (
        <>
          <AdminTable caption="Form submissions">
            <thead>
              <tr>
                <SortableTh label="Type" sortKey="type" sort={sort} onSort={toggleSort} />
                <SortableTh label="Reference" sortKey="id" sort={sort} onSort={toggleSort} />
                <SortableTh label="Name" sortKey="name" sort={sort} onSort={toggleSort} />
                <SortableTh label="Contact" sortKey="contact" sort={sort} onSort={toggleSort} />
                <Th>Summary</Th>
                <SortableTh label="Status" sortKey="status" sort={sort} onSort={toggleSort} />
                <SortableTh label="Received" sortKey="created" sort={sort} onSort={toggleSort} />
                <Th><span className="sr-only">Actions</span></Th>
              </tr>
            </thead>
            <tbody>
              {pageRows.map((item) => (
                <tr key={item.id}>
                  <Td><Badge tone={item.formType === 'donation' ? 'orange' : 'green'}>{submissionTypeLabel(item.formType)}</Badge></Td>
                  <Td className="w-36 max-w-36 text-navy-900">
                    <span className="block max-w-28 truncate font-mono text-[0.78rem]" title={item.id}>{item.id}</span>
                  </Td>
                  <Td className="font-semibold text-navy-900">{item.name || '—'}</Td>
                  <Td className="text-muted">
                    {item.email ? <span className="block break-all">{item.email}</span> : null}
                    {item.phone ? <span className="block">{item.phone}</span> : null}
                    {!item.email && !item.phone ? '—' : null}
                  </Td>
                  <Td className="max-w-[16rem] truncate text-muted" title={summaryOf(item)}>{summaryOf(item)}</Td>
                  <Td>
                    {item.formType === 'donation' ? (
                      <StatusPill status={item.paymentStatus || 'PENDING'} />
                    ) : item.deliveryStatus ? (
                      <StatusPill status={item.deliveryStatus} />
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </Td>
                  <Td className="whitespace-nowrap text-muted">{formatAdminDate(item.createdAt)}</Td>
                  <Td>
                    <Button type="button" variant="outline" size="sm" onClick={() => setSelected(item)} aria-label={`View submission ${item.id}`}>
                      <Eye className="h-4 w-4" aria-hidden="true" /> View
                    </Button>
                  </Td>
                </tr>
              ))}
            </tbody>
          </AdminTable>
          <Pagination page={page} pageCount={pageCount} total={sorted.length} pageSize={PAGE_SIZE} onPageChange={setPage} />
        </>
      )}

      <Dialog open={Boolean(selected)} onOpenChange={(open) => (!open ? setSelected(null) : undefined)}>
        {selected ? (
          <DialogContent className="max-w-2xl">
            <div className="border-b border-line/80 bg-paper-50 px-6 pb-5 pt-6">
              <DialogHeader>
                <DialogTitle className="break-all">{submissionTypeLabel(selected.formType)} · {selected.id}</DialogTitle>
                <DialogDescription>Received {formatAdminDate(selected.createdAt)}</DialogDescription>
              </DialogHeader>
            </div>
            <div className="overflow-y-auto px-6 py-5">
              <dl className="text-sm">
                <DetailRow label="Name">{selected.name}</DetailRow>
                <DetailRow label="Email">{selected.email}</DetailRow>
                <DetailRow label="Phone">{selected.phone}</DetailRow>
                <DetailRow label="Organization">{selected.organization}</DetailRow>
                <DetailRow label="Category / interest">{selected.category || selected.interest}</DetailRow>
                {selected.formType === 'donation' ? (
                  <>
                    <DetailRow label="Donation interest">{formatCurrency(selected.amount)}</DetailRow>
                    <DetailRow label="Payment status"><StatusPill status={selected.paymentStatus || 'PENDING'} /></DetailRow>
                    <DetailRow label="Payment claim">
                      {selected.transactionId ? `Paid by UPI claim · UTR ${selected.transactionId}` : 'Interest only — no payment claimed yet'}
                    </DetailRow>
                    <DetailRow label="Anonymous">{selected.isAnonymous ? 'Yes' : 'No'}</DetailRow>
                    <DetailRow label="PAN">{selected.pan}</DetailRow>
                  </>
                ) : null}
                <DetailRow label="Message"><span className="whitespace-pre-wrap">{selected.message}</span></DetailRow>
                <DetailRow label="Delivery">
                  {selected.deliveryStatus || '—'}
                  {selected.userEmailSent !== null ? (
                    <span className="block text-muted">
                      User email: {selected.userEmailSent ? 'sent' : 'not sent'} · Admin email:{' '}
                      {selected.adminEmailSent === null ? 'unknown' : selected.adminEmailSent ? 'sent' : 'not sent'}
                    </span>
                  ) : null}
                </DetailRow>
              </dl>

              {selected.formType === 'donation' && canVerifyDonations ? (
                <div className="mt-5 rounded-xl border border-line bg-paper-50 p-4">
                  <p className="field-label">Verify payment status</p>
                  <div className="flex flex-wrap gap-2">
                    {DONATION_PAYMENT_STATUSES.map((status) => (
                      <Button
                        key={status}
                        type="button"
                        size="sm"
                        variant={selected.paymentStatus === status ? 'accent' : 'outline'}
                        disabled={updating}
                        onClick={() => setPaymentStatus(selected, status)}
                      >
                        {status}
                      </Button>
                    ))}
                  </div>
                  <p className="mt-2 text-[0.8rem] text-muted">
                    Match the UTR (if claimed) against the bank/UPI statement before marking CONFIRMED or PAID. Use
                    FAILED for failed/chargeback payments and PENDING when verification is still open. An interest
                    acknowledgement is not a payment receipt.
                  </p>
                </div>
              ) : null}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                {canDelete ? (
                  <ConfirmButton onConfirm={() => deleteSubmission(selected)}>Delete record</ConfirmButton>
                ) : (
                  <span className="text-[0.82rem] text-muted">Only administrators and managers can delete records.</span>
                )}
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
