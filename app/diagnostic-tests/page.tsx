import type { Metadata } from 'next';
import {
  BadgeCheck,
  CalendarClock,
  ClipboardList,
  FileCheck2,
  Home,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { DIAGNOSTIC_DISCLAIMER, DIAGNOSTIC_HERO, DIAGNOSTIC_HERO_STAGES } from '@/content/diagnostics';
import { pageMeta } from '@/lib/seo';
import { getAllTests } from '@/lib/snapshot';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/site/Reveal';
import { SmartImage } from '@/components/site/SmartImage';
import { DiagnosticTestsClient } from '@/components/site/diagnostics/DiagnosticTestsClient';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Diagnostic Tests & Screening Packages | AvinyaCareFoundation',
    description:
      'Access subsidized diagnostic tests, clinician-directed laboratory panels, and full-body health checkups with sample collection subject to confirmation through AvinyaCareFoundation.',
    path: '/diagnostic-tests',
  }),
  keywords:
    'subsidized diagnostic tests, cancer screening packages, blood tests Mumbai, doorstep blood sample collection, health checkup Vasai Virar, full body checkup, AvinyaCareFoundation diagnostics',
};

const MEDICAL_CLINIC_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: 'AvinyaCareFoundation Diagnostic Services',
  url: 'https://avinyacarefoundation.org/diagnostic-tests',
  image: 'https://avinyacarefoundation.org/assets/logo.png',
  description: 'Explore laboratory test enquiries, subject to provider confirmation and clinician guidance.',
};

const STAGE_ICONS = [ClipboardList, ShieldCheck, CalendarClock, Home, FileCheck2];

export default function DiagnosticTestsPage() {
  const tests = getAllTests();

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(MEDICAL_CLINIC_JSON_LD) }}
      />

      <section className="on-dark relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(28,114,88,.35),transparent_55%)]" aria-hidden="true" />
        <div className="container-site relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal>
            <Badge tone="onDark">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> {DIAGNOSTIC_HERO.eyebrow}
            </Badge>
            <h1 className="display-title mt-5 text-[clamp(2.6rem,5.2vw,4.4rem)] text-white">
              {DIAGNOSTIC_HERO.titleLines[0]}
              <br />
              {DIAGNOSTIC_HERO.titleLines[1]}
            </h1>
            <p className="mt-5 max-w-[52ch] text-[1.05rem] leading-relaxed text-white/80">{DIAGNOSTIC_HERO.subheading}</p>
            <div className="mt-8">
              <a
                href="#hc-tests-anchor"
                className="inline-flex h-13 items-center justify-center rounded-full bg-orange-700 px-7 text-base font-semibold text-white shadow-[0_10px_24px_-10px_rgba(179,74,14,.6)] transition hover:bg-orange-600"
              >
                {DIAGNOSTIC_HERO.cta}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <figure className="relative">
              <div className="overflow-hidden rounded-card border border-white/15 shadow-lift">
                <SmartImage
                  src={DIAGNOSTIC_HERO.storyboard}
                  alt="Illustrative diagnostic care scenes showing sample collection preparation and laboratory review"
                  className="h-auto w-full object-cover"
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  priority
                />
              </div>
              <figcaption className="mt-3 text-right text-[0.76rem] text-white/60">{DIAGNOSTIC_HERO.caption}</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section-space bg-sand-50" aria-label="How diagnostic requests work">
        <div className="container-site">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DIAGNOSTIC_HERO_STAGES.map((stage, index) => {
              const Icon = STAGE_ICONS[index] ?? ClipboardList;
              return (
                <Reveal key={stage.step} delay={index * 0.05}>
                  <article className="flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-soft">
                    <div className="flex items-center justify-between">
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-green-700">{stage.step}</p>
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-navy-50 text-navy-800">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-[1.45rem] leading-tight text-navy-900">{stage.title}</h2>
                    <p className="mt-3 text-[0.93rem] leading-relaxed text-muted">{stage.description}</p>
                    {'chips' in stage && stage.chips ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {stage.chips.map((chip) => (
                          <span key={chip} className="rounded-full border border-line bg-sand-50 px-3 py-1 text-[0.78rem] font-semibold text-navy-800">
                            {chip}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {'facts' in stage && stage.facts ? (
                      <dl className="mt-4 grid grid-cols-2 gap-3 text-[0.82rem]">
                        {stage.facts.map((fact) => (
                          <div key={fact.label} className="rounded-xl border border-line bg-sand-50 p-3">
                            <dt className="font-bold uppercase tracking-[0.08em] text-muted">{fact.label}</dt>
                            <dd className="mt-1 font-semibold text-navy-900">{fact.value}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                  </article>
                </Reveal>
              );
            })}
            <Reveal delay={0.3}>
              <article className="flex h-full flex-col justify-between rounded-card border border-green-100 bg-green-50 p-6">
                <div>
                  <Badge tone="green">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" /> Talk to the team
                  </Badge>
                  <h2 className="mt-4 font-display text-[1.45rem] leading-tight text-navy-900">
                    Not sure which panel fits your needs?
                  </h2>
                  <p className="mt-3 text-[0.93rem] leading-relaxed text-navy-800/80">
                    Ask the team to confirm laboratory details, prices, collection arrangements and report timing before
                    you book.
                  </p>
                </div>
                <a
                  href="tel:+917447441116"
                  className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-navy-900 px-5 text-sm font-semibold text-white transition hover:bg-navy-800"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> Call +91 744 744 1116
                </a>
              </article>
            </Reveal>
          </div>
          <p className="mt-8 text-center text-[0.8rem] text-muted">{DIAGNOSTIC_DISCLAIMER}</p>
        </div>
      </section>

      <DiagnosticTestsClient initialTests={tests} />
    </>
  );
}
