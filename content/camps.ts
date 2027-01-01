import { BRAND } from '@/content/brand';

export type CampStatusOverride = 'upcoming' | 'ongoing' | 'completed' | 'cancelled' | 'registration-closed';

export interface HealthCamp {
  id: string;
  slug: string;
  title: string;
  category: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  timeLabel: string;
  venue: string;
  address: string;
  city: string;
  description: string;
  services: string[];
  eligibility: string[];
  registrationNotes: string;
  formUrl?: string;
  registrationDeadline?: string;
  registrationOpen?: boolean;
  capacity?: number | null;
  statusOverride?: CampStatusOverride;
  featured?: boolean;
  images: string[];
  galleryCategory?: string;
}

const CAMP_IMAGES = [
  '/public/assets/gallery/optimized/images/img-4136.webp',
  '/public/assets/gallery/optimized/images/img-4159.webp',
  '/public/assets/gallery/optimized/images/img-4178.webp',
  '/public/assets/gallery/optimized/images/img-4195.webp',
];

export const HEALTH_CAMPS: HealthCamp[] = [
  {
    id: 'mega-health-2026-11-29',
    slug: 'free-cancer-screening-mega-health-camp-nov-2026',
    title: 'Free Cancer Screening & Mega Health Camp',
    category: 'Cancer Awareness & Screening',
    startDate: '2026-11-29',
    endDate: '2026-11-29',
    startTime: '09:00',
    endTime: '16:00',
    timeLabel: '9:00 AM – 4:00 PM IST',
    venue: 'Ameya Classic Club',
    address: 'Yashwant Nagar, Virar West, Maharashtra 401303',
    city: 'Virar West',
    description:
      'A community cancer-awareness and health screening camp organised by Avinya Care Foundation with the care team and community volunteers. Community members could ask about cancer awareness, early-screening guidance and available support.',
    services: [
      'Cancer awareness and early-screening guidance',
      'Health checkup discussions with the care team',
      'Patient navigation and support enquiries',
      'Community volunteer and partner participation',
    ],
    eligibility: [
      'Open to community members in and around Virar West and Mumbai.',
      'Screening advice is not a diagnosis; follow up with a qualified clinician for any result or symptom.',
      'Services actually offered at a camp depend on the confirmed clinical team and partners for that camp.',
    ],
    registrationNotes:
      'Online pre-registration for this camp has closed. For future camps, register through the camp Google Form when registration opens.',
    formUrl: BRAND.campFormUrl,
    registrationDeadline: '2026-11-29T16:00:00+05:30',
    registrationOpen: false,
    capacity: null,
    images: CAMP_IMAGES,
    galleryCategory: 'Medical Camps',
    featured: true,
  },
];

export const CAMP_CATEGORIES = Array.from(new Set(HEALTH_CAMPS.map((camp) => camp.category)));

export function getCampBySlug(slug: string): HealthCamp | undefined {
  return HEALTH_CAMPS.find((camp) => camp.slug === slug || camp.id === slug);
}
