/* Yaxmetry — activity / event output box and sample test triggers */

import { t } from "./i18n.js";

export function initEvents() {
  const log = document.getElementById("event-log-list");
  const clearBtn = document.getElementById("clear-events");
  if (!log) return;

  window.yaxmetryLog = (text, kind = "system") => {
    const now = new Date();
    const time = now.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    const item = document.createElement("li");
    item.className = "event-log__item";

    const timeEl = document.createElement("span");
    timeEl.className = "event-log__time";
    timeEl.textContent = time;

    const kindEl = document.createElement("span");
    kindEl.className = `event-log__kind event-log__kind--${kind}`;
    kindEl.textContent = kind;

    const textEl = document.createElement("span");
    textEl.textContent = text;

    item.append(timeEl, kindEl, textEl);
    log.appendChild(item);
    log.scrollTop = log.scrollHeight;
  };

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      log.innerHTML = "";
      window.yaxmetryLog("Event log cleared.", "system");
    });
  }

  // Wire up sample test triggers via data-yax-trigger attributes
  document.querySelectorAll("[data-yax-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const label =
        trigger.textContent.trim() ||
        trigger.getAttribute("aria-label") ||
        "trigger";
      const kind = trigger.getAttribute("data-yax-kind") || "click";

      // Toggle buttons persist on/off state
      if (trigger.hasAttribute("data-state")) {
        const isOn = trigger.getAttribute("data-state") === "on";
        const next = !isOn;
        trigger.setAttribute("data-state", next ? "on" : "off");
        trigger.setAttribute("aria-pressed", String(next));
        const labelEl = trigger.querySelector('[data-toggle-label]');
        if (labelEl) {
          labelEl.textContent = next ? t('tests.btn-toggle-on') : t('tests.btn-toggle-off');
        }
      }

      window.yaxmetryLog(`Test action: "${label}"`, kind);
    });
  });

  // Dismissible status banners
  document.querySelectorAll(".status-banner__dismiss").forEach((button) => {
    button.addEventListener("click", () => {
      const banner = button.closest(".status-banner");
      if (banner) banner.classList.add("hidden");
    });
  });

  // Burst trigger (interactive-tests page)
  const burstBtn = document.getElementById("burst-trigger");
  const burstHint = document.getElementById("burst-hint");
  if (burstBtn && window.yaxmetryLog) {
    burstBtn.addEventListener("click", () => {
      for (let i = 1; i <= 5; i++) {
        window.yaxmetryLog(`Burst event ${i} of 5`, "click");
      }
      burstHint.textContent = t('tests.hint-burst');
      setTimeout(() => { burstHint.textContent = ""; }, 1500);
    });
  }

  // Custom marker trigger (interactive-tests page)
  const customBtn = document.getElementById("log-custom");
  if (customBtn && window.yaxmetryLog) {
    customBtn.addEventListener("click", () => {
      window.yaxmetryLog(t('tests.hint-custom'), "system");
    });
  }
}
