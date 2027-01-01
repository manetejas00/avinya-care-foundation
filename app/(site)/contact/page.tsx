import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Phone, Clock, Mail, ArrowRight } from 'lucide-react';
import { pageMeta, canonical, breadcrumbJsonLd } from '@/lib/seo';
import { BRAND } from '@/content/brand';
import { HomeContact } from '@/components/site/home/HomeSections';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Contact & Help Desk | AvinyaCareFoundation',
    description:
      'Reach the AvinyaCareFoundation care team in Virar West and Mumbai on WhatsApp, phone or email for patient support, health screening camps, volunteering, CSR partnerships or general enquiries.',
    path: '/contact',
  }),
  keywords: 'contact AvinyaCareFoundation, NGO Virar West, patient support helpline, health camp enquiry Mumbai',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact & Help Desk | AvinyaCareFoundation',
  url: canonical('/contact'),
  description: 'Contact details for AvinyaCareFoundation.',
};

const QUICK_CARDS = [
  { icon: Phone, title: 'Call the help desk', text: BRAND.phoneDisplay, href: BRAND.phoneTel, note: BRAND.hours },
  { icon: Mail, title: 'Email the team', text: BRAND.email, href: `mailto:${BRAND.email}`, note: 'Response times depend on team availability.' },
  { icon: MapPin, title: 'Visit the office', text: `${BRAND.addressLine1}, ${BRAND.addressLine2}`, href: undefined, note: BRAND.region },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])]) }}
      />
      <section className="border-b border-line bg-paper-50" aria-labelledby="contact-title">
        <div className="container-site py-12 md:py-16">
          <p className="eyebrow">Contact</p>
          <h1 id="contact-title" className="display-title mt-3 max-w-3xl text-[clamp(1.9rem,3.8vw,2.8rem)]">
            Connect with our care team.
          </h1>
          <p className="mt-4 max-w-[64ch] text-[1.02rem] leading-relaxed text-muted">
            Whether you need patient navigation, want to organise a health screening camp, or are exploring a partnership,
            our team in Virar West and Mumbai is ready to help — on WhatsApp, phone or email.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <WhatsAppButton topic="general" label="Message on WhatsApp" size="lg" />
            <WhatsAppButton topic="patientSupport" label="Get healthcare support" variant="outline" size="lg" />
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-site">
          <div className="grid gap-5 md:grid-cols-3">
            {QUICK_CARDS.map((card) => {
              const Icon = card.icon;
              const inner = (
                <>
                  <span className="flex h-[42px] w-[42px] items-center justify-center rounded-[11px] bg-orange-50 text-orange-600">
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
                  className="rounded-card border border-line bg-paper-50 p-5 shadow-soft transition-colors hover:border-orange-300"
                >
                  {inner}
                </a>
              ) : (
                <div key={card.title} className="rounded-card border border-line bg-paper-50 p-5 shadow-soft">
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
          <div className="mt-6">
            <Button asChild variant="outline">
              <Link href="/faqs">
                Read the FAQs <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <HomeContact />
    </>
  );
}
