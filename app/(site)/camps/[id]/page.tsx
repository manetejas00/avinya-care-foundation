import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarDays, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { HEALTH_CAMPS, getCampBySlug } from '@/content/camps';
import { BRAND } from '@/content/brand';
import { campDateTimeLabel, campStatus, type CampComputedStatus } from '@/lib/camps';
import { breadcrumbJsonLd, pageMeta } from '@/lib/seo';
import { WhatsAppButton } from '@/components/site/WhatsAppButton';
import { Button } from '@/components/ui/button';

const BADGE_LABELS: Record<CampComputedStatus, string> = {
  'registration-open': 'Registration Open',
  upcoming: 'Upcoming',
  ongoing: 'Ongoing',
  completed: 'Completed',
  'registration-closed': 'Registration Closed',
  cancelled: 'Cancelled',
};

export function generateStaticParams() {
  return HEALTH_CAMPS.flatMap((camp) => [{ id: camp.slug }, { id: camp.id }]);
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const camp = getCampBySlug(id);
  if (!camp) return pageMeta({ title: 'Camp not found | AvinyaCareFoundation', description: 'Camp not found.', path: `/camps/${id}`, noindex: true });
  return pageMeta({
    title: `${camp.title} | Our Health Camps | AvinyaCareFoundation`,
    description: `${camp.title} — ${campDateTimeLabel(camp)} at ${camp.venue}, ${camp.address}. Services, eligibility and status details.`,
    path: `/camps/${camp.slug}`,
  });
}

export default async function CampDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const camp = getCampBySlug(id);
  if (!camp) notFound();
  const info = campStatus(camp);

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Our Health Camps', path: '/camps' },
              { name: camp.title, path: `/camps/${camp.slug}` },
            ]),
          ),
        }}
      />

      <section className="border-b border-line bg-paper-50">
        <div className="container-site py-10 md:py-14">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-[0.8rem] text-muted">
            <Link href="/" className="hover:text-navy-900">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/camps" className="hover:text-navy-900">Our Health Camps</Link>
            <span aria-hidden="true">/</span>
            <span className="text-navy-900">{camp.title}</span>
          </nav>
          <span className="inline-flex rounded-full border border-line bg-white px-3 py-1 text-[0.74rem] font-bold text-navy-900">
            {BADGE_LABELS[info.status]}
          </span>
          <h1 className="display-title mt-3 max-w-3xl text-[clamp(1.9rem,3.8vw,2.8rem)]">{camp.title}</h1>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.92rem] text-muted">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-orange-600" aria-hidden="true" />
              {campDateTimeLabel(camp)}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-orange-600" aria-hidden="true" />
              {camp.venue}, {camp.address}
            </span>
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <WhatsAppButton topic="camp" label="Enquire about this camp" size="lg" />
            <Button asChild variant="outline" size="lg">
              <Link href="/camps">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All camps
              </Link>
            </Button>
            <a
              href={BRAND.phoneTel}
              className="inline-flex h-13 items-center gap-2 rounded-[10px] border border-line bg-white px-5 text-[0.9rem] font-semibold text-navy-900 hover:border-orange-300"
            >
              <Phone className="h-4 w-4" aria-hidden="true" /> Call the team
            </a>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-site grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-5">
            <article className="rounded-[14px] border border-line bg-paper-50 p-6 md:p-8">
              <h2 className="text-[1.15rem] font-extrabold text-navy-900">About this camp</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{camp.description}</p>
              <h3 className="mt-6 text-[0.95rem] font-extrabold text-navy-900">Healthcare services</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {camp.services.map((service) => (
                  <li key={service} className="rounded-md border border-line bg-white px-2.5 py-1 text-[0.8rem] text-navy-900">
                    {service}
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 text-[0.95rem] font-extrabold text-navy-900">Eligibility &amp; notes</h3>
              <ul className="mt-2 space-y-2 text-[0.9rem] leading-relaxed text-muted">
                {camp.eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            {camp.images.length ? (
              <article className="rounded-[14px] border border-line bg-white p-6 md:p-8">
                <h2 className="text-[1.15rem] font-extrabold text-navy-900">Camp photographs</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {camp.images.map((src, index) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={`${src}-${index}`}
                      src={src}
                      alt={`${camp.title} photograph ${index + 1}`}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-[12px] border border-line object-cover"
                    />
                  ))}
                </div>
              </article>
            ) : null}
          </div>

          <aside className="space-y-5">
            <div className="rounded-[14px] border border-line bg-paper-50 p-6">
              <h2 className="text-[1.05rem] font-extrabold text-navy-900">Participation</h2>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">{camp.registrationNotes}</p>
              <div className="mt-4">
                <WhatsAppButton topic="camp" label="Ask about participation" variant="outline" className="w-full" />
              </div>
              <p className="mt-3 text-[0.78rem] leading-relaxed text-muted">
                A WhatsApp enquiry is not a confirmed seat. The foundation team confirms participation for each camp.
              </p>
            </div>
            <div className="rounded-[14px] border border-line bg-paper-50 p-6">
              <h2 className="text-[1.05rem] font-extrabold text-navy-900">Venue</h2>
              <p className="mt-2 text-[0.9rem] font-semibold text-navy-900">{camp.venue}</p>
              <p className="mt-1 text-[0.86rem] text-muted">{camp.address}</p>
              <p className="mt-2 text-[0.86rem] text-muted">{BRAND.region}</p>
            </div>
            <div className="rounded-[14px] border border-line bg-paper-50 p-6">
              <h2 className="text-[1.05rem] font-extrabold text-navy-900">Contact</h2>
              <a href={BRAND.phoneTel} className="mt-2 block text-[0.95rem] font-bold text-navy-900 hover:text-orange-700">
                {BRAND.phoneDisplay}
              </a>
              <a href={`mailto:${BRAND.email}`} className="mt-1 block break-all text-[0.86rem] text-muted hover:text-navy-900">
                {BRAND.email}
              </a>
              <Link href="/contact" className="mt-3 inline-flex text-[0.86rem] font-bold text-blue-700 hover:text-orange-700">
                Contact the team
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
