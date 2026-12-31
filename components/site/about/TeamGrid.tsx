'use client';

import * as React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ABOUT_TEAM, TEAM } from '@/content/about';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/site/Reveal';
import { SmartImage } from '@/components/site/SmartImage';

export function TeamGrid() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);
  const active = openIndex !== null ? TEAM[openIndex] : null;

  const go = (direction: 1 | -1) => {
    setOpenIndex((current) => {
      if (current === null) return current;
      return (current + direction + TEAM.length) % TEAM.length;
    });
  };

  return (
    <section id="our-team" className="section-space scroll-mt-20 bg-sand-100" aria-labelledby="team-title">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">{ABOUT_TEAM.eyebrow}</p>
            <h2 id="team-title" className="display-title mt-3 text-[clamp(2rem,3.6vw,3rem)]">
              {ABOUT_TEAM.titleLines[0]}
              <br />
              {ABOUT_TEAM.titleLines[1]}
            </h2>
          </div>
          <p className="max-w-[52ch] text-[1.02rem] leading-relaxed text-muted lg:justify-self-end">
            {ABOUT_TEAM.description}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member, index) => (
            <Reveal key={member.name} delay={index * 0.04}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-card border border-line bg-white text-left shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
                aria-label={`View profile: ${member.name}, ${member.role}`}
                aria-haspopup="dialog"
              >
                <span className="relative block aspect-[4/5] w-full overflow-hidden bg-sand-200">
                  <SmartImage
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 100vw"
                  />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow-sm" aria-hidden="true">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="font-display text-[1.3rem] leading-tight text-navy-900">{member.name}</span>
                  <span className="mt-1 text-[0.85rem] font-semibold text-green-700">{member.role}</span>
                  <span className="mt-3 text-[0.85rem] font-semibold text-navy-800 underline decoration-navy-900/20 underline-offset-4 group-hover:text-navy-900">
                    Meet {member.name.split(' ')[0]} →
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog open={openIndex !== null} onOpenChange={(open) => (!open ? setOpenIndex(null) : undefined)}>
        {active ? (
          <DialogContent
            className="max-w-3xl"
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft') {
                event.preventDefault();
                go(-1);
              } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                go(1);
              }
            }}
          >
            <div className="grid overflow-y-auto md:grid-cols-[0.85fr_1.15fr]">
              <div className="relative min-h-64 bg-sand-200 md:min-h-full">
                <SmartImage
                  src={active.image}
                  alt={`${active.name}, ${active.role}`}
                  className="h-full w-full object-cover"
                  sizes="(min-width: 768px) 34vw, 100vw"
                />
              </div>
              <div className="p-6 md:p-8">
                <Badge tone="green">{ABOUT_TEAM.eyebrow}</Badge>
                <p className="mt-3 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-orange-700">{active.role}</p>
                <DialogTitle className="mt-1">{active.name}</DialogTitle>
                <DialogDescription className="mt-3 text-[0.95rem] leading-relaxed">{active.summary}</DialogDescription>
                <div className="mt-5 rounded-xl border border-line bg-sand-50 p-4">
                  <h3 className="text-[0.74rem] font-bold uppercase tracking-[0.14em] text-muted">Role focus</h3>
                  <ul className="mt-2 space-y-1.5 text-[0.9rem] text-ink">
                    {active.focus.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-0.5 text-green-600" aria-hidden="true">
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous team member"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy-900/15 text-navy-900 transition hover:bg-sand-100"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-[0.82rem] text-muted" aria-live="polite">
                    {(openIndex ?? 0) + 1} / {TEAM.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next team member"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy-900/15 text-navy-900 transition hover:bg-sand-100"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}
