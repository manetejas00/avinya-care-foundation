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
} as const;

/**
 * Official free-membership Google Form URL.
 * Pending owner confirmation — while null, "Become a Member" falls back to a
 * prefilled WhatsApp enquiry so the flow never dead-ends.
 */
export const MEMBERSHIP_FORM_URL: string | null = null;

/** Primary desktop and mobile navigation aligned with the master brief §10. */
export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Our Mission', href: '/mission' },
  { label: 'RAC Project', href: '/rac-project' },
  { label: 'Our Health Camps', href: '/camps' },
  { label: 'About Us', href: '/about' },
  { label: 'Members', href: '/members' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Diagnostics', href: '/diagnostic-services' },
  { label: 'Donate', href: '/donate' },
] as const;

export const MOBILE_NAV_LINKS = NAV_LINKS;
