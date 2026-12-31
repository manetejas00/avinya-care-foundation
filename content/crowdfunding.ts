export interface CrowdfundingCampaign {
  campaign_id: string;
  title: string;
  slug?: string;
  category: string;
  category_label?: string;
  tag_label?: string;
  location?: string;
  hospital_name?: string;
  goal_amount: number;
  raised_amount: number;
  donor_count: number;
  target_timeline?: string;
  description: string;
  image: string;
  alt_text?: string;
  whatsapp_text?: string;
  donation_category?: string;
  is_spotlight: number;
  is_tax_exempt: number;
  is_published: number;
  sort_order: number;
}

export interface CrowdfundingSnapshot {
  spotlight: CrowdfundingCampaign | null;
  campaigns: CrowdfundingCampaign[];
  all: CrowdfundingCampaign[];
}

export const CROWDFUNDING_HERO = {
  badge: 'Community healthcare support',
  titleLead: 'No life lost due to',
  titleAccent: 'lack of funds.',
  titleAccent2: 'Medical crowdfunding.',
  subtitle:
    'Support patient assistance and proposed community healthcare projects. Confirm the purpose, payment route and documentation with the foundation before contributing.',
  primaryCta: 'Explore project proposals',
  secondaryCta: 'Start a fundraiser / seek help',
  note: 'Project proposals require foundation confirmation. Verified financial and outcome reports are not published here.',
};

export const CROWDFUNDING_FILTERS = [
  { id: 'all', label: 'All projects' },
  { id: 'infrastructure', label: 'Hospital construction' },
  { id: 'equipment', label: 'Medical equipment' },
  { id: 'camps', label: 'Community health camps' },
] as const;

export const CROWDFUNDING_TRUST = {
  eyebrow: 'Documentation & donor questions',
  title: 'Understand your contribution',
  intro: 'Review available documentation and ask questions before contributing.',
  pillars: [
    {
      icon: 'building',
      title: 'Purpose-specific fund use',
      description:
        'Ask how money will be used and settled for your chosen purpose. Infrastructure proposals are distinct from patient treatment support.',
    },
    {
      icon: 'sparkles',
      title: 'Fees and fund use',
      description: 'Ask for any processing or administrative charges and how they are funded before contributing.',
    },
    {
      icon: 'stethoscope',
      title: 'Case review information',
      description:
        'Request information about the review process and supporting documents for any patient appeal. Publication is not a guarantee of clinical outcome.',
    },
    {
      icon: 'landmark',
      title: 'Statutory compliance',
      description:
        'Request current registration certificates, validity details and available financial reports from the foundation.',
    },
  ],
};

export const CROWDFUNDING_FAQ = [
  {
    question: 'How do I get my Section 80G Tax Exemption Certificate?',
    answer:
      'This website records donation interest. Ask the team to confirm the contribution process, current approval validity, receipt eligibility and applicable documentation before contributing.',
  },
  {
    question: 'Are donations paid directly to the patient or the hospital?',
    answer:
      'Patient relief and infrastructure proposals have different fund uses. Ask for the recipient, approved budget, settlement process and reporting arrangements for your selected purpose before paying.',
  },
  {
    question: 'What payment methods can I use to donate?',
    answer:
      'This website currently records donation interest. Contact the foundation to confirm an approved payment route. International contributions are not enabled on this website; do not send one without confirmed authorization and banking instructions.',
  },
  {
    question: 'How can a patient or hospital apply for medical crowdfunding?',
    answer:
      'Request a callback with your contact details and location. Ask the team about eligibility, review steps, required documents and expected response time. A request does not guarantee assistance or publication of a fundraiser.',
  },
  {
    question: 'Does AvinyaCareFoundation charge any commission or platform fees?',
    answer:
      'Confirm any payment processing or administrative charges, who pays them and how the selected purpose is funded before contributing. This website does not calculate or collect a platform fee.',
  },
];

export const CROWDFUNDING_CALCULATOR = {
  title: 'Choose a contribution',
  intro:
    'Donation interest is recorded first. No payment is taken by this form. Ask the foundation to confirm the payment route, project budget, fees and applicable receipt before paying.',
  label: 'Amount in rupees (minimum ₹100)',
  taxNote:
    'Tax eligibility and any deduction depend on the applicable rules and your circumstances. We do not estimate tax savings. Consult your tax advisor.',
  guideLink: 'Payment, receipts and donor support',
  impactText:
    'Contributions support the selected purpose, subject to review and available funding. A particular treatment or beneficiary count is not guaranteed.',
};

export const CROWDFUNDING_CTA = {
  title: 'Facing an urgent medical crisis?',
  description:
    'For financial assistance enquiries, request a callback with your contact details and location. This is not an emergency service. Availability, documents and response time must be confirmed; do not wait for a website reply if urgent medical care is needed.',
  action: 'Request financial aid',
};

export const CROWDFUNDING_SEO = {
  title: 'Medical Crowdfunding & Emergency Relief | AvinyaCareFoundation',
  description:
    'Explore patient support and proposed community healthcare projects. Confirm project details and payment arrangements before contributing.',
  path: '/crowdfunding',
};

export function campaignImagePath(image: string): string {
  if (!image) return '/assets/optimized/mobile_ambulance_clinic-800.webp';
  if (image.startsWith('http') || image.startsWith('/')) return image;
  return `/${image.replace(/^\/+/, '')}`;
}
