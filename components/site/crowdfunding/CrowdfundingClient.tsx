'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, Megaphone, Search, Share2 } from 'lucide-react';
import type { CrowdfundingCampaign, CrowdfundingSnapshot } from '@/content/crowdfunding';
import {
  CROWDFUNDING_CALCULATOR,
  CROWDFUNDING_FILTERS,
  CROWDFUNDING_HERO,
  campaignImagePath,
} from '@/content/crowdfunding';
import { loadCrowdfundingClient, loadDonationStats, type RecentDonation } from '@/lib/api';
import { formatCurrency, formatNumber, shareOnWhatsApp } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useModal } from '@/components/site/modal-context';
import { Reveal } from '@/components/site/Reveal';
import { SmartImage } from '@/components/site/SmartImage';

const PLEDGE_AMOUNTS: Record<string, number> = {
  'camp-multi-speciality': 5000,
  'camp-children-care': 2500,
  'camp-dialysis-center': 10000,
  'camp-mega-health-camp': 1000,
};

function CampaignMeta({ campaign }: { campaign: CrowdfundingCampaign }) {
  return (
    <div className="mt-4 space-y-1.5 text-[0.85rem] text-muted">
      {campaign.location ? (
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-blue-700" aria-hidden="true" />
          <span>{campaign.location}</span>
        </p>
      ) : null}
      {campaign.hospital_name ? (
        <p className="flex items-center gap-2">
          <Megaphone className="h-4 w-4 text-blue-700" aria-hidden="true" />
          <span>{campaign.hospital_name}</span>
        </p>
      ) : null}
    </div>
  );
}

