import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CalendarDays, ExternalLink, Phone } from 'lucide-react';
import { pageMeta, canonical } from '@/lib/seo';
import { BRAND } from '@/content/brand';
import { HEALTH_CAMPS } from '@/content/camps';
import { CampsClient } from '@/components/site/camps/CampsClient';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Our Health Camps | AvinyaCareFoundation',
    description:
      'Explore upcoming and previously conducted healthcare camps by Avinya Care Foundation — cancer awareness, early-screening camps, community health checkups and Google Form pre-registration.',
    path: '/camps',
  }),
  keywords: 'health camps Mumbai, cancer screening camp Virar, free health checkup camp, Avinya Care Foundation camps',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Our Health Camps | AvinyaCareFoundation',
  url: canonical('/camps'),
  itemListElement: HEALTH_CAMPS.map((camp, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: camp.title,
    url: canonical(`/camps/${camp.slug}`),
  })),
};

export default function CampsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative overflow-hidden bg-[#0b0d10] text-white">
        <div className="absolute inset-0" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/public/assets/gallery/optimized/images/img-4195.webp" alt="" className="h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,#080a0c_18%,rgba(8,10,12,.85)_48%,rgba(8,10,12,.35))]" />
          <div className="absolute inset-0 bg-[radial-gradient(600px_320px_at_88%_12%,rgba(242,107,15,.28),transparent_65%)]" />
        </div>
        <div className="container-site relative py-14 md:py-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/10 px-3.5 py-1.5 text-[0.74rem] font-extrabold uppercase tracking-[0.09em] text-orange-300">
            Avinya Care Foundation
          </p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2rem,4.4vw,3.3rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
            Our Health Camps
          </h1>
          <p className="mt-4 max-w-[60ch] text-[0.98rem] leading-relaxed text-white/75">
            Cancer-awareness drives, early-screening camps and community health checkups across Vasai–Virar and Mumbai. See
            upcoming camps and the camps we have already conducted, with registration status for each.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Link href="#camps-list-title" className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-orange-500 px-5 text-[0.9rem] font-bold text-white transition-colors hover:bg-orange-600">
              Explore camps <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={BRAND.campFormUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-white/25 px-5 text-[0.9rem] font-bold text-white transition-colors hover:bg-white/10">
              Pre-register via Google Form <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={BRAND.phoneTel} className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-white/15 px-5 text-[0.9rem] font-semibold text-white/80 hover:bg-white/10">
              <Phone className="h-4 w-4" aria-hidden="true" /> {BRAND.phoneDisplay}
            </a>
          </div>
          <p className="mt-5 flex items-center gap-2 text-[0.82rem] text-white/55">
            <CalendarDays className="h-4 w-4" aria-hidden="true" /> Status is calculated from each camp&apos;s date and time in IST, with authorised admin overrides.
          </p>
        </div>
      </section>

      <CampsClient camps={HEALTH_CAMPS} />
    </>
  );
}
