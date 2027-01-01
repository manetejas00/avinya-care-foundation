import { BRAND } from '@/content/brand';

export const HOME_HERO = {
  eyebrow: 'Avinya Care Foundation · Cancer awareness & patient support',
  titleLines: ['Early Awareness.', 'Timely Care.', 'A Healthier Tomorrow.'],
  message:
    'Avinya Care Foundation works towards making cancer awareness, early screening and essential healthcare more accessible to individuals and families.',
  image: '/assets/optimized/hero-poster-1280.webp',
  imageAlt: 'Healthcare professional supporting a patient at a community health programme',
  primaryCta: { label: 'Explore Our Mission', href: '/mission' },
  secondaryCtas: [
    { label: 'Get Healthcare Support', topic: 'patientSupport' as const },
    { label: 'Donate Now', href: '/donate' as const },
  ],
  trustPoints: [
    'Registered public charitable trust (2022)',
    'Based in Virar West, serving Vasai–Virar & Mumbai',
    'Cancer awareness, early screening & patient support',
  ],
} as const;

export const HOME_MISSION = {
  eyebrow: 'Our mission',
  title: 'Care that reaches people early — and never leaves them alone.',
  statement:
    'Our mission is to make preventive healthcare, cancer awareness, early screening and patient support accessible and affordable, particularly for individuals and families facing financial and healthcare barriers.',
  linkLabel: 'Read our full mission',
  linkHref: '/mission',
} as const;

export const MISSION_FOCUS_AREAS = [
  {
    icon: 'megaphone',
    title: 'Cancer awareness',
    text: 'Community-led awareness so families recognise early warning signs and know when to seek care.',
  },
  {
    icon: 'search',
    title: 'Early screening',
    text: 'Early-screening camps and guidance that help people start a conversation with a qualified clinician.',
  },
  {
    icon: 'shield',
    title: 'Preventive healthcare',
    text: 'Practical preventive-health information for everyday wellbeing and timely check-ups.',
  },
  {
    icon: 'microscope',
    title: 'Affordable diagnostic access',
    text: 'Connections to affordable diagnostic pathways through Avinya Diagnostics.',
  },
  {
    icon: 'compass',
    title: 'Patient guidance',
    text: 'Care navigation that helps patients and caregivers understand their next steps.',
  },
  {
    icon: 'calendar',
    title: 'Community healthcare camps',
    text: 'Neighbourhood camps with health awareness, screening discussions and support enquiries.',
  },
  {
    icon: 'book',
    title: 'Healthcare education',
    text: 'Simple, plain-language health education for communities across Vasai–Virar and Mumbai.',
  },
  {
    icon: 'handshake',
    title: 'Support for underserved communities',
    text: 'Focused support for individuals and families facing financial and healthcare barriers.',
  },
  {
    icon: 'users',
    title: 'Collaboration with professionals',
    text: 'Working with healthcare professionals and organisations to strengthen community health.',
  },
] as const;

export const HOME_VISION = {
  eyebrow: 'Vision & objectives',
  vision:
    'A community where every person has access to timely awareness, screening and support — so no one faces a health crisis alone.',
  objectives: [
    'Make cancer awareness and early screening information easy to find and understand.',
    'Organise and support community healthcare camps across Vasai–Virar and Mumbai.',
    'Help individuals and families navigate healthcare options and patient support.',
    'Enable affordable diagnostic access through collaboration with Avinya Diagnostics.',
    'Build partnerships with healthcare professionals, organisations and CSR partners.',
    'Support underserved communities with responsible, transparent healthcare initiatives.',
  ],
} as const;

export const HOME_AWARENESS = {
  eyebrow: 'Cancer awareness & early screening',
  title: 'Early awareness creates possibilities.',
  intro:
    'Awareness and screening help people understand risk signs and start timely conversations. Screening guidance is not a diagnosis — a qualified clinician guides testing, interpretation and follow-up.',
  points: [
    'Understand early warning signs and when to consult a qualified clinician.',
    'Explore awareness resources and early-screening camp enquiries.',
    'Learn what screening can and cannot tell you.',
  ],
  image: '/assets/rural_medical_camp.jpg',
  imageAlt: 'Community health camp discussion with local families',
  topic: 'screening' as const,
} as const;

export const HOME_AFFORDABLE = {
  eyebrow: 'Affordable healthcare initiatives',
  title: 'Practical pathways to affordable care.',
  intro:
    'Cost should not be the reason a family delays a health check. The foundation works with partners to make diagnostics and support easier to reach. Availability, eligibility and any funding are confirmed individually.',
  cards: [
    {
      title: 'Affordable diagnostics',
      text: 'Connections to affordable diagnostic test paths through Avinya Diagnostics.',
    },
    {
      title: 'Patient assistance',
      text: 'Ask the team about assistance options currently available for your situation.',
    },
    {
      title: 'Community camps',
      text: 'Free awareness and health-screening camps in the community, announced in advance.',
    },
  ],
  primary: { label: 'Explore Diagnostic Services', href: '/diagnostic-services' },
  secondary: { label: 'Ask about healthcare assistance', topic: 'healthcareAssistance' as const },
} as const;

