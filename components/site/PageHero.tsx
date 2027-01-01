import * as React from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="border-b border-line bg-paper-50">
      <div className="container-site py-12 md:py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display-title mt-3 max-w-3xl text-[clamp(1.9rem,3.8vw,2.8rem)]">{title}</h1>
        {description ? (
          <p className="mt-4 max-w-[64ch] text-[1.02rem] leading-relaxed text-muted">{description}</p>
        ) : null}
        {children ? <div className="mt-7 flex flex-wrap gap-2.5">{children}</div> : null}
      </div>
    </section>
  );
}
