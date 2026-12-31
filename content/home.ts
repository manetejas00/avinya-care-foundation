export interface HomeStage {
  id: string;
  stage: string;
  title: string;
  description: string;
  action: string;
  modal: 'volunteer' | 'support' | 'guide';
  guideTopic?: string;
  icon: string;
}

export interface HomeService {
  key: string;
  badge: string;
  badgeTone: 'orange' | 'green' | 'plain';
  title: string;
  description: string;
  points: string[];
  primary: { label: string; href?: string; modal?: 'support' | 'donate'; amount?: number };
  secondary: { label: string; href?: string; modal?: 'guide' | 'donate'; topic?: string; amount?: number };
  icon: string;
  featured?: boolean;
}

export const HERO = {
  eyebrow: 'AvinyaCareFoundation',
  title: 'No one should face a health crisis alone.',
  intro: 'Healthcare information, care navigation and community support in Vasai–Virar and Mumbai.',
  poster: '/assets/optimized/hero-poster-1280.webp',
  videoDesktop: '/assets/hero-video.mp4',
  videoMobile: '/assets/hero-video-mobile.mp4',
  frames: [
    { step: 'Awareness', title: 'Awareness sparks early action.', action: 'Explore awareness toolkit', modal: 'guide', topic: 'Health Awareness Toolkit' },
    { step: 'Early screening', title: 'Catching signs before symptoms appear.', action: 'View screening guide', modal: 'guide', topic: 'Early Screening' },
    { step: 'Patient navigation', title: 'Guiding every step of the medical journey.', action: 'Talk to care navigator', modal: 'support' },
    { step: 'Caregiver support', title: 'Standing beside those who care.', action: 'Join care network', modal: 'volunteer' },
    { step: 'Survivorship & hope', title: 'A united community creates hope.', action: 'Make a difference', modal: 'donate', amount: 1000 },
  ],
} as const;

export const TRANSITION_LINES = [
  'A health crisis can feel overwhelming.',
  'But no one should face it alone.',
  'Awareness creates understanding.',
  'Early detection creates possibilities.',
  'Timely care creates second chances.',
  'Compassion creates strength.',
  'Together, we create hope.',
] as const;

export const HOME_STAGES: HomeStage[] = [
  {
    id: 'blood-donation',
    stage: 'Stage 01',
    title: 'Blood Donation Drives',
    description: 'Ask about upcoming blood donation opportunities and eligibility. The collection provider must confirm the date, location and arrangements.',
    action: 'Explore blood drives',
    modal: 'volunteer',
    icon: 'droplet',
  },
  {
    id: 'dialysis',
    stage: 'Stage 02',
    title: 'Dialysis Assistance',
    description: 'Ask the team about dialysis navigation and any assistance currently available. Funding, transport and provider charges require confirmation.',
    action: 'Dialysis aid',
    modal: 'support',
    icon: 'activity',
  },
  {
    id: 'cataract',
    stage: 'Stage 03',
    title: 'Cataract Care',
    description: 'Explore eye-care navigation with the team. Screening, surgery eligibility, provider availability and costs require clinical confirmation.',
    action: 'Eye care camps',
    modal: 'guide',
    guideTopic: 'Cataract Care',
    icon: 'eye',
  },
  {
    id: 'cancer-care',
    stage: 'Stage 04',
    title: 'Cancer Care',
    description: 'Explore cancer awareness and care navigation. A clinician must guide screening, diagnosis, treatment and follow-up.',
    action: 'Patient navigation',
    modal: 'support',
    icon: 'search',
  },
  {
    id: 'heart-care',
    stage: 'Stage 05',
    title: 'Heart Care',
    description: 'Ask about appropriate heart-health checks with your clinician. Tests and support depend on individual needs and provider availability.',
    action: 'Cardiac health',
    modal: 'guide',
    guideTopic: 'Heart Care',
    icon: 'heart',
  },
  {
    id: 'early-detection',
    stage: 'Stage 06',
    title: 'Early Detection',
    description: 'Discuss appropriate screening with your clinician. A screening result is not a diagnosis and may require further assessment.',
    action: 'Screening camps',
    modal: 'guide',
    guideTopic: 'Early Detection',
    icon: 'sun',
  },
  {
    id: 'compassionate-support',
    stage: 'Stage 07',
    title: 'Compassionate Support',
    description: 'Ask about available caregiver guidance and community support. The team will confirm what assistance it can offer.',
    action: 'Get support',
    modal: 'support',
    icon: 'users',
  },
];

export const WHY_IT_MATTERS = {
  eyebrow: 'Why it matters',
  title: 'Early detection saves more than lives.',
  intro:
    'Appropriate screening can help identify some conditions earlier. Diagnostic evaluation investigates symptoms or abnormal results; monitoring follows an existing condition. A qualified clinician should guide testing and follow-up.',
  cards: [
    {
      tag: 'Clinician-led',
      title: 'Clinician-led',
      description: 'Screening choices depend on age, symptoms, family history and the condition being assessed.',
    },
    {
      tag: 'Case by case',
      title: 'Case by case',
      description: 'Treatment costs and assistance vary. No fixed savings or treatment outcome is guaranteed.',
    },
    {
      tag: '1 Test',
      title: '1 Test',
      description: 'A test result needs medical interpretation; a normal result does not rule out every condition.',
    },
  ],
} as const;

