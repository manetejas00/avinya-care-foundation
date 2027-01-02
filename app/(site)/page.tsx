import type { Metadata } from 'next';
import Link from 'next/link';
import { faqJsonLd, pageMeta, breadcrumbJsonLd } from '@/lib/seo';
import { FAQ_ITEMS } from '@/content/faqs';
import {
  HomeAboutSection,
  HomeAffordable,
  HomeAwareness,
  HomeCamps,
  HomeContact,
  HomeCsr,
  HomeDonateSection,
  HomeFaq,
  HomeGalleryPreview,
  HomeHero,
  HomeImpact,
  HomeMembershipSection,
  HomeMembersSection,
  HomeMission,
  HomePartnersSection,
  HomePatientSupport,
  HomeProgrammes,
  HomeRacTeaser,
  HomeTeamPreview,
  HomeVision,
} from '@/components/site/home/HomeSections';
import { DiagnosticsBridge } from '@/components/site/home/DiagnosticsBridge';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Avinya Care Foundation | No One Should Face a Health Crisis Alone',
    description:
      'Avinya Care Foundation is a registered public charitable trust established in 2022, focused on cancer awareness, early screening, preventive healthcare, affordable diagnostics and patient support across Maharashtra.',
    path: '/',
  }),
  keywords:
    'cancer awareness Maharashtra, early cancer screening, patient support Maharashtra, Avinya Care Foundation, healthcare NGO Maharashtra, cancer screening camp Maharashtra',
};

export default function HomePage() {
  const jsonLd = [
    breadcrumbJsonLd([{ name: 'Home', path: '/' }]),
    faqJsonLd(FAQ_ITEMS.slice(0, 6)),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HomeHero />
      <HomeMission />
      <HomeVision />
      <HomeRacTeaser />
      <HomeAwareness />
      <HomeAffordable />
      <HomeProgrammes />
      <HomeCamps />
      <HomePatientSupport />
      <HomeAboutSection />
      <HomeTeamPreview />
      <HomeMembersSection />
      <HomePartnersSection />
      <HomeGalleryPreview />
      <HomeImpact />
      <HomeMembershipSection />
      <HomeCsr />
      <HomeDonateSection />
      <DiagnosticsBridge />
      <HomeFaq />
      <HomeContact />

      <section className="bg-paper-50 pb-12" aria-label="Explore more">
        <div className="container-site flex flex-wrap items-center justify-between gap-4">
          <p className="text-[0.92rem] text-muted">New here? Start with our mission or request support from the care team.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/mission" className="text-[0.9rem] font-bold text-blue-700 underline-offset-4 hover:underline">
              Our mission
            </Link>
            <Link href="/members" className="text-[0.9rem] font-bold text-blue-700 underline-offset-4 hover:underline">
              Members
            </Link>
            <Link href="/gallery" className="text-[0.9rem] font-bold text-blue-700 underline-offset-4 hover:underline">
              Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
