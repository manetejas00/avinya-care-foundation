'use client';

import * as React from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, MapPin, Play, Search, X } from 'lucide-react';
import type { GalleryItem } from '@/lib/types';
import { loadGalleryClient } from '@/lib/api';
import { galleryCategories, isVideoItem } from '@/lib/gallery';
import { formatDate } from '@/lib/format';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';

/** Display categories requested for the redesigned gallery. */
const CATEGORY_GROUPS = [
  'Cancer Awareness',
  'Healthcare Camps',
  'Community Activities',
  'Patient Support',
  'Foundation Events',
  'Healthcare Partnerships',
] as const;

const CATEGORY_MAP: Record<string, string> = {
  'Cancer Awareness': 'Cancer Awareness',
  'Medical Camps': 'Healthcare Camps',
  'Healthcare Camps': 'Healthcare Camps',
  'Community Activities': 'Community Activities',
  'Patient Support': 'Patient Support',
  'Foundation Events': 'Foundation Events',
  'Healthcare Partnerships': 'Healthcare Partnerships',
  'Community Outreach': 'Community Activities',
};

function displayCategory(item: GalleryItem): string {
  return CATEGORY_MAP[item.category] ?? item.category;
}

const ASPECTS = ['aspect-[4/3]', 'aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[16/11]'];

