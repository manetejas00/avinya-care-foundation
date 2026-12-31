import type { GalleryItem } from '@/lib/types';

const VERIFIED_LOCATION = 'Ameya Classic Club, Yashwant Nagar, Virar West';
const VERIFIED_DATE = '2026-11-29';
const UNVERIFIED_DESCRIPTION =
  'Archive media — event details and publication permissions require foundation confirmation.';

/**
 * Mirrors the presentation-independent record preparation used by the legacy
 * gallery service: mask unverified event details, normalise organisation name,
 * remove creator fields and apply featured/sort ordering.
 */
export function normalizeGalleryItems(items: unknown): GalleryItem[] {
  if (!Array.isArray(items)) return [];
  const list = items
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
    .map((raw) => {
      const item = { ...raw } as unknown as GalleryItem;
      const id = String(item.gallery_id ?? item.id ?? '');
      const verifiedCamp =
        id.startsWith('gal-nov26-') && item.event_date === VERIFIED_DATE && item.location === VERIFIED_LOCATION;

      if (!verifiedCamp) {
        item.short_description = UNVERIFIED_DESCRIPTION;
        item.description = UNVERIFIED_DESCRIPTION;
        item.event_date = null;
        item.location = 'Event details unverified';
      }

      delete item.created_by;
      delete item.updated_by;
      delete item.photographer;

      (['title', 'short_description', 'description', 'alt_text'] as const).forEach((field) => {
        const value = item[field];
        if (typeof value === 'string') {
          item[field] = value.replace(
            /\bAvinya\s*Care(?:\s*(?:Foundation|Founation|Foundatation))?\b(?![.@/_-])/gi,
            'AvinyaCareFoundation',
          );
        }
      });

      if (!item.id) item.id = id;
      item.is_featured = Boolean(item.is_featured);
      item.sort_order = Number.isFinite(Number(item.sort_order)) ? Number(item.sort_order) : 0;
      item.category = String(item.category || 'Community');
      return item;
    });

  return list.sort((a, b) => {
    if (Boolean(a.is_featured) !== Boolean(b.is_featured)) return a.is_featured ? -1 : 1;
    const orderA = Number(a.sort_order) || 0;
    const orderB = Number(b.sort_order) || 0;
    if (orderA !== orderB) return orderA - orderB;
    const dA = new Date(a.updated_at || a.created_at || a.event_date || 0).getTime();
    const dB = new Date(b.updated_at || b.created_at || b.event_date || 0).getTime();
    return dB - dA;
  });
}

export function galleryCategories(items: GalleryItem[]): string[] {
  const counts = new Map<string, number>();
  items.forEach((item) => {
    const category = item.category || 'Community';
    counts.set(category, (counts.get(category) ?? 0) + 1);
  });
  return Array.from(counts.keys());
}

export function isVideoItem(item: GalleryItem): boolean {
  return item.media_type === 'video' || Boolean(item.video);
}

/**
 * Loads gallery records with the PHP endpoint as a fallback and applies the
 * normalisation/sorting rules. Never throws: network failures yield an empty list.
 */
export async function loadGalleryWithFetcher(fetcher: typeof fetch): Promise<GalleryItem[]> {
  let items: unknown[] = [];
  try {
    const response = await fetcher('/api/gallery');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const json = (await response.json()) as { status?: string; data?: unknown[] } | unknown[];
    if (json && typeof json === 'object' && !Array.isArray(json) && (json as { status?: string }).status === 'ok' && Array.isArray((json as { data?: unknown[] }).data)) {
      items = (json as { data: unknown[] }).data;
    } else if (Array.isArray(json)) {
      items = json;
    } else {
      throw new Error('Invalid API response');
    }
  } catch {
    try {
      const response = await fetcher('/api/gallery.php');
      const json = (await response.json()) as { status?: string; data?: unknown[] };
      if (json?.status === 'ok' && Array.isArray(json.data)) items = json.data;
    } catch {
      items = [];
    }
  }
  return normalizeGalleryItems(items);
}
