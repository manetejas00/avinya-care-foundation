'use client';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let analyticsReady = false;

export async function initAnalytics(): Promise<void> {
  if (analyticsReady || typeof window === 'undefined') return;
  try {
    const response = await fetch('/api/analytics-config');
    if (!response.ok) return;
    const data = (await response.json()) as { measurementId?: string };
    const measurementId = String(data.measurementId || '').trim();
    if (!/^G-[A-Z0-9]+$/i.test(measurementId)) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
    window.gtag('js', new Date());
    window.gtag('config', measurementId, { send_page_view: false });
    analyticsReady = true;
    try {
      const path = window.location.pathname;
      const excluded = path.startsWith('/admin') || path.startsWith('/test/') || path.includes('?');
      if (!excluded) {
        window.gtag('event', 'page_view', {
          page_location: `${window.location.origin}${path}`,
          page_path: path,
          page_title: document.title,
        });
      }
    } catch {
      // Ignore analytics page-view failures.
    }
  } catch {
    // Analytics is optional.
  }
}

export function trackEvent(name: string, params?: Record<string, unknown>): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  try {
    window.gtag('event', name, params ?? {});
  } catch {
    // Ignore analytics event failures.
  }
}
