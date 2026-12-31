export interface DiagnosticTest {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice: number;
  avinyaSubsidy: string;
  testsIncluded: string[];
  preparation: string;
  reportTurnaround: string;
  sampleType: string;
  icon: string;
  homeCollection: boolean;
  centreVisit: boolean;
  isPriority: boolean;
  badge: string;
}

export interface CategoryFilter {
  id: string;
  label: string;
  icon: string;
}

export const TEST_CATEGORIES: CategoryFilter[] = [
  { id: 'all', label: 'All tests', icon: 'flask' },
  { id: 'Full Body Checkup', label: 'Full body', icon: 'stethoscope' },
  { id: 'Tumor Markers', label: 'Tumor markers', icon: 'ribbon' },
  { id: 'Heart Tests', label: 'Heart', icon: 'heart' },
  { id: 'Diabetes Tests', label: 'Diabetes', icon: 'droplet' },
  { id: 'Thyroid & Hormones', label: 'Thyroid & hormones', icon: 'activity' },
  { id: "Women's Health", label: "Women's health", icon: 'flower' },
  { id: 'Kidney & Liver', label: 'Kidney & liver', icon: 'test-tube' },
  { id: 'Blood & Fevers', label: 'Blood & fevers', icon: 'thermometer' },
  { id: 'Senior Citizen Health', label: 'Senior citizen', icon: 'heart-handshake' },
];

export const DIAGNOSTIC_HERO_STAGES = [
  {
    step: '01 / Discovery',
    title: 'Find the right diagnostic test',
    description:
      'Explore listed laboratory panels with your clinician. Tumor marker tests do not diagnose or rule out cancer.',
    chips: ['Full body', 'Tumor markers', 'Heart', 'Diabetes', 'Thyroid', "Women's health"],
  },
  {
    step: '02 / Quality assurance',
    title: 'Ask for laboratory and accreditation details',
    description:
      'Ask the assigned provider for the laboratory name, current accreditation scope and who will interpret your results before confirming a request.',
    chips: ['Ask about sample collection', 'Confirm transport arrangements', 'Confirm clinical review'],
  },
  {
    step: '03 / Collection slot',
    title: 'Doorstep collection at your convenience',
    description:
      'Request a preferred collection time. The provider must confirm availability, preparation and the person collecting the sample.',
  },
  {
    step: '04 / Home intake',
    title: 'Safe, sterile doorstep intake',
    description:
      'Enter your address and preferred contact — our phlebotomist arrives with sealed single-use collection kits.',
    facts: [
      { icon: 'home', label: 'Visit', value: 'Home doorstep' },
      { icon: 'phone', label: 'Tracking', value: 'Real-time SMS' },
      { icon: 'shield', label: 'Safety', value: 'Barcoded samples' },
      { icon: 'clock', label: 'Turnaround', value: '24–48 hours' },
    ],
  },
  {
    step: '05 / Digital reports',
    title: 'Instant digital reports on WhatsApp & email',
    description:
      'Receive authenticated PDF lab reports directly on your registered WhatsApp and Email as soon as results are verified.',
  },
] as const;

export const DIAGNOSTIC_HERO = {
  eyebrow: 'Diagnostic booking enquiries',
  titleLines: ['Better insight.', 'More informed care.'],
  subheading:
    'Access subsidized diagnostic tests, clinician-directed laboratory panels, and sample collection subject to confirmation through AvinyaCareFoundation.',
  cta: 'Explore all diagnostic tests',
  caption: 'Illustrative diagnostic care · AI-generated imagery',
  storyboard: '/assets/diagnostics/patient-test-storyboard.jpg',
};

export const DIAGNOSTIC_CATALOG = {
  eyebrow: 'Affordable diagnostics',
  title: 'Preventive health & oncology screening packages',
  subtitle:
    'Explore listed panels and ask the team to confirm laboratory details, prices, collection arrangements and report timing.',
  searchPlaceholder: 'Search diagnostic test, panel, or parameter…',
  emptyTitle: 'No diagnostic tests match your search',
  emptyBody: 'Try a different search term or clear the category filter.',
};

export const BOOKING_SLOTS = [
  { value: '07:30 AM - 08:30 AM', label: '07:30 AM - 08:30 AM (Fasting)' },
  { value: '08:30 AM - 09:30 AM', label: '08:30 AM - 09:30 AM' },
  { value: '09:30 AM - 10:30 AM', label: '09:30 AM - 10:30 AM' },
  { value: '11:00 AM - 12:00 PM', label: '11:00 AM - 12:00 PM' },
] as const;

export const BOOKING_NOTICE =
  'This is a request. The team must confirm the slot, collection availability, final price and any extra charges. Follow preparation instructions from your laboratory or clinician; do not stop medicines without advice. Tests can give false positive or false negative results and require medical interpretation.';

export const DIAGNOSTIC_DISCLAIMER =
  'Diagnostic information shown here is for enquiry purposes. A qualified clinician should guide testing, interpret results and arrange follow-up.';

export const TEST_DETAIL_COPY = {
  backLabel: 'All diagnostic tests',
  includedTitle: 'Tests included',
  preparationTitle: 'Preparation instructions',
  preparationFallback:
    'No specific preparation instructions are listed for this panel. Follow advice from your laboratory or clinician.',
  preparationNote:
    'Preparation information shown here is catalogue guidance. Always follow instructions given by your clinician or the laboratory team.',
  sampleTypeTitle: 'Sample type',
  turnaroundTitle: 'Report turnaround',
  collectionTitle: 'Collection options',
  homeCollection: 'Home sample collection',
  centreVisit: 'Diagnostic centre visit',
  confirmNote: 'Availability and final charges must be confirmed by the team.',
  requestTitle: 'Request this diagnostic test',
  requestNote:
    'Submitting a request does not confirm a slot, provider, price or collection availability. The team will confirm before you attend.',
  priceNote: 'Listed price; confirm availability and final charges.',
};
