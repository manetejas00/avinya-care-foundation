import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { pageMeta, canonical } from '@/lib/seo';
import { PageHero } from '@/components/site/PageHero';
import { HomeHealthConnect, HomeStages } from '@/components/site/home/HomeSections';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Our Services & Healthcare Programmes | AvinyaCareFoundation',
    description:
      'Explore AvinyaCareFoundation healthcare programmes — blood donation drives, dialysis assistance, cataract and heart care navigation, cancer care support, early detection camps and Care Navigation consultations across Vasai–Virar and Mumbai.',
    path: '/services',
  }),
  keywords:
    'healthcare NGO services Mumbai, cancer care navigation, early detection camps, Care Navigation consultations, dialysis assistance, blood donation drives Virar',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Our Services & Healthcare Programmes | AvinyaCareFoundation',
  url: canonical('/services'),
  description: 'Healthcare programmes, care navigation and support services across Vasai–Virar and Mumbai.',
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Healthcare programmes and <span className="text-orange-400">care navigation.</span>
          </>
        }
        description="AvinyaCareFoundation helps people in Vasai–Virar and Mumbai explore healthcare information and support options. Contact the team to confirm the services, eligibility, funding and providers currently available."
      >
        <Button asChild variant="primary" size="lg">
          <Link href="/assistance">
            Request support <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="onDark" size="lg">
          <Link href="/donate">Donate</Link>
        </Button>
      </PageHero>

      <HomeStages />
      <HomeHealthConnect />
    </>
  );
}
