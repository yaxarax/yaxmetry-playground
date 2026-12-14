/* Yaxmetry — site navigation: highlight the active page link and expose helpers */

/**
 * Marks the nav link matching the current path as the active page.
 * Falls back to index.html for the root path.
 */
export function initNav() {
  const current = location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll("nav a[href]");

  links.forEach((link) => {
    const target = link.getAttribute("href").split("/").pop() || "index.html";
    const isActive = target === current;

    link.toggleAttribute("aria-current", isActive);
    link.classList.toggle("active", isActive);
  });
}

/**
 * Announce a live-region friendly status update (for screen readers).
 */
export function announce(message) {
  const region = document.getElementById("aria-announcer");
  if (!region) return;
  region.textContent = "";
  requestAnimationFrame(() => {
    region.textContent = message;
  });
}
