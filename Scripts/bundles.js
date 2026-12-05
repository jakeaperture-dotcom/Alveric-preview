(() => {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  if (!motion.matches || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio < .2) continue;
      const card = entry.target;
      const delay = parseFloat(getComputedStyle(card).getPropertyValue('--bundle-delay')) || 0;
      card.removeAttribute('data-bundle-waiting');
      observer.unobserve(card);
      if (motion.matches) countPrice(card.querySelector('[data-bundle-price]'), delay);
    }
  }, { threshold: .2 });

  function countPrice(price, delay) {
    const amount = Number(price.dataset.bundlePrice);
    const start = performance.now() + delay;

    function frame(now) {
      const progress = motion.matches ? Math.min(1, Math.max(0, (now - start) / 1000)) : 1;
      const value = `$${Math.round(amount * (1 - (1 - progress) ** 3))}`;
      if (price.textContent !== value) price.textContent = value;
      if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  for (const card of document.querySelectorAll('#bundles .bundle-card')) {
    card.setAttribute('data-bundle-waiting', '');
    observer.observe(card);
  }
})();
