export const distance = Object.freeze({earth:149.598, near:206.650, reference:227.956, far:249.261});
export const angularDiameter = d => 2 * Math.asin(0.6957 / d) * 180 / Math.PI;
const root = globalThis.document?.querySelector('[data-sun-size]');
if (root) {
  const radios = root.querySelector('.mss-controls');
  const angle = root.querySelector('#mss-angle');
  const dist = root.querySelector('#mss-dist');
  const disc = root.querySelector('#mss-mars-disc');
  const ticks = root.querySelector('#mss-mars-disc-ticks');
  const summary = root.querySelector('#mss-summary');
  const label = {near:'最も近いとき', reference:'基準の距離では', far:'最も遠いとき'};
  function render(key) {
    if (!Object.hasOwn(label, key)) return;
    const a = angularDiameter(distance[key]);
    const w = a * 340;
    const n = Math.round(distance[key] * 100);
    angle.textContent = a.toFixed(3);
    dist.textContent = `${Math.floor(n/10000)}億${(n%10000).toLocaleString('ja-JP')}万 km`;
    disc.setAttribute('r', (w/2).toFixed(6));
    ticks.setAttribute('d', `M${(508-w/2).toFixed(6)} 207v20 M${(508+w/2).toFixed(6)} 207v20 M${(508-w/2).toFixed(6)} 217h${w.toFixed(6)}`);
    summary.textContent = `${label[key]}、火星から見える太陽の横幅は地球の約${Math.round(100*a/angularDiameter(distance.earth))}％です。`;
  }
  radios.addEventListener('change', e => { if (e.target.checked) render(e.target.value); });
  addEventListener('pageshow', () => render(radios.querySelector('input:checked').value));
  radios.hidden = false;
}
