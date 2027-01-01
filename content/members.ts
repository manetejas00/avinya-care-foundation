export interface ApprovedMember {
  name: string;
  year?: number;
}

/**
 * Approved public member names (with consent).
 * Source of truth for the /members directory. Only names are stored here —
 * never phone numbers, email addresses, addresses or Google Form responses.
 * Populate from approved membership records; keep empty until consent is confirmed.
 */
export const MEMBERS_SEO = {
  title: 'Foundation Members | Avinya Care Foundation',
  description:
    'Approved member directory of Avinya Care Foundation. Membership is free — become a member through the official Google Form.',
  path: '/members',
};
