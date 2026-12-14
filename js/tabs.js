/* Yaxmetry — accessible tab widget */

export function initTabs() {
  document.querySelectorAll(".tablist").forEach((tablist) => {
    const tabs = tablist.querySelectorAll('[role="tab"]');
    const panelsById = new Map();

    tabs.forEach((tab) => {
      const panelId = tab.getAttribute("aria-controls");
      if (panelId) {
        const panel = document.getElementById(panelId);
        if (panel) panelsById.set(tab, panel);
      }
    });

    function activate(tab) {
      // Deactivate all
      tabs.forEach((t) => {
        t.setAttribute("aria-selected", "false");
        t.setAttribute("tabindex", "-1");
      });
      panelsById.forEach((panel, t) => {
        panel.hidden = true;
      });

      // Activate selected
      tab.setAttribute("aria-selected", "true");
      tab.setAttribute("tabindex", "0");
      const panel = panelsById.get(tab);
      if (panel) panel.hidden = false;
      tab.focus();
    }

    tabs.forEach((tab, index) => {
      // Keyboard navigation: left/right move focus, space/enter activate
      tab.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          const next = tabs[(index + 1) % tabs.length];
          activate(next);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          const prev = tabs[(index - 1 + tabs.length) % tabs.length];
          activate(prev);
        } else if (event.key === "Home") {
          event.preventDefault();
          activate(tabs[0]);
        } else if (event.key === "End") {
          event.preventDefault();
          activate(tabs[tabs.length - 1]);
        }
      });

      tab.addEventListener("click", () => activate(tab));

      // Initialize first tab as active on first pass
      if (index === 0 && !document.querySelector('[role="tab"][aria-selected="true"]')) {
        activate(tab);
      }
    });
  });
}
