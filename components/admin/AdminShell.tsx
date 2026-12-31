'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart3,
  CalendarCheck,
  FileText,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Users,
  X,
  ExternalLink,
  FlaskConical,
} from 'lucide-react';
import { useAdmin } from '@/components/admin/AdminProvider';
import { ADMIN_TOKEN_KEY } from '@/lib/admin';
import { toast } from 'sonner';

const NAV = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/admin/bookings', label: 'Diagnostic bookings', icon: CalendarCheck },
  { href: '/admin/submissions', label: 'Form submissions', icon: Inbox },
  { href: '/admin/tests', label: 'Diagnostic tests', icon: FlaskConical },
  { href: '/admin/gallery', label: 'Gallery', icon: Images },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/settings', label: 'Site settings', icon: Settings },
  { href: '/admin/logs', label: 'Email & activity logs', icon: FileText },
];

function Spinner() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-paper-50">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-forest-900/15 border-t-forest-900" aria-hidden="true" />
        <p className="mt-4 text-sm font-semibold text-muted" role="status">
          Checking your admin session…
        </p>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { status, user, logout } = useAdmin();
  const [navOpen, setNavOpen] = React.useState(false);
  const isLogin = pathname === '/admin/login';

  React.useEffect(() => {
    if (isLogin) return;
    if (status === 'anonymous') router.replace('/admin/login');
  }, [isLogin, status, router]);

  React.useEffect(() => {
    setNavOpen(false);
  }, [pathname]);

  if (isLogin) return <>{children}</>;

  if (status === 'checking') return <Spinner />;
  if (status === 'anonymous' || !user) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-paper-50">
        <p className="text-sm font-semibold text-muted" role="status">
          Redirecting to sign in…
        </p>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    toast.success('Signed out.');
    router.replace('/admin/login');
  };

  const nav = (
    <nav aria-label="Admin sections" className="flex flex-1 flex-col gap-1 px-3 py-4">
      {NAV.map((item) => {
        const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.9rem] font-semibold transition ${
              active ? 'bg-white text-forest-900 shadow-soft' : 'text-white/75 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Icon className="h-[1.1rem] w-[1.1rem] shrink-0" aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-dvh bg-paper-50 text-ink" data-admin-key={ADMIN_TOKEN_KEY}>
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to admin content
      </a>

      <div className="flex min-h-dvh">
        {/* Sidebar — desktop */}
        <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col bg-forest-950 text-white lg:flex">
          <Link href="/admin" className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo-white.png" alt="" width={36} height={36} className="h-9 w-9 rounded-full" />
            <span className="leading-tight">
              <span className="block text-sm font-extrabold">Avinya Care</span>
              <span className="block text-[0.6rem] font-bold tracking-[0.22em] text-orange-500">ADMIN PANEL</span>
            </span>
          </Link>
          {nav}
          <div className="border-t border-white/10 p-4">
            <p className="truncate text-sm font-bold text-white">{user.name || user.email}</p>
            <p className="truncate text-[0.75rem] text-white/55">
              {String(user.role || 'staff')} · {user.email}
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-[0.8rem] font-semibold text-white/70 hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> View website
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] border border-white/20 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile drawer */}
        {navOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              className="absolute inset-0 bg-forest-950/70"
              onClick={() => setNavOpen(false)}
            />
            <div className="relative flex h-full w-72 max-w-[85vw] flex-col bg-forest-950 text-white shadow-lift">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
                <span className="text-sm font-extrabold">Admin navigation</span>
                <button
                  type="button"
                  onClick={() => setNavOpen(false)}
                  aria-label="Close navigation"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {nav}
              <div className="border-t border-white/10 p-4">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[10px] border border-white/20 text-sm font-semibold text-white"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
                </button>
              </div>
            </div>
          </div>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-[4.25rem] items-center justify-between gap-3 border-b border-line/80 bg-paper-50/95 px-4 backdrop-blur-md md:px-6 lg:px-8">
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setNavOpen(true)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/15 bg-white text-forest-900"
                aria-label="Open admin navigation"
                aria-expanded={navOpen}
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="hidden lg:block">
              <p className="text-[0.82rem] font-semibold text-sage-700">Avinya Care Foundation</p>
              <p className="text-[0.9rem] font-bold text-forest-900">Operations admin</p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden rounded-[10px] border border-line bg-white px-3 py-1.5 text-[0.78rem] font-semibold text-forest-800 sm:inline-flex">
                {String(user.role || 'staff')} · {user.name || user.email}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-forest-900 px-4 text-[0.82rem] font-semibold text-white transition-colors hover:bg-forest-800"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
              </button>
            </div>
          </header>

          <main id="admin-main" tabIndex={-1} className="flex-1 px-4 py-6 md:px-6 md:py-8 lg:px-8">
            <div className="mx-auto max-w-7xl">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}

export function AdminSectionTitle({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-medium leading-tight text-forest-900">{title}</h1>
        {description ? <p className="mt-1.5 max-w-[70ch] text-[0.95rem] leading-relaxed text-muted">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export { BarChart3 };
