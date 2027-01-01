'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';
import { BRAND } from '@/content/brand';
import { useModal } from '@/components/site/modal-context';
import { SocialIcon, SOCIAL_ICON_NAMES } from '@/components/site/SocialIcon';
import { diagnosticsUrl } from '@/content/integration';
import { waLink } from '@/lib/whatsapp';

const EXPLORE_LINKS = [
  { label: 'About us', href: '/about' },
  { label: 'Our mission', href: '/mission' },
  { label: 'Our Health Camps', href: '/camps' },
  { label: 'Healthcare programmes', href: '/services' },
  { label: 'RAC Project', href: '/rac-project' },
  { label: 'Members', href: '/members' },
  { label: 'Photo gallery', href: '/gallery' },
  { label: 'Diagnostics', href: '/diagnostic-services' },
  { label: 'Health news & updates', href: '/news' },
  { label: 'Contact & help desk', href: '/contact' },
  { label: 'FAQs', href: '/faqs' },
];

const INVOLVED_LINKS = [
  { label: 'Donate', href: '/donate' },
  { label: 'Patient support', href: '/assistance' },
  { label: 'Volunteer with us', href: '/get-involved#volunteer' },
  { label: 'CSR & partnerships', href: '/get-involved#partnerships' },
  { label: 'Our campaigns', href: '/crowdfunding' },
  { label: 'Documents & transparency', href: '/transparency' },
];

const DIAGNOSTICS_LINKS = [
  { label: 'Explore Diagnostic Tests', href: diagnosticsUrl('/tests'), external: true },
  { label: 'Cancer Marker Tests', href: diagnosticsUrl('/cancer-screening'), external: true },
  { label: 'Preventive Health Packages', href: diagnosticsUrl('/health-packages'), external: true },
  { label: 'Eye Care', href: diagnosticsUrl('/eye-care'), external: true },
  { label: 'Healthcare Assistance', href: diagnosticsUrl('/insurance'), external: true },
];

export function Footer() {
  const { open } = useModal();

  return (
    <footer className="border-t border-line bg-white text-ink" aria-label="Site footer">
      <div className="container-site">
        <div className="flex flex-col gap-6 border-b border-line py-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Care starts with connection</p>
            <p className="mt-2 text-[clamp(1.7rem,3.2vw,2.4rem)] font-extrabold leading-tight text-navy-900">
              A little support.
              <br />
              A meaningful difference.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={BRAND.phoneTel}
              className="inline-flex items-center gap-2 self-start rounded-[10px] border border-navy-900/15 px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:border-orange-500 hover:text-orange-700"
            >
              <Phone className="h-4 w-4" aria-hidden="true" /> Talk to our team
            </a>
            <a
              href={waLink('general')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-[10px] bg-orange-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600"
            >
              WhatsApp us <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_0.9fr_1.1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3" aria-label={`${BRAND.name} home`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/logo-emblem.png" alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
              <span>
                <strong className="block text-[1rem] font-extrabold leading-tight text-navy-900">{BRAND.name}</strong>
                <small className="block text-[0.62rem] font-bold tracking-[0.22em] text-orange-600">{BRAND.motif}</small>
              </span>
            </Link>
            <p className="mt-4 text-[0.95rem] font-semibold text-navy-900">{BRAND.slogan}</p>
            <p className="mt-2 max-w-xs text-[0.88rem] leading-relaxed text-muted">
              Cancer awareness, early screening support and patient care navigation in Vasai–Virar and Mumbai.
            </p>
            <div className="mt-5 flex gap-2" aria-label="Follow Avinya Care Foundation">
              {SOCIAL_ICON_NAMES.map((key) => (
                <a
                  key={key}
                  href={BRAND.socials[key].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[9px] border border-line text-navy-800 transition-colors hover:border-orange-300 hover:bg-orange-50"
                  aria-label={`${BRAND.socials[key].label} — ${BRAND.socials[key].handle}`}
                  title={`${BRAND.socials[key].label} (${BRAND.socials[key].handle})`}
                >
                  <SocialIcon name={key} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Explore the foundation">
            <h2 className="text-[0.9rem] font-bold text-navy-900">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[0.9rem] text-muted transition-colors hover:text-navy-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Support and participation">
            <h2 className="text-[0.9rem] font-bold text-navy-900">Get involved</h2>
            <ul className="mt-4 space-y-2.5">
              {INVOLVED_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[0.9rem] text-muted transition-colors hover:text-navy-900">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => open('donation-guide')}
                  className="text-left text-[0.9rem] text-muted transition-colors hover:text-navy-900"
                >
                  Contribution enquiries
                </button>
              </li>
            </ul>
          </nav>

          <nav aria-label="Avinya Diagnostics">
            <h2 className="text-[0.9rem] font-bold text-navy-900">Avinya Diagnostics</h2>
            <ul className="mt-4 space-y-2.5">
              {DIAGNOSTICS_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[0.9rem] text-muted transition-colors hover:text-navy-900"
                  >
                    {link.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.9rem] font-bold text-navy-900">Contact</h2>
            <ul className="mt-4 space-y-3 text-[0.9rem]">
              <li>
                <a href={BRAND.phoneTel} className="inline-flex items-center gap-2 font-bold text-navy-900 transition-colors hover:text-orange-700">
                  <Phone className="h-4 w-4 text-orange-600" aria-hidden="true" />
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="inline-flex items-center gap-2 break-all text-muted transition-colors hover:text-navy-900">
                  <Mail className="h-4 w-4 text-orange-600" aria-hidden="true" />
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-navy-900"
                >
                  <SocialIcon name="whatsapp" className="h-4 w-4 text-blue-700" />
                  Message on WhatsApp ↗
                </a>
              </li>
              <li className="text-[0.82rem] text-muted">
                UPI: <strong className="break-all text-navy-900">{BRAND.upiId}</strong>{' '}
                <a href="/assets/payments/avinya-upi-payment-card.png" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-navy-900">
                  View payment QR ↗
                </a>
              </li>
              <li className="flex gap-2 text-[0.85rem] leading-relaxed text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" />
                <address className="not-italic">
                  {BRAND.addressLine1},<br />
                  {BRAND.addressLine2}
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line py-6 text-[0.82rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {BRAND.name}. All rights reserved.</p>
          <nav aria-label="Legal information" className="flex flex-wrap gap-5">
            <Link href="/privacy" className="transition-colors hover:text-navy-900">
              Privacy policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-navy-900">
              Terms of use
            </Link>
            <Link href="/transparency" className="transition-colors hover:text-navy-900">
              Transparency
            </Link>
          </nav>
          <a href="#top" className="inline-flex items-center gap-1 transition-colors hover:text-navy-900">
            Back to top <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
