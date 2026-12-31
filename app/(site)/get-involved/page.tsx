import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, HandHeart, Users } from 'lucide-react';
import { GET_INVOLVED_PAGE, GET_INVOLVED_SEO } from '@/content/pages';
import { BRAND } from '@/content/brand';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { Reveal } from '@/components/site/Reveal';

export const metadata: Metadata = pageMeta(GET_INVOLVED_SEO);

export default function GetInvolvedPage() {
  const { volunteer, partnerships, conversation } = GET_INVOLVED_PAGE;

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Get involved', path: '/get-involved' }])),
        }}
      />

      <section className="on-dark relative overflow-hidden bg-forest-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,117,40,.2),transparent_55%)]" aria-hidden="true" />
        <div className="container-narrow relative py-14 md:py-20">
          <Reveal>
            <p className="eyebrow">Get involved</p>
            <h1 className="display-title mt-3 text-[clamp(2.3rem,4.6vw,3.8rem)] text-white">{GET_INVOLVED_PAGE.title}</h1>
            <p className="mt-5 max-w-[56ch] text-[1.05rem] leading-relaxed text-white/80">{GET_INVOLVED_PAGE.lead}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              <a
                href="#volunteer"
                className="inline-flex h-11 items-center rounded-[10px] border border-white/25 bg-white/5 px-5 text-[0.88rem] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Volunteer
              </a>
              <a
                href="#partnerships"
                className="inline-flex h-11 items-center rounded-[10px] border border-white/25 bg-white/5 px-5 text-[0.88rem] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Partnerships
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space bg-paper-50">
        <div className="container-narrow space-y-8">
          <Reveal>
            <article id="volunteer" className="scroll-mt-24 rounded-card border border-line bg-white p-7 shadow-soft md:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-50 text-sage-700">
                <Users className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-[1.8rem] leading-tight text-forest-900">{volunteer.heading}</h2>
              <div className="prose-editorial mt-4 text-[0.98rem]">
                {volunteer.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <a
                href={BRAND.volunteerFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-13 items-center justify-center gap-2 rounded-[10px] bg-orange-700 px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-orange-600"
              >
                {volunteer.linkLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article id="partnerships" className="scroll-mt-24 rounded-card border border-line bg-white p-7 shadow-soft md:p-9">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-700">
                <HandHeart className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-[1.8rem] leading-tight text-forest-900">{partnerships.heading}</h2>
              <div className="prose-editorial mt-4 text-[0.98rem]">
                {partnerships.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <a
                href={partnerships.mailto}
                className="mt-6 inline-flex h-13 items-center justify-center gap-2 rounded-[10px] bg-forest-900 px-6 text-[0.95rem] font-semibold text-white transition-colors hover:bg-forest-800"
              >
                {partnerships.linkLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          </Reveal>

          <Reveal delay={0.14}>
            <article className="rounded-card border border-line bg-white p-7 shadow-soft md:p-9">
              <h2 className="font-display text-[1.8rem] leading-tight text-forest-900">{conversation.heading}</h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{conversation.text}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={BRAND.phoneTel}
                  className="inline-flex h-11 items-center justify-center rounded-[10px] bg-forest-900 px-5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-forest-800"
                >
                  Call 744 744 1116
                </a>
                <a
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-forest-900/15 bg-white px-5 text-[0.9rem] font-semibold text-forest-900 transition-colors hover:border-forest-900/35"
                >
                  WhatsApp <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[0.88rem]">
                <Link href="/transparency" className="font-semibold text-sage-700 underline-offset-4 hover:underline">
                  Foundation documents
                </Link>
                <Link href="/#donation-guide" className="font-semibold text-sage-700 underline-offset-4 hover:underline">
                  Contribution enquiries
                </Link>
                <Link href="/privacy" className="font-semibold text-sage-700 underline-offset-4 hover:underline">
                  Privacy
                </Link>
              </p>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
