'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart3,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  FileText,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Tent,
  Users,
  X,
  ExternalLink,
} from 'lucide-react';
import { useAdmin } from '@/components/admin/AdminProvider';
import { ADMIN_TOKEN_KEY } from '@/lib/admin';
import { toast } from 'sonner';

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  exact?: boolean;
  external?: boolean;
  roles?: readonly string[];
};

const DIAGNOSTICS_ADMIN = 'https://diagnostics.avinyacarefoundation.org/admin';

const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Workspace',
    items: [{ href: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true }],
  },
  {
    title: 'Care operations',
    items: [
      { href: '/admin/submissions', label: 'Form submissions', icon: Inbox },
      { href: '/admin/camps', label: 'Health camps', icon: Tent },
    ],
  },
  {
    title: 'Content',
    items: [{ href: '/admin/gallery', label: 'Gallery', icon: Images }],
  },
  {
    title: 'Administration',
    items: [
      { href: '/admin/users', label: 'Users', icon: Users },
      { href: '/admin/settings', label: 'Site settings', icon: Settings },
      { href: '/admin/logs', label: 'Email & activity logs', icon: FileText },
    ],
  },
  {
    title: 'Diagnostics (separate domain)',
    items: [
      { href: DIAGNOSTICS_ADMIN, label: 'Diagnostics dashboard', icon: BarChart3, external: true, roles: ['admin', 'super_admin', 'manager', 'diag_admin', 'diag_staff'] },
      { href: `${DIAGNOSTICS_ADMIN}/tests`, label: 'Lab test catalogue', icon: FileText, external: true, roles: ['admin', 'super_admin', 'manager', 'diag_admin', 'diag_staff'] },
      { href: `${DIAGNOSTICS_ADMIN}/appointments`, label: 'Appointments & samples', icon: Inbox, external: true, roles: ['admin', 'super_admin', 'manager', 'diag_admin', 'diag_staff'] },
      { href: `${DIAGNOSTICS_ADMIN}/crm`, label: 'Enquiries & CRM', icon: Users, external: true, roles: ['admin', 'super_admin', 'manager', 'diag_admin', 'diag_staff'] },
    ],
  },
];

const PAGE_LABELS: Record<string, string> = {
  '/admin': 'Overview',
  '/admin/submissions': 'Form submissions',
  '/admin/camps': 'Health camps',
  '/admin/gallery': 'Gallery',
  '/admin/users': 'Users',
  '/admin/settings': 'Site settings',
  '/admin/logs': 'Email & activity logs',
};

const SIDEBAR_KEY = 'avinya_admin_sidebar_collapsed';

function Spinner() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-paper-50">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-navy-900/15 border-t-navy-900" aria-hidden="true" />
        <p className="mt-4 text-sm font-semibold text-muted" role="status">
          Checking your admin session…
        </p>
      </div>
    </div>
  );
}

