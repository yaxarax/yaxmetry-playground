/* Yaxmetry — accordion panels */

export function initAccordion() {
  document.querySelectorAll(".accordion-header").forEach((header) => {
    const panelId = header.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    const expanded = header.getAttribute("aria-expanded") === "true";

    if (panel) {
      panel.hidden = !expanded;
      panel.style.maxHeight = expanded ? "600px" : "0";
    }

    header.addEventListener("click", () => {
      const isExpanded = header.getAttribute("aria-expanded") === "true";
      const next = !isExpanded;
      header.setAttribute("aria-expanded", String(next));
      if (panel) {
        panel.hidden = !next;
        panel.style.maxHeight = next ? "600px" : "0";
      }
    });

    header.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        header.click();
      }
    });
  });
}
