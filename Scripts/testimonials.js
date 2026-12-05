const carousel = document.querySelector('[data-review-carousel]');
const reviews = [...carousel.querySelectorAll('.review-card')];
const list = carousel.querySelector('.review-list');
const stage = carousel.querySelector('.review-stage');
const controls = carousel.querySelector('.review-controls');
const position = carousel.querySelector('.review-position');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let animations = [];
let swipeStart;

function showReview(index) {
  current = (index + reviews.length) % reviews.length;
  const ordered = reviews.map((_, offset) => reviews[(current - 1 + offset + reviews.length) % reviews.length]);

  ordered.forEach((review, slot) => {
    review.hidden = slot >= 3;
    if (slot === 1) review.setAttribute('aria-current', 'true');
    else review.removeAttribute('aria-current');
  });

  list.append(...ordered);
  position.textContent = `${current + 1} / ${reviews.length}`;
  position.setAttribute('aria-label', `Review ${current + 1} of ${reviews.length}: ${reviews[current].querySelector('strong').textContent}`);
}

function visibleCards() {
  return [...list.children].filter(card => card.getClientRects().length);
}

function slide(direction) {
  for (const animation of animations) animation.cancel();
  animations = [];
  stage.querySelector('.review-departure')?.remove();

  if (reducedMotion.matches || !stage.animate) {
    showReview(current + direction);
    return;
  }

  const previous = new Map(visibleCards().map(card => [card, card.getBoundingClientRect()]));
  showReview(current + direction);
  const next = new Map(visibleCards().map(card => [card, card.getBoundingClientRect()]));
  const first = next.values().next().value;
  const stride = first.width + (next.size > 1 ? Number.parseFloat(getComputedStyle(list).columnGap) : 0);
  const easing = getComputedStyle(stage).getPropertyValue('--review-ease').trim() || 'cubic-bezier(.75,0,.49,1)';
  const options = { duration: 280, easing };

  for (const [card, bounds] of next) {
    const start = previous.get(card);
    const x = start ? start.left - bounds.left : direction * stride;
    const y = start ? start.top - bounds.top : 0;
    animations.push(card.animate([{ translate: `${x}px ${y}px` }, { translate: '0px 0px' }], options));
  }

  const leaving = [...previous].find(([card]) => !next.has(card));
  if (!leaving) return;
  const [card, bounds] = leaving;
  const stageBounds = stage.getBoundingClientRect();
  const departure = document.createElement('div');
  departure.className = 'review-card review-departure';
  departure.setAttribute('aria-hidden', 'true');
  if (previous.size === 1) departure.setAttribute('aria-current', 'true');
  departure.append(card.firstElementChild.cloneNode(true));
  Object.assign(departure.style, {
    left: `${bounds.left - stageBounds.left}px`,
    top: `${bounds.top - stageBounds.top}px`,
    width: `${bounds.width}px`,
    height: `${bounds.height}px`,
  });
  stage.append(departure);
  const exit = departure.animate([{ translate: '0px 0px' }, { translate: `${-direction * stride}px 0px` }], options);
  animations.push(exit);
  exit.finished.then(() => departure.remove(), () => departure.remove());
}

carousel.querySelector('[data-review-prev]').addEventListener('click', () => slide(-1));
carousel.querySelector('[data-review-next]').addEventListener('click', () => slide(1));

controls.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  slide(event.key === 'ArrowLeft' ? -1 : 1);
});

stage.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.pointerType === 'mouse') return;
  swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
});

stage.addEventListener('pointerup', event => {
  if (event.pointerId !== swipeStart?.id) return;
  const x = event.clientX - swipeStart.x;
  const y = event.clientY - swipeStart.y;
  swipeStart = undefined;
  if (Math.abs(x) >= 40 && Math.abs(x) > Math.abs(y) * 1.25) slide(x < 0 ? 1 : -1);
});

stage.addEventListener('pointercancel', event => {
  if (event.pointerId === swipeStart?.id) swipeStart = undefined;
});

showReview(0);
carousel.dataset.ready = '';
controls.hidden = false;

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const heading = carousel.querySelector('.testimonials-heading');
  heading.dataset.scribble = 'pending';
  const scribbleObserver = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < .35) return;
    heading.dataset.scribble = 'draw';
    scribbleObserver.disconnect();
  }, { threshold: .35 });
  scribbleObserver.observe(heading);
}
