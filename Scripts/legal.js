const links = [
  ...document.querySelectorAll('nav[aria-label="On this page"] a'),
];
const sections = links.map((a) =>
  document.querySelector(a.getAttribute("href")),
);

function mark(id) {
  links.forEach((a) =>
    a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + id)),
  );
}

if (sections.length) {
  mark(sections[0].id);
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && mark(e.target.id)),
    { rootMargin: "-20% 0px -70% 0px" },
  );
  sections.forEach((s) => observer.observe(s));
}
