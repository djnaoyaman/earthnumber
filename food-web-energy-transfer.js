'use strict';
(() => {
  const get = id => document.getElementById(id);
  const first = get('first'), second = get('second');
  const field = document.querySelector('.fw-controls');
  if (!first || !second || !field) return;
  const fmt = new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 2});
  const display = () => {
    const p = first.valueAsNumber, q = second.valueAsNumber, middle = p * 10, final = p * q / 10;
    get('first-pct').textContent = p + '％';
    get('second-pct').textContent = q + '％';
    first.setAttribute('aria-valuetext', p + 'パーセント');
    second.setAttribute('aria-valuetext', q + 'パーセント');
    get('middle-value').textContent = fmt.format(middle);
    get('last-value').textContent = fmt.format(final);
    get('middle-bar').style.setProperty('--share', p + '%');
    get('last-bar').style.setProperty('--share', p * q / 100 + '%');
    get('calc').textContent = '1,000 × ' + (p / 100).toFixed(2) + ' × ' + (q / 100).toFixed(2) + ' ＝ ' + fmt.format(final) + ' kJ（出発点の' + fmt.format(p * q / 100) + '％）';
  };
  first.addEventListener('input', display);
  second.addEventListener('input', display);
  for (const button of field.querySelectorAll('button[data-case]')) {
    button.addEventListener('click', () => {
      const values = button.dataset.case.split(',');
      first.value = values[0]; second.value = values[1]; display();
    });
  }
  display(); field.disabled = false;
})();
