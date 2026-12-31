import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, HeartHandshake, Quote, ShieldCheck, Users } from 'lucide-react';
import { pageMeta, canonical } from '@/lib/seo';
import { COMMUNITY_VOICES } from '@/content/home';
import { PageHero } from '@/components/site/PageHero';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/site/Reveal';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Patient & Caregiver Stories | AvinyaCareFoundation',
    description:
      'How AvinyaCareFoundation stands with patients, caregivers and clinical partners across Vasai–Virar and Mumbai — and how to request care navigation and support.',
    path: '/stories',
  }),
  keywords: 'patient support Mumbai, caregiver guidance, cancer care navigation, NGO patient stories Virar',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Patient & Caregiver Stories | AvinyaCareFoundation',
  url: canonical('/stories'),
  description: 'The ways AvinyaCareFoundation supports patients, caregivers and clinical partners, and how to request help.',
};

const SUPPORT_STEPS = [
  {
    icon: HeartHandshake,
    title: 'Tell us what is happening',
    text: 'Share the situation, reports you already have and what kind of help you are looking for. Share only what is necessary.',
  },
  {
    icon: Users,
    title: 'Talk to a care navigator',
    text: 'The team helps you understand next steps, hospital appointments and questions to ask your treating clinician.',
  },
  {
    icon: ShieldCheck,
    title: 'Confirm what is available',
    text: 'Assistance, funding, providers and charges are confirmed case by case. Nothing is guaranteed until the team confirms it with you.',
  },
];

export default function StoriesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Patient stories"
        title={
          <>
            Support for your <span className="text-orange-400">next step.</span>
          </>
        }
        description="Every journey is different. These are the ways we stand with patients, caregivers and clinicians — and how to ask for support when you need it."
      >
        <Button asChild variant="primary" size="lg">
          <Link href="/assistance">
            Request support <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="onDark" size="lg">
          <Link href="/get-involved">Volunteer or partner</Link>
        </Button>
      </PageHero>

      <section className="section-space bg-paper-50" aria-labelledby="voices-title">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">How we show up</p>
            <h2 id="voices-title" className="display-title mt-1.5 text-[clamp(1.5rem,2.6vw,2rem)]">
              {COMMUNITY_VOICES.title}
            </h2>
            <p className="mx-auto mt-3 max-w-[62ch] text-[0.94rem] leading-relaxed text-muted">
              {COMMUNITY_VOICES.intro}
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {COMMUNITY_VOICES.cards.map((voice, index) => (
              <Reveal key={voice.author} delay={index * 0.06}>
                <figure className="flex h-full flex-col justify-between rounded-card border border-line bg-white p-6 shadow-soft">
                  <Quote className="h-7 w-7 text-orange-500" aria-hidden="true" />
                  <blockquote className="mt-4 text-[0.98rem] leading-relaxed text-navy-800">{voice.quote}</blockquote>
                  <figcaption className="mt-6 border-t border-line pt-4">
                    <span className="block text-[0.92rem] font-extrabold text-navy-900">{voice.author}</span>
                    <span className="block text-[0.8rem] text-muted">{voice.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white" aria-labelledby="support-title">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="eyebrow">Requesting help</p>
            <h2 id="support-title" className="display-title mt-1.5 text-[clamp(1.5rem,2.6vw,2rem)]">
              A clear, human process.
            </h2>
            <p className="mt-3 text-[0.94rem] leading-relaxed text-muted">
              We never publish identifiable patient details. If you would like to share your experience with the
              foundation, contact the team and they will explain how consent works.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {SUPPORT_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 0.05}>
                  <article className="h-full rounded-card border border-line bg-paper-50 p-5">
                    <span className="flex h-[42px] w-[42px] items-center justify-center rounded-[11px] bg-orange-50 text-orange-500">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 text-[1rem] font-extrabold text-navy-900">{step.title}</h3>
                    <p className="mt-1.5 text-[0.88rem] leading-relaxed text-muted">{step.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <Button asChild variant="primary" size="lg">
              <Link href="/assistance">
                Go to patient support <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contact the care team</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
