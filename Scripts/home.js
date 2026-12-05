const header = document.querySelector('[data-header]');
const menu = header.querySelector('.menu-button');
const navigation = header.querySelector('.site-nav');
const navigationLinks = [...navigation.querySelectorAll('a')];
const pageLink = navigationLinks.find(link => link.getAttribute('aria-current') === 'page') || navigationLinks[0];

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}

function selectLink(selected) {
  for (const link of navigationLinks) {
    if (link === selected) link.setAttribute('aria-current', link === pageLink ? 'page' : 'location');
    else link.removeAttribute('aria-current');
  }
}

function syncLocation() {
  const selected = navigationLinks.find(link => link.getAttribute('href') === location.hash);
  selectLink(selected || pageLink);
}

header.dataset.enhanced = '';
window.addEventListener('pageshow', syncLocation);
window.addEventListener('hashchange', syncLocation);
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));

navigation.addEventListener('click', event => {
  const selected = event.target.closest('a');
  if (selected) {
    selectLink(selected);
    if (menu.getAttribute('aria-expanded') === 'true') menu.focus();
    setMenu(false);
  }
});

header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

document.addEventListener('pointerdown', event => {
  if (!header.contains(event.target)) setMenu(false);
});

const faq = document.querySelector('.faq-section');
if (faq && 'IntersectionObserver' in window) {
  faq.classList.add('is-entering');
  const reveal = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    faq.classList.add('did-enter');
    faq.classList.remove('is-entering');
    reveal.disconnect();
  });
  reveal.observe(faq.querySelector('.faq-heading'));
}
