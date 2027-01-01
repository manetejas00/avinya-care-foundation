import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { InfoPage } from '@/content/pages';
import { breadcrumbJsonLd } from '@/lib/seo';

interface InfoPageViewProps {
  page: InfoPage;
  breadcrumbKey?: string;
  children?: React.ReactNode;
  actions?: React.ReactNode;
}

export function InfoPageView({ page, children, actions }: InfoPageViewProps) {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              name: page.seo.title,
              description: page.seo.description,
            },
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: page.title, path: page.seo.path },
            ]),
          ]),
        }}
      />
      <section className="border-b border-line bg-paper-50">
        <div className="container-narrow py-12 md:py-16">
          {page.eyebrow ? <p className="eyebrow">{page.eyebrow}</p> : null}
          <h1 className="display-title mt-3 text-[clamp(1.9rem,3.8vw,2.8rem)]">{page.title}</h1>
          <p className="mt-4 max-w-[62ch] text-[1.02rem] leading-relaxed text-muted">{page.lead}</p>
          {actions ? <div className="mt-7 flex flex-wrap gap-2.5">{actions}</div> : null}
          {page.alert ? (
            <div className="mt-7 rounded-[12px] border border-orange-200 bg-orange-50 p-5" role="note">
              <p className="text-[0.95rem] font-extrabold text-orange-800">{page.alert.title}</p>
              <p className="mt-1 text-[0.92rem] leading-relaxed text-orange-900/90">{page.alert.body}</p>
            </div>
          ) : null}
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-narrow space-y-6">
          {children}
          {page.sections.map((section, index) => (
            <article key={section.heading} className="rounded-card border border-line bg-paper-50 p-6 md:p-8">
              <p className="text-[0.78rem] font-extrabold uppercase tracking-[0.09em] text-orange-700">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h2 className="mt-2 font-extrabold text-[1.15rem] leading-tight text-navy-900">{section.heading}</h2>
              <div className="prose-editorial mt-3 text-[0.98rem] text-ink">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
          <p className="pt-4 text-[0.88rem]">
            <Link href="/" className="inline-flex items-center gap-1 font-semibold text-blue-700 underline-offset-4 hover:underline">
              Back to home <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
