// app.js controls card visibility and transforms. Keep the indicator in sync.
(() => {
  const hero = document.getElementById('hero');
  const fill = hero?.querySelector('.story-progress-fill');
  if (!fill) return;

  function updateProgress() {
    const distance = Math.max(1, hero.offsetHeight - innerHeight);
    const fraction = Math.max(0, Math.min(1, (scrollY - hero.offsetTop) / distance));
    fill.style.transform = 'scaleX(' + fraction + ')';
  }
  window.AvinyaScrollStory = { updateProgress, refresh: updateProgress };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
})();