export const HEALTH_CONNECT: HomeService[] = [
  {
    key: 'consultations',
    badge: 'Doctor triage & care',
    badgeTone: 'orange',
    title: 'Health Connect Consultations',
    description:
      'Immediate triage and subsidized specialist consultations across Oncology, Cardiology, Nephrology, and General Medicine. Our care navigators assist you with hospital appointments and second opinions.',
    points: [
      'Specialist doctor triage & navigation',
      'Subsidized teleconsultation & clinic visits',
      'Dedicated patient advocate for hospital visits',
    ],
    primary: { label: 'Get medical help', modal: 'support' },
    secondary: { label: 'View screening panel', href: '/test/test-comprehensive-cancer-biomarker' },
    icon: 'stethoscope',
  },
  {
    key: 'biomarker',
    badge: 'Tumor marker testing',
    badgeTone: 'orange',
    title: 'Cancer Biomarker Panel',
    description:
      'Clinician-directed tumor marker testing. These blood tests do not reliably screen everyone for cancer and cannot diagnose or exclude cancer on their own. Confirm collection availability before booking.',
    points: [
      'Discuss appropriate marker testing with your clinician',
      'Confirm home collection availability and charges',
      'Ask who will interpret your report and arrange follow-up',
    ],
    primary: { label: 'Book diagnostic test', href: '/test/test-comprehensive-cancer-biomarker' },
    secondary: { label: 'View screening guide', modal: 'guide', topic: 'Early Screening' },
    icon: 'microscope',
    featured: true,
  },
  {
    key: 'crowdfunding',
    badge: 'Donor information',
    badgeTone: 'green',
    title: 'Medical Crowdfunding',
    description:
      'Explore patient assistance and proposed healthcare initiatives. Confirm the selected purpose, approved payment route and available supporting documents before contributing.',
    points: [
      'Ask about settlement arrangements and any charges',
      'Payment and receipt eligibility confirmed by the foundation',
      'Verified clinical bills & doctor records',
    ],
    primary: { label: 'Support a patient', href: '/crowdfunding' },
    secondary: { label: 'Donate to general medical fund', modal: 'donate', amount: 1000 },
    icon: 'handshake',
  },
];

export const IMPACT = {
  eyebrow: 'Measurable change',
  title: 'Newly launched — building our impact',
  intro:
    'Every contribution directly empowers individuals with knowledge, early screening, and compassionate care across the Mumbai-Virar region.',
  stats: [
    { value: 250, suffix: '+', label: 'Community reach target' },
    { value: 150, suffix: '+', label: 'Awareness interactions' },
    { value: 50, suffix: '+', label: 'Screening initiatives' },
    { value: 25, suffix: '+', label: 'Community volunteers' },
  ],
} as const;

export const COMMUNITY_VOICES = {
  eyebrow: 'Community trust',
  title: 'Standing together with our community.',
  intro: 'AvinyaCareFoundation connects patients, caregivers, and medical partners across the Mumbai-Virar region.',
  cards: [
    {
      quote:
        'Dedicated to guiding families with clear information, early screening access, and compassionate support at every stage.',
      author: 'Caregiver Support',
      role: 'Family Navigation Network',
    },
    {
      quote:
        'Encouraging early diagnosis and preventative screening camps to catch health issues before symptoms escalate.',
      author: 'Early Detection Camp',
      role: 'Community Screening Initiative',
    },
    {
      quote:
        'Building a reliable bridge between underserved communities and essential clinical diagnostics and treatment.',
      author: 'Clinical Advisory',
      role: 'Medical Care Network',
    },
  ],
} as const;

export const GET_INVOLVED = {
  eyebrow: 'Make a difference',
  title: 'Your support can help someone take the next step.',
  intro:
    'Your contribution helps us build awareness, encourage early screening, and support people affected by health crises across the Mumbai-Virar region.',
  cards: [
    {
      tag: 'Direct impact',
      title: 'Make a difference',
      description:
        'Fund early diagnostic screening camps, dialysis assistance, cataract surgeries, and patient care packages.',
      payPills: ['₹ INR', 'UPI', 'GPay', 'PhonePe', 'Net banking', 'Receipt enquiries'],
      action: { label: 'Make a difference', modal: 'donate' as const, amount: 1000 },
    },
    {
      tag: 'Join our network',
      title: 'Become a volunteer',
      description:
        'Join our care navigation team, assist in community screening drives, or provide bedside patient companionship.',
      action: { label: 'Volunteer application', modal: 'volunteer' as const },
    },
    {
      tag: 'Corporate & CSR',
      title: 'Partner with us',
      description:
        'Sponsor diagnostic labs, mobile screening vans, and regional community healthcare initiatives.',
      action: { label: 'CSR partnership', modal: 'csr' as const },
    },
  ],
} as const;

export const CONTACT_PURPOSES = [
  'Patient & treatment navigation',
  'Book cancer biomarker / diagnostic test',
  'Request medical crowdfunding aid',
  'Organize community screening / blood camp',
  'Volunteer with us',
  'Corporate CSR / partnership',
  'General inquiry',
] as const;

export const CONTACT = {
  eyebrow: 'We are here to help',
  title: 'Connect with our care team',
  intro:
    'Whether you require immediate patient navigation, wish to schedule a health screening camp, or seek partnership opportunities, our dedicated team in Virar West and Mumbai is ready to assist.',
} as const;
