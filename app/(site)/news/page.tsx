import type { Metadata } from 'next';
import { pageMeta, canonical } from '@/lib/seo';
import { PageHero } from '@/components/site/PageHero';
import { NewsSection } from '@/components/site/NewsSection';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Health News & Updates | AvinyaCareFoundation',
    description:
      'Selected external healthcare and oncology articles, including archived reports, curated by AvinyaCareFoundation. Check each article’s publication date and original source.',
    path: '/news',
  }),
  keywords: 'health news, cancer awareness articles, oncology updates, healthcare reading, AvinyaCareFoundation news',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Health News & Updates | AvinyaCareFoundation',
  url: canonical('/news'),
  description: 'Selected external healthcare and oncology reading, with original sources and publication dates.',
};

export default function NewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Health news & updates"
        title="Healthcare reading worth your time."
        description="Selected external healthcare articles, including archived reports. Check each article’s publication date and original source before relying on it for health decisions."
      />
      <NewsSection />
    </>
  );
}
