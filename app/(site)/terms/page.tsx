import type { Metadata } from 'next';
import { TERMS } from '@/content/pages';
import { pageMeta } from '@/lib/seo';
import { InfoPageView } from '@/components/site/InfoPage';

export const metadata: Metadata = pageMeta(TERMS.seo);

export default function TermsPage() {
  return <InfoPageView page={TERMS} />;
}
