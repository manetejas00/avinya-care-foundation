import * as React from 'react';
import { getImageEntry, optimizedFallback, optimizedSrcSet } from '@/lib/images';
import { cn } from '@/lib/format';

export interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  loading?: 'lazy' | 'eager';
}

/**
 * Responsive image using the pre-build WebP derivatives when available,
 * falling back to the original asset. Uses explicit dimensions to avoid CLS.
 */
export function SmartImage({ src, alt, className, sizes = '100vw', width, height, priority = false, loading }: SmartImageProps) {
  const entry = getImageEntry(src);
  const loadingMode = loading ?? (priority ? 'eager' : 'lazy');
  const fetchPriority = priority ? ('high' as const) : undefined;

  if (!entry || entry.widths.length === 0) {
    return (
      <img
        src={src}
        alt={alt}
        className={cn('h-auto max-w-full', className)}
        width={width}
        height={height}
        loading={loadingMode}
        decoding="async"
        fetchPriority={fetchPriority}
      />
    );
  }

  const srcSet = optimizedSrcSet(src);
  const fallback = optimizedFallback(src);
  const widthAttr = width ?? entry.width;
  const heightAttr = height ?? entry.height;

  return (
    <picture className="contents">
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <img
        src={fallback}
        alt={alt}
        className={cn('h-auto max-w-full', className)}
        width={widthAttr}
        height={heightAttr}
        loading={loadingMode}
        decoding="async"
        fetchPriority={fetchPriority}
      />
    </picture>
  );
}
