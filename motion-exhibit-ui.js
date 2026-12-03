'use strict';
(() => {
  const exhibit = document.getElementById('motion');
  const slider = exhibit.querySelector('#motionSeconds');
  const secondsLabel = exhibit.querySelector('#motionSecondsLabel');
  const rows = [...exhibit.querySelectorAll('[data-motion-kind]')].map(node => ({node, out: node.querySelector('.mc-distance span')}));
  const presets = [...exhibit.querySelectorAll('[data-motion-time]')];
  const play = exhibit.querySelector('[data-motion-play]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let token = 0;
  let active = false;
  let previous;
  function render(value) {
    const seconds = Number(value);
    if (seconds === previous) return;
    previous = seconds;
    const secondsText = seconds.toLocaleString('ja-JP', {maximumFractionDigits: 1});
    secondsLabel.textContent = secondsText;
    slider.setAttribute('aria-valuetext', secondsText + '秒');
    rows.forEach(({node,out}) => {
      const result = motionComparison.readout(node.dataset.motionKind, seconds);
      out.textContent = result.label;
      node.style.setProperty('--mc-progress', result.percent + '%');
    });
    presets.forEach(btn => btn.setAttribute('aria-pressed', Number(btn.dataset.motionTime) === seconds));
  }
  function set(seconds) {
    slider.value = seconds;
    render(slider.value);
  }
  function pausedGlobally() {
    return reduced.matches || document.body.classList.contains('motion-paused');
  }
  function syncPlayback() {
    play.setAttribute('aria-pressed', active);
    play.textContent = active ? '再生を止める' : pausedGlobally() ? '4秒の結果を表示' : '4秒をゆっくり再生';
  }
  function stop() {
    active = false;
    if (token) cancelAnimationFrame(token);
    token = 0;
    syncPlayback();
  }
  slider.addEventListener('input', () => { stop(); render(slider.value); });
  presets.forEach(btn => btn.addEventListener('click', () => { stop(); set(btn.dataset.motionTime); }));
  play.addEventListener('click', () => {
    if (active) { stop(); return; }
    if (pausedGlobally()) { set(4); return; }
    active = true;
    syncPlayback();
    set(0);
    const start = performance.now();
    function step(now) {
      if (!active) return;
      if (document.hidden || pausedGlobally()) { stop(); return; }
      const seconds = Math.min(4, Math.floor((now - start) / 200) / 10);
      set(seconds);
      if (seconds < 4) token = requestAnimationFrame(step); else stop();
    }
    token = requestAnimationFrame(step);
  });
  document.getElementById('motionToggle').addEventListener('click', stop);
  reduced.addEventListener('change', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  exhibit.querySelector('.mc-controls').hidden = false;
  render(slider.value);
  syncPlayback();
})();
