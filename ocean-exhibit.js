'use strict';
(() => {
  const MAX = 11000;
  const SEA_LEVEL_PA = 101325;
  const SEAWATER_KG_M3 = 1025;
  const G_M_S2 = 9.80665;
  const SCALE = Math.asinh(MAX / 30);
  function model(input) {
    const d = Number(input);
    const m = Math.min(MAX, Math.max(0, Number.isFinite(d) ? d : 0));
    const gauge = SEAWATER_KG_M3 * G_M_S2 * m / SEA_LEVEL_PA;
    return {
      m, gauge, absolute: 1 + gauge,
      y: 64 + (160 * Math.asinh(m / 30)) / SCALE,
      arrow: 11 + Math.min(22, 7 * Math.log10(1 + gauge))
    };
  }
  if (typeof module === 'object') module.exports = model;
  if (typeof document === 'undefined') return;
  const root = document.getElementById('ocean-pressure');
  if (!root) return;
  const el = id => root.querySelector('#' + id);
  const depth = el('oceanDepth');
  const whole = new Intl.NumberFormat('ja-JP');
  const decimals = new Intl.NumberFormat('ja-JP', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const arrows = ['oceanPushLeft', 'oceanPushRight', 'oceanPushTop', 'oceanPushBottom'].map(el);
  let current;
  function render() {
    const v = model(depth.value);
    if (current === v.m) return;
    current = v.m;
    root.dataset.depth = String(v.m);
    el('oceanDepthLabel').textContent = whole.format(v.m) + ' m';
    depth.setAttribute('aria-valuetext', whole.format(v.m) + ' メートル');
    el('pressureResult').textContent = decimals.format(v.absolute);
    el('pressureWater').textContent = decimals.format(v.gauge);
    el('submersible').setAttribute('transform', 'translate(208 ' + v.y.toFixed(2) + ')');
    el('oceanDepthLine').setAttribute('y1', v.y.toFixed(2));
    el('oceanDepthLine').setAttribute('y2', v.y.toFixed(2));
    el('oceanDepthPoint').setAttribute('cy', v.y.toFixed(2));
    const len = v.arrow.toFixed(2);
    arrows[0].setAttribute('x1', -(37 + +len));
    arrows[1].setAttribute('x1', 37 + +len);
    arrows[2].setAttribute('y1', -(19 + +len));
    arrows[3].setAttribute('y1', 19 + +len);
  }
  window.earthOcean = Object.freeze({render});
  render();
  depth.disabled = false;
  root.querySelectorAll('[data-player="ocean"] button').forEach(button => { button.disabled = false; });
})();
