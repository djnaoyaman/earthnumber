const R = 6371;
const rad = Math.PI / 180;
const delta = 102 * rad;
const states = [0, 35, 55];

export function routes(latitude) {
  if (!states.includes(latitude)) throw new RangeError('Unsupported latitude');
  const phi = latitude * rad;
  const half = delta / 2;
  const shortest = R * 2 * Math.asin(Math.cos(phi) * Math.sin(half));
  const parallel = R * Math.cos(phi) * delta;
  const north = Math.atan(Math.tan(phi) / Math.cos(half)) / rad;
  const points = Array.from({length: 61}, (_, i) => {
    const t = i / 60;
    const p = Math.atan(Math.tan(phi) * Math.cos(half * (2 * t - 1)) / Math.cos(half)) / rad;
    return [72 + 366 * t, 234 - p * 2.95];
  });
  const line = points.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2)).join(' ');
  return {shortest, parallel, north, saved: Math.max(0, parallel - shortest), line, endpoint: 234 - latitude * 2.95};
}
const app = typeof document === 'undefined' ? null : document.querySelector('[data-e146]');
if (app) {
  const part = key => app.querySelector('[data-route-' + key + ']');
  const controls = part('controls');
  const buttons = [...controls.querySelectorAll('button')];
  const num = n => Math.round(n).toLocaleString('ja-JP');
  function show(latitude) {
    const r = routes(latitude);
    buttons.forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.latitude) === latitude)));
    part('arc').setAttribute('d', r.line);
    part('parallel').setAttribute('y1', r.endpoint);
    part('parallel').setAttribute('y2', r.endpoint);
    app.querySelectorAll('[data-route-end]').forEach(mark => mark.setAttribute('cy', r.endpoint));
    part('same').hidden = latitude !== 0;
    part('compare').hidden = latitude === 0;
    part('shortest').textContent = num(r.shortest);
    part('long').textContent = num(r.parallel);
    part('saving').textContent = num(r.saved);
    part('north').textContent = latitude === 0 ? '曲がらず赤道上' : 'いちばん北で北緯 ' + r.north.toFixed(1) + '°';
    part('announce').textContent = '緯度 ' + latitude + ' 度。最短 ' + num(r.shortest) + ' キロメートル、緯度線に沿うと ' + num(r.parallel) + ' キロメートル。' + (latitude ? '差は約 ' + num(r.saved) + ' キロメートル。' : '二つの線が重なります。');
  }
  buttons.forEach(button => button.addEventListener('click', () => show(Number(button.dataset.latitude))));
  controls.hidden = false;
}
