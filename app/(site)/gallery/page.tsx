import type { Metadata } from 'next';
import { Camera } from 'lucide-react';
import { canonical, pageMeta } from '@/lib/seo';
import { BRAND } from '@/content/brand';
import { getGallerySnapshot } from '@/lib/snapshot';
import { Badge } from '@/components/ui/badge';
import { GalleryClient } from '@/components/site/gallery/GalleryClient';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Our Community Work | AvinyaCareFoundation',
    description:
      'Explore the visual journey of AvinyaCareFoundation â€” healthcare drives, patient support, awareness campaigns, and community impact across Mumbai-Virar.',
    path: '/gallery',
  }),
  keywords:
    'AvinyaCareFoundation gallery, healthcare photos, medical drives pictures, community impact, patient stories',
};

export default function GalleryPage() {
  const items = getGallerySnapshot();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Impact Gallery | AvinyaCareFoundation',
    url: canonical('/gallery'),
    description: 'A visual record of our medical camps, patient support programs, and community initiatives.',
    isPartOf: { '@type': 'WebSite', name: 'AvinyaCareFoundation', url: `${BRAND.siteUrl}/` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="on-dark relative overflow-hidden bg-forest-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,117,40,.18),transparent_55%)]" aria-hidden="true" />
        <div className="container-site relative py-16 md:py-24">
          <Badge tone="onDark">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" /> Our community work
          </Badge>
          <h1 className="display-title mt-5 text-[clamp(2.8rem,6vw,5rem)] text-white">
            Our <span className="text-orange-500">stories</span>
          </h1>
          <p className="mt-5 max-w-[54ch] text-[1.06rem] leading-relaxed text-white/80">
            Moments of hope, awareness, and frontline healthcare impact captured across the Mumbai-Virar region.
          </p>
          <p className="mt-4 max-w-[60ch] text-[0.82rem] text-white/55">
            Archive media â€” event details and publication permissions require foundation confirmation where noted.
          </p>
        </div>
      </section>

      <GalleryClient initial={items} />
    </>
  );
}
