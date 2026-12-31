'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, Phone, HeartHandshake, ChevronDown } from 'lucide-react';
import { BRAND, NAV_LINKS, MOBILE_NAV_LINKS } from '@/content/brand';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useModal } from '@/components/site/modal-context';
import { SocialIcon, SOCIAL_ICON_NAMES } from '@/components/site/SocialIcon';

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${BRAND.name} home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={light ? '/assets/logo-white.png' : '/assets/logo-emblem.png'}
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 rounded-full object-contain"
      />
      <span className="leading-tight">
        <span className={`block text-[0.98rem] font-extrabold tracking-tight ${light ? 'text-white' : 'text-forest-900'}`}>
          Avinya Care
        </span>
        <span className={`block text-[0.62rem] font-bold tracking-[0.24em] ${light ? 'text-orange-500' : 'text-sage-700'}`}>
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

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled ? 'border-line/80 bg-paper-50/95 shadow-[0_8px_30px_-18px_rgba(10,23,48,.35)] backdrop-blur-md' : 'border-transparent bg-paper-50/85 backdrop-blur-sm'
        }`}
      >
        <div className="container-site flex h-[4.25rem] items-center justify-between gap-4">
          <BrandMark />

          <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.filter((link) => link.href !== '/#contact').map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2 text-[0.86rem] font-semibold text-forest-800 transition-colors hover:bg-forest-900/5 hover:text-forest-900"
              >
                {link.label}
              </Link>
            ))}
            <div className="group relative">
              <button
                type="button"
                aria-haspopup="true"
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[0.86rem] font-semibold text-forest-800 transition-colors hover:bg-forest-900/5 hover:text-forest-900"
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
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-forest-900 transition-colors hover:bg-paper-100"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-900 text-white">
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
            <Link
              href="/#contact"
              className="rounded-lg px-3 py-2 text-[0.86rem] font-semibold text-forest-800 transition-colors hover:bg-forest-900/5 hover:text-forest-900"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={BRAND.phoneTel}
              className="hidden items-center gap-2 whitespace-nowrap rounded-[10px] border border-forest-900/15 bg-white px-3 py-2 text-[0.82rem] font-bold text-forest-900 transition-colors hover:border-forest-900/35 lg:inline-flex"
              aria-label={`Call ${BRAND.phoneDisplay}`}
            >
              <Phone className="h-4 w-4 text-sage-700" aria-hidden="true" />
              <span className="hidden xl:inline">{BRAND.phoneDisplay}</span>
              <span className="xl:hidden">Call us</span>
            </a>
            <Button variant="ghost" size="sm" className="hidden lg:inline-flex" onClick={() => open('support')}>
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              Get help
            </Button>
            <Button variant="accent" size="sm" onClick={() => open('donate', { amount: 1000 })}>
              Support us
              <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[0.7rem] font-semibold">Enquiry</span>
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/15 bg-white text-forest-900 xl:hidden"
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
          className="left-0 top-0 h-dvh max-h-none w-screen max-w-none translate-x-0 translate-y-0 flex-col rounded-none border-0 bg-forest-950 text-white"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <BrandMark light />
            <DialogTitle className="sr-only">Navigation menu</DialogTitle>
            <DialogDescription className="sr-only">Site navigation and quick actions</DialogDescription>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="grid gap-1">
              {MOBILE_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  {'external' in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-3 text-[1.02rem] font-semibold text-white/90 transition-colors hover:bg-white/10"
                    >
                      {link.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-3 text-[1.02rem] font-semibold text-white/90 transition-colors hover:bg-white/10"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {SOCIAL_ICON_NAMES.map((key) => (
                <a
                  key={key}
                  href={BRAND.socials[key].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
                  aria-label={`${BRAND.socials[key].label} (${BRAND.socials[key].handle})`}
                >
                  <SocialIcon name={key} className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="mt-8 space-y-3">
              <Button
                variant="accent"
                size="lg"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  open('support');
                }}
              >
                Get medical help →
              </Button>
              <Button
                variant="onDark"
                size="lg"
                className="w-full"
                onClick={() => {
                  setMobileOpen(false);
                  open('donate', { amount: 1000 });
                }}
              >
                Record donation interest →
              </Button>
              <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-center">
                <p className="text-[0.85rem] font-semibold text-white/60">
                  Helpline &amp; patient support
                </p>
                <a href={BRAND.phoneTel} className="mt-1 block text-lg font-extrabold text-orange-500">
                  {BRAND.phoneDisplay}
                </a>
                <p className="text-[0.78rem] text-white/60">{BRAND.region}</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
