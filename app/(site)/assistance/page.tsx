import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { ASSISTANCE } from '@/content/pages';
import { BRAND } from '@/content/brand';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { InfoPageView } from '@/components/site/InfoPage';

export const metadata: Metadata = pageMeta(ASSISTANCE.seo);

export default function AssistancePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Assistance', path: '/assistance' }])),
        }}
      />
      <InfoPageView
        page={ASSISTANCE}
        actions={
          <>
            <a
              href={`mailto:${BRAND.email}?subject=Healthcare%20support%20enquiry`}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] bg-orange-500 px-6 text-[0.95rem] font-bold text-white shadow-[0_6px_16px_rgba(242,107,15,.28)] transition-colors hover:bg-orange-600"
            >
              Email our team <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={BRAND.phoneTel}
              className="inline-flex h-13 items-center justify-center rounded-[10px] border border-white/25 bg-white/5 px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Call 744 744 1116
            </a>
            <a
              href={BRAND.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] border border-white/25 bg-white/5 px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-white/10"
            >
              WhatsApp <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </>
        }
      />
    </>
  );
}
