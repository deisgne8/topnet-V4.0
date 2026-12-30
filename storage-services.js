(() => {
  const stage = document.querySelector('.storage-scroll-stage');
  const section = stage && stage.querySelector('.storage-options');
  const cards = section ? Array.from(section.querySelectorAll('.storage-grid article')) : [];
  if (!stage || !section || !cards.length) return;

  const motion = window.matchMedia('(min-width: 1001px) and (prefers-reduced-motion: no-preference)');
  let frame = 0;
  function update() {
    frame = 0;
    if (!motion.matches) {
      cards.forEach(card => card.classList.remove('is-current'));
      return;
    }
    const travel = Math.max(1, stage.offsetHeight - section.offsetHeight);
    const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.05 - stage.getBoundingClientRect().top) / travel));
    const active = Math.min(cards.length - 1, Math.floor(progress * cards.length));
    cards.forEach((card, index) => card.classList.toggle('is-current', index === active));
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  if (motion.addEventListener) motion.addEventListener('change', schedule);
  schedule();
})();
