export interface InfoSection {
  heading: string;
  paragraphs: string[];
}

export interface InfoPage {
  seo: { title: string; description: string; path: string };
  eyebrow?: string;
  title: string;
  lead: string;
  alert?: { title: string; body: string };
  sections: InfoSection[];
}

export const ASSISTANCE: InfoPage = {
  seo: {
    title: 'Request healthcare assistance | Avinya Care Foundation',
    description: 'A clear starting point for patients and caregivers.',
    path: '/assistance',
  },
  eyebrow: 'Avinya Care Foundation · Here to help',
  title: 'A little guidance. A clearer next step.',
  lead: 'You don’t have to navigate healthcare questions alone. Tell us what you need, and we’ll help you explore the support available.',
  alert: {
    title: 'Need urgent medical care?',
    body: 'This website is not an emergency service. For urgent symptoms, seek immediate care from an emergency department. Do not wait for a website response.',
  },
  sections: [
    {
      heading: 'What you can ask about',
      paragraphs: [
        'Care navigation, diagnostic booking, financial assistance enquiries and community initiatives. Ask the team to confirm service area, eligibility, available funding and whether a service is free, subsidized or paid.',
      ],
    },
    {
      heading: 'How to request help',
      paragraphs: [
        'Call 744 744 1116 or contact us on WhatsApp. A phone call is an alternative to using email or an online form. Share your name, callback number, location and the kind of help needed. Do not send full medical reports or identity documents in an initial enquiry.',
      ],
    },
    {
      heading: 'Review and follow-up',
      paragraphs: [
        'The team will need to confirm what assistance is available and any supporting documents. A request is not an approval or a confirmed appointment. Ask for a reference and expected response time; quote it when following up. Funding and treatment outcomes cannot be guaranteed.',
      ],
    },
    {
      heading: 'Clinical responsibility',
      paragraphs: [
        'Tests, consultations, diagnosis and treatment are the responsibility of the clinician or laboratory providing them. Ask who will review results and arrange further care. A normal test result does not rule out every illness.',
      ],
    },
  ],
};

export const TRANSPARENCY: InfoPage = {
  seo: {
    title: 'Documents and transparency | Avinya Care Foundation',
    description: 'Ask for evidence before relying on a claim or choosing a project.',
    path: '/transparency',
  },
  title: 'Documents and transparency',
  lead: 'Ask for evidence before relying on a claim or choosing a project.',
  sections: [
    {
      heading: 'Foundation documents',
      paragraphs: [
        'Request current registration records, exact legal identity, applicable tax approvals, CSR documentation and any available annual reports or audited financial statements. Publication and validity of these records are not verified by this website update.',
      ],
    },
    {
      heading: 'Impact reporting',
      paragraphs: [
        'Verified surgery counts and patient outcome claims are not published here while supporting records and publication permissions are unavailable. Recorded contributions are not the same as funds disbursed or patients treated.',
      ],
    },
    {
      heading: 'Proposed projects',
      paragraphs: [
        'Hospital, NICU, dialysis, ambulance and camp initiatives shown on the crowdfunding page are proposals. Locations, partners, approvals, costs, dates and operating capacity require confirmation. Images are illustrative. A planning amount is not evidence of the cost of a complete hospital or service.',
      ],
    },
    {
      heading: 'Before a restricted-purpose contribution',
      paragraphs: [
        'Ask for scope, budget, approvals, milestones, responsible contact and reporting arrangements. Confirm what happens if a proposal changes, is delayed, cannot proceed or receives excess funds.',
      ],
    },
    {
      heading: 'Questions or concerns',
      paragraphs: [
        'For patient, donor or privacy concerns, email info@avinyacarefoundation.org or call 744 744 1116. Include an existing request reference where available and ask for the appropriate foundation contact.',
      ],
    },
  ],
};

export const EVENTS: InfoPage = {
  seo: {
    title: 'Community events | Avinya Care Foundation',
    description: 'Find confirmed dates before making plans.',
    path: '/events',
  },
  title: 'Community events',
  lead: 'Find confirmed dates before making plans.',
  sections: [
    {
      heading: 'Upcoming camps',
      paragraphs: [
        'No confirmed November camp date, venue, clinical team or registration arrangement has been supplied for publication. Contact the foundation for current information before travelling. Project proposal dates are not event bookings.',
      ],
    },
    {
      heading: 'Event enquiries',
      paragraphs: [
        'Call 744 744 1116 to ask about location, services, eligibility, fees, accessibility and registration. A service is available only after the organizer confirms it.',
      ],
    },
  ],
};

