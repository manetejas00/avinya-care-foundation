import * as React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  BookOpen,
  CalendarDays,
  Compass,
  Handshake,
  Megaphone,
  Microscope,
  MapPin,
  Phone,
  Mail,
  Search,
  ShieldCheck,
  Sun,
  Users,
  Clock,
} from 'lucide-react';
import { BRAND, MEMBERSHIP_FORM_URL } from '@/content/brand';
import {
  HOME_HERO,
  HOME_MISSION,
  MISSION_FOCUS_AREAS,
  HOME_VISION,
  HOME_AWARENESS,
  HOME_AFFORDABLE,
  HOME_PROGRAMMES,
  HOME_PATIENT_SUPPORT,
  HOME_ABOUT,
  HOME_MEMBERS,
  HOME_PARTNERS,
  HOME_IMPACT,
  HOME_MEMBERSHIP,
  HOME_CSR,
  HOME_DONATE,
  HOME_CONTACT,
} from '@/content/home';
import { TEAM } from '@/content/about';
import { FAQ_ITEMS } from '@/content/faqs';
import { HEALTH_CAMPS } from '@/content/camps';
import { campDateTimeLabel, campStatus, pastCamps, upcomingCamps } from '@/lib/camps';
import { getGallerySnapshot } from '@/lib/snapshot';
import { diagnosticsUrl } from '@/content/integration';
import { SectionHeading } from '@/components/site/SectionHeading';
import { SmartImage } from '@/components/site/SmartImage';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/format';

const ICONS: Record<string, React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' }>> = {
  megaphone: Megaphone,
  search: Search,
  shield: ShieldCheck,
  microscope: Microscope,
  compass: Compass,
  calendar: CalendarDays,
  book: BookOpen,
  handshake: Handshake,
  users: Users,
  sun: Sun,
};

function SectionShell({
  id,
  className,
  children,
  labelledBy,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} className={cn('section-space scroll-mt-20', className)} aria-labelledby={labelledBy}>
      <div className="container-site">{children}</div>
    </section>
  );
}

