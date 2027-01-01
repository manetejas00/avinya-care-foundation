'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Phone, Mail } from 'lucide-react';
import { BRAND } from '@/content/brand';
import { useModal } from '@/components/site/modal-context';
import { SocialIcon, SOCIAL_ICON_NAMES } from '@/components/site/SocialIcon';

const EXPLORE_LINKS = [
  { label: 'About us', href: '/about' },
  { label: 'Our services', href: '/services' },
  { label: 'Diagnostic services (Avinya Diagnostics)', href: '/diagnostic-services' },
  { label: 'Book a diagnostic test', href: 'https://diagnostics.avinyacarefoundation.org/book', external: true },
  { label: 'Health news & updates', href: '/news' },
  { label: 'Patient support', href: '/stories' },
  { label: 'Our team', href: '/about#our-team' },  { label: 'Our Health Camps', href: '/camps' },
  { label: 'Cancer awareness & screening', href: '/services' },
  { label: 'Our gallery', href: '/gallery' },
  { label: 'Community events', href: '/events' },
  { label: 'FAQs', href: '/faqs' },
];

const INVOLVED_LINKS = [
  { label: 'Donate', href: '/donate' },
  { label: 'Contact', href: '/contact' },
  { label: 'Request support', href: '/assistance' },
  { label: 'Volunteer with us', href: BRAND.volunteerFormUrl, external: true },
  { label: 'CSR & partnerships', href: '/get-involved#partnerships' },
  { label: 'Our campaigns', href: '/crowdfunding' },
  { label: 'Documents & transparency', href: '/transparency' },
];

export function Footer() {
  const { open } = useModal();

  return (
    <footer className="on-dark border-t border-white/10 bg-navy-900 text-white" aria-label="Site footer">
      <div className="container-site">
        <div className="flex flex-col gap-6 border-b border-white/10 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Care starts with connection</p>
            <p className="mt-2 font-extrabold text-[clamp(1.9rem,3.4vw,2.6rem)] font-extrabold leading-tight">
              A little support.
              <br />
              A meaningful difference.
            </p>
          </div>
          <a
            href={BRAND.phoneTel}
            className="inline-flex items-center gap-2 self-start rounded-[10px] border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-orange-500 hover:text-orange-500 sm:self-auto"
          >
            Talk to our team <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
          <div>
            <Link href="/" className="flex items-center gap-3" aria-label={`${BRAND.name} home`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/logo-emblem.png" alt="" width={48} height={48} className="h-12 w-12 rounded-full" />
              <span>
                <strong className="block text-[1.05rem] font-extrabold leading-tight">{BRAND.name}</strong>
                <small className="block text-[0.62rem] font-bold tracking-[0.22em] text-orange-500">{BRAND.motif}</small>
              </span>
            </Link>
            <p className="mt-4 text-[0.95rem] font-semibold text-white/90">{BRAND.slogan}</p>
            <p className="mt-2 max-w-xs text-[0.88rem] leading-relaxed text-white/60">
              Cancer awareness, care navigation and community support in Vasai–Virar and Mumbai.
            </p>
            <div className="mt-5 flex gap-2" aria-label="Follow Avinya Care Foundation">
              {SOCIAL_ICON_NAMES.map((key) => (
                <a
                  key={key}
                  href={BRAND.socials[key].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[9px] border border-white/15 text-[#ffe4d1] transition-colors hover:bg-white/10 hover:text-white"
                  aria-label={`${BRAND.socials[key].label} — ${BRAND.socials[key].handle}`}
                  title={`${BRAND.socials[key].label} (${BRAND.socials[key].handle})`}
                >
                  <SocialIcon name={key} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Explore the foundation">
            <h2 className="text-[0.9rem] font-bold text-white">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE_LINKS.map((link) =>
                'external' in link && link.external ? (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[0.9rem] text-white/80 transition-colors hover:text-white"
                    >
                      {link.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ) : (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[0.9rem] text-white/80 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <nav aria-label="Support and participation">
            <h2 className="text-[0.85rem] font-semibold text-white/55">Get involved</h2>
            <ul className="mt-4 space-y-2.5">
              {INVOLVED_LINKS.map((link) =>
                'external' in link && link.external ? (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[0.9rem] text-white/80 transition-colors hover:text-white"
                    >
                      {link.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ) : (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[0.9rem] text-white/80 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
              <li>
                <button
                  type="button"
                  onClick={() => open('donation-guide')}
                  className="text-left text-[0.9rem] text-white/80 transition-colors hover:text-white"
                >
                  Contribution enquiries
                </button>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.85rem] font-semibold text-white/55">Talk to our team</h2>
            <ul className="mt-4 space-y-3 text-[0.9rem]">
              <li>
                <a href={BRAND.phoneTel} className="inline-flex items-center gap-2 font-bold text-white transition-colors hover:text-orange-500">
                  <Phone className="h-4 w-4 text-orange-500" aria-hidden="true" />
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="inline-flex items-center gap-2 break-all text-white/80 transition-colors hover:text-white">
                  <Mail className="h-4 w-4 text-orange-500" aria-hidden="true" />
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/80 transition-colors hover:text-white"
                >
                  <SocialIcon name="whatsapp" className="h-4 w-4 text-blue-500" />
                  Message on WhatsApp ↗
                </a>
              </li>
              <li className="text-[0.82rem] text-white/70">
                UPI: <strong className="break-all text-white/90">{BRAND.upiId}</strong>{' '}
                <a href="/assets/payments/avinya-upi-payment-card.png" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                  View payment QR ↗
                </a>
              </li>
              <li className="text-[0.85rem] leading-relaxed text-white/70">
                <address className="not-italic">
                  {BRAND.addressLine1},<br />
                  {BRAND.addressLine2}
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-[0.82rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {BRAND.name}. All rights reserved.</p>
          <nav aria-label="Legal information" className="flex flex-wrap gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of use
            </Link>
            <Link href="/transparency" className="transition-colors hover:text-white">
              Transparency
            </Link>
          </nav>
          <a href="#top" className="inline-flex items-center gap-1 transition-colors hover:text-white">
            Back to top <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
