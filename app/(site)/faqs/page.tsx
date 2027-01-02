import type { Metadata } from 'next';
import { pageMeta, faqJsonLd } from '@/lib/seo';
import { FAQ_ITEMS } from '@/content/faqs';
import { PageHero } from '@/components/site/PageHero';
import { FaqExplorer } from '@/components/site/faqs/FaqExplorer';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Frequently Asked Questions | AvinyaCareFoundation',
    description:
      'Answers about Avinya Care Foundation healthcare assistance, health camps and pre-registration, affordable diagnostics with Avinya Diagnostics, donations, crowdfunding, volunteering, and privacy.',
    path: '/faqs',
  }),
  keywords:
    'AvinyaCareFoundation FAQ, health camp registration, healthcare assistance Virar, donate NGO Maharashtra, medical crowdfunding questions',
};

export default function FaqsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQ_ITEMS)) }}
      />
      <PageHero
        eyebrow="Help & answers"
        title={
          <>
            Frequently asked <span className="text-orange-600">questions.</span>
          </>
        }
        description="Clear answers about assistance, camps, diagnostics, donations, and getting involved. If your question is not covered here, the care team is one call away."
      />
      <FaqExplorer />
    </>
  );
}
