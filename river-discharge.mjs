const AXIS_LIMIT = 2100000;
const allowed = new Set([1, 5, 10]);
const pretty = new Intl.NumberFormat('ja-JP');
const root = document.querySelector('.rd-panel');
if (root) {
  const rows = [...root.querySelectorAll('.rd-row')];
  const controls = root.querySelector('.rd-buttons');
  const mode = root.querySelector('[data-time-mode]');
  const status = root.querySelector('[data-rd-status]');
  const buttons = [...controls.querySelectorAll('button[data-seconds]')];
  function update(seconds) {
    if (!allowed.has(seconds)) return;
    for (const row of rows) {
      const total = Number(row.dataset.rate) * seconds;
      row.style.setProperty('--pct', (100 * total / AXIS_LIMIT).toFixed(8) + '%');
      row.querySelector('[data-total]').textContent = pretty.format(total);
    }
    mode.textContent = seconds + '秒間に通過する量';
    for (const button of buttons) button.setAttribute('aria-pressed', String(Number(button.dataset.seconds) === seconds));
    status.textContent = seconds + '秒間の体積に切り替えました。横の目盛りは変わりません。';
  }
  for (const button of buttons) button.addEventListener('click', () => update(Number(button.dataset.seconds)));
  controls.hidden = false;
}
