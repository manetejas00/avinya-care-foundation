/**
 * RAC Project — verified content module.
 *
 * No verified project information (objectives, services, eligibility,
 * beneficiaries, regions) has been supplied for publication yet, so `enabled`
 * stays false and the page shows an honest status with a WhatsApp enquiry.
 * Do not add invented objectives or achievements — fill this module only from
 * owner-confirmed project material.
 */
export interface RacProjectContent {
  enabled: boolean;
  intro: string | null;
  objectives: string[];
  services: string[];
  eligibility: string[];
  beneficiaries: string[];
  regions: string[];
  process: string[];
  photos: string[];
  faqs: { question: string; answer: string }[];
}

export const RAC_PROJECT: RacProjectContent = {
  enabled: false,
  intro: null,
  objectives: [],
  services: [],
  eligibility: [],
  beneficiaries: [],
  regions: [],
  process: [],
  photos: [],
  faqs: [],
};

export const RAC_PROJECT_SEO = {
  title: 'RAC Project | Avinya Care Foundation',
  description:
    'Information about the RAC Project by Avinya Care Foundation — project objectives, services, eligibility and participation.',
  path: '/rac-project',
};
