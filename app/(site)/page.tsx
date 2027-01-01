import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Quote } from 'lucide-react';
import { COMMUNITY_VOICES, IMPACT } from '@/content/home';
import { FAQ_ITEMS } from '@/content/faqs';
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageMeta, organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Counter } from '@/components/site/Counter';
import { Reveal } from '@/components/site/Reveal';
import { NewsSection } from '@/components/site/NewsSection';
import { ScrollTypography } from '@/components/site/home/ScrollTypography';
import { DiagnosticsBridge } from '@/components/site/home/DiagnosticsBridge';
import {
  HomeContact,
  HomeFinalCta,
  HomeGetInvolved,
  HomeHealthConnect,
  HomeHero,
  HomeJourney,
  HomeStages,
  HomeWhy,
} from '@/components/site/home/HomeSections';

export const metadata: Metadata = {
  ...pageMeta({ title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: '/' }),
  keywords:
    'cancer NGO in Mumbai, cancer awareness, early cancer screening camps, patient care navigation, medical crowdfunding India, AvinyaCareFoundation, cancer support Virar, caregiver support, Mumbai-Virar NGO',
};

export default function HomePage() {
  const jsonLd = [organizationJsonLd, websiteJsonLd];

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HomeHero />

      <ScrollTypography />

      <HomeJourney />
      <HomeStages />
      <HomeWhy />
      <HomeHealthConnect />
      <DiagnosticsBridge />

      <section id="stories" className="scroll-mt-20 bg-white py-16 md:py-20" aria-labelledby="stories-title">
        <div className="container-site">
          <div className="grid items-center gap-10 rounded-card border border-line bg-paper-50 p-8 md:grid-cols-[1.2fr_0.8fr] md:p-12">
            <div>
              <p className="eyebrow">Patient support</p>
              <h2 id="stories-title" className="display-title mt-3 text-[clamp(1.5rem,2.6vw,2rem)]">
                Support for your next step.
              </h2>
              <p className="mt-4 max-w-[58ch] text-[1.02rem] leading-relaxed text-muted">
                Ask about cancer care navigation, screening camp enquiries or assistance options in Vasai–Virar and Mumbai.
                Availability and funding are confirmed after review.
              </p>
            </div>
            <div className="flex md:justify-end">
              <Button asChild variant="primary" size="lg">
                <Link href="/assistance">
                  How to request help
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="impact" className="on-dark section-space scroll-mt-20 bg-navy-900" aria-labelledby="impact-title">
        <div className="container-site">
          <SectionHeading eyebrow={IMPACT.eyebrow} title={IMPACT.title} intro={IMPACT.intro} align="center" dark />
          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {IMPACT.stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.06} className="border-l border-white/10 pl-5">
                <Counter value={stat.value} suffix={stat.suffix} label={stat.label} dark />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <NewsSection />

      <section className="section-space bg-white" aria-labelledby="voices-title">
        <div className="container-site">
          <SectionHeading
            eyebrow={COMMUNITY_VOICES.eyebrow}
            title={COMMUNITY_VOICES.title}
            intro={COMMUNITY_VOICES.intro}
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {COMMUNITY_VOICES.cards.map((voice, index) => (
              <Reveal key={voice.author} delay={index * 0.07}>
                <figure className="flex h-full flex-col justify-between rounded-card border border-line bg-paper-50 p-7">
                  <Quote className="h-7 w-7 text-orange-500" aria-hidden="true" />
                  <blockquote className="mt-4 text-[1.02rem] leading-relaxed text-navy-800">
                    {voice.quote}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-line pt-4">
                    <span className="block text-[0.95rem] font-bold text-navy-900">{voice.author}</span>
                    <span className="block text-[0.82rem] text-muted">{voice.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HomeGetInvolved />

      <section className="section-space bg-white" aria-labelledby="home-faq-title">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="eyebrow">Frequently asked questions</p>
              <h2 id="home-faq-title" className="display-title mt-3 text-[clamp(1.5rem,2.6vw,2rem)]">
                Answers before you <span className="text-orange-500">reach out.</span>
              </h2>
              <p className="mt-4 max-w-[46ch] text-[1rem] leading-relaxed text-muted">
                Common questions about assistance, camps, diagnostics, donations, and privacy — answered clearly.
              </p>
              <Button asChild variant="outline" className="mt-6">
                <Link href="/faqs">
                  View all FAQs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="divide-y divide-line rounded-card border border-line bg-paper-50">
              {FAQ_ITEMS.slice(0, 5).map((item) => (
                <details key={item.question} className="group">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-bold text-navy-900 marker:content-none [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <ChevronDown className="h-5 w-5 shrink-0 text-orange-600 transition-transform duration-150 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="px-5 pb-5 text-[0.92rem] leading-relaxed text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HomeContact />
      <HomeFinalCta />
    </>
  );
}
