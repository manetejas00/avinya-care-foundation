/**
 * AvinyaCareFoundation - Scroll-Linked Storytelling
 * Progress indicator and subtle parallax effects for 7-stage hero narrative
 * Respects prefers-reduced-motion preferences
 */

(() => {
  'use strict';

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  // Initialize on DOM content loaded
  document.addEventListener('DOMContentLoaded', () => {
    const heroSection = document.getElementById('hero');
    if (!heroSection) return;

    const narrativeCards = document.querySelectorAll('.hero-narrative-card');
    const progressFill = document.querySelector('.story-progress-fill');
    const progressIndicator = document.querySelector('.story-progress-indicator');

    if (!progressFill || narrativeCards.length === 0) return;

    // Calculate scroll percentages for each frame
    const totalCards = narrativeCards.length;
    const cardPercentages = [];

    for (let i = 0; i < totalCards; i++) {
      const startPercent = (i / (totalCards - 1)) * 100;
      const endPercent = ((i + 1) / (totalCards - 1)) * 100;
      cardPercentages.push({ start: startPercent, end: endPercent });
    }

    // Update progress indicator based on scroll position
    function updateProgress() {
      if (prefersReducedMotion) return;

      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const heroOffset = heroSection.offsetTop;
      const heroHeight = heroSection.clientHeight;
      const scrollPercent = Math.min(
        ((scrollTop - heroOffset) / heroHeight) * 100,
        100
      );
      scrollPercent = Math.max(scrollPercent, 0);

      // Update progress fill width
      if (progressFill) {
        progressFill.style.width = `${scrollPercent}%`;
      }

      // Determine which card is active based on scroll position
      let activeCardIndex = 0;

      for (let i = totalCards - 1; i >= 0; i--) {
        if (scrollPercent >= cardPercentages[i].start) {
          activeCardIndex = i;
          break;
        }
      }

      // Add active class to current card
      narrativeCards.forEach((card, index) => {
        if (index === activeCardIndex) {
          card.classList.add('active');
          // Remove active from others
          if (index !== activeCardIndex) {
            card.classList.remove('active');
          }
        }
      });

      // Add subtle parallax effect to active card
      if (activeCardIndex >= 0 && activeCardIndex < narrativeCards.length) {
        const activeCard = narrativeCards[activeCardIndex];
        const rect = activeCard.getBoundingClientRect();
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;

        // Calculate parallax based how far we are within the card's section
        const cardStart = heroOffset + cardPercentages[activeCardIndex].start / 100 * heroHeight;
        const cardEnd = heroOffset + cardPercentages[activeCardIndex].end / 100 * heroHeight;
        const cardProgress = (scrollY - cardStart) / (cardEnd - cardStart);
        const clampedProgress = Math.max(0, Math.min(1, cardProgress));

        // Subtle tilt effect (max 2 degrees)
        const maxTilt = 2;
        const tilt = clampedProgress * maxTilt * (activeCardIndex % 2 === 0 ? 1 : -1);

        if (activeCard.style.transform) {
          activeCard.style.transform = `translateY(${-(clampedProgress * 10)}px) rotate(${tilt}deg)`;
        } else {
          activeCard.style.transform = `translateY(${-(clampedProgress * 10)}px)`;
        }
      }
    }

    // Update progress on scroll
    window.addEventListener('scroll', updateProgress, { passive: true });

    // Update on resize
    window.addEventListener('resize', updateProgress);

    // Initial update
    updateProgress();
  });

  // Export for manual control
  window.AvinyaScrollStory = {
    updateProgress,
    refresh: () => {
      if (typeof updateProgress === 'function') updateProgress();
    }
  });

})();