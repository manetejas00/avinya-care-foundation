import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ExternalLink, HeartHandshake, ShieldCheck, Stethoscope } from 'lucide-react';
import { pageMeta, canonical } from '@/lib/seo';
import { PageHero } from '@/components/site/PageHero';
import { DiagnosticsCatalogue } from '@/components/site/diagnostics-integration/DiagnosticsCatalogue';
import { DIAGNOSTICS_SITE_URL, ECO_SYSTEM_RELATIONSHIP_NOTE, diagnosticsUrl } from '@/content/integration';
import { waLink } from '@/lib/whatsapp';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Diagnostic Tests & Health Packages | AvinyaCareFoundation',
    description:
      'Explore selected diagnostic tests and health checkup packages from Avinya Diagnostics, a separate diagnostic healthcare service. Enquire directly through WhatsApp.',
    path: '/diagnostic-services',
  }),
  keywords:
    'diagnostic tests Maharashtra, health checkup packages Maharashtra, cancer screening tests, affordable diagnostics, Avinya Diagnostics, AvinyaCareFoundation',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Diagnostic Tests & Health Packages | AvinyaCareFoundation',
  url: canonical('/diagnostic-services'),
  description: 'Selected public diagnostic test and package information from Avinya Diagnostics, a separate organisation.',
};

const PROVIDER_INFO = [
  {
    icon: Stethoscope,
    title: 'Provided by Avinya Diagnostics',
    points: ['Diagnostic tests and health packages', 'Test prices and availability', 'WhatsApp enquiries, payments and laboratory reports'],
  },
  {
    icon: HeartHandshake,
    title: 'Provided by Avinya Care Foundation',
    points: ['Cancer awareness and early-screening camps', 'Care navigation and patient support enquiries', 'Donations, crowdfunding and volunteering'],
  },
];

export default function DiagnosticServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Diagnostic services"
        title={
          <>
            Diagnostic tests &amp; <span className="text-orange-600">health packages.</span>
          </>
        }
        description="Selected public test and package information from Avinya Diagnostics, a separate diagnostic healthcare service. AvinyaCareFoundation shares this information for awareness and care navigation."
      >
        <Button asChild variant="primary" size="lg">
          <a href={diagnosticsUrl('/tests')} target="_blank" rel="noopener noreferrer">
            Explore diagnostic tests <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
        <Button asChild variant="outline" size="lg">
          <a href={waLink('healthcareAssistance')} target="_blank" rel="noopener noreferrer">
            Enquire on WhatsApp <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/assistance">Request support</Link>
        </Button>
      </PageHero>

      <section className="bg-white py-10">
        <div className="container-site">
          <div className="rounded-card border border-line bg-paper-50 p-5">
            <p className="flex items-start gap-2 text-[0.86rem] leading-relaxed text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
              <span>{ECO_SYSTEM_RELATIONSHIP_NOTE}</span>
            </p>
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {PROVIDER_INFO.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-card border border-line bg-white p-5">
                  <h2 className="flex items-center gap-2 text-[1rem] font-extrabold text-navy-900">
                    <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-orange-50 text-orange-500">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    {item.title}
                  </h2>
                  <ul className="mt-3 space-y-1.5 text-[0.86rem] text-muted">
                    {item.points.map((point) => (
                      <li key={point}>â€¢ {point}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5 text-[0.85rem] font-bold">
            <a href={diagnosticsUrl('/tests')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-700 hover:text-orange-700">
              Affordable diagnostic tests <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a href={diagnosticsUrl('/health-packages')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-700 hover:text-orange-700">
              Health checkup packages <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a href={diagnosticsUrl('/tests')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-700 hover:text-orange-700">
              Cancer screening tests <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a href={DIAGNOSTICS_SITE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-700 hover:text-orange-700">
              Avinya Diagnostics website <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <DiagnosticsCatalogue />
    </>
  );
}
