import type { Metadata } from 'next';
import { EVENTS } from '@/content/pages';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { InfoPageView } from '@/components/site/InfoPage';

export const metadata: Metadata = pageMeta(EVENTS.seo);

export default function EventsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Events', path: '/events' }])),
        }}
      />
      <InfoPageView page={EVENTS} />
    </>
  );
}
