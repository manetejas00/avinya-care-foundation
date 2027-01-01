import { BRAND } from '@/content/brand';

/**
 * Prefilled WhatsApp messages for Avinya Care Foundation.
 * Only generic, non-identifying context is included — never medical details,
 * phone numbers, reports or other personal information.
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

export function waLinkForMessage(message: string): string {
  return `${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function waLink(topic: WhatsAppTopic = 'general'): string {
  return waLinkForMessage(WHATSAPP_TEMPLATES[topic]);
}
