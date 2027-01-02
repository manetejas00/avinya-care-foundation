import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Compass,
  Handshake,
  Megaphone,
  Microscope,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { MISSION_FOCUS_AREAS } from '@/content/home';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { HomeMission, HomeVision } from '@/components/site/home/HomeSections';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Our Mission | Avinya Care Foundation',
    description:
      'Avinya Care Foundation’s mission is to make preventive healthcare, cancer awareness, early screening and patient support accessible and affordable for individuals and families facing financial and healthcare barriers.',
    path: '/mission',
  }),
  keywords:
    'cancer awareness mission, preventive healthcare NGO, early screening support, affordable diagnostics, patient support Maharashtra',
};

const ICONS = {
  megaphone: Megaphone,
  search: Search,
  shield: ShieldCheck,
  microscope: Microscope,
  compass: Compass,
  calendar: CalendarDays,
  book: BookOpen,
  handshake: Handshake,
  users: Users,
} as const;

export default function MissionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Mission', path: '/mission' }])),
        }}
      />

      <section className="border-b border-line bg-paper-50" aria-labelledby="mission-title">
        <div className="container-site py-12 md:py-16">
          <p className="eyebrow">Our mission &amp; vision</p>
          <h1 id="mission-title" className="display-title mt-3 max-w-3xl text-[clamp(1.9rem,3.8vw,2.8rem)]">
            No One Should Face a Health Crisis Alone.
          </h1>
          <p className="mt-4 max-w-[64ch] text-[1.02rem] leading-relaxed text-muted">
            Avinya Care Foundation is a registered public charitable trust established in 2022, working towards making cancer
            awareness, early screening, preventive healthcare and patient support accessible and affordable for individuals
            and families facing financial and healthcare barriers.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Button asChild variant="primary" size="lg">
              <Link href="/assistance">
                Request healthcare support <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <WhatsAppButton topic="screening" label="Ask about screening initiatives" variant="outline" size="lg" />
          </div>
        </div>
      </section>

      <HomeMission />
      <HomeVision />

      <section className="section-space bg-white" aria-labelledby="focus-areas-title">
        <div className="container-site">
          <p className="eyebrow">Our core focus areas</p>
          <h2 id="focus-areas-title" className="display-title mt-2 text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)]">
            Nine areas of focus.
          </h2>
          <p className="mt-3 max-w-[64ch] text-[0.95rem] leading-relaxed text-muted">
            These focus areas guide the foundation&apos;s programmes, camps and collaborations. Services available at any
            point in time are confirmed individually by the team.
          </p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MISSION_FOCUS_AREAS.map((area) => {
              const Icon = ICONS[area.icon as keyof typeof ICONS] ?? ShieldCheck;
              return (
                <li key={area.title} className="rounded-[12px] border border-line bg-paper-50 p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[11px] bg-blue-50 text-blue-700">
                    <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 text-[1.02rem] font-extrabold leading-snug text-navy-900">{area.title}</h3>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">{area.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-paper-50 py-12" aria-label="Next steps">
        <div className="container-site flex flex-wrap items-center justify-between gap-4">
          <p className="text-[0.95rem] text-muted">Explore how the foundation works with communities and partners.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link href="/services">Healthcare programmes</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/about">About the foundation</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/camps">Our Health Camps</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