export function GalleryClient({ initial }: { initial: GalleryItem[] }) {
  const [items, setItems] = React.useState<GalleryItem[]>(initial);
  const [category, setCategory] = React.useState('All');
  const [query, setQuery] = React.useState('');
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);
  const touchStartX = React.useRef<number | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    loadGalleryClient()
      .then((live) => {
        if (!cancelled && live.length) setItems(live);
      })
      .catch(() => {
        /* Keep snapshot items when the live gallery API is unavailable. */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const categories = React.useMemo(() => {
    const present = new Set(items.map(displayCategory));
    const ordered = CATEGORY_GROUPS.filter((name) => present.has(name));
    const extra = extraCategories(items).filter((name) => !CATEGORY_GROUPS.includes(name as (typeof CATEGORY_GROUPS)[number]));
    return ['All', ...ordered, ...extra];
  }, [items]);

  const filtered = React.useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== 'All' && displayCategory(item) !== category) return false;
      if (!needle) return true;
      return [item.title, item.short_description, item.description, item.category, item.location, item.alt_text]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }, [items, category, query]);

  const activeItem = openIndex !== null ? filtered[openIndex] : null;

  const go = (direction: 1 | -1) => {
    setOpenIndex((current) => {
      if (current === null || filtered.length === 0) return current;
      return (current + direction + filtered.length) % filtered.length;
    });
  };

  return (
    <section className="section-space bg-white">
      <div className="container-site">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-sm">
            <label htmlFor="gallery-search" className="sr-only">
              Search the gallery
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              id="gallery-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setOpenIndex(null);
              }}
              placeholder="Search photos, programmes or places…"
              className="field-input h-11 pl-10"
            />
          </div>
          <p className="text-[0.85rem] font-semibold text-muted" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
            {category !== 'All' ? ` in ${category}` : ''}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => {
                setCategory(name);
                setOpenIndex(null);
              }}
              className={`h-10 rounded-[10px] border px-4 text-[0.84rem] font-semibold transition-colors ${
                category === name
                  ? 'border-orange-500 bg-orange-500 text-white'
                  : 'border-line bg-white text-navy-900 hover:border-orange-300 hover:bg-orange-50'
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-card border border-dashed border-line bg-paper-50 p-12 text-center">
            <h2 className="text-[1.15rem] font-extrabold text-navy-900">No photos found</h2>
            <p className="mx-auto mt-2 max-w-md text-[0.92rem] text-muted">
              {query.trim()
                ? 'No gallery items match your search. Try another keyword or clear the search.'
                : 'There are currently no published photos in this category. Check back soon for updates.'}
            </p>
            {query.trim() ? (
              <button type="button" onClick={() => setQuery('')} className="mt-4 text-[0.86rem] font-bold text-blue-700 underline underline-offset-4">
                Clear search
              </button>
            ) : null}
          </div>
        ) : (
          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, position) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(position)}
                  className="group block w-full overflow-hidden rounded-card border border-line bg-white text-left shadow-soft transition-colors hover:border-orange-300"
                  aria-label={`Open ${item.title} in the gallery viewer`}
                >
                  <span className={`relative block w-full overflow-hidden bg-paper-200 ${ASPECTS[position % ASPECTS.length]}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.alt_text || item.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    {isVideoItem(item) ? (
                      <span className="absolute inset-0 flex items-center justify-center bg-navy-950/25">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-navy-900 shadow-lift">
                          <Play className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </span>
                    ) : null}
                    <span className="absolute left-3 top-3 rounded-full border border-line bg-white/95 px-2.5 py-1 text-[0.7rem] font-bold text-navy-900">
                      {displayCategory(item)}
                    </span>
                  </span>
                  <span className="block p-4">
                    <span className="block text-[0.95rem] font-extrabold leading-snug text-navy-900">{item.title}</span>
                    {item.short_description ? (
                      <span className="mt-1 line-clamp-2 block text-[0.84rem] leading-relaxed text-muted">{item.short_description}</span>
                    ) : null}
                    <span className="mt-3 flex flex-wrap items-center gap-3 text-[0.76rem] text-muted">
                      {item.location ? (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.location}
                        </span>
                      ) : null}
                      {item.event_date ? (
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                          {formatDate(item.event_date)}
                        </span>
                      ) : null}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-6 text-[0.82rem] text-muted">
          Photographs from foundation activities are published only when approved for publication. Illustrative imagery is
          labelled separately from real event photographs.
        </p>
      </div>

      <Dialog open={openIndex !== null} onOpenChange={(open) => (!open ? setOpenIndex(null) : undefined)}>
        {activeItem ? (
          <DialogContent
            className="max-w-4xl"
            closeLabel="Close gallery viewer"
            showClose={false}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') {
                event.preventDefault();
                go(1);
              } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                go(-1);
              }
            }}
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              if (touchStartX.current === null) return;
              const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) > 44) go(delta < 0 ? 1 : -1);
            }}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <span className="font-mono text-[0.8rem] text-muted" aria-hidden="true">
                {String((openIndex ?? 0) + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous gallery item"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy-900 transition-colors hover:bg-paper-100"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next gallery item"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy-900 transition-colors hover:bg-paper-100"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpenIndex(null)}
                  aria-label="Close gallery viewer"
                  className="ml-1 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-white transition-colors hover:bg-navy-800"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto">
              <div className="flex max-h-[56dvh] items-center justify-center bg-paper-100">
                {isVideoItem(activeItem) ? (
                  <video
                    key={activeItem.id}
                    controls
                    playsInline
                    preload="metadata"
                    poster={activeItem.image}
                    className="max-h-[56dvh] w-full"
                    src={activeItem.video || undefined}
                  >
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeItem.image}
                    alt={activeItem.alt_text || activeItem.title}
                    className="max-h-[56dvh] w-auto object-contain"
                  />
                )}
              </div>
              <div className="space-y-3 p-6">
                <span className="inline-flex rounded-full border border-line bg-paper-50 px-2.5 py-1 text-[0.72rem] font-bold text-navy-900">
                  {displayCategory(activeItem)}
                </span>
                <DialogTitle>{activeItem.title}</DialogTitle>
                <DialogDescription className="text-[0.95rem] leading-relaxed">
                  {activeItem.description || activeItem.short_description}
                </DialogDescription>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-[0.82rem] text-muted">
                  {activeItem.location ? (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-orange-600" aria-hidden="true" />
                      {activeItem.location}
                    </span>
                  ) : null}
                  {activeItem.event_date ? (
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-4 w-4 text-orange-600" aria-hidden="true" />
                      {formatDate(activeItem.event_date)}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}

function extraCategories(items: GalleryItem[]): string[] {
  const mapped = new Set(items.map(displayCategory));
  return Array.from(mapped).filter((name) => !CATEGORY_GROUPS.includes(name as (typeof CATEGORY_GROUPS)[number]));
}
