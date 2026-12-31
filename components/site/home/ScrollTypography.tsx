'use client';

import * as React from 'react';
import { BRAND } from '@/content/brand';
import { TRANSITION_LINES } from '@/content/home';

interface Particle {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  vx: number;
  vy: number;
  pulseSpeed: number;
}

/**
 * Scroll-driven typography (same effect as the legacy #hero-transition section):
 * a pinned viewport where each sentence takes over as you scroll and its words
 * illuminate one by one, ending on the "Together, we create hope." statement.
 *
 * Progressive enhancement: without JS (or with reduced motion) the section
 * renders as a normal static list with every line readable.
 */
export function ScrollTypography() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const sentenceRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const wordRefs = React.useRef<Array<Array<HTMLSpanElement | null>>>(TRANSITION_LINES.map(() => []));

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    section.classList.add('is-enhanced');

    // ---- Floating particle canvas (lightweight depth layer) ----
    let rafId = 0;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    const mouse = { x: 0, y: 0 };
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    const resizeCanvas = () => {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createParticles = () => {
      const count = width < 768 ? 40 : 100;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        pulseSpeed: Math.random() * 0.02 + 0.005,
      }));
    };

    const drawParticles = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const now = Date.now();
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.opacity += Math.sin(now * p.pulseSpeed) * 0.002;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x + mouse.x, p.y + mouse.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.05, Math.min(0.5, p.opacity))})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(drawParticles);
    };

    const handleCanvasResize = () => {
      resizeCanvas();
      createParticles();
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = (event.clientX - window.innerWidth / 2) * 0.03;
      mouse.y = (event.clientY - window.innerHeight / 2) * 0.03;
    };

    if (ctx) {
      resizeCanvas();
      createParticles();
      drawParticles();
      window.addEventListener('resize', handleCanvasResize);
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    // ---- Scroll timeline: sentence cross-fade + word-by-word illumination ----
    let ticking = false;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const total = TRANSITION_LINES.length;
      const step = 1 / total;
      let activeIndex = Math.min(total - 1, Math.floor(progress / step));
      if (progress >= 0.98) activeIndex = total - 1;

      sentenceRefs.current.forEach((sentence, index) => {
        if (!sentence) return;
        const words = wordRefs.current[index] || [];
        if (index === activeIndex) {
          sentence.classList.add('is-active');
          const stageProgress = Math.max(0, Math.min(1, (progress - index * step) / step));
          const illuminated = Math.floor(stageProgress * (words.length + 1));
          words.forEach((word, wordIndex) => {
            word?.classList.toggle('is-lit', wordIndex < illuminated);
          });
        } else {
          sentence.classList.remove('is-active');
          const earlier = index < activeIndex;
          words.forEach((word) => word?.classList.toggle('is-lit', earlier));
        }
      });
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      section.classList.remove('is-enhanced');
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (ctx) {
        window.removeEventListener('resize', handleCanvasResize);
        window.removeEventListener('mousemove', handleMouseMove);
      }
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero-transition"
      className="scroll-typography"
      aria-label="Our shared purpose"
    >
      <div className="scroll-typography-viewport">
        <canvas ref={canvasRef} className="scroll-typography-canvas" aria-hidden="true" />
        <div className="scroll-typography-stage">
          {TRANSITION_LINES.map((line, sentenceIndex) => {
            const words = line.split(' ');
            const isFinal = sentenceIndex === TRANSITION_LINES.length - 1;
            const spans = words.map((word, wordIndex) => (
              <span
                key={`${word}-${wordIndex}`}
                ref={(node) => {
                  wordRefs.current[sentenceIndex][wordIndex] = node;
                }}
                className={`typo-word${isFinal && wordIndex === words.length - 1 ? ' accent-word' : ''}`}
              >
                {word}
              </span>
            ));

            if (!isFinal) {
              return (
                <div
                  key={line}
                  ref={(node) => {
                    sentenceRefs.current[sentenceIndex] = node;
                  }}
                  className="typo-sentence"
                >
                  {spans}
                </div>
              );
            }

            return (
              <div
                key={line}
                ref={(node) => {
                  sentenceRefs.current[sentenceIndex] = node;
                }}
                className="typo-sentence typo-sentence-final"
              >
                <div className="typo-headline">{spans}</div>
                <div className="typo-caption">
                  <span>{BRAND.nameCompact}</span>
                  <span className="typo-dot" aria-hidden="true">·</span>
                  <span>Awareness</span>
                  <span className="typo-dot" aria-hidden="true">·</span>
                  <span>Early detection</span>
                  <span className="typo-dot" aria-hidden="true">·</span>
                  <span>Compassionate care</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
