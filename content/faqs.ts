export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

/**
 * Foundation FAQs — answers use only facts already published on this website
 * (brand content, services, camps, donation flow). Items touching medical,
 * tax (80G), refund, or eligibility claims are worded to match the existing
 * site language ("confirmed after review", "not a diagnosis") and must be
 * re-reviewed before any stronger claim is published.
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'About the foundation',
    question: 'What is Avinya Care Foundation?',
    answer:
      'Avinya Care Foundation is a cancer-focused NGO based in Maharashtra, serving communities across the state. We work on cancer awareness, early-screening support, patient care navigation, community health camps, and medical crowdfunding enquiries so that no one faces a health crisis alone.',
  },
  {
    category: 'About the foundation',
    question: 'What healthcare initiatives does the foundation support?',
    answer:
      'Our current initiatives include cancer awareness and education, preventive early-screening camps, specialist consultation and care-navigation support, caregiver and family support, blood-donation and community health programmes, and verified medical crowdfunding project proposals. See the Services page for the full list.',
  },
  {
    category: 'About the foundation',
    question: 'Where is the foundation located, and how do I contact the team?',
    answer:
      'Our office is at 210, Global Plaza, Global City, Virar West, Maharashtra 401305. You can call +91 744 744 1116 (Monday–Saturday, 9:00 AM–6:00 PM IST), email info@avinyacarefoundation.org, or message the team on WhatsApp.',
  },
  {
    category: 'Cancer awareness & camps',
    question: 'How can I register for an upcoming health camp?',
    answer:
      'Open the Our Health Camps page to see upcoming camps, each with its date, venue, services and status. Camp participation enquiries are handled on WhatsApp with the foundation team — there is no camp Google Form — and the team confirms availability and next steps. A WhatsApp enquiry is not a confirmed seat.',
  },
  {
    category: 'Cancer awareness & camps',
    question: 'Where can I find upcoming and completed health camps?',
    answer:
      'The Our Health Camps page lists camps chronologically with status badges such as Registration Open, Upcoming, Ongoing, Completed, Registration Closed, and Cancelled. Completed camps include photographs from the event where available.',
  },
  {
    category: 'Cancer awareness & camps',
    question: 'Are healthcare camps free?',
    answer:
      'Camps are organised as community awareness and early-screening support programmes. Services offered at a specific camp are listed on that camp’s page. Attendance or screening discussions are not a diagnosis; follow up with a qualified clinician for medical advice.',
  },
  {
    category: 'Cancer awareness & camps',
    question: 'Does a screening camp or a tumour marker test diagnose cancer?',
    answer:
      'No. Screening and awareness activities help people understand risk signs and next steps; they do not by themselves diagnose or rule out cancer. Tumour marker tests alone cannot diagnose cancer either — results must be interpreted by a qualified clinician in the full clinical context.',
  },
  {
    category: 'Assistance & diagnostics',
    question: 'How can I apply for healthcare assistance?',
    answer:
      'Use the Healthcare Assistance page or message the team on WhatsApp to tell us what you need. Availability, eligibility, and any funding are confirmed individually after the team reviews your enquiry, so please do not assume a service or amount is confirmed until the team responds.',
  },
  {
    category: 'Assistance & diagnostics',
    question: 'How can I access affordable diagnostic services?',
    answer:
      'Browse the Diagnostic Services page on this website, which shows selected tests and packages from Avinya Diagnostics, or visit Avinya Diagnostics to search the catalogue and enquire on WhatsApp. If cost is a concern, contact our team to ask about currently available assistance options.',
  },
  {
    category: 'Assistance & diagnostics',
    question: 'What is the relationship between Avinya Care Foundation and Avinya Diagnostics?',
    answer:
      'Avinya Diagnostics is an independent diagnostic laboratory. The foundation links to its live catalogue so families can find tests and packages, and the two organisations collaborate on affordable healthcare initiatives. Medical records, bookings, reports, payments, and accounts remain separate in each organisation’s own systems.',
  },
  {
    category: 'Donations & crowdfunding',
    question: 'How can I donate to the foundation?',
    answer:
      'Use the Donate page: choose an amount (preset or custom), add your details, and complete payment via the UPI options shown there. Your donation is recorded as pending until it is verified, after which you receive an acknowledgement with your reference number.',
  },
  {
    category: 'Donations & crowdfunding',
    question: 'Can I donate anonymously?',
    answer:
      'Yes. During donation you may choose to donate anonymously. Anonymous donors are never named in public donor displays.',
  },
  {
    category: 'Donations & crowdfunding',
    question: 'Can I support a specific crowdfunding campaign?',
    answer:
      'Yes. Open the patient’s campaign on the Crowdfunding page and use its Donate button so your contribution is linked to that campaign. Progress shown on a campaign counts verified donations only.',
  },
  {
    category: 'Donations & crowdfunding',
    question: 'How can I obtain my donation receipt or acknowledgement?',
    answer:
      'After your donation is verified, the confirmation page provides your donation reference and a downloadable acknowledgement. Keep that reference for any follow-up with the team.',
  },
  {
    category: 'Donations & crowdfunding',
    question: 'Are donations eligible for 80G tax benefits?',
    answer:
      'Tax benefits depend on the foundation’s applicable registrations and your own tax situation, and nothing on this website guarantees a deduction. If you need tax documentation, ask the team what is currently available before donating.',
  },
  {
    category: 'Donations & crowdfunding',
    question: 'Can I choose whether my donation appears publicly?',
    answer:
      'Yes. Public donor recognition uses your donation only with your consent, and you can choose to stay anonymous. Contribution amounts are shown publicly only with separate consent, and consent can be withdrawn by contacting the team.',
  },
  {
    category: 'Get involved',
    question: 'How can I become a free member?',
    answer:
      'Membership is free and is listed under Get Involved and on the Members page. Registration uses the official Google Form — if the form link is not shown yet, message the team on WhatsApp and they will share the current link.',
  },
  {
    category: 'Get involved',
    question: 'How can I volunteer?',
    answer:
      'Volunteer registration is available under Get Involved, or contact the team to ask about current volunteering opportunities around camps and community programmes.',
  },
  {
    category: 'Get involved',
    question: 'How can my company participate through CSR or partnerships?',
    answer:
      'Companies can message the team on WhatsApp or call to discuss CSR partnerships and community health initiatives. Proposed contributions and activities are confirmed individually with the foundation.',
  },
  {
    category: 'Privacy',
    question: 'How is my personal information protected?',
    answer:
      'We collect only the information needed to respond to your enquiry, registration, or donation, and we do not publish private medical, donor, or registration details. See the Privacy Notice on this website for details, and contact the team to request correction or removal of your information.',
  },
];

export const FAQ_CATEGORIES: string[] = [
  'All',
  ...Array.from(new Set(FAQ_ITEMS.map((item) => item.category))),
];

export function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
