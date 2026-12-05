document.querySelectorAll("[data-faq]").forEach((item) => {
  const btn = item.querySelector("button");
  btn.addEventListener("click", () => {
    const open = item.dataset.open !== "true";
    item.dataset.open = String(open);
    btn.setAttribute("aria-expanded", String(open));
  });
});
