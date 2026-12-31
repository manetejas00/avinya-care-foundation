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
  backLabel: 'Back to home',
  backHref: '/',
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
