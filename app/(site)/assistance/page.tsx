import type { Metadata } from 'next';
import { Phone, Mail } from 'lucide-react';
import { ASSISTANCE } from '@/content/pages';
import { BRAND } from '@/content/brand';
import { pageMeta } from '@/lib/seo';
import { InfoPageView } from '@/components/site/InfoPage';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';

export const metadata: Metadata = pageMeta(ASSISTANCE.seo);

export default function AssistancePage() {
  return (
    <InfoPageView
      page={ASSISTANCE}
      actions={
        <>
          <WhatsAppButton topic="patientSupport" label="Request support on WhatsApp" size="lg" />
          <a
            href={BRAND.phoneTel}
            className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] border border-line bg-white px-6 text-[0.95rem] font-semibold text-navy-900 transition-colors hover:border-orange-300"
          >
            <Phone className="h-4 w-4" aria-hidden="true" /> Call {BRAND.phoneDisplay}
          </a>
          <a
            href={`mailto:${BRAND.email}?subject=Healthcare%20support%20enquiry`}
            className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] border border-line bg-white px-6 text-[0.95rem] font-semibold text-navy-900 transition-colors hover:border-orange-300"
          >
            <Mail className="h-4 w-4" aria-hidden="true" /> Email the team
          </a>
        </>
      }
    />
  );
}
