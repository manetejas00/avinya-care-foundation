import type { Metadata } from 'next';
import { COMING_SOON_SEO } from '@/content/pages';
import { pageMeta } from '@/lib/seo';
import { ComingSoonClient } from '@/components/site/ComingSoonClient';

export const metadata: Metadata = pageMeta(COMING_SOON_SEO);

export default function ComingSoonPage() {
  return <ComingSoonClient />;
}
