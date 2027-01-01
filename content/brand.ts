export const BRAND = {
  name: 'Avinya Care Foundation',
  nameCompact: 'AvinyaCareFoundation',
  slogan: 'No one should face a health crisis alone.',
  motif: 'Care · Connection · Community',
  siteUrl: 'https://avinyacarefoundation.org',
  phoneDisplay: '+91 744 744 1116',
  phoneTel: 'tel:+917447441116',
  phoneDigits: '7447441116',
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
      handle: '@avinyacare_foundation',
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

export const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Camps', href: '/camps' },
  { label: 'Diagnostics', href: '/diagnostic-services' },
  { label: 'Crowdfunding', href: '/crowdfunding' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
] as const;

export const MOBILE_NAV_LINKS = [
  { label: 'About us', href: '/about' },
  { label: 'Healthcare programs', href: '/services' },  { label: 'Diagnostic tests & packages (Avinya Diagnostics)', href: '/diagnostic-services' },
  { label: 'Book a diagnostic test (Avinya Diagnostics)', href: 'https://diagnostics.avinyacarefoundation.org/book', external: true },  { label: 'Our Health Camps', href: '/camps' },
  { label: 'Project & contribution enquiries', href: '/crowdfunding' },
  { label: 'Photo gallery', href: '/gallery' },
  { label: 'Volunteer registration', href: BRAND.volunteerFormUrl, external: true },
  { label: 'Patient stories', href: '/stories' },
  { label: 'Impact & transparency', href: '/transparency' },
  { label: 'Health news & updates', href: '/news' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact & help desk', href: '/contact' },
] as const;
