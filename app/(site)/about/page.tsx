import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ABOUT_FINAL,
  ABOUT_HERO,
  ABOUT_PURPOSE,
  ABOUT_SEO,
  ABOUT_SERVICES,
  ABOUT_VALUES,
} from '@/content/about';
import { BRAND } from '@/content/brand';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { Reveal } from '@/components/site/Reveal';
import { TeamGrid } from '@/components/site/about/TeamGrid';

export const metadata: Metadata = pageMeta(ABOUT_SEO);

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])) }}
      />

      <section className="on-dark relative overflow-hidden bg-forest-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(28,114,88,.35),transparent_55%)]" aria-hidden="true" />
        <div className="container-site relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="eyebrow">{ABOUT_HERO.eyebrow}</p>
            <h1 className="display-title mt-4 text-[clamp(2.6rem,5.4vw,4.6rem)] text-white">
              {ABOUT_HERO.titleLines[0]}
              <br />
              with <em className="font-medium not-italic text-orange-500">connection.</em>
            </h1>
            <p className="mt-6 font-display text-[1.3rem] leading-snug text-white/90">
              {ABOUT_HERO.intro[0]}
              <br />
              {ABOUT_HERO.intro[1]}
            </p>
            <p className="mt-4 max-w-[52ch] text-[1.02rem] leading-relaxed text-white/75">{ABOUT_HERO.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/assistance"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] bg-orange-700 px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-orange-600"
              >
                Find support <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#our-purpose"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] border border-white/25 bg-white/5 px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Get to know us <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-6 text-[0.85rem] text-white/60">{ABOUT_HERO.location}</p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative rounded-card border border-white/15 bg-white/[0.04] p-7">
              <div className="flex items-center justify-between gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/logo-emblem.png" alt="" width={72} height={72} className="h-16 w-16 rounded-full" />
                <p className="text-right text-[0.74rem] text-white/55">{ABOUT_HERO.principles.join(' · ')}</p>
              </div>
              <div className="mt-6 space-y-3">
                {ABOUT_HERO.artLabels.map((label) => (
                  <div key={label.index} className="rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3">
                    <span className="block text-[0.78rem] font-semibold text-orange-500">
                      {label.index}
                    </span>
                    <span className="mt-1 block font-display text-[1.15rem] text-white">{label.label}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[0.82rem] text-white/65">{ABOUT_HERO.artCaption}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="our-purpose" className="section-space scroll-mt-20 bg-paper-50">
        <div className="container-site grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="eyebrow">{ABOUT_PURPOSE.eyebrow}</p>
            <h2 className="display-title mt-3 text-[clamp(2rem,3.4vw,2.8rem)]">{ABOUT_PURPOSE.title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="prose-editorial text-[1.02rem]">
              {ABOUT_PURPOSE.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <Link
                href={ABOUT_PURPOSE.linkHref}
                className="mt-5 inline-flex items-center gap-1.5 font-bold text-sage-700 no-underline transition-colors hover:text-forest-900"
              >
                {ABOUT_PURPOSE.linkLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-site">
          <Reveal>
            <p className="eyebrow">{ABOUT_SERVICES.eyebrow}</p>
            <h2 className="display-title mt-3 text-[clamp(2rem,3.6vw,3rem)]">{ABOUT_SERVICES.title}</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ABOUT_SERVICES.cards.map((card, index) => (
              <Reveal key={card.number} delay={index * 0.06}>
                <Link
                  href={card.href}
                  className="group flex h-full flex-col rounded-card border border-line bg-paper-50 p-7 transition hover:-translate-y-0.5 hover:border-forest-900/25 hover:bg-white hover:shadow-soft"
                >
                  <span className="flex items-center justify-between text-[0.85rem] font-semibold text-muted">
                    {card.number}
                    <ArrowUpRight className="h-4 w-4 text-sage-700 transition group-hover:text-forest-900" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.6rem] leading-tight text-forest-900">{card.title}</h3>
                  <p className="mt-3 flex-1 text-[0.94rem] leading-relaxed text-muted">{card.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[0.88rem] font-bold text-sage-700 transition group-hover:text-forest-900">
                    {card.linkLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-forest-900 on-dark">
        <div className="container-site grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="eyebrow">{ABOUT_VALUES.eyebrow}</p>
            <h2 className="display-title mt-3 text-[clamp(2.2rem,4vw,3.2rem)] text-white">
              {ABOUT_VALUES.titleLines[0]}
              <br />
              {ABOUT_VALUES.titleLines[1]}
            </h2>
            <p className="mt-4 max-w-[44ch] text-[1rem] leading-relaxed text-white/70">{ABOUT_VALUES.description}</p>
          </Reveal>
          <div className="space-y-4">
            {ABOUT_VALUES.values.map((value, index) => (
              <Reveal key={value.number} delay={index * 0.06}>
                <article className="flex gap-5 rounded-card border border-white/12 bg-white/[0.04] p-6">
                  <span className="font-display text-[1.8rem] leading-none text-orange-500">{value.number}</span>
                  <div>
                    <h3 className="font-display text-[1.35rem] leading-tight text-white">{value.title}</h3>
                    <p className="mt-1.5 text-[0.93rem] leading-relaxed text-white/70">{value.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-paper-50">
        <div className="container-narrow text-center">
          <Reveal>
            <p className="eyebrow justify-center">{ABOUT_FINAL.eyebrow}</p>
            <h2 className="display-title mt-3 text-[clamp(2.2rem,4.2vw,3.4rem)]">
              {ABOUT_FINAL.titleLines[0]}
              <br />
              {ABOUT_FINAL.titleLines[1]}
            </h2>
            <p className="mx-auto mt-4 max-w-[46ch] text-[1.02rem] leading-relaxed text-muted">{ABOUT_FINAL.description}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={BRAND.phoneTel}
                className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] bg-forest-900 px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-forest-800"
              >
                Call 744 744 1116 <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] border border-forest-900/15 bg-white px-6 text-[0.95rem] font-semibold text-forest-900 transition-colors hover:border-forest-900/35"
              >
                Message on WhatsApp <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-5 text-[0.8rem] text-muted">{ABOUT_FINAL.note}</p>
          </Reveal>
        </div>
      </section>

      <TeamGrid />
    </>
  );
}
