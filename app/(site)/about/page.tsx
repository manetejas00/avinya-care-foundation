import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { ABOUT_PURPOSE, ABOUT_TEAM, ABOUT_VALUES } from '@/content/about';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { TEAM } from '@/content/about';
import { TeamGrid } from '@/components/site/about/TeamGrid';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = pageMeta({
  title: 'About Avinya Care Foundation | Care, Connection & Community',
  description:
    'Get to know Avinya Care Foundation â€” a registered public charitable trust established in 2022, focused on cancer awareness, early screening, preventive healthcare and patient support across Maharashtra.',
  path: '/about',
});

const FACTS = [
  'Registered public charitable trust â€” established in 2022',
  '12AB, 80G and CSR-1 registration details are maintained by the foundation and available on request',
  'Based at 210, Global Plaza, Global City, Virar West, Maharashtra',
  'Serving communities across Vasaiâ€“Virar and Mumbai',
];

const OBJECTIVES = [
  'Make cancer awareness and early screening information accessible to every family.',
  'Organise community healthcare camps with confirmed services, dates and venues.',
  'Support patients and caregivers with clear guidance and navigation.',
  'Work with healthcare professionals and partners to strengthen community health.',
  'Publish only verified programme information and records.',
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])),
        }}
      />

      <section className="border-b border-line bg-paper-50" aria-labelledby="about-title">
        <div className="container-site py-12 md:py-16">
          <p className="eyebrow">About Avinya Care Foundation</p>
          <h1 id="about-title" className="display-title mt-3 max-w-3xl text-[clamp(1.9rem,3.8vw,2.8rem)]">
            No One Should Face a Health Crisis Alone.
          </h1>
          <p className="mt-4 max-w-[64ch] text-[1.02rem] leading-relaxed text-muted">
            Avinya Care Foundation is a registered public charitable trust established in 2022, focused on cancer awareness,
            early screening, preventive healthcare, affordable healthcare and patient support across Maharashtra.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Button asChild variant="primary" size="lg">
              <Link href="/mission">
                Our mission <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <WhatsAppButton topic="general" label="Get in touch" variant="outline" size="lg" />
          </div>
        </div>
      </section>

      <section className="section-space bg-white" aria-labelledby="history-title">
        <div className="container-site grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 id="history-title" className="display-title mt-2 text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)]">
              A health question shouldn&apos;t feel like a dead end.
            </h2>
            {ABOUT_PURPOSE.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-[62ch] text-[0.98rem] leading-relaxed text-ink">
                {paragraph}
              </p>
            ))}
            <ul className="mt-6 space-y-2.5">
              {OBJECTIVES.map((objective) => (
                <li key={objective} className="flex items-start gap-2.5 text-[0.94rem] leading-relaxed text-ink">
                  <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" aria-hidden="true" />
                  {objective}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[14px] border border-line bg-paper-50 p-6">
            <h2 className="text-[1.05rem] font-extrabold text-navy-900">Registration &amp; foundation details</h2>
            <ul className="mt-4 space-y-3">
              {FACTS.map((fact) => (
                <li key={fact} className="flex items-start gap-2.5 text-[0.92rem] leading-relaxed text-ink">
                  <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-blue-700" aria-hidden="true" />
                  {fact}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.82rem] leading-relaxed text-muted">
              For copies of registration documents, contact the foundation at{' '}
              <a href="mailto:info@avinyacarefoundation.org" className="font-semibold text-blue-700 underline underline-offset-4">
                info@avinyacarefoundation.org
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="section-space bg-paper-50" aria-labelledby="values-title">
        <div className="container-site">
          <p className="eyebrow">{ABOUT_VALUES.eyebrow}</p>
          <h2 id="values-title" className="display-title mt-2 text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)]">
            {ABOUT_VALUES.titleLines.join(' ')}
          </h2>
          <p className="mt-3 max-w-[56ch] text-[0.95rem] leading-relaxed text-muted">{ABOUT_VALUES.description}</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {ABOUT_VALUES.values.map((value) => (
              <li key={value.number} className="rounded-[12px] border border-line bg-white p-5">
                <span className="text-[0.78rem] font-extrabold text-orange-700">{value.number}</span>
                <h3 className="mt-2 text-[1.05rem] font-extrabold leading-snug text-navy-900">{value.title}</h3>
                <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">{value.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-space bg-white" aria-labelledby="trustees-title">
        <div className="container-site">
          <p className="eyebrow">Leadership &amp; trustees</p>
          <h2 id="trustees-title" className="display-title mt-2 text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)]">
            {ABOUT_TEAM.titleLines.join(' ')}
          </h2>
          <p className="mt-3 max-w-[60ch] text-[0.95rem] leading-relaxed text-muted">{ABOUT_TEAM.description}</p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member) => (
              <li key={member.name} className="rounded-[12px] border border-line bg-paper-50 p-5">
                <h3 className="text-[1.02rem] font-extrabold text-navy-900">{member.name}</h3>
                <p className="mt-0.5 text-[0.86rem] font-semibold text-blue-700">{member.role}</p>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">{member.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TeamGrid />

      <section className="section-space bg-white" aria-labelledby="about-close-title">
        <div className="container-site grid gap-6 rounded-[14px] border border-line bg-paper-50 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div className="max-w-2xl">
            <p className="eyebrow">Partners &amp; support</p>
            <h2 id="about-close-title" className="display-title mt-2 text-[clamp(1.25rem,1.05rem+.9vw,1.5rem)]">
              Working together for community health.
            </h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
              Avinya Care Foundation collaborates with healthcare professionals, community organisations and Avinya
              Diagnostics. Partnership details are shared once confirmed. Verified achievements are published only when
              supporting records are available.
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <WhatsAppButton topic="partnership" label="Partner with us" />
            <Button asChild variant="outline">
              <Link href="/services">Our healthcare programmes</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
