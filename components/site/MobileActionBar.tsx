'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FolderKanban, Tent, HeartHandshake, Menu } from 'lucide-react';
import { cn } from '@/lib/format';

type Tab = {
  key: string;
  label: string;
  href?: string;
  icon: React.ComponentType<{ className?: string }>;
  active?: (pathname: string) => boolean;
  action?: 'more';
};

const TABS: Tab[] = [
  { key: 'home', label: 'Home', href: '/', icon: Home, active: (p) => p === '/' },
  { key: 'projects', label: 'Projects', href: '/services', icon: FolderKanban, active: (p) => p.startsWith('/services') || p.startsWith('/rac-project') },
  { key: 'camps', label: 'Camps', href: '/camps', icon: Tent, active: (p) => p.startsWith('/camps') || p.startsWith('/events') },
  { key: 'donate', label: 'Donate', href: '/donate', icon: HeartHandshake, active: (p) => p.startsWith('/donate') || p.startsWith('/crowdfunding') },
  { key: 'more', label: 'More', icon: Menu, action: 'more' },
];

const ITEM =
  'group relative flex min-h-[52px] flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[0.68rem] font-bold leading-none transition-colors';

/**
 * Foundation mobile app-style bottom navigation:
 * Home · Projects · Camps · Donate · More.
 * "More" opens the full navigation drawer via the avinya-ngo:open-nav event.
 * Content bottom padding in (site)/layout keeps the bar from covering content.
 */
export function MobileActionBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/97 shadow-[0_-6px_24px_rgba(11,28,63,0.08)] backdrop-blur-md md:hidden print:hidden"
    >
      <ul className="mx-auto flex max-w-xl items-stretch gap-1 px-2 pt-1.5 pb-[calc(0.35rem+env(safe-area-inset-bottom))]">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.active?.(pathname) ?? false;

          if (tab.action === 'more') {
            return (
              <li key={tab.key} className="flex flex-1">
                <button
                  type="button"
                  aria-label="Open all navigation and menu items"
                  onClick={() => window.dispatchEvent(new CustomEvent('avinya-ngo:open-nav'))}
                  className={cn(ITEM, 'text-navy-800')}
                >
                  <span className={cn('flex h-8 w-12 items-center justify-center rounded-full transition-colors', 'group-active:bg-orange-50')}>
                    <Icon className="h-[21px] w-[21px]" aria-hidden="true" />
                  </span>
                  <span>{tab.label}</span>
                </button>
              </li>
            );
          }

          return (
            <li key={tab.key} className="flex flex-1">
              <Link
                href={tab.href!}
                aria-current={isActive ? 'page' : undefined}
                className={cn(ITEM, isActive ? 'text-orange-700' : 'text-navy-800')}
              >
                <span className={cn('flex h-8 w-12 items-center justify-center rounded-full transition-colors', isActive ? 'bg-orange-50' : 'group-active:bg-paper-100')}>
                  <Icon className="h-[21px] w-[21px]" aria-hidden="true" />
                </span>
                <span className="relative">
                  {tab.label}
                  {isActive ? <span className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-orange-600" aria-hidden="true" /> : null}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
