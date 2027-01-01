'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Droplet,
  Eye,
  Handshake,
  HeartPulse,
  Mail,
  MapPin,
  Microscope,
  Phone,
  Search,
  Stethoscope,
  Sun,
  Users,
} from 'lucide-react';
import { BRAND } from '@/content/brand';
import {
  CONTACT,
  CONTACT_PURPOSES,
  GET_INVOLVED,
  HEALTH_CONNECT,
  HERO,
  HOME_STAGES,
  WHY_IT_MATTERS,
} from '@/content/home';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label, Input, Textarea, Select, FieldError } from '@/components/ui/field';
import { useModal, type ModalName } from '@/components/site/modal-context';
import { HeroVideo } from '@/components/site/HeroVideo';
import { HeroReveal, Reveal } from '@/components/site/Reveal';
import { SectionHeading } from '@/components/site/SectionHeading';
import { submitForm } from '@/lib/api';
import { isValidEmail, isValidIndianMobile } from '@/lib/validation';
import type { ValidationErrors } from '@/lib/validation';

const STAGE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  droplet: Droplet,
  activity: Activity,
  eye: Eye,
  search: Search,
  heart: HeartPulse,
  sun: Sun,
  users: Users,
};

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  stethoscope: Stethoscope,
  sun: Sun,
  handshake: Handshake,
};

