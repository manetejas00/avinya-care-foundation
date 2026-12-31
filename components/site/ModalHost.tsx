'use client';

import * as React from 'react';
import { DonateModal } from '@/components/site/modals/DonateModal';
import { DonationGuideModal } from '@/components/site/modals/DonationGuideModal';
import {
  ContactModal,
  CsrModal,
  FeedbackModal,
  GuideModal,
  NewsletterModal,
  SupportModal,
  VolunteerModal,
} from '@/components/site/modals/SimpleModals';
import type { ModalName, ModalOptions } from '@/components/site/modal-context';

interface ModalHostProps {
  active: { name: ModalName; options: ModalOptions } | null;
  onClose: () => void;
}

export function ModalHost({ active, onClose }: ModalHostProps) {
  if (!active) return null;
  const options = active.options ?? {};

  switch (active.name) {
    case 'donate':
      return (
        <DonateModal
          key={`donate-${options.amount ?? 1000}-${options.category ?? ''}`}
          onClose={onClose}
          initialAmount={options.amount}
          initialCategory={options.category}
        />
      );
    case 'support':
      return <SupportModal key="support" onClose={onClose} />;
    case 'contact':
      return <ContactModal key="contact" onClose={onClose} />;
    case 'csr':
      return <CsrModal key="csr" onClose={onClose} />;
    case 'volunteer':
      return <VolunteerModal key="volunteer" onClose={onClose} />;
    case 'newsletter':
      return <NewsletterModal key="newsletter" onClose={onClose} />;
    case 'feedback':
      return <FeedbackModal key="feedback" onClose={onClose} />;
    case 'guide':
      return <GuideModal key={`guide-${options.topic ?? ''}`} onClose={onClose} topic={options.topic} />;
    case 'donation-guide':
      return <DonationGuideModal key="donation-guide" onClose={onClose} />;
    default:
      return null;
  }
}
