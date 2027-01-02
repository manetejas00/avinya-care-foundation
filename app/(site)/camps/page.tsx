import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CalendarDays, ShieldCheck } from 'lucide-react';
import { pageMeta, canonical, breadcrumbJsonLd } from '@/lib/seo';
import { BRAND } from '@/content/brand';
import { HEALTH_CAMPS } from '@/content/camps';
import { CampsClient } from '@/components/site/camps/CampsClient';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Our Health Camps | AvinyaCareFoundation',
    description:
      'Explore upcoming and completed healthcare camps by Avinya Care Foundation â€” cancer awareness, early-screening camps and community health checkups across Vasaiâ€“Virar and Mumbai.',
    path: '/camps',
  }),
  keywords: 'health camps Maharashtra, cancer screening camp Maharashtra, health checkup camp, Avinya Care Foundation camps',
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            jsonLd,
            breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Our Health Camps', path: '/camps' }]),
          ]),
        }}
      />
      <section className="border-b border-line bg-paper-50" aria-labelledby="camps-title">
        <div className="container-site py-12 md:py-16">
          <p className="eyebrow">Avinya Care Foundation</p>
          <h1 id="camps-title" className="display-title mt-3 max-w-3xl text-[clamp(1.9rem,3.8vw,2.8rem)]">
            Our Health Camps
          </h1>
          <p className="mt-4 max-w-[64ch] text-[1.02rem] leading-relaxed text-muted">
            Cancer-awareness drives, early-screening camps and community health checkups across Vasaiâ€“Virar and Mumbai. See
            upcoming camps and the camps we have already conducted, with status, services and venue details for each.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Button asChild variant="primary" size="lg">
              <Link href="#camps-list-title">
                Explore camps <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <WhatsAppButton topic="camp" label="Ask about a camp" variant="outline" size="lg" />
            <a
              href={BRAND.phoneTel}
              className="inline-flex h-13 items-center gap-2 rounded-[10px] border border-line bg-white px-5 text-[0.9rem] font-semibold text-navy-900 hover:border-orange-300"
            >
              Call {BRAND.phoneDisplay}
            </a>
          </div>
          <p className="mt-5 flex items-center gap-2 text-[0.82rem] text-muted">
            <CalendarDays className="h-4 w-4" aria-hidden="true" /> Status is calculated from each camp&apos;s date and time in
            IST, with authorised admin overrides.
          </p>
        </div>
      </section>

      <CampsClient camps={HEALTH_CAMPS} />

      <section className="border-t border-line bg-paper-50 py-10">
        <div className="container-site flex items-start gap-3 text-[0.84rem] leading-relaxed text-muted">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2f8f5b]" aria-hidden="true" />
          <p>
            Camp participation requests are handled directly with the foundation team on WhatsApp or phone. A request is not a
            medical appointment or a confirmed seat â€” camp services, clinical team and timings are confirmed by the
            foundation for each camp. Screening discussions are not a diagnosis.
          </p>
        </div>
      </section>
    </>
  );
}
