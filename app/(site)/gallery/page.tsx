import type { Metadata } from 'next';
import { Camera } from 'lucide-react';
import { canonical, pageMeta, breadcrumbJsonLd } from '@/lib/seo';
import { BRAND } from '@/content/brand';
import { getGallerySnapshot } from '@/lib/snapshot';
import { GalleryClient } from '@/components/site/gallery/GalleryClient';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Gallery & Community Activities | AvinyaCareFoundation',
    description:
      'Explore photographs and videos from Avinya Care Foundation — cancer awareness, healthcare camps, community activities, patient support and foundation events across Vasai–Virar and Mumbai.',
    path: '/gallery',
  }),
  keywords:
    'AvinyaCareFoundation gallery, healthcare camps photos, cancer awareness activities, community activities, patient support',
};

export default function GalleryPage() {
  const items = getGallerySnapshot();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Gallery & Community Activities | AvinyaCareFoundation',
    url: canonical('/gallery'),
    description: 'A visual record of our healthcare camps, patient support programmes and community initiatives.',
    isPartOf: { '@type': 'WebSite', name: 'AvinyaCareFoundation', url: `${BRAND.siteUrl}/` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([jsonLd, breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Gallery', path: '/gallery' }])]),
        }}
      />

      <section className="border-b border-line bg-paper-50" aria-labelledby="gallery-title">
        <div className="container-site py-12 md:py-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[0.74rem] font-extrabold uppercase tracking-[0.09em] text-orange-700">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" /> Gallery
          </p>
          <h1 id="gallery-title" className="display-title mt-4 max-w-3xl text-[clamp(1.9rem,3.8vw,2.8rem)]">
            Gallery &amp; community activities
          </h1>
          <p className="mt-4 max-w-[64ch] text-[1.02rem] leading-relaxed text-muted">
            Moments from cancer awareness drives, healthcare camps, community activities, patient support and foundation
            events across Vasai–Virar and Mumbai.
          </p>
          <p className="mt-3 max-w-[64ch] text-[0.84rem] text-muted">
            Event photographs are published with permission. Illustrative imagery is labelled separately and never presented
            as an actual foundation event.
          </p>
        </div>
      </section>

      <GalleryClient initial={items} />
    </>
  );
}
