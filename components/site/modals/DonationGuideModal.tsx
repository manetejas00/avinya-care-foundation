'use client';

import * as React from 'react';
import { Dialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ModalShell } from '@/components/site/modals/modal-shell';
import { UpiPanel } from '@/components/site/modals/UpiPanel';
import { BRAND } from '@/content/brand';

const SECTIONS = [
  {
    heading: 'Interest is not payment',
    body: 'The donation form records your interest and requested purpose. It does not process a payment. A reference or acknowledgement does not prove money was received.',
  },
  {
    heading: 'Confirm before paying',
    body: 'Ask the foundation for the approved payment route, recipient, purpose, any charges and settlement process. Patient assistance and infrastructure proposals use funds differently. International contributions are not enabled on this website; obtain confirmed authorization and banking instructions before considering one.',
  },
  {
    heading: 'Receipts and tax',
    body: 'A paid receipt can follow only after payment is verified. An acknowledgement is not a statutory tax certificate. Ask for current approval details and applicable certificate arrangements; consult your tax advisor about eligibility. This website does not calculate tax savings.',
  },
  {
    heading: 'Anonymous giving',
    body: 'Request anonymity for public display if preferred. It does not mean the foundation can omit records it is required to retain. Avoid sending PAN or identity documents until the team confirms why they are needed and how to provide them securely.',
  },
  {
    heading: 'Payment issues and refund enquiries',
    body: 'For a missing receipt, correction, payment query, cancellation or refund request, contact info@avinyacarefoundation.org with your request reference, payment date and amount. Do not email card details, passwords or banking codes. Ask for the applicable refund conditions and processing time before payment.',
  },
];

export function DonationGuideModal({ onClose }: { onClose: () => void }) {
  return (
    <Dialog open onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <ModalShell
        title="Donation & receipt guide"
        description="Know the status of your contribution."
        kicker="Before you contribute"
        wide
      >
        <div className="space-y-5">
          <UpiPanel />
          <div className="space-y-4">
            {SECTIONS.map((section) => (
              <section key={section.heading}>
                <h3 className="text-[0.98rem] font-bold text-forest-900">{section.heading}</h3>
                <p className="mt-1 text-[0.92rem] leading-relaxed text-muted">{section.body}</p>
              </section>
            ))}
          </div>
          <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row">
            <Button asChild variant="primary" className="flex-1">
              <a href={`mailto:${BRAND.email}`}>Ask our team ↗</a>
            </Button>
            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
              Close guide
            </Button>
          </div>
        </div>
      </ModalShell>
    </Dialog>
  );
}
