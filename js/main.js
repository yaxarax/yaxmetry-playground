/* Yaxmetry — main entry point. Wires up all vanilla JS modules. */

import { initNav } from "./nav.js";
import { initTabs } from "./tabs.js";
import { initAccordion } from "./accordion.js";
import { initModal } from "./modal.js";
import { initForms } from "./forms.js";
import { initEvents } from "./events.js";

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initTabs();
  initAccordion();
  initModal();
  initForms();
  initEvents();

  window.yaxmetryLog("Yaxmetry site initialized.", "system");
});
