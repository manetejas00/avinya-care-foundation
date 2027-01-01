import { BRAND } from '@/content/brand';

export const DEFAULT_TITLE = 'AvinyaCareFoundation | No One Should Face A Health Crisis Alone';
export const DEFAULT_DESCRIPTION =
  'AvinyaCareFoundation is a humanitarian organization dedicated to health awareness, early screening drives, compassionate patient support, and caregiver navigation across Mumbai-Virar. No one should face a health crisis alone.';

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}

export function canonical(path: string): string {
  const clean = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
  return `${BRAND.siteUrl}${clean === '/' ? '/' : clean}`;
}

export function ogImage(): string {
  // Use Instagram preview image if available, otherwise fall back to logo
  const instaPreview = BRAND.socials.instagram.previewImage;
  if (instaPreview) return instaPreview;
  return `${BRAND.siteUrl}/assets/logo.png`;
}

/** Shared Open Graph / Twitter block for a route's metadata. */
export function pageMeta(seo: PageSeo) {
  const url = canonical(seo.path);
  const image = ogImage();
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url },
    robots: seo.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: 'website',
      url,
      siteName: BRAND.nameCompact,
      title: seo.title,
      description: seo.description,
      images: [{ url: image, alt: `${BRAND.name} logo` }],
    },
    twitter: {
      card: 'summary_large_image' as const,
      url,
      title: seo.title,
      description: seo.description,
      images: [image],
    },
  };
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: BRAND.name,
  alternateName: BRAND.nameCompact,
  url: `${BRAND.siteUrl}/`,
  logo: `${BRAND.siteUrl}/assets/logo.png`,
  image: `${BRAND.siteUrl}/assets/logo.png`,
  description:
    'Avinya Care Foundation is a registered public charitable trust established in 2022, focused on cancer awareness, early screening, preventive healthcare, affordable diagnostics and patient support across Maharashtra.',
  telephone: '+91-7447441116',
  email: BRAND.email,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-7447441116',
    contactType: 'emergency helpline',
    email: BRAND.email,
    availableLanguage: ['English', 'Hindi', 'Marathi'],
    areaServed: ['Vasai-Virar', 'Mumbai', 'Palghar', 'Maharashtra', 'India'],
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Vasai-Virar' },
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'State', name: 'Maharashtra' },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: BRAND.addressLine1,
    addressLocality: 'Virar West',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  sameAs: [
    BRAND.socials.instagram.href,
    BRAND.socials.x.href,
    BRAND.socials.threads.href,
    BRAND.socials.youtube.href,
  ],
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: BRAND.nameCompact,
  url: `${BRAND.siteUrl}/`,
  inLanguage: 'en-IN',
};

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonical(item.path),
    })),
  };
}
