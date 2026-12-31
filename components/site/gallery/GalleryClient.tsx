'use client';

import * as React from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, MapPin, Play, X } from 'lucide-react';
import type { GalleryItem } from '@/lib/types';
import { loadGalleryClient } from '@/lib/api';
import { galleryCategories, isVideoItem } from '@/lib/gallery';
import { formatDate } from '@/lib/format';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Reveal } from '@/components/site/Reveal';

function MediaThumb({ item }: { item: GalleryItem }) {
  return (
    <div className="relative h-full w-full bg-forest-900">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.image}
        alt={item.alt_text || item.title}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      {isVideoItem(item) ? (
        <span className="absolute inset-0 flex items-center justify-center bg-forest-950/25">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-forest-900 shadow-lift">
            <Play className="h-5 w-5" aria-hidden="true" />
          </span>
        </span>
      ) : null}
    </div>
  );
}

export function GalleryClient({ initial }: { initial: GalleryItem[] }) {
  const [items, setItems] = React.useState<GalleryItem[]>(initial);
  const [category, setCategory] = React.useState('All');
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

  const categories = React.useMemo(() => ['All', ...galleryCategories(items)], [items]);
  const filtered = React.useMemo(
    () => (category === 'All' ? items : items.filter((item) => item.category === category)),
    [items, category],
  );
  const featured = filtered.filter((item) => item.is_featured);
  const others = filtered.filter((item) => !item.is_featured);
  const activeItem = openIndex !== null ? filtered[openIndex] : null;

  const go = (direction: 1 | -1) => {
    setOpenIndex((current) => {
      if (current === null || filtered.length === 0) return current;
      return (current + direction + filtered.length) % filtered.length;
    });
  };

  return (
    <section className="section-space bg-paper-50">
      <div className="container-site">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={category === name}
                onClick={() => {
                  setCategory(name);
                  setOpenIndex(null);
                }}
                className={`h-10 rounded-[10px] border px-4 text-[0.85rem] font-semibold transition ${
                  category === name
                    ? 'border-forest-900 bg-forest-900 text-white'
                    : 'border-line bg-white text-forest-800 hover:border-forest-900/35'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
          <p className="text-[0.85rem] font-semibold text-muted" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-card border border-line bg-white p-12 text-center">
            <h2 className="font-display text-2xl text-forest-900">No photos found</h2>
            <p className="mx-auto mt-2 max-w-md text-[0.95rem] text-muted">
              There are currently no published photos in this category. Check back soon for updates.
            </p>
          </div>
        ) : (
          <>
            {featured.length ? (
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {featured.map((item) => {
                  const index = filtered.indexOf(item);
                  return (
                    <Reveal key={item.id}>
                      <button
                        type="button"
                        onClick={() => setOpenIndex(index)}
                        className="group relative block h-72 w-full overflow-hidden rounded-card border border-line text-left shadow-soft md:h-80"
                        aria-label={`Open ${item.title} in the gallery viewer`}
                      >
                        <MediaThumb item={item} />
                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-950/90 via-forest-950/50 to-transparent p-5 text-white">
                          <span className="block text-[0.78rem] font-semibold text-orange-500">
                            Featured · {item.category}
                          </span>
                          <span className="mt-1 block font-display text-[1.45rem] leading-tight">{item.title}</span>
                          <span className="mt-1 line-clamp-2 block text-[0.84rem] text-white/75">{item.short_description}</span>
                        </span>
                      </button>
                    </Reveal>
                  );
                })}
              </div>
            ) : null}

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => {
                const index = filtered.indexOf(item);
                return (
                  <Reveal key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(index)}
                      className="group flex h-full w-full flex-col overflow-hidden rounded-card border border-line bg-white text-left shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
                      aria-label={`Open ${item.title} in the gallery viewer`}
                    >
                      <span className="relative block h-52 w-full overflow-hidden">
                        <MediaThumb item={item} />
                        <span className="absolute left-3 top-3">
                          <Badge tone="onDark">{item.category}</Badge>
                        </span>
                      </span>
                      <span className="flex flex-1 flex-col p-5">
                        <span className="font-display text-[1.2rem] leading-snug text-forest-900">{item.title}</span>
                        <span className="mt-1.5 line-clamp-2 flex-1 text-[0.86rem] leading-relaxed text-muted">
                          {item.short_description}
                        </span>
                        <span className="mt-3 flex flex-wrap items-center gap-3 text-[0.78rem] text-muted">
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
                  </Reveal>
                );
              })}
            </div>
          </>
        )}
      </div>

      <Dialog open={openIndex !== null} onOpenChange={(open) => (!open ? setOpenIndex(null) : undefined)}>
        {activeItem ? (
          <DialogContent
            className="max-w-5xl bg-forest-950 text-white"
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
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span className="font-mono text-[0.8rem] text-white/70" aria-hidden="true">
                {String((openIndex ?? 0) + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous gallery item"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next gallery item"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpenIndex(null)}
                  aria-label="Close gallery viewer"
                  className="ml-1 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-forest-900 transition-colors hover:bg-paper-100"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto">
              <div className="relative flex max-h-[56dvh] items-center justify-center bg-black">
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
                <Badge tone="onDark">{activeItem.category}</Badge>
                <DialogTitle className="text-white">{activeItem.title}</DialogTitle>
                <DialogDescription className="text-white/75">{activeItem.description || activeItem.short_description}</DialogDescription>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-[0.82rem] text-white/65">
                  {activeItem.location ? (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-orange-500" aria-hidden="true" />
                      {activeItem.location}
                    </span>
                  ) : null}
                  {activeItem.event_date ? (
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-4 w-4 text-orange-500" aria-hidden="true" />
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
