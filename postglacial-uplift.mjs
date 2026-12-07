const rateTenths = 103;
export function uplift(years) {
  if (!Number.isInteger(years) || years < 0 || years > 100) throw new RangeError('years must be an integer from 0 to 100');
  const mm = rateTenths * years / 10;
  const distance = mm >= 1000 ? (mm / 1000).toFixed(3).replace(/0+$/, '') + ' m'
    : mm >= 100 ? (mm / 10).toFixed(2).replace(/\.?0+$/, '') + ' cm'
    : mm.toFixed(1).replace(/\.?0+$/, '') + ' mm';
  return {mm, distance, dy: Math.round(mm * 140) / 1000};
}

if (typeof document !== 'undefined') {
  const control = document.querySelector('#lu-controls');
  const range = document.querySelector('#lu-years');
  const select = [...document.querySelectorAll('[data-lu]')];
  const land = document.querySelector('#lu-land');
  const line = document.querySelector('#lu-span');
  const svgDesc = document.querySelector('#lu-svg-desc');
  const current = document.querySelector('#lu-current');
  const period = document.querySelector('#lu-period');
  const status = document.querySelector('#lu-summary');
  function render(years, announce) {
    const {mm, distance, dy} = uplift(years);
    current.textContent = (mm ? '約 ' : '') + distance;
    period.textContent = years + '年ぶんの隆起';
    range.setAttribute('aria-valuetext', years + '年');
    land.setAttribute('transform', 'translate(0 ' + -dy + ')');
    line.setAttribute('d', 'M246 203V' + Number((203 - dy).toFixed(3)));
    svgDesc.textContent = '岩盤の模式断面。現在と' + years + '年後の計算位置を同じ縦縮尺で表示。隆起量は' + distance + '。';
    select.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.lu) === years)));
    if (announce) status.textContent = years + '年で' + (mm ? '約 ' : '') + distance;
  }
  range.addEventListener('input', () => render(range.valueAsNumber, true));
  select.forEach(button => button.addEventListener('click', () => {
    range.value = button.dataset.lu;
    render(range.valueAsNumber, true);
  }));
  render(range.valueAsNumber, false);
  control.hidden = false;
}
