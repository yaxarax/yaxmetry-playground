/* Yaxmetry — form submit/reset handlers with sample feedback */

export function initForms() {
  document.querySelectorAll("form[data-test-form]").forEach((form) => {
    const feedback = form.querySelector(".submit-feedback");
    const submitBtn = form.querySelector('button[type="submit"]');
    const fields = form.querySelectorAll("input, select, textarea");

    // Simple required-field validation on submit
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let valid = true;
      fields.forEach((field) => {
        const fieldWrap = field.closest(".field");
        if (field.hasAttribute("required") && !field.value.trim()) {
          valid = false;
          fieldWrap.classList.add("error");
        } else if (fieldWrap) {
          fieldWrap.classList.remove("error");
        }
      });

      if (!valid) {
        showFeedback(feedback, "Please fill in the required fields.", "info");
        return;
      }

      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());

      showFeedback(
        feedback,
        `Form submitted successfully. Received: ${JSON.stringify(payload)}`,
        "success"
      );
      form.reset();
    });

    form.addEventListener("reset", () => {
      fields.forEach((field) => {
        const wrap = field.closest(".field");
        if (wrap) wrap.classList.remove("error");
      });
      if (feedback) feedback.classList.add("hidden");
      submitBtn && submitBtn.blur();
    });
  });
}

function showFeedback(feedback, message, kind) {
  if (!feedback) return;
  feedback.textContent = message;
  feedback.className = `submit-feedback submit-feedback--${kind}`;
  feedback.classList.remove("hidden");
}
