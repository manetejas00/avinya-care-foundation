import type { Metadata } from 'next';
import { TRANSPARENCY } from '@/content/pages';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { InfoPageView } from '@/components/site/InfoPage';

export const metadata: Metadata = pageMeta(TRANSPARENCY.seo);

export default function TransparencyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Transparency', path: '/transparency' }])),
        }}
      />
      <InfoPageView page={TRANSPARENCY} />
    </>
  );
}
