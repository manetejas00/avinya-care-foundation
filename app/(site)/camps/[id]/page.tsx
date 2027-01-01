import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CalendarDays, ExternalLink, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { pageMeta, canonical } from '@/lib/seo';
import { BRAND } from '@/content/brand';
import { HEALTH_CAMPS, getCampBySlug } from '@/content/camps';
import { CAMP_STATUS_CLASSES, campDateTimeLabel, campStatus } from '@/lib/camps';

export function generateStaticParams() {
  return HEALTH_CAMPS.map((camp) => ({ id: camp.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const camp = getCampBySlug(id);
  if (!camp) return pageMeta({ title: 'Camp not found | AvinyaCareFoundation', description: 'Health camp details.', path: '/camps' });
  return pageMeta({
    title: `${camp.title} | AvinyaCareFoundation`,
    description: camp.description.slice(0, 155),
    path: `/camps/${camp.slug}`,
  });
}

export default async function CampDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const camp = getCampBySlug(id);
  if (!camp) notFound();
  const info = campStatus(camp);
  const related = HEALTH_CAMPS.filter((item) => item.id !== camp.id).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-[#0b0d10] text-white">
        <div className="absolute inset-0" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={camp.images[0]} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,#080a0c_20%,rgba(8,10,12,.82)_55%,rgba(8,10,12,.4))]" />
        </div>
        <div className="container-site relative py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-[0.8rem] text-white/55">
            <Link href="/" className="hover:text-white">Home</Link><span>/</span>
            <Link href="/camps" className="hover:text-white">Our Health Camps</Link><span>/</span>
            <span className="text-white/80">{camp.title}</span>
          </nav>
          <span className={`inline-flex rounded-full border px-3 py-1 text-[0.72rem] font-bold ${CAMP_STATUS_CLASSES[info.tone]}`}>{info.label}</span>
          <h1 className="mt-4 max-w-3xl text-[clamp(1.9rem,3.8vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-white">{camp.title}</h1>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.9rem] text-white/75">
            <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-orange-400" aria-hidden="true" />{campDateTimeLabel(camp)}</span>
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-orange-400" aria-hidden="true" />{camp.venue}, {camp.address}</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {info.canRegister && camp.formUrl ? (
              <a href={camp.formUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-orange-500 px-5 text-[0.9rem] font-bold text-white hover:bg-orange-600">
                Pre-register now <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex h-12 items-center rounded-[10px] border border-white/15 bg-white/[0.04] px-5 text-[0.86rem] font-semibold text-white/60">
                {info.status === 'completed' ? 'This camp has been completed' : 'Registration is not open'}
              </span>
            )}
            <Link href="/camps" className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-white/20 px-5 text-[0.88rem] font-bold text-white hover:bg-white/10">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All camps
            </Link>
            <a href={BRAND.phoneTel} className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-white/15 px-5 text-[0.88rem] font-semibold text-white/80 hover:bg-white/10">
              <Phone className="h-4 w-4" aria-hidden="true" /> Call the team
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#0b0d10] pb-14 text-white">
        <div className="container-site grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-5">
            <article className="rounded-[16px] border border-white/10 bg-[#14171d] p-6 md:p-8">
              <h2 className="text-[1.15rem] font-extrabold text-white">About this camp</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-white/70">{camp.description}</p>
              <h3 className="mt-6 text-[0.95rem] font-extrabold text-white">Healthcare services</h3>
              <ul className="mt-2 space-y-2 text-[0.9rem] text-white/70">
                {camp.services.map((service) => <li key={service}>• {service}</li>)}
              </ul>
              <h3 className="mt-6 text-[0.95rem] font-extrabold text-white">Eligibility &amp; notes</h3>
              <ul className="mt-2 space-y-2 text-[0.9rem] text-white/70">
                {camp.eligibility.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </article>

            {camp.images.length ? (
              <article className="rounded-[16px] border border-white/10 bg-[#14171d] p-6 md:p-8">
                <h2 className="text-[1.15rem] font-extrabold text-white">Camp photographs</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {camp.images.map((src, index) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={`${src}-${index}`} src={src} alt={`${camp.title} photograph ${index + 1}`} loading="lazy" className="aspect-[4/3] w-full rounded-[12px] border border-white/10 object-cover" />
                  ))}
                </div>
              </article>
            ) : null}
          </div>

          <aside className="space-y-5">
            <div className="rounded-[16px] border border-white/10 bg-[#14171d] p-6">
              <h2 className="text-[1.05rem] font-extrabold text-white">Registration</h2>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-white/65">{camp.registrationNotes}</p>
              {camp.formUrl ? (
                <a href={camp.formUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[10px] border border-white/20 text-[0.86rem] font-bold text-white hover:bg-white/10">
                  Open Google Form <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
              <p className="mt-3 flex items-start gap-2 text-[0.78rem] text-white/50">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                <span>A Google Form submission is a pre-registration request, not a confirmed seat or medical appointment. The team confirms participation.</span>
              </p>
            </div>
            <div className="rounded-[16px] border border-white/10 bg-[#14171d] p-6">
              <h2 className="text-[1.05rem] font-extrabold text-white">Venue</h2>
              <p className="mt-2 text-[0.9rem] font-semibold text-white">{camp.venue}</p>
              <p className="mt-1 text-[0.86rem] text-white/65">{camp.address}</p>
              <p className="mt-2 text-[0.86rem] text-white/65">{BRAND.region}</p>
            </div>
            <div className="rounded-[16px] border border-white/10 bg-[#14171d] p-6">
              <h2 className="text-[1.05rem] font-extrabold text-white">Need support?</h2>
              <p className="mt-2 text-[0.86rem] text-white/65">Talk to the foundation care team about camps, cancer awareness or patient support.</p>
              <Link href="/contact" className="mt-3 inline-flex items-center gap-1.5 text-[0.86rem] font-bold text-orange-400 hover:text-orange-300">
                Contact the team <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {related.length ? (
        <section className="border-t border-white/10 bg-[#080a0c] py-12 text-white">
          <div className="container-site">
            <h2 className="text-[1.15rem] font-extrabold text-white">Related camps</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Link key={item.id} href={`/camps/${item.slug}`} className="rounded-[14px] border border-white/10 bg-[#14171d] p-5 transition-colors hover:border-orange-400/40">
                  <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-orange-400">{item.category}</span>
                  <span className="mt-1.5 block text-[1rem] font-extrabold text-white">{item.title}</span>
                  <span className="mt-2 block text-[0.82rem] text-white/60">{campDateTimeLabel(item)}</span>
                </Link>
              ))}
            </div>
            <Link href="/camps" className="mt-5 inline-flex items-center gap-1.5 text-[0.86rem] font-bold text-orange-400 hover:text-orange-300">
              View all camps <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      ) : null}
    </>
  );
}
