import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

// Query-driven camp view duplicates the canonical /camps/[slug] detail pages,
// so it receives complete metadata while staying out of search results.
export const metadata: Metadata = pageMeta({
  title: 'View Health Camp | Our Health Camps | AvinyaCareFoundation',
  description:
    'View an Avinya Care Foundation health camp with its date, venue, services, eligibility and current participation status.',
  path: '/camps/view',
  noindex: true,
});

export default function CampViewLayout({ children }: { children: React.ReactNode }) {
  return children;
}
