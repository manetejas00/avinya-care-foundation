'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, ChevronRight, Menu, Phone } from 'lucide-react';
import { BRAND, NAV_LINKS, MOBILE_NAV_LINKS } from '@/content/brand';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';
import { cn } from '@/lib/format';

interface NavChild {
  label: string;
  href: string;
}

/** Secondary routes exposed through desktop dropdowns without changing primary nav labels. */
const NAV_CHILDREN: Record<string, readonly NavChild[]> = {
  '/camps': [
    { label: 'All health camps', href: '/camps' },
    { label: 'Upcoming events', href: '/events' },
    { label: 'Camp stories', href: '/stories' },
  ],
  '/about': [
    { label: 'About us', href: '/about' },
    { label: 'Our mission', href: '/mission' },
    { label: 'Documents & transparency', href: '/transparency' },
    { label: 'Health news & updates', href: '/news' },
  ],
  '/diagnostic-services': [
    { label: 'Diagnostic services overview', href: '/diagnostic-services' },
    { label: 'Patient assistance', href: '/assistance' },
    { label: 'Explore Avinya Diagnostics', href: 'https://diagnostics.avinyacarefoundation.org/tests' },
  ],
  '/donate': [
    { label: 'Donate now', href: '/donate' },
    { label: 'Our campaigns', href: '/crowdfunding' },
    { label: 'Become a member', href: '/members#become-member' },
    { label: 'Volunteer & partners', href: '/get-involved' },
  ],
};

function BrandMark() {
  return (
    <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5" aria-label={`${BRAND.name} home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/logo-emblem.png"
        alt=""
        width={40}
        height={40}
        className="h-9 w-9 shrink-0 rounded-full object-contain md:h-10 md:w-10"
      />
      <span className="leading-tight">
        <span className="block text-[0.98rem] font-extrabold tracking-[-0.01em] text-navy-900 md:text-[1.02rem]">Avinya Care</span>
        <span className="block text-[0.6rem] font-bold tracking-[0.2em] text-orange-600">FOUNDATION</span>
      </span>
    </Link>
  );
}

/** Shared navigation breakpoints with the Diagnostics site: desktop at xl, drawer below xl. */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [dropdown, setDropdown] = React.useState<string | null>(null);
  const pathname = usePathname();
  const headerRef = React.useRef<HTMLElement>(null);

  const navLinkClass =
    'whitespace-nowrap rounded-lg px-1.5 py-2 text-[0.78rem] font-semibold text-[#24314a] transition-colors hover:bg-orange-50 hover:text-navy-900';

  React.useEffect(() => {
    setMobileOpen(false);
    setDropdown(null);
  }, [pathname]);

  React.useEffect(() => {
    const openFromBottomNav = () => setMobileOpen(true);
    window.addEventListener('avinya-ngo:open-nav', openFromBottomNav);
    return () => window.removeEventListener('avinya-ngo:open-nav', openFromBottomNav);
  }, []);

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdown(null);
        setMobileOpen(false);
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setDropdown(null);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-40 w-full border-b border-line bg-white/95 backdrop-blur-md">
        <div className="container-site flex h-14 items-center justify-between gap-2 md:h-16 md:gap-3">
          <BrandMark />

          <nav aria-label="Main navigation" className="hidden items-center gap-0 xl:flex">
            {NAV_LINKS.map((link) => {
              const children = NAV_CHILDREN[link.href];
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(`${link.href}/`));
              if (!children) {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(navLinkClass, isActive && 'bg-orange-50 text-navy-900')}
                  >
                    {link.label}
                  </Link>
                );
              }
              const isExpanded = dropdown === link.href;
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setDropdown(link.href)}
                  onMouseLeave={() => setDropdown((current) => (current === link.href ? null : current))}
                >
                  <div className={cn('inline-flex items-center rounded-lg transition-colors hover:bg-orange-50', (isActive || isExpanded) && 'bg-orange-50')}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn('whitespace-nowrap rounded-l-lg px-1.5 py-2 text-[0.78rem] font-semibold', isActive || isExpanded ? 'text-navy-900' : 'text-[#24314a]')}
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Toggle ${link.label} submenu`}
                      aria-expanded={isExpanded}
                      aria-haspopup="true"
                      onClick={() => setDropdown(link.href)}
                      className="inline-flex items-center rounded-r-lg px-1 py-2 text-[#24314a] hover:text-navy-900"
                    >
                      <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', isExpanded && 'rotate-180')} aria-hidden="true" />
                    </button>
                  </div>
                  {isExpanded ? (
                    <div className="absolute left-0 top-full z-50 min-w-[14rem] rounded-xl border border-line bg-white p-1.5 shadow-lift">
                      <ul className="grid gap-0.5">
                        {children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={() => setDropdown(null)}
                              className="block rounded-lg px-3 py-2 text-[0.8rem] font-medium text-[#24314a] transition-colors hover:bg-orange-50 hover:text-navy-900"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={BRAND.phoneTel}
              className="hidden items-center gap-1.5 rounded-lg px-2.5 py-2 text-[0.82rem] font-semibold text-navy-900 transition-colors hover:bg-orange-50 2xl:inline-flex"
            >
              <Phone className="h-4 w-4 text-orange-600" aria-hidden="true" />
              {BRAND.phoneDisplay}
            </a>
            <WhatsAppButton topic="general" label="WhatsApp" variant="primary" size="sm" className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[9px] border border-line bg-white text-ink transition-colors hover:bg-orange-50 xl:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
        <DialogContent
          id="mobile-navigation"
          showClose
          closeLabel="Close navigation"
          className="left-0 top-0 h-dvh max-h-none w-screen max-w-none translate-x-0 translate-y-0 flex-col rounded-none border-0 bg-white text-ink"
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <BrandMark />
            <DialogTitle className="sr-only">Navigation menu</DialogTitle>
            <DialogDescription className="sr-only">Site navigation and quick actions</DialogDescription>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <ul className="grid gap-0.5">
              {MOBILE_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    className={cn(
                      'flex items-center justify-between rounded-lg border-b border-line/70 px-3 py-3 text-[0.95rem] font-semibold text-navy-900 transition-colors hover:bg-orange-50',
                      pathname === link.href && 'bg-orange-50',
                    )}
                  >
                    {link.label}
                    <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2.5">
              <WhatsAppButton topic="general" label="Get healthcare support on WhatsApp" size="lg" className="w-full" />
              <div className="rounded-[14px] border border-line bg-paper-50 px-4 py-3 text-center">
                <p className="text-[0.78rem] font-semibold uppercase tracking-[0.09em] text-orange-700">
                  Helpline &amp; patient support
                </p>
                <a href={BRAND.phoneTel} className="mt-1 block text-lg font-extrabold text-navy-900 hover:text-orange-600">
                  {BRAND.phoneDisplay}
                </a>
                <p className="text-[0.8rem] text-muted">{BRAND.region}</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
