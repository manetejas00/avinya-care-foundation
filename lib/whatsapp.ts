import { BRAND } from '@/content/brand';

/**
 * Prefilled WhatsApp messages for Avinya Care Foundation.
 * Only general, non-identifying context is included — never medical reports,
 * government IDs, payment credentials or private registration data.
 */
export const WHATSAPP_TEMPLATES = {
  general:
    'Hello Avinya Care Foundation,\n\nI would like to know more about your cancer screening and patient support services.\n\nPlease guide me regarding availability, eligibility and the next steps.\n\nThank you.',
  screening:
    'Hello Avinya Care Foundation,\n\nI would like to know more about your cancer awareness and early screening initiatives.\n\nPlease guide me regarding availability, eligibility and the next steps.\n\nThank you.',
  patientSupport:
    'Hello Avinya Care Foundation,\n\nI would like to request healthcare assistance and patient support.\n\nPlease guide me regarding the process, eligibility and the documents required.\n\nThank you.',
  camp:
    'Hello Avinya Care Foundation,\n\nI would like to ask about your health camps — upcoming camp dates, available services, eligibility and how to participate.\n\nThank you.',
  volunteer:
    'Hello Avinya Care Foundation,\n\nI am interested in volunteering with the foundation. Please share current opportunities and the next steps.\n\nThank you.',
  partnership:
    'Hello Avinya Care Foundation,\n\nI would like to discuss a partnership or collaboration with the foundation.\n\nPlease share the next steps.\n\nThank you.',
  csr:
    'Hello Avinya Care Foundation,\n\nI would like to explore CSR partnership opportunities with the foundation.\n\nPlease share details about current initiatives and how to proceed.\n\nThank you.',
  healthcareAssistance:
    'Hello Avinya Care Foundation,\n\nI would like to ask about the healthcare assistance services currently available.\n\nPlease guide me regarding eligibility and the next steps.\n\nThank you.',
  membership:
    'Hello Avinya Care Foundation,\n\nI would like to become a free member of the foundation. Please share the membership details and the next steps.\n\nThank you.',
  racProject:
    'Hello Avinya Care Foundation,\n\nI would like to know more about the RAC Project — its objectives, services and how to participate.\n\nThank you.',
} as const;

export type WhatsAppTopic = keyof typeof WHATSAPP_TEMPLATES;

export interface FoundationEnquiryDetails {
  serviceName: string;
  category?: string;
  includedItems?: readonly string[];
  pageUrl?: string;
}

const TOPIC_ENQUIRY: Record<WhatsAppTopic, { serviceName: string; category: string }> = {
  general: { serviceName: 'Cancer screening and patient support services', category: 'General enquiry' },
  screening: { serviceName: 'Cancer awareness and early screening initiative', category: 'Cancer screening' },
  patientSupport: { serviceName: 'Healthcare assistance and patient support', category: 'Patient support' },
  camp: { serviceName: 'Health camp dates, services and participation', category: 'Health camps' },
  volunteer: { serviceName: 'Volunteering opportunities', category: 'Volunteers' },
  partnership: { serviceName: 'Partnership and collaboration', category: 'Partnerships' },
  csr: { serviceName: 'CSR partnership opportunity', category: 'CSR' },
  healthcareAssistance: { serviceName: 'Healthcare assistance services', category: 'Healthcare assistance' },
  membership: { serviceName: 'Free Foundation membership', category: 'Membership' },
  racProject: { serviceName: 'RAC Project information and participation', category: 'RAC Project' },
};

export function waLinkForMessage(message: string): string {
  return `${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * Standard editable enquiry template shared by Foundation WhatsApp CTAs.
 * It deliberately excludes prices, payment details and sensitive personal data.
 */
export function buildFoundationEnquiryMessage(details: FoundationEnquiryDetails): string {
  const lines = [
    'Hello, I would like to enquire about the following:',
    '',
    'Enquiry Details (Automatically Filled)',
    '',
    `* Test/Package/Service Name: ${details.serviceName}`,
  ];

  const includedItems = [...new Set((details.includedItems ?? []).map((item) => item.trim()).filter(Boolean))];
  if (includedItems.length > 0) {
    lines.push(`* Included Tests/Services: ${includedItems.join('; ')}`);
  }
  if (details.category) {
    lines.push(`* Service Category: ${details.category}`);
  }
  if (details.pageUrl) {
    lines.push(`* Website Page Link: ${details.pageUrl}`);
  }

  lines.push(
    '',
    'Patient Details (User Can Fill)',
    '',
    '* Name:',
    '* Age:',
    '* Gender:',
    '* Location:',
    '* Preferred Appointment Date:',
    '* Home Collection Required:',
    '* Additional Requirements:',
    '',
    'Please share availability and further details.',
  );

  return lines.join('\n');
}

export function waEnquiryLink(details: FoundationEnquiryDetails): string {
  return waLinkForMessage(buildFoundationEnquiryMessage(details));
}

export function waLink(topic: WhatsAppTopic = 'general', pageUrl?: string): string {
  const meta = TOPIC_ENQUIRY[topic];
  return waEnquiryLink({ ...meta, pageUrl });
}
