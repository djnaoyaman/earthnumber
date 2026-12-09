(() => {
  'use strict';
  const select = document.querySelector('#pop-person');
  const figures = ['#land-square', '#land-grid'].map(s => document.querySelector(s));
  const fmt = (n, digits) => new Intl.NumberFormat('ja-JP', {minimumFractionDigits:digits, maximumFractionDigits:digits}).format(n);
  function update(){
    const share = Number(select.value);
    if (![0.25, 0.5, 1].includes(share)) return;
    const area = 8300678395 * share / 1000000;
    const side = Math.sqrt(area);
    const size = side * 2.5;
    for (const rect of figures) {
      rect.setAttribute('width', size);
      rect.setAttribute('height', size);
      rect.setAttribute('x', 240 - size / 2);
      rect.setAttribute('y', 146 - size / 2);
    }
    document.querySelector('#pop-area').textContent = fmt(area, 0);
    document.querySelector('#pop-edge').textContent = fmt(side, 1);
    document.querySelector('#pop-ratio').textContent = fmt(area / 2199.94, 2);
    document.querySelector('#pop-map-desc').textContent = `1人${share}平方メートルなら、全員分は一辺約${fmt(side,1)}キロメートル。東京付近に重ねた正方形です。`;
  }
  select.addEventListener('change', update);
  update();
  select.closest('.r-control').hidden = false;
})();
