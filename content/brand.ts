export const BRAND = {
  name: 'Avinya Care Foundation',
  nameCompact: 'AvinyaCareFoundation',
  slogan: 'No one should face a health crisis alone.',
  motif: 'Care · Connection · Community',
  siteUrl: 'https://avinyacarefoundation.org',
  phoneDisplay: '+91 744 744 1116',
  phoneTel: 'tel:+917447441116',
  phoneDigits: '7447441116',
  whatsappNumber: '917447441116',
  whatsapp: 'https://wa.me/917447441116',
  email: 'info@avinyacarefoundation.org',
  addressLine1: '210, Global Plaza, Global City',
  addressLine2: 'Virar West, Maharashtra 401305',
  addressShort: '210, Global Plaza, Global City, Virar West',
  region: 'Vasai–Virar & Mumbai',
  hours: 'Monday – Saturday, 9:00 AM – 6:00 PM IST; Sunday closed',
  upiId: 'avinyacarefoundation1225@aubank',
  socials: {
    instagram: {
      label: 'Instagram',
      handle: '@avinyacare.foundation',
      href: 'https://www.instagram.com/avinyacare_foundation/',
      previewImage: 'https://instagram.com/avinyacare.foundation/',
    },
    x: {
      label: 'X (Twitter)',
      handle: '@Avinyacare',
      href: 'https://x.com/Avinyacare',
    },
    threads: {
      label: 'Threads',
      handle: '@avinyacare_foundation',
      href: 'https://www.threads.com/@avinyacare_foundation',
    },
    youtube: {
      label: 'YouTube',
      handle: '@Avinyacarefoundation',
      href: 'https://www.youtube.com/@Avinyacarefoundation',
    },
    whatsapp: {
      label: 'WhatsApp',
      handle: '+91 744 744 1116',
      href: 'https://wa.me/917447441116',
    },
  },
  volunteerFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSeiRxf0Cv3OktSKILJScVgsNHpTVAEj0M-9rOD-7vMeECXZUA/viewform',
  campFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSeTJhxRvhfLdXYVn42D4ZjvZKa-eezs3awprflhlwQ76TboYg/viewform',
} as const;

/**
 * Official free-membership Google Form URL.
 * Pending owner confirmation — while null, "Become a Member" falls back to a
 * prefilled WhatsApp enquiry so the flow never dead-ends.
 */
export const MEMBERSHIP_FORM_URL: string | null = null;

export const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Mission', href: '/mission' },
  { label: 'Our Health Camps', href: '/camps' },
  { label: 'Services', href: '/services' },
  { label: 'RAC Project', href: '/rac-project' },
  { label: 'Members', href: '/members' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
] as const;

export const MOBILE_NAV_LINKS = [
  { label: 'About us', href: '/about' },
  { label: 'Our mission', href: '/mission' },
  { label: 'Our Health Camps', href: '/camps' },
  { label: 'RAC Project', href: '/rac-project' },
  { label: 'Services & programmes', href: '/services' },
  { label: 'Members', href: '/members' },
  { label: 'Patient support', href: '/assistance' },
  { label: 'Get involved', href: '/get-involved' },
  { label: 'Photo gallery', href: '/gallery' },
  { label: 'Health news & updates', href: '/news' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact & help desk', href: '/contact' },
] as const;
