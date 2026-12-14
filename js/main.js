/* Yaxmetry — main entry point. Wires up all vanilla JS modules. */

import { initNav } from "./nav.js";
import { initTabs } from "./tabs.js";
import { initAccordion } from "./accordion.js";
import { initModal } from "./modal.js";
import { initForms } from "./forms.js";
import { initEvents } from "./events.js";
import { initScriptLoader } from "./script-loader.js";
import { initI18n } from "./i18n.js";
import { initTheme } from "./theme.js";
import { initCounter } from "./counter.js";
import { initEditor } from "./editor.js";

document.addEventListener("DOMContentLoaded", () => {
  initI18n();
  initTheme();
  initNav();
  initTabs();
  initAccordion();
  initModal();
  initForms();
  initEvents();
  initCounter();
  initEditor();
  initScriptLoader();

  window.yaxmetryLog("Yaxmetry site initialized.", "system");
});