export function CrowdfundingClient({ initial }: { initial: CrowdfundingSnapshot }) {
  const { open } = useModal();
  // Pledge presets mirror the legacy proposal cards.
  const [data, setData] = React.useState<CrowdfundingSnapshot>(initial);
  const [filter, setFilter] = React.useState('all');
  const [query, setQuery] = React.useState('');
  const [calcInput, setCalcInput] = React.useState('2500');
  const [totalRaised, setTotalRaised] = React.useState<number | null>(null);
  const [recent, setRecent] = React.useState<RecentDonation[]>([]);

  React.useEffect(() => {
    let cancelled = false;
    loadCrowdfundingClient()
      .then((live) => {
        if (!cancelled && live.all.length) setData(live);
      })
      .catch(() => {
        /* Snapshot content remains available when the API is unreachable. */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  React.useEffect(() => {
    let active = true;
    const refresh = () => {
      loadDonationStats().then(({ stats, donations }) => {
        if (!active) return;
        setTotalRaised(stats && typeof stats.total === 'number' ? stats.total : null);
        setRecent(donations.slice(0, 8));
      });
    };
    refresh();
    const onSuccess = () => refresh();
    window.addEventListener('avinya:donation_success', onSuccess);
    window.addEventListener('avinya:donation_submitted', onSuccess);
    return () => {
      active = false;
      window.removeEventListener('avinya:donation_success', onSuccess);
      window.removeEventListener('avinya:donation_submitted', onSuccess);
    };
  }, []);

  const calcAmount = Number(calcInput);
  const calcValid = Number.isFinite(calcAmount) && calcAmount >= 100 && Number.isInteger(calcAmount);

  const spotlight = data.spotlight;
  const normalizedQuery = query.trim().toLowerCase();
  const visibleCampaigns = data.campaigns.filter((campaign) => {
    if (filter !== 'all' && campaign.category !== filter) return false;
    if (!normalizedQuery) return true;
    return [campaign.title, campaign.description, campaign.location, campaign.category_label, campaign.hospital_name]
      .join(' ')
      .toLowerCase()
      .includes(normalizedQuery);
  });
  const counts = CROWDFUNDING_FILTERS.map((item) => ({
    ...item,
    count: item.id === 'all' ? data.campaigns.length : data.campaigns.filter((c) => c.category === item.id).length,
  }));

  return (
    <>
      {spotlight ? (
        <section id="urgent-spotlight" className="section-space scroll-mt-20 bg-paper-50">
          <div className="container-site">
            <div className="mb-8 max-w-2xl">
              <p className="eyebrow">NGO infrastructure · High impact project</p>
              <h2 className="display-title mt-3 text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)]">Proposed community initiative</h2>
            </div>

            <Reveal>
              <article className="grid overflow-hidden rounded-card border border-line bg-white shadow-soft lg:grid-cols-[1.05fr_1fr]">
                <div className="relative min-h-64 bg-paper-100">
                  <SmartImage
                    src={campaignImagePath(spotlight.image)}
                    alt={spotlight.alt_text || 'Illustrative image for a proposed healthcare initiative'}
                    className="absolute inset-0 h-full w-full object-cover"
                    sizes="(min-width: 1024px) 52vw, 100vw"
                  />
                  <div className="absolute left-4 top-4 flex flex-col gap-2">
                    {spotlight.target_timeline ? (
                      <span className="rounded-md bg-navy-950/85 px-3 py-1 text-[0.72rem] font-semibold text-white">
                        â± {spotlight.target_timeline}
                      </span>
                    ) : null}
                    <span className="rounded-md bg-blue-700 px-3 py-1 text-[0.72rem] font-semibold text-white">
                      ✓ AvinyaCareFoundation project proposal
                    </span>
                  </div>
                </div>
                <div className="flex flex-col justify-between p-7 md:p-9">
                  <div>
                    <Badge tone="orange">{spotlight.category_label || 'Proposed initiative'}</Badge>
                    <h3 className="mt-4 font-extrabold text-[1.15rem] leading-tight text-navy-900">{spotlight.title}</h3>
                    <CampaignMeta campaign={spotlight} />
                    <p className="mt-4 text-[0.96rem] leading-relaxed text-muted">{spotlight.description}</p>
                  </div>
                  <div className="mt-7">
                    <p className="text-[0.82rem] font-semibold text-muted">
                      Proposed initiative. Budget, funding figures and dates require confirmation.
                    </p>
                    <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                      <Button asChild variant="primary" size="lg" className="flex-1">
                        <Link
                          href={`/donate?campaign=${encodeURIComponent(spotlight.donation_category || 'Mobile Medical Ambulance')}&amount=5000`}
                        >
                          Donate now
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        onClick={() =>
                          shareOnWhatsApp(
                            spotlight.whatsapp_text ||
                              `Ask about this proposed Avinya Care Foundation initiative: https://avinyacarefoundation.org/crowdfunding`,
                          )
                        }
                      >
                        <Share2 className="h-4 w-4" aria-hidden="true" /> Share
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </section>
      ) : null}

      <section id="active-campaigns" className="section-space scroll-mt-20 bg-white">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow">NGO healthcare infrastructure</p>
              <h2 className="display-title mt-3 text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)]">Healthcare project proposals</h2>
            </div>
            <p className="text-[0.88rem] font-semibold text-blue-700">Project proposals · Ask for supporting documents</p>
          </div>

          <div className="relative mt-6 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search project proposals…"
              aria-label="Search project proposals"
              className="field-input h-11 pl-10"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter project proposals">
            {counts.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`h-10 rounded-[10px] border px-4 text-[0.83rem] font-semibold transition ${
                  filter === item.id
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-line bg-paper-50 text-navy-800 hover:border-navy-900/35'
                }`}
              >
                {item.label} ({item.count})
              </button>
            ))}
          </div>

          {visibleCampaigns.length === 0 ? (
            <div className="mt-8 rounded-card border border-line bg-paper-50 p-10 text-center">
              <h3 className="font-extrabold text-[1.2rem] text-navy-900">
                {query.trim() ? 'No project proposals match your search' : 'No project proposals in this category'}
              </h3>
              <p className="mt-2 text-[0.95rem] text-muted">
                {query.trim() ? 'Try a different keyword or clear the search.' : 'Choose another category or ask the team about current initiatives.'}
              </p>
              {query.trim() ? (
                <button type="button" onClick={() => setQuery('')} className="mt-4 text-[0.86rem] font-bold text-blue-700 underline underline-offset-4">
                  Clear search
                </button>
              ) : null}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {visibleCampaigns.map((campaign, index) => (
                <Reveal key={campaign.campaign_id} delay={index * 0.05}>
                  <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-soft">
                    <div className="relative h-52 bg-paper-100">
                      <SmartImage
                        src={campaignImagePath(campaign.image)}
                        alt={campaign.alt_text || 'Illustrative image for a proposed healthcare initiative'}
                        className="absolute inset-0 h-full w-full object-cover"
                        sizes="(min-width: 768px) 46vw, 100vw"
                      />
                      <span className="absolute left-4 top-4 rounded-md bg-navy-950/85 px-3 py-1 text-[0.72rem] font-semibold text-white">
                        {campaign.category_label || 'Project proposal'}
                      </span>
                      <span className="absolute right-4 top-4 rounded-md bg-white/95 px-3 py-1 text-[0.72rem] font-semibold text-navy-900">
                        {campaign.tag_label || 'Project proposal'}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-extrabold text-[1.08rem] leading-tight text-navy-900">{campaign.title}</h3>
                        <CampaignMeta campaign={campaign} />
                        <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">{campaign.description}</p>
                      </div>
                      <div className="mt-6">
                        <p className="text-[0.82rem] font-semibold text-muted">
                          Proposed initiative. Budget, funding figures and dates require confirmation.
                        </p>
                        <div className="mt-4 flex gap-2.5">
                          <Button asChild variant="primary" className="flex-1">
                            <Link
                              href={`/donate?campaign=${encodeURIComponent(
                                campaign.donation_category || campaign.title,
                              )}&amount=${PLEDGE_AMOUNTS[campaign.campaign_id] ?? 1000}`}
                            >
                              Donate now
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            aria-label={`Share ${campaign.title} on WhatsApp`}
                            onClick={() =>
                              shareOnWhatsApp(
                                campaign.whatsapp_text ||
                                  `Ask about this proposed Avinya Care Foundation initiative: https://avinyacarefoundation.org/crowdfunding`,
                              )
                            }
                            title="Share on WhatsApp"
                          >
                            <Share2 className="h-4 w-4" aria-hidden="true" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {totalRaised !== null ? (
            <div className="mt-10 rounded-card border border-blue-100 bg-blue-50 p-6">
              <p className="text-[0.82rem] font-semibold text-blue-700">Recorded pledge progress</p>
              <p className="mt-1 font-extrabold text-[1.15rem] leading-none text-navy-900">{formatCurrency(totalRaised, { maximumFractionDigits: 0 })}</p>
              <p className="mt-2 text-[0.84rem] text-navy-800/80">
                Recorded contributions are not the same as funds disbursed or patients treated. Ask the foundation for
                verified reports.
              </p>
              {recent.length ? (
                <ul className="mt-4 flex flex-wrap gap-2 text-[0.8rem] text-navy-800">
                  {recent.map((donation, index) => (
                    <li key={donation.id || index} className="rounded-md border border-blue-100 bg-white px-3 py-1">
                      <strong>{donation.name || 'Anonymous donor'}</strong> pledged{' '}
                      {donation.formattedAmount || formatCurrency(Number(donation.amount) || 0, { maximumFractionDigits: 0 })}
                      {donation.cause ? ` for ${donation.cause}` : ''}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <section id="tax-calculator" className="scroll-mt-20 bg-paper-100 py-16 md:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="display-title text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)]">{CROWDFUNDING_CALCULATOR.title}</h2>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">{CROWDFUNDING_CALCULATOR.intro}</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-6 rounded-card border border-line bg-white p-7 shadow-soft md:grid-cols-2 md:p-9">
            <div>
              <label htmlFor="calc-input" className="field-label">
                {CROWDFUNDING_CALCULATOR.label}
              </label>
              <input
                id="calc-input"
                type="number"
                min={100}
                step={1}
                inputMode="numeric"
                value={calcInput}
                onChange={(event) => setCalcInput(event.target.value)}
                className="field-input text-lg font-semibold"
                aria-invalid={!calcValid ? 'true' : undefined}
                aria-describedby={!calcValid ? 'calc-input-error' : undefined}
              />
              {!calcValid ? (
                <p id="calc-input-error" role="alert" className="field-error">
                  Enter a whole-rupee amount of at least ₹100.
                </p>
              ) : null}
              <p className="mt-3 text-[0.82rem] leading-relaxed text-muted">{CROWDFUNDING_CALCULATOR.taxNote}</p>
              <button
                type="button"
                onClick={() => open('donation-guide')}
                className="mt-3 text-[0.85rem] font-semibold text-blue-700 underline underline-offset-4 hover:text-navy-900"
              >
                {CROWDFUNDING_CALCULATOR.guideLink}
              </button>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-line bg-paper-50 p-5">
              <p className="text-[0.92rem] leading-relaxed text-muted">{CROWDFUNDING_CALCULATOR.impactText}</p>
              {calcValid ? (
                <Button asChild variant="primary" size="lg" className="mt-5 w-full">
                  <Link href={`/donate?amount=${calcAmount}`}>
                    Contribute {formatCurrency(calcAmount, { maximumFractionDigits: 0 })}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              ) : (
                <Button type="button" variant="primary" size="lg" className="mt-5 w-full" disabled>
                  Enter an amount to continue
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {totalRaised !== null ? (
        <p className="sr-only" aria-live="polite">
          {formatNumber(Math.round(totalRaised))} rupees in recorded pledge progress.
        </p>
      ) : null}
    </>
  );
}

export const CROWDFUNDING_HERO_COPY = CROWDFUNDING_HERO;