export const PRIVACY: InfoPage = {
  seo: {
    title: 'Privacy notice | Avinya Care Foundation',
    description: 'Website data and how to ask about it. Updated 24 October 2026.',
    path: '/privacy',
  },
  title: 'Privacy notice',
  lead: 'Website data and how to ask about it. Updated 24 October 2026.',
  sections: [
    {
      heading: 'Information provided through forms',
      paragraphs: [
        'Forms request contact details, enquiry text, donation interest or booking details. Healthcare booking may also request age, gender, collection address and appointment information. Provide only what is necessary for the request. Avoid unrelated medical records or financial credentials.',
      ],
    },
    {
      heading: 'Use and service providers',
      paragraphs: [
        'Details are used to handle requests, arrange appointments, communicate confirmations and maintain operational records. Booking details may be shared with the assigned clinician or diagnostic provider. Email delivery and hosting providers process information needed to operate the service.',
      ],
    },
    {
      heading: 'Analytics',
      paragraphs: [
        'If configured, website analytics measures general page use and events. Form fields should not be sent to analytics. This update excludes diagnostic detail pages and admin pages from its manual page-view events and omits query strings and fragments. Your browser and network may still share technical connection information with providers.',
      ],
    },
    {
      heading: 'Retention and privacy requests',
      paragraphs: [
        'Ask the foundation about the retention period, service providers and legal requirements applicable to your records. To request access, correction, deletion or raise a concern, contact the foundation at info@avinyacarefoundation.org. Identity verification or statutory retention may apply. No fixed retention or deletion timeframe is asserted here.',
      ],
    },
    {
      heading: 'Sensitive communications',
      paragraphs: [
        'Do not put medical reports, PAN, passwords or banking codes in public comments or ordinary initial enquiries. Ask for the appropriate secure route before sending sensitive documents.',
      ],
    },
  ],
};

export const TERMS: InfoPage = {
  seo: {
    title: 'Website terms and service information | Avinya Care Foundation',
    description: 'Updated 24 October 2026.',
    path: '/terms',
  },
  title: 'Website terms and service information',
  lead: 'Updated 24 October 2026.',
  sections: [
    {
      heading: 'Information and healthcare',
      paragraphs: [
        'Website information supports enquiries and is not a diagnosis or individualized medical advice. A clinician should guide testing, interpret results and arrange follow-up. Screening, diagnosis and monitoring serve different purposes.',
      ],
    },
    {
      heading: 'Requests and appointments',
      paragraphs: [
        'Submitting a form records a request; it does not guarantee approval, funding, a slot or service availability. Confirm the provider, location, preparation, price, additional charges, report turnaround and cancellation or rescheduling arrangements before attending.',
      ],
    },
    {
      heading: 'Contributions',
      paragraphs: [
        'Read the donation guide. An interest acknowledgement is not proof of payment. Verify project documents, approved payment arrangements and any applicable tax approval before contributing.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [
        'For corrections, complaints or questions, call 744 744 1116 or email info@avinyacarefoundation.org.',
      ],
    },
  ],
};

export const GET_INVOLVED_SEO = {
  title: 'Get involved | Avinya Care Foundation',
  description: 'Ask about volunteering and partnerships in Vasai–Virar and Mumbai.',
  path: '/get-involved',
};

export const GET_INVOLVED_PAGE = {
  title: 'A place for your willingness to help.',
  lead: 'Explore volunteering and partnership enquiries with Avinya Care Foundation.',
  volunteer: {
    heading: 'Volunteer with the community',
    paragraphs: [
      'Tell us your location, interests, relevant skills and available time. You can ask about supporting events, community communication or administrative work. The team will confirm whether a suitable opportunity is available, its responsibilities and any checks or training needed.',
      'For ages 18 and above. One-time lifetime registration: ₹99, payable during registration. No annual renewal fee. A confidential fee waiver is available.',
      'Clinical work requires appropriate qualifications and authorization. An enquiry does not confirm a placement.',
    ],
    linkLabel: 'Register as a volunteer',
  },
  partnerships: {
    heading: 'Work together',
    paragraphs: [
      'Organizations, healthcare providers and prospective CSR partners can share their area of interest, proposed contribution, location and timeline. Request project scope, budget, responsible contacts and relevant foundation records before committing.',
      'Proposed projects are enquiries for discussion; availability and terms need confirmation.',
    ],
    linkLabel: 'Start a partnership conversation',
    mailto: 'mailto:info@avinyacarefoundation.org?subject=Partnership%20enquiry',
  },
  conversation: {
    heading: 'Prefer a conversation?',
    text: 'Call 744 744 1116 or message on WhatsApp. Please share only basic contact details in your first enquiry.',
  },
};

export const COMING_SOON_SEO = {
  title: 'Coming Soon | AvinyaCareFoundation',
  description:
    'AvinyaCareFoundation is a humanitarian organization dedicated to health awareness. This page is coming soon.',
  path: '/coming-soon',
  noindex: true,
};
