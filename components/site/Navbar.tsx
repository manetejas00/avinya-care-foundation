'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, Phone, ChevronRight } from 'lucide-react';
import { BRAND, NAV_LINKS, MOBILE_NAV_LINKS } from '@/content/brand';
import { waLink } from '@/lib/whatsapp';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';

function BrandMark() {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2.5" aria-label={`${BRAND.name} home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/logo-emblem.png"
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 shrink-0 rounded-full object-contain"
      />
      <span className="leading-tight">
        <span className="block text-[1.02rem] font-extrabold tracking-[-0.01em] text-navy-900">Avinya Care</span>
        <span className="block text-[0.6rem] font-bold tracking-[0.2em] text-orange-600">FOUNDATION</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const navLinkClass =
    'rounded-lg px-2.5 py-2 text-[0.84rem] font-semibold text-[#24314a] transition-colors hover:bg-orange-50 hover:text-navy-900';

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-line bg-white/95 backdrop-blur-md">
        <div className="container-site flex h-16 items-center justify-between gap-3">
          <BrandMark />

          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 xl:flex">
            {NAV_LINKS.filter((link) => link.href !== '/contact').map((link) => (
              <Link key={link.href} href={link.href} className={navLinkClass}>
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className={navLinkClass}>
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={BRAND.phoneTel}
              className="hidden items-center gap-1.5 rounded-lg px-2.5 py-2 text-[0.84rem] font-semibold text-navy-900 transition-colors hover:bg-orange-50 lg:inline-flex"
            >
              <Phone className="h-4 w-4 text-orange-600" aria-hidden="true" />
              {BRAND.phoneDisplay}
            </a>
            <WhatsAppButton topic="general" label="WhatsApp" variant="outline" size="sm" className="hidden sm:inline-flex" />
            <Button asChild variant="primary" size="sm">
              <Link href="/donate">Donate</Link>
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
                    className="flex items-center justify-between rounded-lg border-b border-line/70 px-3 py-3 text-[0.95rem] font-semibold text-navy-900 transition-colors hover:bg-orange-50"
                  >
                    {link.label}
                    <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-2.5">
              <WhatsAppButton topic="general" label="Get healthcare support on WhatsApp" size="lg" className="w-full" />
              <Button asChild variant="outline" size="lg" className="w-full">
                <Link href="/donate" onClick={() => setMobileOpen(false)}>
                  Donate
                </Link>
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
