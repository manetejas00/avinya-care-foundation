import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { RAC_PROJECT, RAC_PROJECT_SEO } from '@/content/racProject';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = pageMeta(RAC_PROJECT_SEO);

export default function RacProjectPage() {
  const project = RAC_PROJECT;

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'RAC Project', path: '/rac-project' }])),
        }}
      />
      <section className="border-b border-line bg-paper-50" aria-labelledby="rac-title">
        <div className="container-site py-12 md:py-16">
          <p className="eyebrow">RAC Project</p>
          <h1 id="rac-title" className="display-title mt-3 max-w-3xl text-[clamp(1.9rem,3.8vw,2.8rem)]">
            RAC Project
          </h1>
          {project.enabled && project.intro ? (
            <p className="mt-4 max-w-[64ch] text-[1.02rem] leading-relaxed text-muted">{project.intro}</p>
          ) : (
            <div className="mt-5 max-w-[64ch] rounded-[12px] border border-line bg-white p-5">
              <p className="text-[0.98rem] leading-relaxed text-ink">
                Detailed information about the RAC Project — its objectives, healthcare services, eligibility, beneficiaries
                and operational regions — is being verified before publication.
              </p>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">
                Ask the team on WhatsApp for current details about the project, how to participate and what support is
                available.
              </p>
            </div>
          )}
          <div className="mt-7 flex flex-wrap gap-2.5">
            <WhatsAppButton topic="racProject" label="Ask about the RAC Project" />
            <Button asChild variant="outline">
              <Link href="/mission">
                Our mission <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {project.enabled ? (
        <section className="section-space bg-white" aria-label="RAC Project details">
          <div className="container-site grid gap-8 lg:grid-cols-2">
            {project.objectives.length ? (
              <article className="rounded-[12px] border border-line bg-paper-50 p-6">
                <h2 className="text-[1.1rem] font-extrabold text-navy-900">Objectives</h2>
                <ul className="mt-3 space-y-2 text-[0.94rem] text-ink">
                  {project.objectives.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>
            ) : null}
            {project.services.length ? (
              <article className="rounded-[12px] border border-line bg-paper-50 p-6">
                <h2 className="text-[1.1rem] font-extrabold text-navy-900">Healthcare services</h2>
                <ul className="mt-3 space-y-2 text-[0.94rem] text-ink">
                  {project.services.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>
            ) : null}
            {project.eligibility.length ? (
              <article className="rounded-[12px] border border-line bg-paper-50 p-6">
                <h2 className="text-[1.1rem] font-extrabold text-navy-900">Eligibility</h2>
                <ul className="mt-3 space-y-2 text-[0.94rem] text-ink">
                  {project.eligibility.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>
            ) : null}
            {project.process.length ? (
              <article className="rounded-[12px] border border-line bg-paper-50 p-6">
                <h2 className="text-[1.1rem] font-extrabold text-navy-900">Participation process</h2>
                <ol className="mt-3 space-y-2 text-[0.94rem] text-ink">
                  {project.process.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </article>
            ) : null}
          </div>
        </section>
      ) : (
        <section className="section-space bg-white" aria-label="Related information">
          <div className="container-site flex flex-wrap items-center gap-3">
            <Button asChild variant="outline">
              <Link href="/camps">Our Health Camps</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/services">Healthcare programmes</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/assistance">Patient support</Link>
            </Button>
            <Link href="/" className="inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-blue-700 hover:text-orange-700">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
