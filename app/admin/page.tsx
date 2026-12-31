'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarCheck,
  CircleAlert,
  FileText,
  FlaskConical,
  Images,
  Inbox,
  IndianRupee,
  ListChecks,
  RefreshCw,
  Settings,
  Users,
} from 'lucide-react';
import { AdminSectionTitle } from '@/components/admin/AdminShell';
import { AdminEmpty, AdminError, AdminPanel, AdminTable, StatusPill, Td, Th } from '@/components/admin/AdminUi';
import { useAdminData } from '@/components/admin/useAdminData';
import { formatAdminDate, submissionTypeLabel } from '@/lib/admin';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/format';

function isWithinRange(value: string | undefined, days: number | null): boolean {
  if (days === null) return true;
  if (!value) return false;
  const time = new Date(value).getTime();
  if (Number.isNaN(time)) return false;
  return Date.now() - time <= days * 24 * 60 * 60 * 1000;
}

function BarRow({ label, count, total, tone }: { label: string; count: number; total: number; tone: string }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-[0.82rem]">
        <span className="font-semibold text-navy-900">{label}</span>
        <span className="text-muted">
          {count} <span className="text-[0.74rem]">({pct}%)</span>
        </span>
      </div>
      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-paper-100" aria-hidden="true">
        <div className={`h-full rounded-full ${tone}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const { overview, loading, error, reload } = useAdminData();
  const [range, setRange] = React.useState<'all' | '7' | '30'>('all');
  const rangeDays = range === 'all' ? null : Number(range);

  if (error) return <AdminError message={error} onRetry={reload} />;
  if (loading && !overview) {
    return (
      <div className="space-y-4" aria-busy="true">
        <div className="h-10 w-64 animate-pulse rounded bg-paper-200" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="h-28 animate-pulse rounded-card bg-paper-200" />
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-64 animate-pulse rounded-card bg-paper-200" />
          ))}
        </div>
        <p className="sr-only" role="status">Loading admin overview…</p>
      </div>
    );
  }
  if (!overview) return null;

  const { analytics, data } = overview;
  const allSubmissions = data.formSubmissions;
  const allBookings = data.diagnosticBookings;
  const submissions = allSubmissions.filter((item) => isWithinRange(item.createdAt, rangeDays));
  const bookings = allBookings.filter((item) => isWithinRange(item.createdAt, rangeDays));
  const donations = submissions.filter((item) => item.formType === 'donation');
  const verifiedStatuses = ['PAID', 'CONFIRMED', 'SUCCESS'];
  const verifiedDonations = donations.filter((item) => verifiedStatuses.includes(String(item.paymentStatus || '').toUpperCase()));
  const verifiedTotal = verifiedDonations.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const pendingDonations = donations.filter((item) => String(item.paymentStatus || 'PENDING').toUpperCase() === 'PENDING');
  const pendingWithUtr = pendingDonations.filter((item) => Boolean(item.transactionId));
  const pendingBookings = bookings.filter((item) => String(item.status || '').toLowerCase() === 'pending');

  const stats = [
    {
      label: 'Verified donations',
      value: formatCurrency(verifiedTotal, { maximumFractionDigits: 0 }),
      hint: `${verifiedDonations.length} confirmed payment ${verifiedDonations.length === 1 ? 'record' : 'records'}${rangeDays ? ` in the last ${rangeDays} days` : ''}`,
      href: '/admin/submissions?type=donation',
      icon: IndianRupee,
    },
    {
      label: 'Awaiting verification',
      value: String(pendingDonations.length),
      hint: `${pendingWithUtr.length} with a UPI reference to match`,
      href: '/admin/submissions?type=donation',
      icon: ListChecks,
    },
    {
      label: 'Form submissions',
      value: String(submissions.length),
      hint: `${allSubmissions.length} total loaded record${allSubmissions.length === 1 ? '' : 's'}`,
      href: '/admin/submissions',
      icon: Inbox,
    },
    {
      label: 'Diagnostic bookings',
      value: String(bookings.length),
      hint: `${pendingBookings.length} pending confirmation`,
      href: '/admin/bookings',
      icon: CalendarCheck,
    },
  ];

  const secondaryStats = [
    { label: 'Catalogue tests', value: String(analytics.totalDiagnosticTests ?? data.testsCatalog.length), href: '/admin/tests', icon: FlaskConical },
    { label: 'Gallery items', value: String(analytics.totalGalleries ?? data.galleriesCatalog.length), href: '/admin/gallery', icon: Images },
    { label: 'Users', value: String(analytics.totalUsers ?? data.usersCatalog.length), href: '/admin/users', icon: Users },
  ];

  const donationStatuses = ['PENDING', 'CONFIRMED', 'PAID', 'FAILED'];
  const donationStatusCounts = donationStatuses.map((status) => ({
    status,
    count: donations.filter((item) => String(item.paymentStatus || 'PENDING').toUpperCase() === status).length,
  }));
  const bookingStatusCounts = (() => {
    const map: Record<string, number> = {};
    bookings.forEach((item) => {
      const key = String(item.status || 'pending');
      map[key] = (map[key] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  })();

  const pendingTaskItems = [
    ...pendingWithUtr.slice(0, 4).map((item) => ({
      id: item.id,
      label: `Verify UPI reference from ${item.name || 'donor'}`,
      meta: `${formatCurrency(Number(item.amount) || 0, { maximumFractionDigits: 0 })} · UTR ${item.transactionId}`,
      href: '/admin/submissions?type=donation',
    })),
    ...pendingDonations.filter((item) => !item.transactionId).slice(0, 2).map((item) => ({
      id: item.id,
      label: `Follow up donation interest from ${item.name || 'donor'}`,
      meta: `${formatCurrency(Number(item.amount) || 0, { maximumFractionDigits: 0 })} · no payment claimed`,
      href: '/admin/submissions?type=donation',
    })),
    ...pendingBookings.slice(0, 3).map((booking) => ({
      id: booking.id,
      label: `Confirm booking for ${booking.patientName || 'patient'}`,
      meta: `${booking.testName || 'Diagnostic test'} · ${booking.date || 'date to confirm'}`,
      href: '/admin/bookings',
    })),
  ].slice(0, 8);

  return (
    <div className="space-y-6">
      <AdminSectionTitle
        title="Overview"
        description="Verified donation totals, enquiry queues and diagnostic requests from the existing PHP/Node admin APIs."
        actions={
          <>
            <div className="flex items-center gap-1 rounded-[10px] border border-line bg-white p-1" role="group" aria-label="Filter dashboard by date range">
              {([['all', 'All time'], ['30', 'Last 30 days'], ['7', 'Last 7 days']] as const).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={range === value}
                  onClick={() => setRange(value)}
                  className={`h-8 rounded-lg px-3 text-[0.78rem] font-semibold transition-colors ${
                    range === value ? 'bg-navy-900 text-white' : 'text-navy-800 hover:bg-orange-50'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={reload}
              className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-line bg-white px-4 text-[0.82rem] font-semibold text-navy-900 transition-colors hover:border-orange-200 hover:bg-orange-50"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" /> Refresh data
            </button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-card border border-line bg-white p-5 shadow-soft transition-[transform,box-shadow,border-color] duration-150 hover:-translate-y-0.5 hover:border-orange-100 hover:shadow-lift"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[0.8rem] font-semibold text-muted">{stat.label}</p>
                  <p className="mt-2 text-[1.65rem] font-extrabold leading-none tracking-tight text-navy-900">{stat.value}</p>
                  <p className="mt-1.5 text-[0.78rem] leading-snug text-muted">{stat.hint}</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-orange-50 text-orange-500">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {secondaryStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="flex items-center justify-between gap-3 rounded-card border border-line bg-white px-5 py-4 shadow-soft transition-colors hover:border-orange-100 hover:bg-orange-50/40"
            >
              <span className="inline-flex items-center gap-2.5 text-[0.86rem] font-semibold text-navy-900">
                <Icon className="h-4 w-4 text-blue-700" aria-hidden="true" /> {stat.label}
              </span>
              <span className="text-[1.05rem] font-extrabold text-navy-900">{stat.value}</span>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-3 [&>*]:min-w-0">
        <AdminPanel>
          <h2 className="text-[1.05rem] font-extrabold text-navy-900">Donation payment status</h2>
          <p className="mt-1 text-[0.8rem] text-muted">
            {donations.length} donation {donations.length === 1 ? 'record' : 'records'} loaded{rangeDays ? ` in the last ${rangeDays} days` : ''}.
          </p>
          <div className="mt-4 space-y-3">
            {donationStatusCounts.map((item) => (
              <BarRow
                key={item.status}
                label={item.status.charAt(0) + item.status.slice(1).toLowerCase()}
                count={item.count}
                total={donations.length}
                tone={item.status === 'PAID' || item.status === 'CONFIRMED' ? 'bg-[#2f8f28]' : item.status === 'FAILED' ? 'bg-red-500' : 'bg-orange-500'}
              />
            ))}
          </div>
        </AdminPanel>

        <AdminPanel>
          <h2 className="text-[1.05rem] font-extrabold text-navy-900">Booking status summary</h2>
          <p className="mt-1 text-[0.8rem] text-muted">{bookings.length} diagnostic {bookings.length === 1 ? 'booking' : 'bookings'} loaded.</p>
          {bookingStatusCounts.length === 0 ? (
            <p className="mt-4 text-sm text-muted">No diagnostic bookings in this range.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {bookingStatusCounts.map(([status, count]) => (
                <BarRow key={status} label={status.charAt(0).toUpperCase() + status.slice(1)} count={count} total={bookings.length} tone="bg-blue-700" />
              ))}
            </div>
          )}
        </AdminPanel>

        <AdminPanel>
          <h2 className="text-[1.05rem] font-extrabold text-navy-900">Pending tasks</h2>
          <p className="mt-1 text-[0.8rem] text-muted">Items that need a human follow-up.</p>
          {pendingTaskItems.length === 0 ? (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-line bg-paper-50 p-4 text-sm text-muted">
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#2f8f28]" aria-hidden="true" />
              Nothing pending right now. Verified payments and confirmed bookings show up under all time.
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-line/70">
              {pendingTaskItems.map((task) => (
                <li key={`${task.href}-${task.id}`} className="py-2.5 first:pt-0">
                  <Link href={task.href} className="group block rounded-lg p-1.5 -mx-1.5 hover:bg-orange-50">
                    <span className="block text-[0.86rem] font-semibold text-navy-900 group-hover:text-orange-700">{task.label}</span>
                    <span className="mt-0.5 block text-[0.78rem] text-muted">{task.meta}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </AdminPanel>
      </div>

      <div className="grid gap-5 xl:grid-cols-2 [&>*]:min-w-0">
        <AdminPanel>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-[1.05rem] font-extrabold text-navy-900">Recent form submissions</h2>
            <Link href="/admin/submissions" className="inline-flex items-center gap-1 text-[0.82rem] font-bold text-blue-700 hover:text-orange-700">
              View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          {submissions.length === 0 ? (
            <AdminEmpty title="No submissions yet" description="Website enquiries and forms will appear here." />
          ) : (
            <AdminTable caption="Recent form submissions">
              <thead>
                <tr>
                  <Th>Type</Th>
                  <Th>Name</Th>
                  <Th>Contact</Th>
                  <Th>Received</Th>
                </tr>
              </thead>
              <tbody>
                {submissions.slice(0, 6).map((item) => (
                  <tr key={item.id}>
                    <Td><Badge tone={item.formType === 'donation' ? 'orange' : 'green'}>{submissionTypeLabel(item.formType)}</Badge></Td>
                    <Td className="font-semibold text-navy-900">{item.name || '—'}</Td>
                    <Td className="text-muted">{item.email || item.phone || '—'}</Td>
                    <Td className="whitespace-nowrap text-muted">{formatAdminDate(item.createdAt)}</Td>
                  </tr>
                ))}
              </tbody>
            </AdminTable>
          )}
        </AdminPanel>

        <AdminPanel>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-[1.05rem] font-extrabold text-navy-900">Recent diagnostic bookings</h2>
            <Link href="/admin/bookings" className="inline-flex items-center gap-1 text-[0.82rem] font-bold text-blue-700 hover:text-orange-700">
              View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          {bookings.length === 0 ? (
            <AdminEmpty title="No diagnostic bookings yet" description="Test requests submitted from the diagnostics page appear here." />
          ) : (
            <AdminTable caption="Recent diagnostic bookings">
              <thead>
                <tr>
                  <Th>Booking</Th>
                  <Th>Patient</Th>
                  <Th>Test</Th>
                  <Th>Status</Th>
                </tr>
              </thead>
              <tbody>
                {bookings.slice(0, 6).map((booking) => (
                  <tr key={booking.id}>
                    <Td className="font-mono text-[0.78rem] text-navy-900">{booking.id}</Td>
                    <Td className="font-semibold text-navy-900">{booking.patientName || '—'}</Td>
                    <Td className="text-muted">{booking.testName || '—'}</Td>
                    <Td><StatusPill status={booking.status} /></Td>
                  </tr>
                ))}
              </tbody>
            </AdminTable>
          )}
        </AdminPanel>
      </div>

      <AdminPanel className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-[1.05rem] font-extrabold text-navy-900">Audit trails</h2>
          <p className="mt-1 text-sm text-muted">
            {String(analytics.totalEmailLogs ?? data.emailLogs.length)} email log records and {data.activityLogs.length} activity log entries available.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/logs" className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-line bg-white px-4 text-[0.82rem] font-semibold text-navy-900 hover:bg-orange-50">
            <FileText className="h-4 w-4" aria-hidden="true" /> Open logs
          </Link>
          <Link href="/admin/settings" className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-line bg-white px-4 text-[0.82rem] font-semibold text-navy-900 hover:bg-orange-50">
            <Settings className="h-4 w-4" aria-hidden="true" /> Site settings
          </Link>
        </div>
      </AdminPanel>
    </div>
  );
}
