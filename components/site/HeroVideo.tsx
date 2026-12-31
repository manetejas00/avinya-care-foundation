'use client';

import * as React from 'react';
import { HERO } from '@/content/home';

/**
 * Hero background: a poster image is always rendered (fast LCP, works without
 * JS and with reduced motion). The looping video is added only after mount when
 * the visitor has not requested reduced motion.
 */
export function HeroVideo() {
  const [allowVideo, setAllowVideo] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setAllowVideo(true);
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={HERO.poster}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
        width={1280}
        height={720}
      />
      {allowVideo ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          poster={HERO.poster}
          muted
          loop
          autoPlay
          playsInline
          preload="metadata"
          tabIndex={-1}
        >
          <source src={HERO.videoMobile} type="video/mp4" media="(max-width: 768px)" />
          <source src={HERO.videoDesktop} type="video/mp4" />
        </video>
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/82 to-forest-950/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-forest-950/40" />
    </div>
  );
}
