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

      <section className="on-dark page-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(242,107,15,.35),transparent_55%)]" aria-hidden="true" />
        <div className="container-site relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="eyebrow">{ABOUT_HERO.eyebrow}</p>
            <h1 className="display-title mt-4 text-[clamp(1.9rem,3.6vw,2.7rem)] text-white">
              {ABOUT_HERO.titleLines[0]}
              <br />
              with <span className="text-orange-500">connection.</span>
            </h1>
            <p className="mt-6 font-extrabold text-[1.05rem] leading-snug text-white/90">
              {ABOUT_HERO.intro[0]}
              <br />
              {ABOUT_HERO.intro[1]}
            </p>
            <p className="mt-4 max-w-[52ch] text-[1.02rem] leading-relaxed text-white/75">{ABOUT_HERO.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/assistance"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] bg-orange-500 px-6 text-[0.95rem] font-bold text-white shadow-[0_6px_16px_rgba(242,107,15,.28)] transition-colors hover:bg-orange-600"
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
                    <span className="mt-1 block font-extrabold text-[1rem] text-white">{label.label}</span>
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
            <h2 className="display-title mt-3 text-[clamp(1.5rem,2.6vw,2rem)]">{ABOUT_PURPOSE.title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="prose-editorial text-[1.02rem]">
              {ABOUT_PURPOSE.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <Link
                href={ABOUT_PURPOSE.linkHref}
                className="mt-5 inline-flex items-center gap-1.5 font-bold text-blue-700 no-underline transition-colors hover:text-navy-900"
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
            <h2 className="display-title mt-3 text-[clamp(1.5rem,2.6vw,2rem)]">{ABOUT_SERVICES.title}</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ABOUT_SERVICES.cards.map((card, index) => (
              <Reveal key={card.number} delay={index * 0.06}>
                <Link
                  href={card.href}
                  className="group flex h-full flex-col rounded-card border border-line bg-white p-5 shadow-soft transition-[transform,box-shadow,border-color] duration-150 hover:-translate-y-0.5 hover:border-orange-100 hover:shadow-lift"
                >
                  <span className="flex items-center justify-between text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-orange-700">
                    {card.number}
                    <ArrowUpRight className="h-4 w-4 text-blue-700 transition group-hover:text-navy-900" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-extrabold text-[1.15rem] leading-tight text-navy-900">{card.title}</h3>
                  <p className="mt-3 flex-1 text-[0.94rem] leading-relaxed text-muted">{card.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[0.86rem] font-bold text-blue-700 transition group-hover:text-orange-700">
                    {card.linkLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-navy-900 on-dark">
        <div className="container-site grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="eyebrow">{ABOUT_VALUES.eyebrow}</p>
            <h2 className="display-title mt-3 text-[clamp(1.6rem,2.8vw,2.1rem)] text-white">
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
                  <span className="font-extrabold text-[1.1rem] leading-none text-orange-500">{value.number}</span>
                  <div>
                    <h3 className="font-extrabold text-[1.05rem] leading-tight text-white">{value.title}</h3>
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
            <h2 className="display-title mt-3 text-[clamp(1.6rem,2.8vw,2.1rem)]">
              {ABOUT_FINAL.titleLines[0]}
              <br />
              {ABOUT_FINAL.titleLines[1]}
            </h2>
            <p className="mx-auto mt-4 max-w-[46ch] text-[1.02rem] leading-relaxed text-muted">{ABOUT_FINAL.description}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={BRAND.phoneTel}
                className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] bg-orange-500 px-6 text-[0.95rem] font-bold text-white shadow-[0_6px_16px_rgba(242,107,15,.28)] transition-colors hover:bg-orange-600"
              >
                Call 744 744 1116 <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-[10px] border border-blue-700/40 bg-white px-6 text-[0.95rem] font-bold text-blue-700 transition-colors hover:border-blue-700 hover:bg-blue-50"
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
