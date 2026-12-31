import type { Metadata } from 'next';
import { PRIVACY } from '@/content/pages';
import { pageMeta } from '@/lib/seo';
import { InfoPageView } from '@/components/site/InfoPage';

export const metadata: Metadata = pageMeta(PRIVACY.seo);

export default function PrivacyPage() {
  return <InfoPageView page={PRIVACY} />;
}
