import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Quote } from 'lucide-react';
import { BRAND } from '@/content/brand';
import { COMMUNITY_VOICES, IMPACT, TRANSITION_LINES } from '@/content/home';
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageMeta, organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Counter } from '@/components/site/Counter';
import { Reveal } from '@/components/site/Reveal';
import { NewsSection } from '@/components/site/NewsSection';
import {
  HomeContact,
  HomeFinalCta,
  HomeGetInvolved,
  HomeHealthConnect,
  HomeHero,
  HomeStages,
  HomeWhy,
} from '@/components/site/home/HomeSections';

export const metadata: Metadata = {
  ...pageMeta({ title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: '/' }),
  keywords:
    'NGO in Mumbai, cancer care NGO, medical crowdfunding India, free cancer screening, AvinyaCareFoundation, healthcare NGO, patient support, volunteer doctors, health awareness, Mumbai-Virar NGO',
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

      <section className="bg-paper-50 py-16 md:py-24" aria-label="Our shared purpose">
        <div className="container-narrow text-center">
          {TRANSITION_LINES.map((line, index) => {
            const isFinal = index === TRANSITION_LINES.length - 1;
            return (
              <Reveal key={line} delay={index * 0.06}>
                <p
                  className={
                    isFinal
                      ? 'mt-6 font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-medium leading-tight text-forest-900'
                      : 'font-display text-[clamp(1.35rem,2.5vw,1.95rem)] leading-snug text-forest-800/80'
                  }
                >
                  {isFinal ? <span className="text-sage-700">{line}</span> : line}
                </p>
              </Reveal>
            );
          })}
          <p className="eyebrow mt-8 justify-center">
            {BRAND.nameCompact} · Awareness · Early detection · Compassionate care
          </p>
        </div>
      </section>

      <HomeStages />
      <HomeWhy />
      <HomeHealthConnect />

      <section id="stories" className="scroll-mt-20 bg-white py-16 md:py-20" aria-labelledby="stories-title">
        <div className="container-site">
          <div className="grid items-center gap-10 rounded-card border border-line bg-paper-50 p-8 md:grid-cols-[1.2fr_0.8fr] md:p-12">
            <div>
              <p className="eyebrow">Patient support</p>
              <h2 id="stories-title" className="display-title mt-3 text-[clamp(2rem,3.6vw,3rem)]">
                Support for your next step.
              </h2>
              <p className="mt-4 max-w-[58ch] text-[1.02rem] leading-relaxed text-muted">
                Ask about care navigation, diagnostic booking or assistance options in Vasai–Virar and Mumbai.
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

      <section id="impact" className="on-dark section-space scroll-mt-20 bg-forest-900" aria-labelledby="impact-title">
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
                  <blockquote className="mt-4 text-[1.02rem] leading-relaxed text-forest-800">
                    {voice.quote}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-line pt-4">
                    <span className="block text-[0.95rem] font-bold text-forest-900">{voice.author}</span>
                    <span className="block text-[0.82rem] text-muted">{voice.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HomeGetInvolved />
      <HomeContact />
      <HomeFinalCta />
    </>
  );
}
