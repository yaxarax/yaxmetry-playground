/* Yaxmetry — counter / stepper test element */

export function initCounter() {
  document.querySelectorAll('.counter').forEach((counter) => {
    const valueEl = counter.querySelector('.counter__value');
    const decrementBtn = counter.querySelector('[data-counter="decrement"]');
    const incrementBtn = counter.querySelector('[data-counter="increment"]');
    const resetBtn = counter.querySelector('[data-counter="reset"]');

    let value = parseInt(valueEl.textContent, 10) || 0;

    function render() {
      valueEl.textContent = value;
      decrementBtn.disabled = value <= 0;
      incrementBtn.disabled = value >= 100;
    }

    decrementBtn.addEventListener('click', () => {
      if (value > 0) {
        value -= 1;
        render();
        window.yaxmetryLog?.(`Counter decremented to ${value}`, 'click');
      }
    });

    incrementBtn.addEventListener('click', () => {
      if (value < 100) {
        value += 1;
        render();
        window.yaxmetryLog?.(`Counter incremented to ${value}`, 'click');
      }
    });

    resetBtn.addEventListener('click', () => {
      value = 0;
      render();
      window.yaxmetryLog?.('Counter reset to 0', 'click');
    });

    render();
  });
}