export const HOME_PROGRAMMES = [
  {
    icon: 'sun',
    title: 'Cancer Awareness & Early Screening',
    text: 'Community awareness sessions, early-screening camp enquiries and guidance on discussing results with a clinician.',
    href: '/services',
    topic: 'screening' as const,
  },
  {
    icon: 'users',
    title: 'Care Navigation & Patient Support',
    text: 'A helping hand to understand next steps, prepare questions for your clinician and explore assistance options.',
    href: '/assistance',
    topic: 'patientSupport' as const,
  },
  {
    icon: 'microscope',
    title: 'Affordable Diagnostics',
    text: 'Selected diagnostic tests, health checkup packages and cancer screening panels from Avinya Diagnostics.',
    href: '/diagnostic-services',
    topic: 'healthcareAssistance' as const,
  },
] as const;

export const HOME_PATIENT_SUPPORT = {
  eyebrow: 'Patient support & assistance',
  title: 'Support for your next step.',
  intro:
    'Ask the team about care navigation, screening camp enquiries or assistance options. Availability, eligibility and any funding are confirmed individually after review. This is not an emergency service.',
  steps: [
    'Share your basic details and the kind of support you need — no medical reports or ID documents in a first message.',
    'The team explains what assistance or guidance is currently available.',
    'Any assistance, provider or funding is confirmed with you before it is assumed.',
  ],
  topic: 'patientSupport' as const,
} as const;

export const HOME_ABOUT = {
  eyebrow: 'About Avinya Care Foundation',
  title: 'A registered public charitable trust, established in 2022.',
  paragraphs: [
    'Avinya Care Foundation is a registered public charitable trust established in 2022, focused on cancer awareness, early screening, preventive healthcare, affordable healthcare and patient support.',
    'The foundation is based in Virar West and works with communities, volunteers, clinicians and partner organisations across Vasai–Virar and Mumbai — so nobody has to face a health crisis alone.',
  ],
  trustPoints: [
    'Registered public charitable trust — established 2022',
    '12AB, 80G and CSR-1 registration details available on request',
    'Based at 210, Global Plaza, Global City, Virar West, Maharashtra',
  ],
  linkLabel: 'More about the foundation',
  linkHref: '/about',
} as const;

export const HOME_MEMBERS = {
  eyebrow: 'Foundation members',
  title: 'Our community of members.',
  intro:
    'Foundation members support awareness drives, camps and community programmes. The public directory lists approved member names only — with consent.',
  linkLabel: 'View members',
  linkHref: '/members',
} as const;

export const HOME_PARTNERS = {
  eyebrow: 'Our healthcare partners',
  title: 'Working together for community health.',
  intro:
    'The foundation collaborates with healthcare professionals, hospitals, diagnostic services and community organisations. Partnership details are shared when confirmed.',
  partners: [
    {
      name: 'Avinya Diagnostics',
      text: 'Diagnostic testing and health packages — a separate diagnostic healthcare service.',
      href: '/diagnostic-services',
      external: false,
    },
    {
      name: 'Healthcare professionals & clinicians',
      text: 'Clinicians who support awareness, screening guidance and patient navigation.',
    },
    {
      name: 'Community organisations & volunteers',
      text: 'Local organisations and volunteers who help organise camps and community outreach.',
    },
  ],
} as const;

export const HOME_IMPACT = {
  eyebrow: 'Verified social impact',
  title: 'Transparent about what is verified — and what is not.',
  statement:
    'Avinya Care Foundation is a young foundation. We publish verified records and programme information instead of estimated counts, and we do not display unverified statistics.',
  facts: [
    'Registered public charitable trust established in 2022.',
    'Cancer awareness, early screening, preventive healthcare and patient support programmes.',
    'Community health camps announced with date, venue, services and status.',
    'Transparent, individually confirmed assistance, donations and registrations.',
  ],
  linkLabel: 'Read our transparency notes',
  linkHref: '/transparency',
} as const;

export const HOME_MEMBERSHIP = {
  eyebrow: 'Free membership',
  title: 'Become a member — free.',
  intro:
    'Foundation membership is free. Members support awareness and community programmes and receive foundation updates.',
  buttonLabel: 'Become a Member — Free',
  fallbackNote: 'Membership registration opens through the official Google Form — ask the team on WhatsApp for the current link.',
  directoryHref: '/members',
  directoryLabel: 'View member directory',
} as const;

export const HOME_CSR = {
  eyebrow: 'CSR & partnership opportunities',
  title: 'Partner with the foundation.',
  intro:
    'Companies, healthcare providers and organisations can discuss CSR partnerships and community health initiatives. Proposed contributions and activities are confirmed individually with the foundation.',
  topic: 'csr' as const,
} as const;

export const HOME_DONATE = {
  eyebrow: 'Support our mission',
  title: 'Your support helps someone take the next step.',
  intro:
    'Contributions support awareness work, early-screening initiatives and patient care navigation. Donations are recorded with a reference number and verified by the team before being marked paid.',
  upiLabel: 'UPI ID',
  primary: { label: 'Donate now', href: '/donate' },
  secondary: { label: 'Explore proposed campaigns', href: '/crowdfunding' },
  note: `${BRAND.slogan} Payments are made directly to the foundation's UPI ID; no card details or UPI PIN are ever collected on this website.`,
} as const;

export const HOME_CONTACT = {
  eyebrow: 'Contact us',
  title: 'Talk to the care team.',
  intro:
    'Reach the team for patient support, screening camp enquiries, volunteering, CSR partnerships or general questions.',
} as const;
