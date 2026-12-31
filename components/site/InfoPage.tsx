import * as React from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowUpRight } from 'lucide-react';
import type { InfoPage } from '@/content/pages';
import { Reveal } from '@/components/site/Reveal';

interface InfoPageViewProps {
  page: InfoPage;
  breadcrumbKey?: string;
  children?: React.ReactNode;
  actions?: React.ReactNode;
}

export function InfoPageView({ page, children, actions }: InfoPageViewProps) {
  return (
    <>
      <section className="on-dark page-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(242,107,15,.32),transparent_55%)]" aria-hidden="true" />
        <div className="container-narrow relative py-14 md:py-20">
          <Reveal>
            {page.eyebrow ? <p className="eyebrow">{page.eyebrow}</p> : null}
            <h1 className="display-title mt-3 text-[clamp(1.9rem,3.6vw,2.7rem)] text-white">{page.title}</h1>
            <p className="mt-5 max-w-[58ch] text-[1.05rem] leading-relaxed text-white/80">{page.lead}</p>
            {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
            {page.alert ? (
              <div className="mt-7 flex items-start gap-3 rounded-2xl border border-orange-500/40 bg-orange-500/10 p-5">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" aria-hidden="true" />
                <div>
                  <p className="text-[0.95rem] font-bold text-white">{page.alert.title}</p>
                  <p className="mt-1 text-[0.9rem] leading-relaxed text-white/75">{page.alert.body}</p>
                </div>
              </div>
            ) : null}
          </Reveal>
        </div>
      </section>

      <section className="section-space bg-paper-50">
        <div className="container-narrow space-y-6">
          {children}
          {page.sections.map((section, index) => (
            <Reveal key={section.heading} delay={index * 0.04}>
              <article className="rounded-card border border-line bg-white p-7 shadow-soft md:p-9">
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
            </Reveal>
          ))}
          <p className="pt-4 text-center text-[0.82rem] text-muted">
            <Link href="/" className="inline-flex items-center gap-1 font-semibold text-blue-700 underline-offset-4 hover:underline">
              Back to home <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
