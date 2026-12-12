export const surfaceGravity = Object.freeze({earth: 9.82, mars: 3.73});
export function jump(speed, g) {
  if (!Number.isFinite(speed) || speed < 0 || !Number.isFinite(g) || g <= 0) throw new RangeError('speed ≥ 0, g > 0');
  return {height: speed * speed / (2 * g), apexTime: speed / g, duration: 2 * speed / g};
}
export function plot({height, duration}) {
  const bottom = 186, x0 = 36, timeScale = 125, heightScale = 70;
  const end = x0 + duration * timeScale, middle = (x0 + end) / 2;
  const apex = bottom - height * heightScale;
  const f = n => n.toFixed(2);
  return {
    path: `M${x0} ${bottom} Q${f(middle)} ${f(bottom - 2 * height * heightScale)} ${f(end)} ${bottom}`,
    x: f(middle), y: f(apex),
    diamond: `${f(middle)} ${f(apex - 5)} ${f(middle + 5)} ${f(apex)} ${f(middle)} ${f(apex + 5)} ${f(middle - 5)} ${f(apex)}`,
  };
}
const root = typeof document !== 'undefined' && document.querySelector('[data-mars-jump]');
if (root) {
  const controls = root.querySelector('fieldset'), input = controls.querySelector('input[type=range]');
  const output = root.querySelector('#mj-speed-value'), card = planet => root.querySelector(`[data-result="${planet}"]`);
  const status = root.querySelector('#mj-status');
  function render(announce = false) {
    const speed = input.valueAsNumber;
    const results = {};
    for (const [planet, gravity] of Object.entries(surfaceGravity)) {
      const r = jump(speed, gravity), p = plot(r);
      results[planet] = r;
      card(planet).querySelector('[data-height]').textContent = (r.height * 100).toFixed(1);
      card(planet).querySelector('[data-time]').textContent = r.duration.toFixed(2);
      root.querySelector(`[data-path="${planet}"]`).setAttribute('d', p.path);
      const dot = root.querySelector(`[data-apex="${planet}"]`);
      if (planet === 'mars') dot.setAttribute('points', p.diamond);
      else {
        dot.setAttribute('cx', p.x);
        dot.setAttribute('cy', p.y);
      }
    }
    output.textContent = speed.toFixed(1);
    input.setAttribute('aria-valuetext', `毎秒${speed.toFixed(1)}メートル`);
    for (const button of controls.querySelectorAll('[data-speed]')) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.speed) === speed));
    }
    if (announce) {
      status.textContent = `秒速${speed.toFixed(1)}メートル。地球は最高${(results.earth.height * 100).toFixed(1)}センチ、${results.earth.duration.toFixed(2)}秒。火星は最高${(results.mars.height * 100).toFixed(1)}センチ、${results.mars.duration.toFixed(2)}秒。`;
    }
  }
  input.addEventListener('input', () => render());
  input.addEventListener('change', () => render(true));
  controls.addEventListener('click', event => {
    const preset = event.target.closest('button[data-speed]');
    if (preset) {
      input.value = preset.dataset.speed;
      render(true);
    }
  });
  window.addEventListener('pageshow', () => render());
  render();
  controls.hidden = false;
}