export function HomeHero() {
  const { open } = useModal();
  const [titleFirst, titleRest] = HERO.title.split(' a health crisis');

  const pathways = [
    {
      label: 'Our Health Camps',
      note: 'Cancer awareness, early-screening support and community camps.',
      href: '/camps',
      icon: MapPin,
    },
    {
      label: 'Awareness & screening guidance',
      note: 'Know the signs, ask better questions and plan the next step.',
      href: '/services',
      icon: Microscope,
    },
    {
      label: 'Care navigation & family support',
      note: 'Talk to the team about assistance and available options.',
      href: '/assistance',
      icon: Handshake,
    },
  ];

  return (
    <section
      className="relative overflow-hidden border-b border-navy-900/[0.08] bg-paper-50"
      aria-labelledby="hero-title"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(11,28,63,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,28,63,0.035)_1px,transparent_1px)] bg-[size:58px_58px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-44 top-[-180px] h-[520px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(11,78,162,.1),transparent_62%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-52 bottom-[-220px] h-[560px] w-[700px] rounded-full bg-[radial-gradient(circle,rgba(242,107,15,.12),transparent_62%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[6%] top-[12%] hidden h-[430px] w-[430px] rounded-full border border-navy-900/[0.07] lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[10%] top-[19%] hidden h-[300px] w-[300px] rounded-full border border-dashed border-orange-500/20 lg:block"
        aria-hidden="true"
      />

      <div className="container-site relative z-10 pt-[clamp(2.4rem,4.6vw,4rem)] pb-[clamp(2.4rem,4vw,3.4rem)]">
        <div className="grid items-center gap-[clamp(2.2rem,4.6vw,4.4rem)] lg:grid-cols-[1.02fr_0.98fr]">
          <div className="min-w-0">
            <HeroReveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-navy-900/10 bg-white/85 px-3.5 py-1.5 text-[0.76rem] font-bold uppercase tracking-[0.065em] text-navy-900 shadow-[0_10px_24px_-20px_rgba(11,28,63,.5)]">
                <span className="h-[7px] w-[7px] rounded-full bg-[#3a9d32] shadow-[0_0_0_4px_rgba(58,157,50,.16)]" aria-hidden="true" />
                {HERO.eyebrow} · Cancer-focused NGO
              </span>
            </HeroReveal>

            <HeroReveal delay={0.08}>
              <h1
                id="hero-title"
                className="mt-5 text-[clamp(2.45rem,4.7vw,4.2rem)] font-extrabold leading-[1.04] tracking-[-0.034em] text-navy-900"
              >
                {titleRest !== undefined ? (
                  <>
                    <span className="block">{titleFirst}</span>
                    <span className="mt-1 block text-navy-900">
                      a health crisis{' '}
                      <span className="relative inline-block text-orange-500">
                        {titleRest.trim().replace('.', '')}
                        <svg
                          className="absolute -bottom-1 left-0 h-[0.22em] w-full text-orange-500/35"
                          viewBox="0 0 240 16"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                        >
                          <path d="M3 11C58 4 134 4 237 9" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                        </svg>
                      </span>
                      .
                    </span>
                  </>
                ) : (
                  HERO.title
                )}
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.15}>
              <p className="mt-5 max-w-[35rem] text-[clamp(1rem,1.18vw,1.12rem)] leading-relaxed text-[#41536d]">
                {HERO.intro}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.22}>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.82rem] font-semibold text-navy-900/75" aria-label="Our focus areas">
                {['Awareness', 'Early screening', 'Care navigation'].map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </HeroReveal>

            <HeroReveal delay={0.28}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button variant="primary" size="lg" onClick={() => open('support')}>
                  Talk to our care team
                  <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/camps">
                    Explore our health camps
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.34}>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.84rem] text-[#51627a]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  {BRAND.region}
                </span>
                <a href={BRAND.phoneTel} className="inline-flex items-center gap-2 font-semibold text-navy-900 underline decoration-navy-900/20 underline-offset-4 hover:text-blue-700">
                  <Phone className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  {BRAND.phoneDisplay}
                </a>
                <Link href="/donate?amount=1000" className="font-semibold text-orange-700 underline decoration-orange-500/30 underline-offset-4 hover:text-orange-600">
                  Support our work
                </Link>
              </div>
            </HeroReveal>
          </div>

          <div className="min-w-0 lg:pb-5">
            <HeroReveal delay={0.12}>
              <div className="relative mx-auto max-w-[620px]">
                <div className="absolute -right-5 -top-5 hidden h-[86%] w-[86%] rounded-[30px] border border-blue-700/15 bg-blue-100/60 sm:block" aria-hidden="true" />
                <div className="absolute -bottom-5 -left-5 hidden h-28 w-28 rounded-[26px] bg-orange-500/15 sm:block" aria-hidden="true" />

                <figure className="relative m-0 rounded-[28px] border border-white/80 bg-white p-2.5 shadow-[0_38px_76px_-38px_rgba(11,28,63,.55),0_12px_28px_-18px_rgba(11,28,63,.25)]">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-navy-900">
                    <HeroVideo />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(11,28,63,.42)_100%)]" aria-hidden="true" />
                    <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-navy-950/55 px-3 py-1.5 text-[0.72rem] font-bold text-white backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#67d65a]" aria-hidden="true" />
                      Awareness · Early screening · Compassionate care
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <p className="max-w-[18rem] text-[0.9rem] font-bold leading-snug text-white">
                        Together, we create hope.
                      </p>
                      <Link href="/camps" className="hidden items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[0.72rem] font-bold text-navy-900 shadow-sm transition hover:bg-orange-50 sm:inline-flex">
                        Our Health Camps
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </figure>

                <div className="relative z-10 mx-auto -mt-5 flex w-[calc(100%-1.5rem)] items-center gap-3 rounded-2xl border border-navy-900/[0.07] bg-white px-4 py-3 shadow-[0_22px_44px_-24px_rgba(11,28,63,.5)] sm:absolute sm:-bottom-6 sm:right-4 sm:mx-0 sm:mt-0 sm:w-[300px]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3a9d32]/[0.12] text-[#2f8f28]">
                    <HeartPulse className="h-[19px] w-[19px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <strong className="block text-[0.9rem] leading-tight text-navy-900">
                      Care starts with connection
                    </strong>
                    <small className="mt-0.5 block text-[0.76rem] leading-snug text-muted">
                      Awareness, care navigation and community support
                    </small>
                  </div>
                </div>
              </div>
            </HeroReveal>
            <p className="mt-4 text-right text-[0.72rem] text-[#7a8aa0] sm:mt-10">
              Illustrative visual · {BRAND.nameCompact}
            </p>
          </div>
        </div>

        <HeroReveal delay={0.38}>
          <div className="mt-10 grid gap-3 rounded-card border border-navy-900/[0.08] bg-white/85 p-2.5 shadow-[0_18px_40px_-32px_rgba(11,28,63,.45)] backdrop-blur-sm sm:grid-cols-3">
            {pathways.map((pathway, index) => {
              const Icon = pathway.icon;
              return (
                <Link
                  key={pathway.label}
                  href={pathway.href}
                  className="group flex items-center gap-3 rounded-[12px] px-3.5 py-3.5 transition-colors duration-150 hover:bg-paper-100"
                >
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${index === 0 ? 'bg-orange-500/[0.12] text-orange-600' : index === 1 ? 'bg-blue-700/[0.1] text-blue-700' : 'bg-[#3a9d32]/[0.12] text-[#2f8f28]'}`}>
                    <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.9rem] font-bold leading-snug text-navy-900">{pathway.label}</span>
                    <span className="mt-0.5 block text-[0.76rem] leading-snug text-muted">{pathway.note}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-navy-900/35 transition duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-600" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </HeroReveal>
      </div>
    </section>
  );
}

export function HomeJourney() {
  const { open } = useModal();

  return (
    <section className="border-b border-line bg-white py-[clamp(2.8rem,5vw,4rem)]" aria-label="Along the care journey">
      <div className="container-site">
        <SectionHeading
          eyebrow="Along the cancer care journey"
          title={
            <>
              Five ways we stay <span className="text-orange-500">beside you.</span>
            </>
          }
          intro="From the first question to long-term support, choose the step that fits where you are today."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {HERO.frames.map((frame, index) => (
            <Reveal key={frame.step} delay={index * 0.05}>
              <button
                type="button"
                onClick={() =>
                  open(frame.modal as ModalName, {
                    topic: 'topic' in frame ? frame.topic : undefined,
                    amount: 'amount' in frame ? frame.amount : undefined,
                  })
                }
                className="group flex h-full w-full flex-col rounded-card border border-line bg-white p-5 text-left shadow-soft transition-[transform,box-shadow,border-color] duration-150 hover:-translate-y-0.5 hover:border-orange-100 hover:shadow-lift"
              >
                <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-orange-700">
                  {frame.step}
                </span>
                <span className="mt-2 text-[1rem] font-extrabold leading-snug text-navy-900">
                  {frame.title}
                </span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.85rem] font-bold text-blue-700 transition-colors group-hover:text-orange-700">
                  {frame.action}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeStages() {
  const { open } = useModal();

  return (
    <section id="what-we-do" className="section-space scroll-mt-20 bg-paper-50">
      <div className="container-site">
        <SectionHeading
          eyebrow="AvinyaCareFoundation initiatives"
          title={
            <>
              Support at <span className="text-orange-500">every step</span> of the journey.
            </>
          }
          intro="AvinyaCareFoundation is a cancer-focused NGO helping people in Vasai–Virar and Mumbai with awareness, early-screening support, care navigation and community health programmes. Contact the team to confirm services, eligibility and availability."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_STAGES.map((stage, index) => {
            const Icon = STAGE_ICONS[stage.icon] ?? Droplet;
            return (
              <Reveal key={stage.id} delay={index * 0.04}>
                <article className="flex h-full flex-col rounded-card border border-line bg-white p-5 shadow-soft transition-[transform,box-shadow,border-color] duration-150 hover:-translate-y-0.5 hover:border-orange-100 hover:shadow-lift">
                  <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[11px] bg-orange-50 text-orange-500">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-muted">{stage.stage}</p>
                  <h3 className="mt-1 text-[1.05rem] font-extrabold leading-snug text-navy-900">{stage.title}</h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">{stage.description}</p>
                  <button
                    type="button"
                    onClick={() => open(stage.modal as ModalName, { topic: stage.guideTopic })}
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-[0.86rem] font-bold text-blue-700 transition-colors hover:text-orange-700"
                  >
                    {stage.action}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HomeWhy() {
  const { open } = useModal();

  return (
    <section className="on-dark section-space relative overflow-hidden bg-[radial-gradient(700px_320px_at_90%_10%,rgba(242,107,15,.3),transparent_60%),linear-gradient(120deg,#0b1c3f,#122a58_58%,#0b4ea2)]">
      <div className="container-site">
        <SectionHeading
          eyebrow={WHY_IT_MATTERS.eyebrow}
          title={WHY_IT_MATTERS.title}
          intro={WHY_IT_MATTERS.intro}
          align="center"
          dark
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {WHY_IT_MATTERS.cards.map((card, index) => (
            <Reveal key={card.tag} delay={index * 0.07}>
              <article className="h-full rounded-2xl border border-white/12 bg-white/[0.04] p-7">
                <Badge tone="onDark">{card.tag}</Badge>
                <h3 className="mt-4 font-extrabold text-[1.35rem] leading-none text-white">{card.title}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-white/70">{card.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild variant="primary" size="lg">
            <Link href="/donate?amount=1000">
              Support an early screening
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function HomeHealthConnect() {
  const { open } = useModal();

  return (
    <section id="healthcare-services" className="section-space scroll-mt-20 border-y border-line bg-white">
      <div className="container-site">
        <SectionHeading
          eyebrow="Core healthcare services"
          title="Cancer-focused care and support"
          intro="Connecting families in Vasai–Virar and Mumbai with subsidized specialist doctor consultations, cancer-awareness and early-screening camps, and medical fundraising enquiries."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {HEALTH_CONNECT.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] ?? Stethoscope;
            return (
              <Reveal key={service.key} delay={index * 0.07}>
                <article
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-white p-7 shadow-soft ${
                    service.featured ? 'border-orange-500/50' : 'border-line'
                  }`}
                >
                  {service.featured ? (
                    <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-500 to-orange-700" aria-hidden="true" />
                  ) : null}
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <Badge tone={service.badgeTone === 'plain' ? 'neutral' : service.badgeTone}>{service.badge}</Badge>
                      <span className="flex h-11 w-11 items-center justify-center rounded-[11px] bg-orange-50 text-orange-500">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-extrabold text-[1.15rem] leading-tight text-navy-900">{service.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{service.description}</p>
                    <ul className="mt-5 space-y-2.5">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-[0.88rem] leading-snug text-ink">
                          <span className="mt-0.5 font-bold text-blue-600" aria-hidden="true">
                            ✓
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-7 flex flex-col gap-2.5">
                    {service.primary.href ? (
                      <Button asChild variant="primary" className="w-full">
                        <Link href={service.primary.href}>
                          {service.primary.label}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        variant="primary"
                        className="w-full"
                        onClick={() =>
                          open((service.primary.modal as ModalName) ?? 'support', { amount: service.primary.amount })
                        }
                      >
                        {service.primary.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    )}
                    {service.secondary.href ? (
                      <Button asChild variant="outline" className="w-full">
                        <Link href={service.secondary.href}>{service.secondary.label}</Link>
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full"
                        onClick={() =>
                          open((service.secondary.modal as ModalName) ?? 'donate', {
                            topic: service.secondary.topic,
                            amount: service.secondary.amount,
                          })
                        }
                      >
                        {service.secondary.label}
                      </Button>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HomeGetInvolved() {
  const { open } = useModal();

  return (
    <section id="get-involved" className="section-space scroll-mt-20 bg-paper-50">
      <div className="container-site">
        <SectionHeading
          eyebrow={GET_INVOLVED.eyebrow}
          title={GET_INVOLVED.title}
          intro={GET_INVOLVED.intro}
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {GET_INVOLVED.cards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.07}>
              <article
                className={`flex h-full flex-col justify-between rounded-2xl border p-7 ${
                  index === 0
                    ? 'border-navy-800 bg-navy-900 text-white'
                    : 'border-line bg-white text-navy-900 shadow-soft'
                }`}
              >
                <div>
                  <Badge tone={index === 0 ? 'onDark' : 'green'}>{card.tag}</Badge>
                  <h3 className={`mt-4 font-extrabold text-[1.15rem] leading-tight ${index === 0 ? 'text-white' : 'text-navy-900'}`}>
                    {card.title}
                  </h3>
                  <p className={`mt-3 text-[0.95rem] leading-relaxed ${index === 0 ? 'text-white/75' : 'text-muted'}`}>
                    {card.description}
                  </p>
                  {'payPills' in card && card.payPills ? (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {card.payPills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[0.72rem] font-semibold text-white/85"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
                <div className="mt-7">
                  <Button
                    type="button"
                    variant={index === 0 ? 'accent' : 'outline'}
                    className="w-full"
                    onClick={() =>
                      open(card.action.modal as ModalName, {
                        amount: 'amount' in card.action ? card.action.amount : undefined,
                      })
                    }
                  >
                    {card.action.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeContact() {
  const [name, setName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [purpose, setPurpose] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [errors, setErrors] = React.useState<ValidationErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [result, setResult] = React.useState<
    | { stage: 'form' }
    | { stage: 'success'; submissionId?: string; greeting?: string }
    | { stage: 'error'; message: string }
  >({ stage: 'form' });
  const formRef = React.useRef<HTMLFormElement | null>(null);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    const validation: ValidationErrors = {};
    if (!name.trim()) validation.name = 'Please enter your name.';
    if (!isValidIndianMobile(phone)) validation.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!isValidEmail(email)) validation.email = 'Please enter a valid email address.';
    if (!purpose) validation.interest = 'Select how we can help.';
    if (!message.trim()) validation.message = 'Please enter a message.';
    setErrors(validation);
    if (Object.keys(validation).length) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setSubmitting(true);
    try {
      const response = await submitForm('contact', {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim().toLowerCase(),
        interest: purpose,
        message: message.trim(),
      });
      if (response.status !== 'ok') throw new Error(response.message || 'Server response error');
      setResult({ stage: 'success', submissionId: response.submissionId, greeting: response.userEmail?.greeting });
    } catch (error) {
      setResult({ stage: 'error', message: error instanceof Error ? error.message : 'Could not send your message.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="on-dark section-space scroll-mt-20 bg-navy-950">
      <div className="container-site">
        <SectionHeading eyebrow={CONTACT.eyebrow} title={CONTACT.title} intro={CONTACT.intro} dark />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            <a
              href={BRAND.phoneTel}
              className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-6 transition-colors hover:border-orange-500/60"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-500">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.82rem] font-semibold text-orange-500">
                  Confidential helpline
                </span>
                <span className="mt-1 block text-[1.35rem] font-extrabold text-white">{BRAND.phoneDisplay}</span>
                <span className="mt-1 block text-[0.85rem] text-white/65">{BRAND.hours}</span>
                <span className="mt-2 inline-flex items-center gap-1 text-[0.85rem] font-bold text-blue-500">
                  Chat on WhatsApp <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </span>
            </a>

            <a
              href={`mailto:${BRAND.email}`}
              className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-6 transition-colors hover:border-orange-500/60"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.82rem] font-semibold text-white/60">Official email</span>
                <span className="mt-1 block break-all text-[1.05rem] font-bold text-white">{BRAND.email}</span>
                <span className="mt-1 block text-[0.85rem] text-white/65">Response times depend on team availability.</span>
              </span>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-white">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[0.82rem] font-semibold text-white/60">
                  Registered office &amp; clinic
                </span>
                <span className="mt-1 block text-[0.98rem] font-semibold leading-relaxed text-white">
                  {BRAND.addressLine1}, {BRAND.addressLine2}
                </span>
                <span className="mt-2 inline-block rounded-md bg-orange-500/15 px-2.5 py-1 text-[0.74rem] font-bold text-orange-500">
                  Ask for current registration and tax documents
                </span>
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 md:p-8">
            {result.stage === 'success' ? (
              <div role="status" className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-blue-500/40 bg-blue-500/10 text-3xl text-blue-500">
                  ✓
                </div>
                <h3 className="font-extrabold text-[1.2rem] text-white">Message received</h3>
                {result.greeting ? <p className="mt-2 text-white/75">{result.greeting}</p> : null}
                <p className="mt-3 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-sm text-white/85">
                  Reference: <strong className="font-mono">{result.submissionId}</strong>
                </p>
                <Button type="button" variant="onDark" className="mt-5" onClick={() => setResult({ stage: 'form' })}>
                  Send another message
                </Button>
              </div>
            ) : result.stage === 'error' ? (
              <div role="alert" className="text-center">
                <h3 className="font-extrabold text-[1.2rem] text-white">Message not sent</h3>
                <p className="mt-3 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {result.message}
                </p>
                <Button type="button" variant="onDark" className="mt-5" onClick={() => setResult({ stage: 'form' })}>
                  Try again
                </Button>
              </div>
            ) : (
              <>
                <h3 className="font-extrabold text-[1.15rem] text-white">Send a message</h3>
                <p className="mt-1 text-[0.9rem] text-white/65">
                  Fill out this form and our support team will reach out promptly.
                </p>
                <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-6 space-y-4">
                  <div>
                    <Label htmlFor="home-contact-name">Full name *</Label>
                    <Input
                      id="home-contact-name"
                      autoComplete="name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? 'home-contact-name-error' : undefined}
                    />
                    <FieldError id="home-contact-name-error" message={errors.name} />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="home-contact-phone">Phone number *</Label>
                      <Input
                        id="home-contact-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        aria-invalid={errors.phone ? 'true' : undefined}
                        aria-describedby={errors.phone ? 'home-contact-phone-error' : undefined}
                      />
                      <FieldError id="home-contact-phone-error" message={errors.phone} />
                    </div>
                    <div>
                      <Label htmlFor="home-contact-email">Email address *</Label>
                      <Input
                        id="home-contact-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        aria-invalid={errors.email ? 'true' : undefined}
                        aria-describedby={errors.email ? 'home-contact-email-error' : undefined}
                      />
                      <FieldError id="home-contact-email-error" message={errors.email} />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="home-contact-purpose">How can we help? *</Label>
                    <Select
                      id="home-contact-purpose"
                      value={purpose}
                      onChange={(event) => setPurpose(event.target.value)}
                      aria-invalid={errors.interest ? 'true' : undefined}
                      aria-describedby={errors.interest ? 'home-contact-purpose-error' : undefined}
                    >
                      <option value="">Select an option</option>
                      {CONTACT_PURPOSES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </Select>
                    <FieldError id="home-contact-purpose-error" message={errors.interest} />
                  </div>
                  <div>
                    <Label htmlFor="home-contact-message">Your message *</Label>
                    <Textarea
                      id="home-contact-message"
                      rows={3}
                      placeholder="Please describe how we can assist you…"
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      aria-invalid={errors.message ? 'true' : undefined}
                      aria-describedby={errors.message ? 'home-contact-mesblue-error' : undefined}
                    />
                    <FieldError id="home-contact-mesblue-error" message={errors.message} />
                  </div>
                  <Button type="submit" variant="accent" size="lg" className="w-full" disabled={submitting} aria-busy={submitting}>
                    {submitting ? 'Sending message…' : 'Send message →'}
                  </Button>
                  <p className="text-[0.78rem] text-white/55">
                    We use these details to respond to your request. Share only necessary information. Read the{' '}
                    <Link href="/privacy" className="underline underline-offset-2 hover:text-white">
                      privacy notice
                    </Link>
                    .
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeFinalCta() {
  const { open } = useModal();

  return (
    <section className="bg-white py-[clamp(2.4rem,5vw,4rem)]">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-[18px] bg-[radial-gradient(560px_280px_at_92%_8%,rgba(242,107,15,.4),transparent_62%),linear-gradient(120deg,#0b1c3f,#122a58_58%,#0b4ea2)] px-7 py-9 text-white shadow-lift md:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="eyebrow">{BRAND.nameCompact}</p>
              <h2 className="display-title mt-2 text-[clamp(1.5rem,2.8vw,2.05rem)] text-white">{BRAND.slogan}</h2>
              <p className="mt-2 text-[1.02rem] font-semibold text-[#ffb56f]">Together, we create hope.</p>
              <p className="mt-1 max-w-[560px] text-[0.93rem] text-[#f4e2d6]">
                Reach out for patient support or record a donation interest — the team will follow up with next steps.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button variant="primary" size="lg" onClick={() => open('support')}>
                Get patient support
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button asChild variant="onDark" size="lg">
                <Link href="/donate?amount=2500">
                  Make a difference
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
