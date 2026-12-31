import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { breadcrumbJsonLd, canonical, pageMeta } from '@/lib/seo';
import { getAllTests, getTestById } from '@/lib/snapshot';
import { TestDetail } from '@/components/site/diagnostics/TestDetail';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTests().map((test) => ({ id: test.id }));
}

interface TestPageProps {
  params: Promise<{ id: string }>;
}

function truncate(text: string, max = 155): string {
  const value = text.trim();
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1).trimEnd()}…`;
}

export async function generateMetadata({ params }: TestPageProps): Promise<Metadata> {
  const { id } = await params;
  const test = getTestById(id);
  if (!test) {
    return pageMeta({
      title: 'Diagnostic test not found | AvinyaCareFoundation',
      description: 'The requested diagnostic test is unavailable.',
      path: `/test/${id}`,
      noindex: true,
    });
  }
  return pageMeta({
    title: `${test.name} | AvinyaCareFoundation`,
    description: truncate(test.description || test.tagline || `Diagnostic test enquiry: ${test.name}.`),
    path: `/test/${test.id}`,
  });
}

export default async function TestDetailPage({ params }: TestPageProps) {
  const { id } = await params;
  const test = getTestById(id);
  if (!test) notFound();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: test.name,
      description: test.description,
      category: test.category,
      brand: { '@type': 'Brand', name: 'Avinya Care Foundation' },
      offers: {
        '@type': 'Offer',
        price: test.price,
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: canonical(`/test/${test.id}`),
      },
    },
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Diagnostic tests', path: '/diagnostic-tests' },
      { name: test.name, path: `/test/${test.id}` },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TestDetail test={test} />
    </>
  );
}
