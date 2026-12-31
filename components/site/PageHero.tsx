import * as React from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="on-dark page-hero">
      <div className="container-site py-12 md:py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display-title mt-2 max-w-3xl text-[clamp(1.9rem,3.6vw,2.7rem)] text-white">{title}</h1>
        {description ? (
          <p className="mt-4 max-w-[62ch] text-[0.98rem] leading-relaxed text-white/80">{description}</p>
        ) : null}
        {children ? <div className="mt-6 flex flex-wrap gap-2.5">{children}</div> : null}
      </div>
    </section>
  );
}
