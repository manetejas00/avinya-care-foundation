import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { pageMeta, canonical } from '@/lib/seo';
import { BRAND } from '@/content/brand';
import { PageHero } from '@/components/site/PageHero';
import { HomeContact } from '@/components/site/home/HomeSections';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Contact & Help Desk | AvinyaCareFoundation',
    description:
      'Reach the AvinyaCareFoundation care team in Virar West and Mumbai for patient navigation, health screening camps, volunteering, CSR partnerships or general enquiries.',
    path: '/contact',
  }),
  keywords: 'contact AvinyaCareFoundation, NGO Virar West, patient support helpline, health camp enquiry Mumbai',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact & Help Desk | AvinyaCareFoundation',
  url: canonical('/contact'),
  description: 'Contact details and enquiry form for AvinyaCareFoundation.',
};

const QUICK_CARDS = [
  { icon: Phone, title: 'Call the help desk', text: BRAND.phoneDisplay, href: BRAND.phoneTel, note: BRAND.hours },
  { icon: Mail, title: 'Email the team', text: BRAND.email, href: `mailto:${BRAND.email}`, note: 'Response times depend on team availability.' },
  { icon: MapPin, title: 'Visit the office', text: BRAND.addressLine1 + ', ' + BRAND.addressLine2, href: undefined, note: BRAND.region },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Connect with our <span className="text-orange-400">care team.</span>
          </>
        }
        description="Whether you need patient navigation, want to organise a health screening camp, or are exploring a partnership, our team in Virar West and Mumbai is ready to help."
      />

      <section className="section-space bg-paper-50">
        <div className="container-site">
          <div className="grid gap-5 md:grid-cols-3">
            {QUICK_CARDS.map((card) => {
              const Icon = card.icon;
              const inner = (
                <>
                  <span className="flex h-[42px] w-[42px] items-center justify-center rounded-[11px] bg-orange-50 text-orange-500">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="mt-3 block text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-orange-700">
                    {card.title}
                  </span>
                  <span className="mt-1 block break-words text-[1rem] font-extrabold text-navy-900">{card.text}</span>
                  <span className="mt-1 block text-[0.82rem] leading-relaxed text-muted">{card.note}</span>
                </>
              );
              return card.href ? (
                <a
                  key={card.title}
                  href={card.href}
                  className="rounded-card border border-line bg-white p-5 shadow-soft transition-[transform,box-shadow,border-color] duration-150 hover:-translate-y-0.5 hover:border-orange-100 hover:shadow-lift"
                >
                  {inner}
                </a>
              ) : (
                <div key={card.title} className="rounded-card border border-line bg-white p-5 shadow-soft">
                  {inner}
                </div>
              );
            })}
          </div>
          <p className="mt-5 inline-flex items-center gap-2 text-[0.82rem] text-muted">
            <Clock className="h-4 w-4" aria-hidden="true" /> {BRAND.hours}. For medical emergencies, contact your nearest
            hospital or emergency services.
          </p>
          <p className="mt-2 text-[0.82rem] text-muted">
            Prefer to explore first? See{' '}
            <Link href="/services" className="font-semibold text-blue-700 underline underline-offset-4">
              our services
            </Link>{' '}
            or{' '}
            <Link href="/assistance" className="font-semibold text-blue-700 underline underline-offset-4">
              request patient support
            </Link>
            .
          </p>
        </div>
      </section>

      <HomeContact />
    </>
  );
}
