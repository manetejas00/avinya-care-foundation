import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { TestFallbackView } from '@/components/site/diagnostics/TestFallbackView';

export const metadata: Metadata = pageMeta({
  title: 'Diagnostic test details | AvinyaCareFoundation',
  description: 'View diagnostic test details, preparation information and request an appointment enquiry.',
  path: '/test/view',
  noindex: true,
});

export default function TestFallbackPage() {
  return <TestFallbackView />;
}
