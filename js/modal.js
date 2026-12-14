/* Yaxmetry — modal / drawer dialog */

const OPEN_CLASS = "open";

export function initModal() {
  document.querySelectorAll("[data-modal-target]").forEach((trigger) => {
    const modalId = trigger.getAttribute("data-modal-target");
    const modal = document.getElementById(modalId);
    if (!modal) return;

    const overlay = modal.parentElement;
    const closeButtons = modal.querySelectorAll("[data-modal-close], .modal-close");

    function open() {
      if (overlay) overlay.classList.add(OPEN_CLASS);
      document.body.style.overflow = "hidden";
      const focusable = modal.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([disabled])'
      );
      if (focusable) focusable.focus();
    }

    function close() {
      if (overlay) overlay.classList.remove(OPEN_CLASS);
      document.body.style.overflow = "";
      trigger.focus();
    }

    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      open();
    });

    closeButtons.forEach((btn) => {
      btn.addEventListener("click", close);
    });

    if (overlay) {
      overlay.addEventListener("click", (event) => {
        if (event.target === overlay) close();
      });
    }

    modal.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  });
}
