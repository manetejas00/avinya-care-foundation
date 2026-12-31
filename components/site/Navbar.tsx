'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, Phone, HeartHandshake, ChevronDown, ChevronRight } from 'lucide-react';
import { BRAND, NAV_LINKS, MOBILE_NAV_LINKS } from '@/content/brand';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useModal } from '@/components/site/modal-context';
import { SocialIcon, SOCIAL_ICON_NAMES } from '@/components/site/SocialIcon';

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2.5" aria-label={`${BRAND.name} home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={light ? '/assets/logo-white.png' : '/assets/logo-emblem.png'}
        alt=""
        width={42}
        height={42}
        className="h-[42px] w-[42px] shrink-0 rounded-full object-contain"
      />
      <span className="leading-tight">
        <span className={`block text-[1.05rem] font-extrabold tracking-[-0.01em] ${light ? 'text-white' : 'text-navy-900'}`}>
          Avinya Care
        </span>
        <span className={`block text-[0.62rem] font-bold tracking-[0.2em] ${light ? 'text-[#ffb56f]' : 'text-orange-500'}`}>
          FOUNDATION
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const { open } = useModal();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinkClass =
    'rounded-lg px-2.5 py-2 text-[0.86rem] font-semibold text-[#24314a] transition-colors hover:bg-orange-50 hover:text-navy-900';

  return (
    <>
      <header className="sticky top-0 z-40 w-full">
        <div className="bg-navy-900 text-[#d6e0ef]">
          <div className="container-site flex items-center justify-between gap-4 py-1.5 text-[0.78rem]">
            <span className="truncate font-medium">{BRAND.slogan}</span>
            <div className="flex shrink-0 items-center gap-4">
              <a
                href={BRAND.phoneTel}
                className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-orange-500"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {BRAND.phoneDisplay}
              </a>
              <span className="hidden items-center gap-3 sm:flex">
                {SOCIAL_ICON_NAMES.map((key) => (
                  <a
                    key={key}
                    href={BRAND.socials[key].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${BRAND.socials[key].label} (${BRAND.socials[key].handle})`}
                    className="text-white/85 transition-colors hover:text-orange-500"
                  >
                    <SocialIcon name={key} className="h-3.5 w-3.5" />
                  </a>
                ))}
              </span>
            </div>
          </div>
        </div>

        <div
          className={`border-b bg-white/95 backdrop-blur-md transition-[box-shadow,border-color] duration-300 ${
            scrolled ? 'border-line shadow-[0_8px_30px_-18px_rgba(11,28,63,.35)]' : 'border-line/80'
          }`}
        >
          <div className="container-site flex h-16 items-center justify-between gap-3">
            <BrandMark />

            <nav aria-label="Main navigation" className="hidden items-center gap-0.5 xl:flex">
              {NAV_LINKS.filter((link) => link.href !== '/#contact').map((link) => (
                <Link key={link.href} href={link.href} className={navLinkClass}>
                  {link.label}
                </Link>
              ))}
              <div className="group relative">
                <button
                  type="button"
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1 ${navLinkClass}`}
                >
                  Social media
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <div className="invisible absolute right-0 top-full z-50 mt-1 w-64 translate-y-1 rounded-2xl border border-line bg-white p-2 opacity-0 shadow-lift transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {SOCIAL_ICON_NAMES.map((key) => {
                    const item = BRAND.socials[key];
                    return (
                      <a
                        key={key}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink transition-colors hover:bg-orange-50"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-navy-900 text-white">
                          <SocialIcon name={key} className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-semibold leading-tight">{item.label}</span>
                          <span className="block truncate text-[0.75rem] text-muted">{item.handle}</span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
              <Link href="/#contact" className={navLinkClass}>
                Contact
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="hidden lg:inline-flex" onClick={() => open('support')}>
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                Get help
              </Button>
              <Button variant="primary" size="sm" onClick={() => open('donate', { amount: 1000 })}>
                Support us
              </Button>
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
                  {'external' in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-lg border-b border-line/70 px-3 py-3 text-[0.95rem] font-semibold text-navy-900 transition-colors hover:bg-orange-50"
                    >
                      {link.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-lg border-b border-line/70 px-3 py-3 text-[0.95rem] font-semibold text-navy-900 transition-colors hover:bg-orange-50"
                    >
                      {link.label}
                      <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {SOCIAL_ICON_NAMES.map((key) => (
                <a
                  key={key}
                  href={BRAND.socials[key].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[9px] border border-line text-navy-800 transition-colors hover:border-orange-200 hover:bg-orange-50"
                  aria-label={`${BRAND.socials[key].label} (${BRAND.socials[key].handle})`}
                >
                  <SocialIcon name={key} className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="mt-6 space-y-2.5">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  open('support');
                }}
              >
                Get medical help
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  open('donate', { amount: 1000 });
                }}
              >
                Record donation interest
              </Button>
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