export function HomeHero() {
  return (
    <section className="relative border-b border-line bg-paper-50" aria-labelledby="home-hero-title">
      <div className="container-site grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <p className="eyebrow">{HOME_HERO.eyebrow}</p>
          <h1 id="home-hero-title" className="display-title mt-3 text-[clamp(2.25rem,1.35rem+3.8vw,4rem)]">
            {HOME_HERO.titleLines[0]}
            <br />
            {HOME_HERO.titleLines[1]}
            <br />
            <span className="text-blue-700">{HOME_HERO.titleLines[2]}</span>
          </h1>
          <p className="mt-5 max-w-[56ch] text-[1.05rem] leading-relaxed text-muted">{HOME_HERO.message}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Button asChild variant="primary" size="lg">
              <Link href={HOME_HERO.primaryCta.href}>
                {HOME_HERO.primaryCta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <WhatsAppButton topic="patientSupport" label="Get Healthcare Support" variant="outline" size="lg" />
            <Button asChild variant="outline" size="lg">
              <Link href="/donate">Donate Now</Link>
            </Button>
          </div>
          <ul className="mt-7 grid gap-2 text-[0.88rem] text-muted">
            {HOME_HERO.trustPoints.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2f8f5b]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[14px] border border-line bg-paper-100 shadow-soft">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={HOME_HERO.image}
              alt={HOME_HERO.imageAlt}
              width={1280}
              height={800}
              className="aspect-[16/10] w-full object-cover"
              fetchPriority="high"
            />
          </div>
          <p className="mt-2 text-right text-[0.76rem] text-muted">Illustrative healthcare photograph</p>
        </div>
      </div>
    </section>
  );
}

export function HomeMission() {
  return (
    <SectionShell id="mission" className="bg-white" labelledBy="home-mission-title">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div>
          <SectionHeading eyebrow={HOME_MISSION.eyebrow} title={<span id="home-mission-title">{HOME_MISSION.title}</span>} />
          <p className="mt-5 max-w-[60ch] text-[1.02rem] leading-relaxed text-ink">{HOME_MISSION.statement}</p>
          <Button asChild variant="outline" className="mt-6">
            <Link href={HOME_MISSION.linkHref}>
              {HOME_MISSION.linkLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3">
          {MISSION_FOCUS_AREAS.slice(0, 6).map((area) => {
            const Icon = ICONS[area.icon] ?? ShieldCheck;
            return (
              <li key={area.title} className="rounded-[12px] border border-line bg-paper-50 p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-blue-50 text-blue-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-[0.95rem] font-extrabold leading-snug text-navy-900">{area.title}</h3>
                <p className="mt-1 text-[0.84rem] leading-relaxed text-muted">{area.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </SectionShell>
  );
}

export function HomeVision() {
  return (
    <SectionShell id="vision" className="bg-paper-50" labelledBy="home-vision-title">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="eyebrow">{HOME_VISION.eyebrow}</p>
          <h2 id="home-vision-title" className="display-title mt-2 text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)]">
            Our vision
          </h2>
          <p className="mt-4 max-w-[52ch] text-[1.05rem] font-semibold leading-relaxed text-navy-800">{HOME_VISION.vision}</p>
        </div>
        <div>
          <h2 className="text-[1rem] font-extrabold text-navy-900">Our objectives</h2>
          <ul className="mt-4 grid gap-2.5">
            {HOME_VISION.objectives.map((objective) => (
              <li key={objective} className="flex items-start gap-2.5 text-[0.94rem] leading-relaxed text-ink">
                <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" aria-hidden="true" />
                {objective}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionShell>
  );
}

export function HomeRacTeaser() {
  return (
    <SectionShell id="rac-project" className="bg-white" labelledBy="home-rac-title">
      <div className="rounded-[14px] border border-line bg-paper-50 p-6 md:p-8">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow">RAC Project</p>
            <h2 id="home-rac-title" className="display-title mt-2 text-[clamp(1.25rem,1.05rem+.9vw,1.5rem)]">
              RAC Project — details being verified
            </h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
              Information about the RAC Project — its objectives, services, eligibility and how to participate — is being
              confirmed for publication. Ask the team for current details.
            </p>
          </div>
          <WhatsAppButton topic="racProject" label="Ask about the RAC Project" variant="outline" />
        </div>
        <Link href="/rac-project" className="mt-4 inline-flex items-center gap-1.5 text-[0.88rem] font-bold text-blue-700 hover:text-orange-700">
          View RAC Project page <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </SectionShell>
  );
}

export function HomeAwareness() {
  return (
    <SectionShell id="awareness" className="bg-paper-50" labelledBy="home-awareness-title">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <SectionHeading
            eyebrow={HOME_AWARENESS.eyebrow}
            title={<span id="home-awareness-title">{HOME_AWARENESS.title}</span>}
            intro={HOME_AWARENESS.intro}
          />
          <ul className="mt-6 space-y-2.5">
            {HOME_AWARENESS.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-ink">
                <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#2f8f5b]" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <WhatsAppButton topic="screening" label="Ask about screening" />
            <Button asChild variant="outline">
              <Link href="/services">Healthcare programmes</Link>
            </Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-[14px] border border-line bg-paper-100">
          <SmartImage
            src={HOME_AWARENESS.image}
            alt={HOME_AWARENESS.imageAlt}
            className="aspect-[4/3] w-full object-cover"
            sizes="(min-width: 1024px) 42vw, 100vw"
          />
        </div>
      </div>
    </SectionShell>
  );
}

export function HomeAffordable() {
  return (
    <SectionShell id="affordable" className="bg-white" labelledBy="home-affordable-title">
      <SectionHeading
        eyebrow={HOME_AFFORDABLE.eyebrow}
        title={<span id="home-affordable-title">{HOME_AFFORDABLE.title}</span>}
        intro={HOME_AFFORDABLE.intro}
      />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {HOME_AFFORDABLE.cards.map((card) => (
          <article key={card.title} className="rounded-[12px] border border-line bg-paper-50 p-5">
            <h3 className="text-[1.05rem] font-extrabold text-navy-900">{card.title}</h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">{card.text}</p>
          </article>
        ))}
      </div>
      <div className="mt-7 flex flex-wrap gap-2.5">
        <Button asChild variant="primary">
          <Link href={HOME_AFFORDABLE.primary.href}>
            {HOME_AFFORDABLE.primary.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <WhatsAppButton topic="healthcareAssistance" label={HOME_AFFORDABLE.secondary.label} variant="outline" />
      </div>
    </SectionShell>
  );
}

export function HomeProgrammes() {
  return (
    <SectionShell id="programmes" className="bg-paper-50" labelledBy="home-programmes-title">
      <SectionHeading eyebrow="Our healthcare programmes" title={<span id="home-programmes-title">What we do.</span>} />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {HOME_PROGRAMMES.map((programme) => {
          const Icon = ICONS[programme.icon] ?? Users;
          return (
            <article key={programme.title} className="flex h-full flex-col rounded-[12px] border border-line bg-white p-6 shadow-soft">
              <span className="flex h-11 w-11 items-center justify-center rounded-[11px] bg-orange-50 text-orange-600">
                <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-[1.08rem] font-extrabold leading-snug text-navy-900">{programme.title}</h3>
              <p className="mt-2 flex-1 text-[0.92rem] leading-relaxed text-muted">{programme.text}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href={programme.href} className="inline-flex items-center gap-1.5 text-[0.86rem] font-bold text-blue-700 hover:text-orange-700">
                  Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton topic={programme.topic} label="Enquire" variant="link" size="sm" showIcon={false} />
              </div>
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}

export function HomeCamps() {
  const now = new Date();
  const upcoming = upcomingCamps(HEALTH_CAMPS, now);
  const completed = pastCamps(HEALTH_CAMPS, now);
  const visible = [...upcoming, ...completed].slice(0, 3);

  return (
    <SectionShell id="camps" className="bg-white" labelledBy="home-camps-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="Our Health Camps" title={<span id="home-camps-title">Upcoming &amp; completed camps.</span>} />
        <Button asChild variant="outline">
          <Link href="/camps">
            All health camps <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>

      {visible.length === 0 ? (
        <p className="mt-6 rounded-[12px] border border-line bg-paper-50 p-5 text-[0.94rem] text-muted">
          No camps are published yet. Ask the team on WhatsApp about the next camp.
        </p>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((camp) => {
            const info = campStatus(camp, now);
            return (
              <article key={camp.id} className="flex h-full flex-col overflow-hidden rounded-[12px] border border-line bg-paper-50 shadow-soft">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={camp.images[0]} alt={`${camp.title} camp photograph`} loading="lazy" className="h-full w-full object-cover" />
                  <span className="absolute left-3 top-3 rounded-full border border-line bg-white/95 px-2.5 py-1 text-[0.72rem] font-bold text-navy-900">
                    {info.label}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[0.7rem] font-extrabold uppercase tracking-[0.09em] text-orange-700">{camp.category}</span>
                  <h3 className="mt-1.5 text-[1.02rem] font-extrabold leading-snug text-navy-900">{camp.title}</h3>
                  <p className="mt-2 flex items-center gap-2 text-[0.84rem] text-muted">
                    <CalendarDays className="h-4 w-4 text-orange-600" aria-hidden="true" /> {campDateTimeLabel(camp)}
                  </p>
                  <p className="mt-1 flex items-start gap-2 text-[0.84rem] text-muted">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" aria-hidden="true" /> {camp.venue}, {camp.city}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/camps/${camp.slug}`}>View details</Link>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
      <p className="mt-4 text-[0.82rem] text-muted">
        Camp statuses are calculated from each camp&apos;s date and time in IST. Camp enquiries and participation requests are
        handled on WhatsApp.
      </p>
    </SectionShell>
  );
}

export function HomePatientSupport() {
  return (
    <SectionShell id="patient-support" className="bg-paper-50" labelledBy="home-support-title">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <SectionHeading
            eyebrow={HOME_PATIENT_SUPPORT.eyebrow}
            title={<span id="home-support-title">{HOME_PATIENT_SUPPORT.title}</span>}
            intro={HOME_PATIENT_SUPPORT.intro}
          />
          <div className="mt-7 flex flex-wrap gap-2.5">
            <WhatsAppButton topic="patientSupport" label="Request patient support" />
            <Button asChild variant="outline">
              <Link href="/assistance">
                How to request help <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
        <ol className="space-y-3">
          {HOME_PATIENT_SUPPORT.steps.map((step, index) => (
            <li key={step} className="flex gap-3 rounded-[12px] border border-line bg-white p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[0.85rem] font-extrabold text-white">
                {index + 1}
              </span>
              <p className="text-[0.92rem] leading-relaxed text-ink">{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </SectionShell>
  );
}

export function HomeAboutSection() {
  return (
    <SectionShell id="about" className="bg-white" labelledBy="home-about-title">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <SectionHeading eyebrow={HOME_ABOUT.eyebrow} title={<span id="home-about-title">{HOME_ABOUT.title}</span>} />
          {HOME_ABOUT.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-[62ch] text-[0.98rem] leading-relaxed text-ink">
              {paragraph}
            </p>
          ))}
          <Button asChild variant="outline" className="mt-6">
            <Link href={HOME_ABOUT.linkHref}>
              {HOME_ABOUT.linkLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <ul className="space-y-3 rounded-[12px] border border-line bg-paper-50 p-6">
          {HOME_ABOUT.trustPoints.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-[0.94rem] leading-relaxed text-ink">
              <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-blue-700" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}

export function HomeTeamPreview() {
  return (
    <SectionShell id="team" className="bg-paper-50" labelledBy="home-team-title">
      <SectionHeading
        eyebrow="Our team & trustees"
        title={<span id="home-team-title">The people behind our purpose.</span>}
        intro="Foundation leadership and trustees guide the foundation’s work."
      />
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM.map((member) => (
          <li key={member.name} className="flex items-center gap-4 rounded-[12px] border border-line bg-white p-4">
            <SmartImage
              src={member.image}
              alt={`${member.name}, ${member.role}`}
              className="h-16 w-16 shrink-0 rounded-full object-cover"
              width={64}
              height={64}
              sizes="64px"
            />
            <div className="min-w-0">
              <p className="text-[0.98rem] font-extrabold leading-tight text-navy-900">{member.name}</p>
              <p className="mt-0.5 text-[0.84rem] font-semibold text-blue-700">{member.role}</p>
            </div>
          </li>
        ))}
      </ul>
      <Button asChild variant="outline" className="mt-6">
        <Link href="/about#our-team">
          Meet the full team <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </Button>
    </SectionShell>
  );
}

export function HomeMembersSection() {
  return (
    <SectionShell id="members" className="bg-white" labelledBy="home-members-title">
      <div className="flex flex-col items-start justify-between gap-5 rounded-[14px] border border-line bg-paper-50 p-6 md:flex-row md:items-center md:p-8">
        <div className="max-w-2xl">
          <p className="eyebrow">{HOME_MEMBERS.eyebrow}</p>
          <h2 id="home-members-title" className="display-title mt-2 text-[clamp(1.25rem,1.05rem+.9vw,1.5rem)]">
            {HOME_MEMBERS.title}
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{HOME_MEMBERS.intro}</p>
        </div>
        <Button asChild variant="outline" size="lg">
          <Link href={HOME_MEMBERS.linkHref}>
            {HOME_MEMBERS.linkLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </SectionShell>
  );
}

export function HomePartnersSection() {
  return (
    <SectionShell id="partners" className="bg-paper-50" labelledBy="home-partners-title">
      <SectionHeading
        eyebrow={HOME_PARTNERS.eyebrow}
        title={<span id="home-partners-title">{HOME_PARTNERS.title}</span>}
        intro={HOME_PARTNERS.intro}
      />
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {HOME_PARTNERS.partners.map((partner) => (
          <li key={partner.name} className="rounded-[12px] border border-line bg-white p-5">
            <h3 className="text-[1.02rem] font-extrabold text-navy-900">{partner.name}</h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">{partner.text}</p>
            {'href' in partner && partner.href ? (
              <Link href={partner.href} className="mt-3 inline-flex items-center gap-1.5 text-[0.86rem] font-bold text-blue-700 hover:text-orange-700">
                Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : null}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[0.84rem] text-muted">
        Explore diagnostic services at{' '}
        <a href={diagnosticsUrl('/tests')} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline underline-offset-4">
          Avinya Diagnostics <ArrowUpRight className="inline h-3.5 w-3.5" aria-hidden="true" />
        </a>
        .
      </p>
    </SectionShell>
  );
}

export function HomeGalleryPreview() {
  const items = getGallerySnapshot().slice(0, 6);
  return (
    <SectionShell id="gallery" className="bg-white" labelledBy="home-gallery-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Gallery & community activities"
          title={<span id="home-gallery-title">Moments from our community work.</span>}
        />
        <Button asChild variant="outline">
          <Link href="/gallery">
            Open full gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
      {items.length === 0 ? (
        <p className="mt-6 rounded-[12px] border border-line bg-paper-50 p-5 text-[0.94rem] text-muted">
          Gallery photographs will be published here once verified.
        </p>
      ) : (
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} className="overflow-hidden rounded-[12px] border border-line bg-paper-100">
              <SmartImage
                src={item.image}
                alt={item.alt_text || item.title}
                className="aspect-[4/3] w-full object-cover"
                sizes="(min-width: 768px) 30vw, 46vw"
              />
              <p className="px-3 py-2 text-[0.8rem] font-semibold text-navy-900">{item.title}</p>
            </li>
          ))}
        </ul>
      )}
    </SectionShell>
  );
}

export function HomeImpact() {
  return (
    <SectionShell id="impact" className="bg-paper-50" labelledBy="home-impact-title">
      <div className="rounded-[14px] border border-line bg-white p-6 md:p-8">
        <p className="eyebrow">{HOME_IMPACT.eyebrow}</p>
        <h2 id="home-impact-title" className="display-title mt-2 text-[clamp(1.25rem,1.05rem+.9vw,1.5rem)]">
          {HOME_IMPACT.title}
        </h2>
        <p className="mt-3 max-w-[66ch] text-[0.96rem] leading-relaxed text-muted">{HOME_IMPACT.statement}</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {HOME_IMPACT.facts.map((fact) => (
            <li key={fact} className="flex items-start gap-2.5 rounded-[10px] border border-line bg-paper-50 p-4 text-[0.92rem] leading-relaxed text-ink">
              <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#2f8f5b]" aria-hidden="true" />
              {fact}
            </li>
          ))}
        </ul>
        <Link href={HOME_IMPACT.linkHref} className="mt-5 inline-flex items-center gap-1.5 text-[0.88rem] font-bold text-blue-700 hover:text-orange-700">
          {HOME_IMPACT.linkLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </SectionShell>
  );
}

export function HomeMembershipSection() {
  return (
    <SectionShell id="membership" className="bg-white" labelledBy="home-membership-title">
      <div className="flex flex-col items-start justify-between gap-6 rounded-[14px] border border-line bg-blue-50 p-6 md:flex-row md:items-center md:p-8">
        <div className="max-w-2xl">
          <p className="eyebrow">{HOME_MEMBERSHIP.eyebrow}</p>
          <h2 id="home-membership-title" className="display-title mt-2 text-[clamp(1.25rem,1.05rem+.9vw,1.5rem)]">
            {HOME_MEMBERSHIP.title}
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{HOME_MEMBERSHIP.intro}</p>
          {MEMBERSHIP_FORM_URL ? null : <p className="mt-2 text-[0.84rem] text-muted">{HOME_MEMBERSHIP.fallbackNote}</p>}
        </div>
        <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto">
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
            <Link href={HOME_MEMBERSHIP.directoryHref}>{HOME_MEMBERSHIP.directoryLabel}</Link>
          </Button>
        </div>
      </div>
    </SectionShell>
  );
}

export function HomeCsr() {
  return (
    <SectionShell id="csr" className="bg-paper-50" labelledBy="home-csr-title">
      <div className="grid gap-6 rounded-[14px] border border-line bg-white p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
        <div className="max-w-2xl">
          <p className="eyebrow">{HOME_CSR.eyebrow}</p>
          <h2 id="home-csr-title" className="display-title mt-2 text-[clamp(1.25rem,1.05rem+.9vw,1.5rem)]">
            {HOME_CSR.title}
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{HOME_CSR.intro}</p>
        </div>
        <WhatsAppButton topic="csr" label="Discuss CSR partnership" variant="outline" size="lg" />
      </div>
    </SectionShell>
  );
}

export function HomeDonateSection() {
  return (
    <SectionShell id="donate" className="bg-white" labelledBy="home-donate-title">
      <div className="rounded-[14px] border border-line bg-paper-50 p-6 md:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">{HOME_DONATE.eyebrow}</p>
            <h2 id="home-donate-title" className="display-title mt-2 text-[clamp(1.25rem,1.05rem+.9vw,1.5rem)]">
              {HOME_DONATE.title}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[0.96rem] leading-relaxed text-muted">{HOME_DONATE.intro}</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Button asChild variant="primary" size="lg">
                <Link href={HOME_DONATE.primary.href}>
                  {HOME_DONATE.primary.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={HOME_DONATE.secondary.href}>{HOME_DONATE.secondary.label}</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-[12px] border border-line bg-white p-5">
            <h3 className="text-[0.9rem] font-extrabold text-navy-900">Direct UPI contribution</h3>
            <p className="mt-2 text-[0.84rem] text-muted">{HOME_DONATE.upiLabel}</p>
            <p className="mt-0.5 break-all font-mono text-[0.92rem] font-bold text-navy-900">{BRAND.upiId}</p>
            <p className="mt-4 text-[0.82rem] leading-relaxed text-muted">{HOME_DONATE.note}</p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

export function HomeFaq() {
  return (
    <SectionShell id="faq" className="bg-paper-50" labelledBy="home-faq-title">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="eyebrow">Frequently asked questions</p>
          <h2 id="home-faq-title" className="display-title mt-2 text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)]">
            Answers before you reach out.
          </h2>
          <p className="mt-4 max-w-[46ch] text-[0.95rem] leading-relaxed text-muted">
            Common questions about assistance, camps, diagnostics, donations, and privacy — answered clearly.
          </p>
          <Button asChild variant="outline" className="mt-6">
            <Link href="/faqs">
              View all FAQs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="divide-y divide-line rounded-[12px] border border-line bg-white">
          {FAQ_ITEMS.slice(0, 6).map((item) => (
            <details key={item.question} className="group">
              <summary className="flex min-h-[52px] cursor-pointer items-center justify-between gap-4 px-5 py-4 font-bold text-navy-900 marker:content-none [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span className="text-orange-600 transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-[0.92rem] leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

export function HomeContact() {
  return (
    <SectionShell id="contact" className="bg-white" labelledBy="home-contact-title">
      <SectionHeading eyebrow={HOME_CONTACT.eyebrow} title={<span id="home-contact-title">{HOME_CONTACT.title}</span>} intro={HOME_CONTACT.intro} />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <a href={BRAND.phoneTel} className="rounded-[12px] border border-line bg-paper-50 p-5 transition-colors hover:border-orange-300">
          <span className="flex h-11 w-11 items-center justify-center rounded-[11px] bg-orange-50 text-orange-600">
            <Phone className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="mt-3 block text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-orange-700">Call the team</span>
          <span className="mt-1 block text-[1.05rem] font-extrabold text-navy-900">{BRAND.phoneDisplay}</span>
          <span className="mt-1 block text-[0.82rem] leading-relaxed text-muted">{BRAND.hours}</span>
        </a>
        <a href={`mailto:${BRAND.email}`} className="rounded-[12px] border border-line bg-paper-50 p-5 transition-colors hover:border-orange-300">
          <span className="flex h-11 w-11 items-center justify-center rounded-[11px] bg-blue-50 text-blue-700">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="mt-3 block text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-orange-700">Email the team</span>
          <span className="mt-1 block break-all text-[1rem] font-extrabold text-navy-900">{BRAND.email}</span>
          <span className="mt-1 block text-[0.82rem] leading-relaxed text-muted">Response times depend on team availability.</span>
        </a>
        <div className="rounded-[12px] border border-line bg-paper-50 p-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-[11px] bg-[#e8f5ee] text-[#2f8f5b]">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="mt-3 block text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-orange-700">Visit the office</span>
          <span className="mt-1 block text-[0.95rem] font-extrabold leading-snug text-navy-900">
            {BRAND.addressLine1}, {BRAND.addressLine2}
          </span>
          <span className="mt-1 block text-[0.82rem] leading-relaxed text-muted">{BRAND.region}</span>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <WhatsAppButton topic="general" label="Message us on WhatsApp" />
        <WhatsAppButton topic="patientSupport" label="Get healthcare support" variant="outline" />
        <p className="inline-flex items-center gap-2 text-[0.82rem] text-muted">
          <Clock className="h-4 w-4" aria-hidden="true" /> Not an emergency service. For urgent medical care, contact your nearest hospital or emergency services.
        </p>
      </div>
    </SectionShell>
  );
}
