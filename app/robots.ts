import type { MetadataRoute } from 'next';
import { BRAND } from '@/content/brand';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin'],
    },
    sitemap: `${BRAND.siteUrl}/sitemap.xml`,
  };
}
