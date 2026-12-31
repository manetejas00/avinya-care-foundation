import manifest from '@/content/image-manifest.json';

export interface ImageWidth {
  w: number;
  path: string;
}

export interface ImageEntry {
  width: number;
  height: number;
  widths: ImageWidth[];
}

const IMAGES = ((manifest as unknown as { images?: Record<string, ImageEntry> }).images ?? {}) as Record<
  string,
  ImageEntry
>;

export function getImageEntry(src: string): ImageEntry | undefined {
  return IMAGES[src];
}

export function optimizedSrcSet(src: string): string | undefined {
  const entry = IMAGES[src];
  if (!entry || !entry.widths.length) return undefined;
  return entry.widths.map((item) => `${item.path} ${item.w}w`).join(', ');
}

export function optimizedFallback(src: string): string {
  const entry = IMAGES[src];
  if (!entry || !entry.widths.length) return src;
  return entry.widths[entry.widths.length - 1].path;
}
