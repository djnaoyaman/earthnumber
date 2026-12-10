'use strict';
(() => {
  const gallery = document.querySelector('#moon-recession');
  const slider = gallery.querySelector('#moonYears');
  const scales = gallery.querySelector('#moonScales');
  const displayYears = gallery.querySelector('#moonYearsLabel');
  const meters = gallery.querySelector('#moonResult');
  const presets = [...gallery.querySelectorAll('[data-moon-years]')];
  const maximum = Number(slider.max);
  const cmPerYear = 3.8;
  let previousYears;
  function render() {
    const years = Number(slider.value);
    if (years === previousYears) return;
    previousYears = years;
    const distance = (years * cmPerYear / 100).toFixed(years > 0 && years < 10 ? 3 : 2);
    const yearsText = years.toLocaleString('ja-JP') + '年';
    displayYears.textContent = yearsText;
    meters.textContent = distance;
    scales.style.setProperty('--moon-total', (years * 100 / maximum) + '%');
    scales.style.setProperty('--moon-first', Math.min(100, years) + '%');
    slider.setAttribute('aria-valuetext', yearsText + '、' + (years > 0 ? '約' : '') + distance + 'メートル');
    presets.forEach(button => button.setAttribute('aria-pressed', Number(button.dataset.moonYears) === years));
  }
  const playback = gallery.querySelector('[data-command="play"]');
  const stop = gallery.querySelector('[data-command="stop"]');
  slider.addEventListener('input', () => {
    if (playback.getAttribute('aria-pressed') === 'true') stop.click();
  });
  presets.forEach(button => button.addEventListener('click', () => {
    slider.value = button.dataset.moonYears;
    slider.dispatchEvent(new Event('input', {bubbles: true}));
  }));
  [slider, ...presets, ...gallery.querySelectorAll('[data-player=moon] button')].forEach(control => { control.disabled = false; });
  window.earthMoon = {render};
  render();
})();