function initialsOf(value: string): string {
  const parts = value.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'A';
  return parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('');
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { status, user, logout } = useAdmin();
  const [navOpen, setNavOpen] = React.useState(false);
  const [collapsed, setCollapsed] = React.useState(false);
  const [userMenuOpen, setUserMenuOpen] = React.useState(false);
  const userMenuRef = React.useRef<HTMLDivElement | null>(null);
  const isLogin = pathname === '/admin/login';

  React.useEffect(() => {
    if (isLogin) return;
    if (status === 'anonymous') router.replace('/admin/login');
  }, [isLogin, status, router]);

  React.useEffect(() => {
    setNavOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (isLogin) return;
    try {
      setCollapsed(window.localStorage.getItem(SIDEBAR_KEY) === '1');
    } catch {
      /* storage unavailable — keep expanded */
    }
  }, [isLogin]);

  React.useEffect(() => {
    if (!userMenuOpen) return undefined;
    const onPointerDown = (event: PointerEvent) => {
      if (!userMenuRef.current?.contains(event.target as Node)) setUserMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setUserMenuOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [userMenuOpen]);

  const toggleCollapsed = () => {
    setCollapsed((current) => {
      const next = !current;
      try {
        window.localStorage.setItem(SIDEBAR_KEY, next ? '1' : '0');
      } catch {
        /* ignore */
      }
      return next;
    });
  };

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

  const displayName = user.name || user.email || 'Admin user';
  const roleLabel = String(user.role || 'staff').replace(/_/g, ' ');

  const renderNav = (isCollapsed: boolean) => (
    <nav aria-label="Admin sections" className="flex flex-1 flex-col gap-5 overflow-y-auto px-3 py-4">
      {NAV_GROUPS.map((group) => (
        <div key={group.title}>
          {!isCollapsed ? (
            <p className="mb-2 px-3 text-[0.68rem] font-extrabold uppercase tracking-[0.1em] text-white/40">
              {group.title}
            </p>
          ) : (
            <p className="sr-only">{group.title}</p>
          )}
          <div className="flex flex-col gap-1">
            {group.items
              .filter((item) => !item.roles || item.roles.includes(String(user?.role || '').toLowerCase()))
              .map((item) => {
                const active = !item.external && (item.exact ? pathname === item.href : pathname.startsWith(item.href));
                const Icon = item.icon;
                const linkClass = `flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[0.88rem] font-semibold transition-colors ${
                  isCollapsed ? 'justify-center px-2' : ''
                } ${
                  active
                    ? 'bg-orange-500/20 text-white shadow-[inset_0_0_0_1px_rgba(242,107,15,.45)]'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`;
                return item.external ? (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={isCollapsed ? item.label : undefined}
                    className={linkClass}
                  >
                    <Icon className="h-[1.1rem] w-[1.1rem] shrink-0" aria-hidden="true" />
                    <span className={isCollapsed ? 'sr-only' : 'truncate'}>{item.label}</span>
                    {!isCollapsed ? <ExternalLink className="ml-auto h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={isCollapsed ? item.label : undefined}
                    aria-current={active ? 'page' : undefined}
                    className={linkClass}
                  >
                    <Icon className="h-[1.1rem] w-[1.1rem] shrink-0" aria-hidden="true" />
                    <span className={isCollapsed ? 'sr-only' : 'truncate'}>{item.label}</span>
                  </Link>
                );
              })}
          </div>
        </div>
      ))}
    </nav>
  );

  const currentLabel = PAGE_LABELS[pathname] || 'Admin';

  return (
    <div className="min-h-dvh bg-paper-50 text-ink" data-admin-key={ADMIN_TOKEN_KEY}>
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[10px] focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to admin content
      </a>

      <div className="flex min-h-dvh">
        {/* Sidebar — desktop (collapsible) */}
        <aside
          className={`sticky top-0 hidden h-dvh shrink-0 flex-col bg-navy-950 text-white transition-[width] duration-200 lg:flex ${
            collapsed ? 'w-[4.75rem]' : 'w-64'
          }`}
        >
          <div className={`flex items-center gap-3 border-b border-white/10 px-4 py-4 ${collapsed ? 'justify-center' : ''}`}>
            <Link href="/admin" className="flex min-w-0 items-center gap-3" aria-label="Admin overview">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/logo-white.png" alt="" width={34} height={34} className="h-[34px] w-[34px] shrink-0 rounded-full" />
              {!collapsed ? (
                <span className="min-w-0 leading-tight">
                  <span className="block truncate text-sm font-extrabold">Avinya Care</span>
                  <span className="block text-[0.6rem] font-bold tracking-[0.2em] text-orange-500">ADMIN PANEL</span>
                </span>
              ) : null}
            </Link>
          </div>
          {renderNav(collapsed)}
          <div className="border-t border-white/10 p-3">
            <button
              type="button"
              onClick={toggleCollapsed}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!collapsed}
              className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded-[10px] border border-white/15 text-[0.8rem] font-semibold text-white/75 transition-colors hover:bg-white/10 hover:text-white ${
                collapsed ? 'px-0' : 'px-3'
              }`}
            >
              {collapsed ? <PanelLeftOpen className="h-4 w-4" aria-hidden="true" /> : <PanelLeftClose className="h-4 w-4" aria-hidden="true" />}
              {!collapsed ? <span>Collapse sidebar</span> : null}
            </button>
          </div>
        </aside>

        {/* Mobile drawer */}
        {navOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              className="absolute inset-0 bg-navy-950/70"
              onClick={() => setNavOpen(false)}
            />
            <div className="relative flex h-full w-72 max-w-[85vw] flex-col bg-navy-950 text-white shadow-lift" role="dialog" aria-modal="true" aria-label="Admin navigation">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
                <span className="text-sm font-extrabold">Admin navigation</span>
                <button
                  type="button"
                  onClick={() => setNavOpen(false)}
                  aria-label="Close navigation"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {renderNav(false)}
              <div className="border-t border-white/10 p-4">
                <p className="truncate text-sm font-bold text-white">{displayName}</p>
                <p className="truncate text-[0.75rem] capitalize text-white/55">{roleLabel}</p>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[10px] border border-white/20 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
                </button>
              </div>
            </div>
          </div>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-line/80 bg-paper-50/95 backdrop-blur-md">
            <div className="flex h-16 items-center justify-between gap-3 px-4 md:px-6 lg:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setNavOpen(true)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-line bg-white text-navy-900 lg:hidden"
                  aria-label="Open admin navigation"
                  aria-expanded={navOpen}
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </button>
                <nav aria-label="Breadcrumb" className="min-w-0">
                  <ol className="flex items-center gap-1.5 text-[0.82rem] font-semibold text-muted">
                    <li>
                      <Link href="/admin" className="text-blue-700 hover:underline">
                        Admin
                      </Link>
                    </li>
                    {pathname !== '/admin' ? (
                      <>
                        <li aria-hidden="true">
                          <ChevronRight className="h-3.5 w-3.5" />
                        </li>
                        <li aria-current="page" className="truncate text-navy-900">
                          {currentLabel}
                        </li>
                      </>
                    ) : null}
                  </ol>
                </nav>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/"
                  className="hidden h-10 items-center gap-2 rounded-[10px] border border-line bg-white px-3.5 text-[0.82rem] font-semibold text-navy-900 transition-colors hover:bg-orange-50 sm:inline-flex"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" /> View website
                </Link>
                <div className="relative" ref={userMenuRef}>
                  <button
                    type="button"
                    onClick={() => setUserMenuOpen((value) => !value)}
                    aria-haspopup="menu"
                    aria-expanded={userMenuOpen}
                    className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-line bg-white px-2.5 text-left transition-colors hover:border-orange-200 hover:bg-orange-50"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[0.72rem] font-extrabold text-white" aria-hidden="true">
                      {initialsOf(displayName)}
                    </span>
                    <span className="hidden min-w-0 leading-tight sm:block">
                      <span className="block max-w-[9rem] truncate text-[0.82rem] font-bold text-navy-900">{displayName}</span>
                      <span className="block text-[0.68rem] capitalize text-muted">{roleLabel}</span>
                    </span>
                    <ChevronsUpDown className="h-4 w-4 text-muted" aria-hidden="true" />
                  </button>
                  {userMenuOpen ? (
                    <div
                      role="menu"
                      className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-line bg-white p-2 shadow-lift"
                    >
                      <div className="border-b border-line px-3 py-2.5">
                        <p className="truncate text-sm font-bold text-navy-900">{displayName}</p>
                        <p className="break-all text-[0.78rem] text-muted">{user.email}</p>
                        <p className="mt-1 inline-flex rounded-full border border-orange-100 bg-orange-50 px-2 py-0.5 text-[0.7rem] font-bold capitalize text-orange-700">
                          {roleLabel}
                        </p>
                      </div>
                      <Link
                        href="/"
                        role="menuitem"
                        className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-navy-900 hover:bg-orange-50"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" /> View website
                      </Link>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold text-red-700 hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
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
      <div className="min-w-0">
        <h1 className="text-[clamp(1.45rem,2.2vw,1.85rem)] font-extrabold leading-tight text-navy-900">{title}</h1>
        {description ? <p className="mt-1.5 max-w-[72ch] text-[0.9rem] leading-relaxed text-muted">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export { BarChart3, ChevronLeft };
