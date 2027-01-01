'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarDays, ExternalLink, MapPin, ShieldCheck } from 'lucide-react';
import type { HealthCamp } from '@/content/camps';
import { BRAND } from '@/content/brand';
import {
  CAMP_STATUS_CLASSES,
  campDateTimeLabel,
  campEndDate,
  campStartDate,
  campStatus,
} from '@/lib/camps';

type StatusFilter = 'all' | 'upcoming' | 'ongoing' | 'completed';

function matchesStatus(camp: HealthCamp, filter: StatusFilter, now: Date): boolean {
  if (filter === 'all') return true;
  const status = campStatus(camp, now).status;
  if (filter === 'upcoming') return status === 'upcoming' || status === 'registration-open';
  return status === filter;
}

export function CampsClient({ camps: initialCamps }: { camps: HealthCamp[] }) {
  const [camps, setCamps] = React.useState<HealthCamp[]>(initialCamps);
  const [status, setStatus] = React.useState<StatusFilter>('all');
  React.useEffect(() => {
    let active = true;
    fetch('/api/camps', { cache: 'no-store' })
      .then((r) => r.json())
      .then((json) => { if (active && json?.status === 'ok' && Array.isArray(json.camps) && json.camps.length) setCamps(json.camps); })
      .catch(() => {});
    return () => { active = false; };
  }, []);
  const [category, setCategory] = React.useState('all');
  const [year, setYear] = React.useState('all');
  const now = React.useMemo(() => new Date(), []);

  const categories = React.useMemo(() => Array.from(new Set(camps.map((camp) => camp.category))), [camps]);
  const years = React.useMemo(
    () => Array.from(new Set(camps.map((camp) => camp.startDate.slice(0, 4)))).sort((a, b) => Number(b) - Number(a)),
    [camps],
  );

  const sorted = React.useMemo(() => {
    const order = (camp: HealthCamp) => (campStatus(camp, now).canRegister ? 0 : 1);
    return [...camps].sort((a, b) => {
      const current = order(a) - order(b);
      if (current !== 0) return current;
      if (order(a) === 0) return campStartDate(a).getTime() - campStartDate(b).getTime();
      return campEndDate(b).getTime() - campEndDate(a).getTime();
    });
  }, [camps, now]);

  const filtered = sorted.filter((camp) => {
    if (!matchesStatus(camp, status, now)) return false;
    if (category !== 'all' && camp.category !== category) return false;
    if (year !== 'all' && camp.startDate.slice(0, 4) !== year) return false;
    return true;
  });

  const completedCount = camps.filter((camp) => campStatus(camp, now).status === 'completed').length;
  const upcomingCount = camps.filter((camp) => ['upcoming', 'registration-open', 'ongoing'].includes(campStatus(camp, now).status)).length;
  const galleryImages = camps.flatMap((camp) => camp.images).slice(0, 6);
  const hasOpenRegistration = camps.some((camp) => campStatus(camp, now).canRegister);
  const filters: { id: StatusFilter; label: string }[] = [
    { id: 'all', label: `All camps (${camps.length})` },
    { id: 'upcoming', label: `Upcoming (${upcomingCount})` },
    { id: 'ongoing', label: 'Ongoing' },
    { id: 'completed', label: `Completed (${completedCount})` },
  ];

  return (
    <>
      <section className="bg-[#0b0d10] py-10 text-white md:py-14" aria-label="Camp overview">
        <div className="container-site">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-[14px] border border-white/10 bg-[#14171d] p-5">
              <p className="text-[0.74rem] font-extrabold uppercase tracking-[0.09em] text-orange-400">Camps conducted</p>
              <p className="mt-2 text-[2rem] font-extrabold leading-none">{completedCount}</p>
              <p className="mt-1 text-[0.8rem] text-white/55">Completed healthcare camps listed here</p>
            </div>
            <div className="rounded-[14px] border border-white/10 bg-[#14171d] p-5">
              <p className="text-[0.74rem] font-extrabold uppercase tracking-[0.09em] text-[#7ee2a8]">Upcoming camps</p>
              <p className="mt-2 text-[2rem] font-extrabold leading-none">{upcomingCount}</p>
              <p className="mt-1 text-[0.8rem] text-white/55">Confirmed upcoming camps announced by the foundation</p>
            </div>
            <div className="rounded-[14px] border border-white/10 bg-[#14171d] p-5">
              <p className="text-[0.74rem] font-extrabold uppercase tracking-[0.09em] text-blue-300">Pre-registration</p>
              <p className="mt-2 text-[1.05rem] font-extrabold leading-snug">
                {hasOpenRegistration ? 'Registration is open for an upcoming camp' : 'Next camp registration opens when announced'}
              </p>
              <p className="mt-1 text-[0.8rem] text-white/55">Google Form pre-registration is linked per camp</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0b0d10] pb-14 text-white" aria-labelledby="camps-list-title">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Our health camps</p>
              <h2 id="camps-list-title" className="mt-1.5 text-[clamp(1.5rem,2.6vw,2rem)] font-extrabold tracking-tight text-white">
                Upcoming &amp; completed camps
              </h2>
            </div>
            <p className="text-[0.84rem] text-white/55" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'camp' : 'camps'} shown
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter camps by status">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={status === item.id}
                onClick={() => setStatus(item.id)}
                className={`h-10 rounded-[10px] border px-4 text-[0.83rem] font-semibold transition-colors ${
                  status === item.id
                    ? 'border-orange-500 bg-orange-500 text-white'
                    : 'border-white/15 bg-[#14171d] text-white/80 hover:border-orange-400/50 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-3">
            <label className="text-[0.8rem] font-semibold text-white/60">
              <span className="sr-only">Filter by category</span>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-10 rounded-[10px] border border-white/15 bg-[#14171d] px-3 text-[0.84rem] text-white"
              >
                <option value="all">All categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="text-[0.8rem] font-semibold text-white/60">
              <span className="sr-only">Filter by year</span>
              <select
                value={year}
                onChange={(event) => setYear(event.target.value)}
                className="h-10 rounded-[10px] border border-white/15 bg-[#14171d] px-3 text-[0.84rem] text-white"
              >
                <option value="all">All years</option>
                {years.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 rounded-[16px] border border-white/10 bg-[#14171d] p-10 text-center">
              <h3 className="text-[1.1rem] font-extrabold text-white">No camps match these filters</h3>
              <p className="mx-auto mt-2 max-w-md text-[0.9rem] text-white/60">
                Try another status, category or year. Upcoming camps appear here once announced by the foundation.
              </p>
              <button
                type="button"
                onClick={() => { setStatus('all'); setCategory('all'); setYear('all'); }}
                className="mt-4 text-[0.86rem] font-bold text-orange-400 underline underline-offset-4"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="mt-8 space-y-5">
              {filtered.map((camp) => {
                const info = campStatus(camp, now);
                return (
                  <article key={camp.id} className="grid overflow-hidden rounded-[16px] border border-white/10 bg-[#14171d] shadow-[0_18px_44px_-24px_rgba(0,0,0,.9)] md:grid-cols-[0.9fr_1.1fr]">
                    <div className="relative min-h-[220px] bg-black/40">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={camp.images[0]} alt={`${camp.title} camp photograph`} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-85" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                      <span className={`absolute left-4 top-4 inline-flex rounded-full border px-3 py-1 text-[0.72rem] font-bold ${CAMP_STATUS_CLASSES[info.tone]}`}>
                        {info.label}
                      </span>
                    </div>
                    <div className="flex flex-col justify-between gap-5 p-6 md:p-7">
                      <div>
                        <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-orange-400">{camp.category}</span>
                        <h3 className="mt-1.5 text-[clamp(1.25rem,2vw,1.5rem)] font-extrabold leading-tight text-white">{camp.title}</h3>
                        <div className="mt-3 space-y-1.5 text-[0.86rem] text-white/70">
                          <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-orange-400" aria-hidden="true" />{campDateTimeLabel(camp)}</p>
                          <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-orange-400" aria-hidden="true" />{camp.venue}, {camp.address}</p>
                        </div>
                        <p className="mt-3 text-[0.92rem] leading-relaxed text-white/70">{camp.description}</p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {camp.services.slice(0, 3).map((service) => (
                            <li key={service} className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[0.76rem] text-white/75">{service}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        <Link
                          href={`/camps/view?slug=${encodeURIComponent(camp.slug || camp.id)}`}
                          className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-white/20 px-4 text-[0.86rem] font-bold text-white transition-colors hover:bg-white/10"
                        >
                          View details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        {info.canRegister && camp.formUrl ? (
                          <a
                            href={camp.formUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-orange-500 px-4 text-[0.86rem] font-bold text-white transition-colors hover:bg-orange-600"
                          >
                            Pre-register now <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="inline-flex h-11 items-center rounded-[10px] border border-white/10 bg-white/[0.04] px-4 text-[0.82rem] font-semibold text-white/55">
                            {info.status === 'completed' ? 'Camp completed' : 'Registration not open'}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {galleryImages.length > 0 ? (
        <section className="border-t border-white/10 bg-[#080a0c] py-12 text-white" aria-labelledby="camp-gallery-title">
          <div className="container-site">
            <p className="eyebrow">Camp photographs</p>
            <h2 id="camp-gallery-title" className="mt-1.5 text-[clamp(1.4rem,2.5vw,1.9rem)] font-extrabold tracking-tight text-white">
              Moments from our camps
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((src, index) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={`${src}-${index}`} src={src} alt="Approved photograph from an Avinya Care Foundation health camp" loading="lazy" className="aspect-[4/3] w-full rounded-[14px] border border-white/10 object-cover" />
              ))}
            </div>
            <Link href="/gallery" className="mt-5 inline-flex items-center gap-2 text-[0.86rem] font-bold text-orange-400 hover:text-orange-300">
              View full gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      ) : null}

      <section className="border-t border-white/10 bg-[#0b0d10] py-12 text-white" aria-labelledby="camp-register-title">
        <div className="container-site">
          <div className="rounded-[18px] border border-orange-500/25 bg-[radial-gradient(600px_260px_at_90%_10%,rgba(242,107,15,.22),transparent_65%),#14171d] p-6 md:p-8">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="eyebrow">Registration</p>
                <h2 id="camp-register-title" className="mt-1.5 text-[clamp(1.4rem,2.5vw,1.9rem)] font-extrabold text-white">
                  Pre-register for our next health camp
                </h2>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-white/70">
                  Upcoming camps are announced with their own Google Form pre-registration link. Registration is confirmed only
                  after the foundation team reviews the form response. For camp questions, call {BRAND.phoneDisplay} or email {BRAND.email}.
                </p>
              </div>
              <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto">
                <a
                  href={BRAND.campFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-orange-500 px-6 text-[0.92rem] font-bold text-white transition-colors hover:bg-orange-600"
                >
                  Open camp pre-registration form <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link href="/contact" className="inline-flex h-11 items-center justify-center rounded-[10px] border border-white/20 px-5 text-[0.86rem] font-bold text-white hover:bg-white/10">
                  Contact the foundation
                </Link>
              </div>
            </div>
          </div>
          <p className="mt-4 flex items-start gap-2 text-[0.8rem] text-white/50">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
            <span>Registration submitted through a Google Form is not a medical appointment or a confirmed seat. Camp services, clinical team and timings are confirmed by the foundation for each camp.</span>
          </p>
        </div>
      </section>
    </>
  );
}
