const panels = document.querySelectorAll("[data-panel]");

function activatePanel(activePanel) {
  panels.forEach((panel) => {
    const active = String(panel === activePanel);
    panel.dataset.active = active;
    panel.querySelector("button").setAttribute("aria-pressed", active);
  });
}

panels.forEach((panel) => {
  const button = panel.querySelector("button");
  ["mouseenter", "focusin", "click"].forEach((event) => {
    panel.addEventListener(event, () => {
      if (button.getClientRects().length) activatePanel(panel);
    });
  });
});

document.querySelector(".artist-audience-grid")?.classList.add("has-panels");
