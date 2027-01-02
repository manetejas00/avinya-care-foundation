import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { pageMeta, canonical, breadcrumbJsonLd } from '@/lib/seo';
import { HomeAwareness, HomeAffordable, HomeProgrammes } from '@/components/site/home/HomeSections';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Our Services & Healthcare Programmes | AvinyaCareFoundation',
    description:
      'Explore Avinya Care Foundation healthcare programmes â€” cancer awareness and early screening, care navigation and patient support, and affordable diagnostic access across Vasaiâ€“Virar and Mumbai.',
    path: '/services',
  }),
  keywords:
    'healthcare NGO services Maharashtra, cancer care navigation, early detection camps, patient support, dialysis assistance, blood donation drives Maharashtra',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Our Services & Healthcare Programmes | AvinyaCareFoundation',
  url: canonical('/services'),
  description: 'Healthcare programmes, care navigation and support services across Vasaiâ€“Virar and Mumbai.',
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([jsonLd, breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])]),
        }}
      />
      <section className="border-b border-line bg-paper-50" aria-labelledby="services-title">
        <div className="container-site py-12 md:py-16">
          <p className="eyebrow">Our services</p>
          <h1 id="services-title" className="display-title mt-3 max-w-3xl text-[clamp(1.9rem,3.8vw,2.8rem)]">
            Healthcare programmes and care navigation.
          </h1>
          <p className="mt-4 max-w-[64ch] text-[1.02rem] leading-relaxed text-muted">
            Avinya Care Foundation helps people in Vasaiâ€“Virar and Mumbai explore healthcare information and support options.
            Contact the team to confirm the services, eligibility, funding and providers currently available.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Button asChild variant="primary" size="lg">
              <Link href="/assistance">
                Request support <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <WhatsAppButton topic="healthcareAssistance" label="Ask about services" variant="outline" size="lg" />
          </div>
        </div>
      </section>

      <HomeProgrammes />
      <HomeAwareness />
      <HomeAffordable />
    </>
  );
}
