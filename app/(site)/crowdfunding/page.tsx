import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, Landmark, Sparkles, Stethoscope } from 'lucide-react';
import {
  CROWDFUNDING_CTA,
  CROWDFUNDING_FAQ,
  CROWDFUNDING_HERO,
  CROWDFUNDING_SEO,
  CROWDFUNDING_TRUST,
} from '@/content/crowdfunding';
import { canonical, pageMeta } from '@/lib/seo';
import { getCrowdfundingSnapshot } from '@/lib/snapshot';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Reveal } from '@/components/site/Reveal';
import { SmartImage } from '@/components/site/SmartImage';
import { CrowdfundingClient } from '@/components/site/crowdfunding/CrowdfundingClient';
import { HeroReveal } from '@/components/site/Reveal';

export const metadata: Metadata = {
  ...pageMeta(CROWDFUNDING_SEO),
  keywords:
    'medical crowdfunding India, cancer donation, child surgery fundraiser, emergency ICU crowdfunding, healthcare charity, AvinyaCareFoundation',
};

const TRUST_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  building: Building2,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  landmark: Landmark,
};

export default function CrowdfundingPage() {
  const snapshot = getCrowdfundingSnapshot() ?? { spotlight: null, campaigns: [], all: [] };

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Medical Crowdfunding & Emergency Relief',
      url: canonical('/crowdfunding'),
      description:
        'Explore proposed healthcare initiatives. Confirm scope, budget, permissions and payment arrangements with the foundation before contributing.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: CROWDFUNDING_FAQ.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="on-dark page-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(242,107,15,.35),transparent_55%)]" aria-hidden="true" />
        <div className="container-site relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_0.85fr]">
          <HeroReveal>
            <Badge tone="onDark">{CROWDFUNDING_HERO.badge}</Badge>
            <h1 className="display-title mt-5 text-[clamp(1.9rem,3.6vw,2.7rem)] text-white">
              {CROWDFUNDING_HERO.titleLead} <span className="text-orange-500">{CROWDFUNDING_HERO.titleAccent}</span>
              <br />
              {CROWDFUNDING_HERO.titleAccent2}
            </h1>
            <p className="mt-5 max-w-[54ch] text-[1.05rem] leading-relaxed text-white/80">{CROWDFUNDING_HERO.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#urgent-spotlight"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] bg-orange-500 px-6 text-[0.95rem] font-bold text-white shadow-[0_6px_16px_rgba(242,107,15,.28)] transition-colors hover:bg-orange-600"
              >
                {CROWDFUNDING_HERO.primaryCta} ↓
              </a>
              <a
                href="/assistance"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] border border-white/25 bg-white/5 px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-white/10"
              >
                {CROWDFUNDING_HERO.secondaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-5 max-w-[56ch] text-[0.83rem] text-white/60">{CROWDFUNDING_HERO.note}</p>
          </HeroReveal>
          <HeroReveal delay={0.12} className="hidden lg:block">
            <figure className="relative m-0 rounded-[28px] bg-white p-2.5 shadow-[0_34px_70px_-34px_rgba(11,28,63,.5)]">
              <SmartImage
                src="/assets/mobile_ambulance_clinic.jpg"
                alt="Illustrative image for a proposed healthcare initiative"
                className="h-auto w-full rounded-[20px] object-cover"
                sizes="40vw"
                priority
              />
              <figcaption className="absolute bottom-3 right-3 rounded-md bg-navy-950/80 px-3 py-1 text-[0.7rem] text-white/80">
                Illustrative image
              </figcaption>
            </figure>
          </HeroReveal>
        </div>
      </section>

      <CrowdfundingClient initial={snapshot} />

      <section className="section-space bg-paper-50" aria-labelledby="trust-title">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">
              <Landmark className="h-4 w-4" aria-hidden="true" /> {CROWDFUNDING_TRUST.eyebrow}
            </p>
            <h2 id="trust-title" className="display-title mt-3 text-[clamp(1.5rem,2.6vw,2rem)]">
              {CROWDFUNDING_TRUST.title}
            </h2>
            <p className="mt-4 text-[1rem] leading-relaxed text-muted">{CROWDFUNDING_TRUST.intro}</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {CROWDFUNDING_TRUST.pillars.map((pillar, index) => {
              const Icon = TRUST_ICONS[pillar.icon] ?? Building2;
              return (
                <Reveal key={pillar.title} delay={index * 0.06}>
                  <article className="h-full rounded-card border border-line bg-white p-6 shadow-soft">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[11px] bg-orange-50 text-orange-500">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-extrabold text-[1.05rem] leading-tight text-navy-900">{pillar.title}</h3>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">{pillar.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="on-dark bg-navy-900">
        <div className="container-site flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="display-title text-[clamp(1.4rem,2.4vw,1.9rem)] text-white">{CROWDFUNDING_CTA.title}</h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-white/70">{CROWDFUNDING_CTA.description}</p>
          </div>
          <Link
            href="/assistance"
            className="inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-[10px] bg-orange-500 px-7 text-[0.95rem] font-bold text-white shadow-[0_6px_16px_rgba(242,107,15,.28)] transition-colors hover:bg-orange-600"
          >
            {CROWDFUNDING_CTA.action}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section-space bg-white" aria-labelledby="faq-title">
        <div className="container-narrow">
          <div className="text-center">
            <p className="eyebrow justify-center">Clarity &amp; answers</p>
            <h2 id="faq-title" className="display-title mt-3 text-[clamp(1.5rem,2.6vw,2rem)]">
              Frequently asked questions
            </h2>
          </div>
          <div className="mt-8">
            <Accordion type="single" collapsible defaultValue="faq-0">
              {CROWDFUNDING_FAQ.map((item, index) => (
                <AccordionItem key={item.question} value={`faq-${index}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
}
