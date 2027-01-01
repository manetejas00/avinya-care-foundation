import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, HandHeart, UserPlus, Users } from 'lucide-react';
import { GET_INVOLVED_PAGE, GET_INVOLVED_SEO } from '@/content/pages';
import { BRAND, MEMBERSHIP_FORM_URL } from '@/content/brand';
import { HOME_MEMBERSHIP } from '@/content/home';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';
import { Button } from '@/components/ui/button';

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

      <section className="border-b border-line bg-paper-50" aria-labelledby="involved-title">
        <div className="container-site py-12 md:py-16">
          <p className="eyebrow">Get involved</p>
          <h1 id="involved-title" className="display-title mt-3 max-w-3xl text-[clamp(1.9rem,3.8vw,2.8rem)]">
            {GET_INVOLVED_PAGE.title}
          </h1>
          <p className="mt-4 max-w-[60ch] text-[1.02rem] leading-relaxed text-muted">{GET_INVOLVED_PAGE.lead}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a href="#volunteer" className="inline-flex h-11 items-center rounded-[10px] border border-line bg-white px-5 text-[0.88rem] font-semibold text-navy-900 hover:border-orange-300">
              Volunteer
            </a>
            <a href="#membership" className="inline-flex h-11 items-center rounded-[10px] border border-line bg-white px-5 text-[0.88rem] font-semibold text-navy-900 hover:border-orange-300">
              Membership
            </a>
            <a href="#partnerships" className="inline-flex h-11 items-center rounded-[10px] border border-line bg-white px-5 text-[0.88rem] font-semibold text-navy-900 hover:border-orange-300">
              Partnerships
            </a>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-narrow space-y-8">
          <article id="membership" className="scroll-mt-24 rounded-card border border-line bg-blue-50 p-7 shadow-soft md:p-9">
            <span className="flex h-12 w-12 items-center justify-center rounded-[11px] bg-white text-blue-700">
              <UserPlus className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-extrabold text-[1.15rem] leading-tight text-navy-900">{HOME_MEMBERSHIP.title}</h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-ink">{HOME_MEMBERSHIP.intro}</p>
            {MEMBERSHIP_FORM_URL ? null : <p className="mt-2 text-[0.88rem] text-muted">{HOME_MEMBERSHIP.fallbackNote}</p>}
            <div className="mt-5 flex flex-wrap gap-2.5">
              {MEMBERSHIP_FORM_URL ? (
                <Button asChild variant="primary" size="lg">
                  <a href={MEMBERSHIP_FORM_URL} target="_blank" rel="noopener noreferrer">
                    {HOME_MEMBERSHIP.buttonLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              ) : (
                <WhatsAppButton topic="membership" label={HOME_MEMBERSHIP.buttonLabel} size="lg" />
              )}
              <Button asChild variant="outline" size="lg">
                <Link href="/members">View members</Link>
              </Button>
            </div>
          </article>

          <article id="volunteer" className="scroll-mt-24 rounded-card border border-line bg-paper-50 p-7 shadow-soft md:p-9">
            <span className="flex h-12 w-12 items-center justify-center rounded-[11px] bg-orange-50 text-orange-600">
              <Users className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-extrabold text-[1.15rem] leading-tight text-navy-900">{volunteer.heading}</h2>
            <div className="prose-editorial mt-4 text-[0.98rem]">
              {volunteer.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6">
              <WhatsAppButton topic="volunteer" label="Ask about volunteering" size="lg" />
            </div>
          </article>

          <article id="partnerships" className="scroll-mt-24 rounded-card border border-line bg-paper-50 p-7 shadow-soft md:p-9">
            <span className="flex h-12 w-12 items-center justify-center rounded-[11px] bg-orange-50 text-orange-700">
              <HandHeart className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-extrabold text-[1.15rem] leading-tight text-navy-900">{partnerships.heading}</h2>
            <div className="prose-editorial mt-4 text-[0.98rem]">
              {partnerships.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <WhatsAppButton topic="partnership" label="Start a partnership conversation" size="lg" />
              <WhatsAppButton topic="csr" label="Discuss CSR partnership" variant="outline" size="lg" />
            </div>
          </article>

          <article className="rounded-card border border-line bg-white p-7 shadow-soft md:p-9">
            <h2 className="font-extrabold text-[1.15rem] leading-tight text-navy-900">{conversation.heading}</h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{conversation.text}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BRAND.phoneTel}
                className="inline-flex h-11 items-center justify-center rounded-[10px] bg-navy-900 px-5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-navy-800"
              >
                Call 744 744 1116
              </a>
              <WhatsAppButton topic="general" label="WhatsApp" variant="outline" />
            </div>
            <p className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[0.88rem]">
              <Link href="/transparency" className="font-semibold text-blue-700 underline-offset-4 hover:underline">
                Foundation documents
              </Link>
              <Link href="/#donation-guide" className="font-semibold text-blue-700 underline-offset-4 hover:underline">
                Contribution enquiries
              </Link>
              <Link href="/privacy" className="font-semibold text-blue-700 underline-offset-4 hover:underline">
                Privacy
              </Link>
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
