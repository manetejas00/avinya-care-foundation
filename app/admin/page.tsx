'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarCheck,
  FileText,
  FlaskConical,
  Images,
  Inbox,
  IndianRupee,
  Users,
} from 'lucide-react';
import { AdminSectionTitle } from '@/components/admin/AdminShell';
import { AdminEmpty, AdminError, AdminPanel, AdminTable, StatusPill, Td, Th } from '@/components/admin/AdminUi';
import { useAdminData } from '@/components/admin/useAdminData';
import { formatAdminDate, submissionTypeLabel } from '@/lib/admin';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/format';

export default function AdminDashboardPage() {
  const { overview, loading, error, reload } = useAdminData();

  if (error) return <AdminError message={error} onRetry={reload} />;
  if (loading && !overview) {
    return (
      <div className="space-y-4" aria-busy="true">
        <div className="h-10 w-64 animate-pulse rounded bg-paper-200" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="h-28 animate-pulse rounded-card bg-paper-200" />
          ))}
        </div>
        <p className="sr-only" role="status">Loading admin overview…</p>
      </div>
    );
  }
  if (!overview) return null;

  const { analytics, data } = overview;
  const submissions = data.formSubmissions;
  const bookings = data.diagnosticBookings;

  const donationTotal =
    Number(analytics.totalDonationsAmount ?? 0) ||
    submissions
      .filter((item) => item.formType === 'donation')
      .reduce((sum, item) => sum + item.amount, 0);
  const donationCount =
    Number(analytics.totalDonationsCount ?? 0) ||
    submissions.filter((item) => item.formType === 'donation').length;

  const stats = [
    {
      label: 'Form submissions',
      value: String(analytics.totalFormSubmissions ?? submissions.length),
      hint: 'All enquiry and form records',
      href: '/admin/submissions',
      icon: Inbox,
    },
    {
      label: 'Donation interest recorded',
      value: formatCurrency(donationTotal, { maximumFractionDigits: 0 }),
      hint: `${donationCount} donation ${donationCount === 1 ? 'record' : 'records'}`,
      href: '/admin/submissions?type=donation',
      icon: IndianRupee,
    },
    {
      label: 'Diagnostic bookings',
      value: String(analytics.totalDiagnosticBookings ?? bookings.length),
      hint: 'Diagnostic test requests',
      href: '/admin/bookings',
      icon: CalendarCheck,
    },
    {
      label: 'Diagnostic tests',
      value: String(analytics.totalDiagnosticTests ?? data.testsCatalog.length),
      hint: 'Catalogue entries',
      href: '/admin/tests',
      icon: FlaskConical,
    },
    {
      label: 'Gallery items',
      value: String(analytics.totalGalleries ?? data.galleriesCatalog.length),
      hint: 'Published and archive media',
      href: '/admin/gallery',
      icon: Images,
    },
    {
      label: 'Users',
      value: String(analytics.totalUsers ?? data.usersCatalog.length),
      hint: 'Staff and patient accounts',
      href: '/admin/users',
      icon: Users,
    },
  ];

  return (
    <div className="space-y-6">
      <AdminSectionTitle
        title="Overview"
        description="Live snapshot of website enquiries, diagnostic bookings and content managed through the existing PHP/Node admin APIs."
        actions={
          <button
            type="button"
            onClick={reload}
            className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-forest-900/15 bg-white px-4 text-[0.85rem] font-semibold text-forest-900 transition-colors hover:border-forest-900/35"
          >
            Refresh data
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-card border border-line bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[0.85rem] font-semibold text-muted">{stat.label}</p>
                  <p className="mt-2 font-display text-[2.1rem] leading-none text-forest-900">{stat.value}</p>
                  <p className="mt-1.5 text-[0.82rem] text-muted">{stat.hint}</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sage-50 text-sage-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-2 [&>*]:min-w-0">
        <AdminPanel>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-display text-[1.4rem] text-forest-900">Recent form submissions</h2>
            <Link href="/admin/submissions" className="inline-flex items-center gap-1 text-[0.85rem] font-semibold text-sage-700 hover:text-forest-900">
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
                    <Td><Badge tone="green">{submissionTypeLabel(item.formType)}</Badge></Td>
                    <Td className="font-semibold text-forest-900">{item.name || '—'}</Td>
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
            <h2 className="font-display text-[1.4rem] text-forest-900">Recent diagnostic bookings</h2>
            <Link href="/admin/bookings" className="inline-flex items-center gap-1 text-[0.85rem] font-semibold text-sage-700 hover:text-forest-900">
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
                    <Td className="font-mono text-[0.8rem] text-forest-900">{booking.id}</Td>
                    <Td className="font-semibold text-forest-900">{booking.patientName || '—'}</Td>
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
          <h2 className="font-display text-[1.3rem] text-forest-900">Audit trails</h2>
          <p className="mt-1 text-sm text-muted">
            {String(analytics.totalEmailLogs ?? data.emailLogs.length)} email log records and{' '}
            {data.activityLogs.length} activity log entries available.
          </p>
        </div>
        <Link
          href="/admin/logs"
          className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-forest-900 px-4 text-[0.85rem] font-semibold text-white transition-colors hover:bg-forest-800"
        >
          <FileText className="h-4 w-4" aria-hidden="true" /> Open logs
        </Link>
      </AdminPanel>
    </div>
  );
}
