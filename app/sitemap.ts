import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';
import { SNAPSHOT } from '@/lib/snapshot';
import { canonical } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = SNAPSHOT.generatedAt ? new Date(SNAPSHOT.generatedAt) : new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: canonical('/'), changeFrequency: 'weekly', priority: 1.0, lastModified },
    { url: canonical('/gallery'), changeFrequency: 'weekly', priority: 0.8, lastModified },
    { url: canonical('/donate'), changeFrequency: 'monthly', priority: 0.8, lastModified },
    { url: canonical('/crowdfunding'), changeFrequency: 'weekly', priority: 0.8, lastModified },
    { url: canonical('/diagnostic-services'), changeFrequency: 'weekly', priority: 0.8, lastModified },
    { url: canonical('/camps'), changeFrequency: 'weekly', priority: 0.85, lastModified },
    { url: canonical('/services'), changeFrequency: 'weekly', priority: 0.9, lastModified },
    { url: canonical('/news'), changeFrequency: 'daily', priority: 0.7, lastModified },
    { url: canonical('/contact'), changeFrequency: 'monthly', priority: 0.8, lastModified },
    { url: canonical('/stories'), changeFrequency: 'monthly', priority: 0.7, lastModified },
    { url: canonical('/about'), changeFrequency: 'monthly', priority: 0.5, lastModified },
    { url: canonical('/mission'), changeFrequency: 'monthly', priority: 0.7, lastModified },
    { url: canonical('/members'), changeFrequency: 'monthly', priority: 0.6, lastModified },
    { url: canonical('/rac-project'), changeFrequency: 'monthly', priority: 0.5, lastModified },
    { url: canonical('/assistance'), changeFrequency: 'monthly', priority: 0.5, lastModified },
    { url: canonical('/transparency'), changeFrequency: 'monthly', priority: 0.5, lastModified },
    { url: canonical('/events'), changeFrequency: 'monthly', priority: 0.5, lastModified },
    { url: canonical('/privacy'), changeFrequency: 'yearly', priority: 0.3, lastModified },
    { url: canonical('/terms'), changeFrequency: 'yearly', priority: 0.3, lastModified },
    { url: canonical('/get-involved'), changeFrequency: 'monthly', priority: 0.7, lastModified },
    { url: canonical('/faqs'), changeFrequency: 'monthly', priority: 0.6, lastModified },
  ];

  return staticRoutes;
}
