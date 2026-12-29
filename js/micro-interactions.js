/**
 * AvinyaCareFoundation - Premium Micro-interactions
 * Meaningful interactions for navigation, forms, buttons, and engagement elements
 * Uses GSAP (project dependency) and vanilla JS
 * Respects prefers-reduced-motion preferences
 */

(() => {
  'use strict';

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    // Apply no-transition styles for reduced motion
    document.addEventListener('DOMContentLoaded', () => {
      const buttons = document.querySelectorAll('button, .btn');
      buttons.forEach(btn => {
        btn.style.transition = 'none';
        btn.style.transform = 'none';
      });
    });
    return;
  }

  // Initialize on DOM content loaded
  document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation menu interactions
    initNavbarInteractions();

    // 2. Donation button interactions
    initDonationInteractions();

    // 3. Service card hover interactions
    initServiceCardInteractions();

    // 4. FAQ accordion interactions
    initFAQInteractions();

    // 5. Gallery image hover interactions
    initGalleryInteractions();

    // 6. Form validation feedback
    initFormValidation();

    // 7. Loading and success states
    initLoadingStates();

    // 8. Mobile navigation interactions
    initMobileNavInteractions();
  });

  /*
   * 1. Navigation Menu Interactions
   * Hover effects, active state, mobile menu
   */
  function initNavbarInteractions() {
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
      // Add focus-visible styling
      link.style.outline = 'none';
      link.style.transition = 'color ' + (typeof window.gsap !== 'undefined' ? '0.2s' : 'var(--transition-fast)');

      // Hover effect already handled by CSS, add active state
      link.addEventListener('click', () => {
        // Remove active from all links
        navLinks.forEach(l => l.classList.remove('active'));
        // Add active to clicked link
        link.classList.add('active');
      });
    });

    // Mobile toggle if present
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinksContainer = document.querySelector('.nav-links');

    if (mobileToggle && navLinksContainer) {
      mobileToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        const isActive = navLinksContainer.classList.contains('active');
        mobileToggle.setAttribute('aria-expanded', isActive);
      });
    }
  }

  /*
   * 2. Donation Button Interactions
   * Hover, focus, click ripple effect
   */
  function initDonationInteractions() {
    const donationBtns = document.querySelectorAll('.donation-btn');

    donationBtns.forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        if (!prefersReducedMotion) {
          gsap.to(btn, {
            y: -2,
            duration: 0.3,
            ease: 'power2.out'
          });
        }
      });

      btn.addEventListener('mouseleave', () => {
        if (!prefersReducedMotion) {
          gsap.to(btn, {
            y: 0,
            duration: 0.3,
            ease: 'power2.in'
          });
        }
      });

      btn.addEventListener('focus', () => {
        btn.style.boxShadow = '0 0 0 3px rgba(253, 126, 20, 0.1)';
      });

      btn.addEventListener('blur', () => {
        btn.style.boxShadow = '';
      });
    });
  }

  /*
   * 3. Service Card Hover Interactions
   * Lift effect, icon animation
   */
  function initServiceCardInteractions() {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        if (!prefersReducedMotion) {
          gsap.to(card, {
            y: -4,
            duration: 0.3,
            ease: 'power2.out'
          });
        }
      });

      card.addEventListener('mouseleave', () => {
        if (!prefersReducedMotion) {
          gsap.to(card, {
            y: 0,
            duration: 0.3,
            ease: 'power2.in'
          });
        }
      });

      // Icon rotate on hover
      const icon = card.querySelector('.service-icon');
      if (icon) {
        icon.addEventListener('mouseenter', () => {
          if (!prefersReducedMotion) {
            gsap.to(icon, {
              rotation: 180,
              duration: 0.4,
              ease: 'power2.out'
            });
          }
        });

        icon.addEventListener('mouseleave', () => {
          if (!prefersReducedMotion) {
            gsap.to(icon, {
              rotation: 0,
              duration: 0.4,
              ease: 'power2.in'
            });
          }
        });
      }
    });
  }

  /*
   * 4. FAQ Accordion Interactions
   * Smooth slide animation (already handled by animations.js, enhance here)
   */
  function initFAQInteractions() {
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
      const header = item.querySelector('.accordion-header');
      const body = item.querySelector('.accordion-body');

      if (!header || !body) return;

      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');

        // Toggle all other items closed
        accordionItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherBody = otherItem.querySelector('.accordion-body');
            if (otherBody) {
              otherBody.style.height = '0';
              otherBody.style.padding = '0';
            }
          }
        });

        // Toggle current item
        item.classList.toggle('active', !isOpen);

        if (!isOpen) {
          // Open
          body.style.height = body.scrollHeight + 'px';
          body.style.padding = 'var(--space-4) var(--space-5)';
          if (typeof window.gsap !== 'undefined') {
            gsap.fromTo(body, {
              opacity: 0,
              height: 0
            }, {
              opacity: 1,
              height: body.scrollHeight + 'px',
              duration: 0.4,
              ease: 'power2.out'
            });
          }
        } else {
          // Close
          if (typeof window.gsap !== 'undefined') {
            gsap.to(body, {
              opacity: 0,
              height: 0,
              duration: 0.3,
              ease: 'power2.in',
              onComplete: () => {
                body.style.height = '';
                body.style.padding = '';
                item.classList.remove('active');
              }
            });
          } else {
            body.style.height = '0';
            body.style.padding = '';
            item.classList.remove('active');
          }
        }
      });
    });
  }

  /*
   * 5. Gallery Image Hover Interactions
   * Zoom and lift effect
   */
  function initGalleryInteractions() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        if (!prefersReducedMotion) {
          gsap.to(item, {
            scale: 1.02,
            duration: 0.4,
            ease: 'power2.out'
          });
        }
      });

      item.addEventListener('mouseleave', () => {
        if (!prefersReducedMotion) {
          gsap.to(item, {
            scale: 1,
            duration: 0.4,
            ease: 'power2.in'
          });
        }
      });
    });
  }

  /*
   * 6. Form Validation Feedback
   * Real-time validation styling and messages
   */
  function initFormValidation() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
      const inputs = form.querySelectorAll('input, select, textarea');

      inputs.forEach(input => {
        // Real-time validation on blur
        input.addEventListener('blur', () => {
          const value = input.value.trim();
          const type = input.type || 'text';

          // Remove previous error state
          input.classList.remove('error', 'success');

          // Basic validation
          let isValid = true;
          let errorMessage = '';

          if (input.required && !value) {
            isValid = false;
            errorMessage = 'This field is required';
          } else if (type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,63}$/.test(value)) {
            isValid = false;
            errorMessage = 'Enter a valid email address';
          } else if (type === 'tel' && value && !/^(?:\+91)?[6-9]\d{9}$/.test(value.replace(/[\s()-]/g, ''))) {
            isValid = false;
            errorMessage = 'Enter a valid Indian mobile number';
          }

          // Add feedback
          if (!isValid) {
            input.classList.add('error');
            // Create error message element
            let errorEl = input.nextElementSibling;
            if (!errorEl || !errorEl.classList.contains('form-error')) {
              errorEl = document.createElement('small');
              errorEl.className = 'form-error';
              errorEl.style.color = '#ff5f57';
              errorEl.style.fontSize = 'var(--fs-sm)';
              errorEl.style.marginTop = 'var(--space-1)';
              errorEl.style.display = 'block';
              input.parentNode.insertBefore(errorEl, input.nextSibling);
            }
            errorEl.textContent = errorMessage;
          } else {
            input.classList.add('success');
            // Remove error if exists
            const existingError = input.nextElementSibling;
            if (existingError && existingError.classList.contains('form-error')) {
              existingError.remove();
            }
          }
        });

        // Remove error on focus
        input.addEventListener('focus', () => {
          input.classList.remove('error', 'success');
          const errorEl = input.nextElementSibling;
          if (errorEl && errorEl.classList.contains('form-error')) {
            errorEl.remove();
          }
        });
      });
    });
  }

  /*
   * 7. Loading and Success States
   * Button loading states and success feedback
   */
  function initLoadingStates() {
    const submitBtns = document.querySelectorAll('.btn-primary, .donation-btn');

    submitBtns.forEach(btn => {
      const originalText = btn.innerHTML;

      btn.addEventListener('click', () => {
        // Add loading state
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner"></span> Processing...';

        // Create spinner
        const spinner = document.createElement('span');
        spinner.className = 'spinner';
        spinner.style.display = 'inline-block';
        spinner.style.width = '16px';
        spinner.style.height = '16px';
        spinner.style.border = '2px solid rgba(255, 255, 255, 0.3)';
        spinner.style.borderTopColor = '#ffffff';
        spinner.style.borderRadius = '50%;
        spinner.style.marginRight = 'var(--space-2)';
        spinner.style.animation = 'spin 0.8s linear infinite';
        btn.insertBefore(spinner, btn.firstChild);

        // Reset after 2 seconds (simulate async operation)
        setTimeout(() => {
          btn.disabled = false;
          btn.innerHTML = originalText;
          const spinner = btn.querySelector('.spinner');
          if (spinner) spinner.remove();
        }, 2000);
      });
    });
  }

  /*
   * 8. Mobile Navigation Interactions
   * Smooth transitions, focus management
   */
  function initMobileNavInteractions() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (!mobileToggle) return;

    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
    });

    // Close mobile nav when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        const mobileNav = document.querySelector('.nav-links');
        if (mobileNav) {
          mobileNav.classList.remove('active');
          mobileToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Focus trap for mobile menu
    const mobileMenu = document.querySelector('.nav-links.active');
    if (mobileMenu) {
      const firstFocusable = mobileMenu.querySelector('a[href]');
      const lastFocusable = mobileMenu.querySelector('a[href]:last-child');

      if (firstFocusable && lastFocusable) {
        firstFocusable.focus();
      }
    }
  }

  // Add keyframe animation for spinner if needed
  if (typeof window.gsap !== 'undefined') {
    gsap.registerPlugin({});
  }

})();