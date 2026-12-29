/**
 * AvinyaCareFoundation - GSAP Staggered Reveal Animations
 * Elegant entry animations for healthcare NGO website components
 * Respects prefers-reduced-motion preferences
 * Uses GSAP (already included as project dependency)
 */

(() => {
  'use strict';

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    // Skip all GSAP animations, set elements to visible state
    document.addEventListener('DOMContentLoaded', () => {
      const allRevealElements = document.querySelectorAll('.reveal-animate');
      allRevealElements.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    });
    return;
  }

  // Initialize GSAP animations on DOM content loaded
  document.addEventListener('DOMContentLoaded', () => {
    // Initialize GSAP if not already global
    if (typeof window.gsap === 'undefined') {
      console.warn('[GSAP] GSAP library not found - animations disabled');
      return;
    }

    // 1. Healthcare Service Cards Staggered Reveal
    initServiceCards();

    // 2. Cancer Awareness Programmes Reveal
    initCancerAwareness();

    // 3. Patient Support Initiatives Reveal
    initPatientSupport();

    // 4. Verified Impact Statistics Reveal
    initImpactStats();

    // 5. Testimonials Reveal
    initTestimonials();

    // 6. Partner Organisations Reveal
    initPartners();

    // 7. Campaigns and Donation Sections Reveal
    initCampaignsDonations();

    // 8. FAQ Accordion Animations
    initFAQAnimations();
  });

  /*
   * 1. Healthcare Service Cards Staggered Reveal
   * Animates service cards with fade-up and scale effect
   */
  function initServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');

    if (serviceCards.length === 0) return;

    // Use Intersection Observer for scroll-triggered animations
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.2
    };

    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Staggered delay based on index
          const delay = index * 0.1;

          gsap.from(entry.target, {
            duration: 0.8,
            delay: delay,
            opacity: 0,
            y: 40,
            ease: 'power3.out',
            onComplete: () => {
              entry.target.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            }
          });

          // Stop observing this element after animating
          cardObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    serviceCards.forEach(card => cardObserver.observe(card));
  }

  /*
   * 2. Cancer Awareness Programmes Reveal
   * Animates awareness program cards with text reveal
   */
  function initCancerAwareness() {
    const awarenessCards = document.querySelectorAll('.awareness-card, .program-card');

    if (awarenessCards.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.3
    };

    const awarenessObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          const delay = index * 0.15;

          gsap.from(entry.target, {
            duration: 1,
            delay: delay,
            opacity: 0,
            x: -50,
            ease: 'power2.out',
            onComplete: () => {
              entry.target.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            }
          });

          awarenessObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    awarenessCards.forEach(card => awarenessObserver.observe(card));
  }

  /*
   * 3. Patient Support Initiatives Reveal
   * Animates patient support cards with fade-in effect
   */
  function initPatientSupport() {
    const supportCards = document.querySelectorAll('.support-card, .initiative-card');

    if (supportCards.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.2
    };

    const supportObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          const delay = index * 0.12;

          gsap.from(entry.target, {
            duration: 0.9,
            delay: delay,
            opacity: 0,
            y: 30,
            ease: 'elastic.out(1, 0.5)',
            onComplete: () => {
              entry.target.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            }
          });

          supportObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    supportCards.forEach(card => supportObserver.observe(card));
  }

  /*
   * 4. Verified Impact Statistics Reveal
   * Animates stat counters with number counting
   */
  function initImpactStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    if (statNumbers.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5
    };

    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const toValue = parseFloat(target.getAttribute('data-target')) || 0;

          // Count up animation
          gsap.fromTo(target, {
            innerText: '0'
          }, {
            innerText: toValue,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function() {
              // Format number with commas
              const formatted = Number(this.targets[0].innerText).toLocaleString();
              if (target.dataset.formatted !== 'yes') {
                target.dataset.formatted = 'yes';
                target.innerText = formatted;
              }
            }
          });

          // Add subtle highlight effect
          gsap.from(target, {
            duration: 1,
            delay: 0.5,
            background: 'rgba(253, 126, 20, 0.1)',
            borderRadius: 'var(--radius-md)',
            onComplete: () => {
              statObserver.unobserve(target);
            }
          });
        }
      });
    }, observerOptions);

    statNumbers.forEach(num => statObserver.observe(num));
  }

  /*
   * 5. Testimonials Reveal
   * Animates testimonial cards with fade and slide
   */
  function initTestimonials() {
    const testimonialCards = document.querySelectorAll('.testimonial-card, .story-card');

    if (testimonialCards.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.3
    };

    const testimonialObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          const delay = index * 0.15;

          gsap.from(entry.target, {
            duration: 1,
            delay: delay,
            opacity: 0,
            y: 50,
            ease: 'back.out(1.7)',
            onComplete: () => {
              entry.target.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            }
          });

          testimonialObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    testimonialCards.forEach(card => testimonialObserver.observe(card));
  }

  /*
   * 6. Partner Organisations Reveal
   * Animates partner logos with fade-in and scale
   */
  function initPartners() {
    const partnerLogos = document.querySelectorAll('.partner-logo, .partner-card');

    if (partnerLogos.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.25
    };

    const partnerObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          const delay = index * 0.08;

          gsap.from(entry.target, {
            duration: 0.7,
            delay: delay,
            opacity: 0,
            scale: 0.8,
            ease: 'back.out(1.7)',
            rotationZ: -10,
            onComplete: () => {
              entry.target.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            }
          });

          partnerObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    partnerLogos.forEach(logo => partnerObserver.observe(logo));
  }

  /*
   * 7. Campaigns and Donation Sections Reveal
   * Animates campaign cards and donation progress
   */
  function initCampaignsDonations() {
    const campaignCards = document.querySelectorAll('.gallery-item, .donation-card, .campaign-card');

    if (campaignCards.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.25
    };

    const campaignsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          const delay = index * 0.1;

          gsap.from(entry.target, {
            duration: 0.9,
            delay: delay,
            opacity: 0,
            y: 30,
            ease: 'power2.out',
            onComplete: () => {
              entry.target.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            }
          });

          // Animate progress bar if present
          const progressBar = entry.target.querySelector('.progress-bar');
          if (progressBar) {
            const progressWidth = progressBar.style.width;
            gsap.fromTo(progressBar, { width: '0' }, { width: progressWidth, duration: 1, ease: 'power2.out' });
          }

          campaignsObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    campaignCards.forEach(card => campaignsObserver.observe(card));
  }

  /*
   * 8. FAQ Accordion Animations
   * Adds smooth slide animation to accordion toggles
   */
  function initFAQAnimations() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    if (accordionHeaders.length === 0) return;

    accordionHeaders.forEach(header => {
      header.addEventListener('click', () => {
        const item = header.parentElement;
        const isActive = item.classList.contains('active');
        const accordionBody = item.querySelector('.accordion-body');

        // Toggle active state
        item.classList.toggle('active', !isActive);

        if (!isActive) {
          // Open animation
          gsap.fromTo(accordionBody, {
            height: 0,
            padding: '0 var(--space-4)'
          }, {
            height: accordionBody.scrollHeight + 'px',
            padding: 'var(--space-4) var(--space-5)',
            duration: 0.4,
            ease: 'power2.out',
            onComplete: () => {
              accordionBody.style.height = '';
              accordionBody.style.padding = '';
            }
          });
        } else {
          // Close animation
          gsap.to(accordionBody, {
            height: 0,
            padding: '0 var(--space-4)',
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
              accordionBody.style.height = '';
              accordionBody.style.padding = '';
              item.classList.remove('active');
            }
          });
        }
      });
    });
  }

  // Export for manual initialization if needed
  window.AvinyaAnimations = {
    initServiceCards,
    initCancerAwareness,
    initPatientSupport,
    initImpactStats,
    initTestimonials,
    initPartners,
    initCampaignsDonations,
    initFAQAnimations
  };

})();