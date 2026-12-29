// Leave navigation, form submission and loading state to their own controllers.
(() => {
  if (!window.gsap) return;
  const media = gsap.matchMedia();
  media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    function hover(selector, effect) {
      document.querySelectorAll(selector).forEach(element => {
        const tween = gsap.to(element, {
          ...effect, duration: 0.2, ease: 'power2.out', paused: true
        });
        element.addEventListener('mouseenter', () => tween.play(), options);
        element.addEventListener('mouseleave', () => tween.reverse(), options);
      });
    }
    hover('.donation-btn', { y: -2 });
    hover('.service-card', { y: -4 });
    hover('.gallery-item', { scale: 1.02 });
    return () => controller.abort();
  });
})();
