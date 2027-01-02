import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { CheckCircle2, FileText, Lock, Phone, ShieldCheck } from 'lucide-react';
import { BRAND } from '@/content/brand';
import { CROWDFUNDING_TRUST } from '@/content/crowdfunding';
import { canonical, pageMeta } from '@/lib/seo';
import { getCrowdfundingSnapshot } from '@/lib/snapshot';
import { DonateExperience, type DonateCampaignOption } from '@/components/site/donate/DonateExperience';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Donate & Support Care | AvinyaCareFoundation',
    description:
      'Support AvinyaCareFoundation health awareness, screening support and patient care navigation across Vasaiâ€“Virar and Mumbai. Record a donation interest or submit a UPI payment reference for verification.',
    path: '/donate',
  }),
  keywords:
    'donate NGO Maharashtra, support cancer care, medical crowdfunding India, UPI donation, AvinyaCareFoundation donate',
};

const PRINCIPLES = [
  { title: 'Awareness comes first', text: 'Every contribution supports health awareness and early-screening conversations in underserved communities.' },
  { title: 'Clear, verified records', text: 'Donation interests and UPI references are recorded with a reference number and verified by the team before being marked paid.' },
  { title: 'No pressure, no shortcuts', text: 'Project budgets, payment arrangements and receipt eligibility are confirmed directly by the foundation.' },
];

export default function DonatePage() {
  const snapshot = getCrowdfundingSnapshot();
  const options: DonateCampaignOption[] = [];
  const seen = new Set<string>();
  const push = (id: string, title: string, category: string) => {
    const key = category || title;
    if (!key || seen.has(key)) return;
    seen.add(key);
    options.push({ id, title, category: key });
  };
  if (snapshot?.spotlight) {
    push(snapshot.spotlight.campaign_id, snapshot.spotlight.title, snapshot.spotlight.donation_category || 'General Fund');
  }
  (snapshot?.campaigns ?? []).forEach((campaign) => {
    push(campaign.campaign_id, campaign.title, campaign.donation_category || campaign.category_label || campaign.title);
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Donate & Support Care | AvinyaCareFoundation',
    url: canonical('/donate'),
    description: 'Record a donation interest or submit a UPI payment reference for manual verification.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-line bg-paper-50">
        <div className="container-site py-12 md:py-16">
          <p className="eyebrow">Donate</p>
          <h1 className="display-title mt-2 max-w-3xl text-[clamp(1.9rem,3.6vw,2.7rem)] text-navy-900">
            Support care that reaches people <span className="text-orange-600">early.</span>
          </h1>
          <p className="mt-4 max-w-[62ch] text-[0.98rem] leading-relaxed text-muted">
            {BRAND.slogan} Your contribution helps sustain awareness work, early-screening support and patient care
            navigation for families across {BRAND.region}.
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.82rem] text-navy-800">
            <li className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4" aria-hidden="true" /> Manual verification of every UPI payment</li>
            <li className="inline-flex items-center gap-1.5"><Lock className="h-4 w-4" aria-hidden="true" /> No card details or UPI PIN collected</li>
            <li className="inline-flex items-center gap-1.5"><FileText className="h-4 w-4" aria-hidden="true" /> Reference number for every submission</li>
          </ul>
        </div>
      </section>

      <section className="section-space bg-paper-50">
        <div className="container-site grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <Suspense
            fallback={
              <div className="rounded-card border border-line bg-white p-8 shadow-soft" role="status" aria-live="polite">
                Loading donation formâ€¦
              </div>
            }
          >
            <DonateExperience campaigns={options} />
          </Suspense>

          <aside className="space-y-5">
            <div className="rounded-card border border-line bg-white p-6 shadow-soft">
              <h2 className="text-[1.05rem] font-extrabold text-navy-900">Where your support goes</h2>
              <ul className="mt-4 space-y-4">
                {PRINCIPLES.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#2f8f28]" aria-hidden="true" />
                    <span>
                      <strong className="block text-[0.9rem] text-navy-900">{item.title}</strong>
                      <span className="mt-0.5 block text-[0.84rem] leading-relaxed text-muted">{item.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card border border-line bg-white p-6 shadow-soft">
              <h2 className="text-[1.05rem] font-extrabold text-navy-900">Payment & privacy</h2>
              <ul className="mt-3 space-y-2 text-[0.84rem] leading-relaxed text-muted">
                <li>Payments are made directly to the foundation&apos;s UPI ID <strong className="break-all font-mono text-[0.8rem] text-navy-900">{BRAND.upiId}</strong>.</li>
                <li>Donation interests and UPI references are reviewed by the team before being confirmed as paid.</li>
                <li>We never publicly display your phone number, email, PAN or transaction reference.</li>
                <li>80G tax benefit details are not confirmed on this website. Ask the foundation for current approval status before contributing for tax purposes.</li>
              </ul>
              <a href={BRAND.phoneTel} className="mt-4 inline-flex items-center gap-2 text-[0.86rem] font-bold text-blue-700 hover:text-orange-700">
                <Phone className="h-4 w-4" aria-hidden="true" /> {BRAND.phoneDisplay}
              </a>
            </div>

            <div className="rounded-card border border-line bg-white p-6 shadow-soft">
              <h2 className="text-[1.05rem] font-extrabold text-navy-900">Other ways to help</h2>
              <ul className="mt-3 space-y-2 text-[0.86rem]">
                <li><Link href="/crowdfunding" className="font-semibold text-blue-700 hover:text-orange-700">Explore proposed community projects</Link></li>
                <li><Link href="/assistance" className="font-semibold text-blue-700 hover:text-orange-700">Request patient support</Link></li>
                <li><Link href="/get-involved" className="font-semibold text-blue-700 hover:text-orange-700">Volunteer or partner with us</Link></li>
                <li><Link href="/transparency" className="font-semibold text-blue-700 hover:text-orange-700">Documents and transparency</Link></li>
              </ul>
              <p className="mt-4 text-[0.8rem] text-muted">{CROWDFUNDING_TRUST.intro}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
