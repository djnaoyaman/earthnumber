const D = Math.PI / 180;
const bounded = (v) => Math.max(-60, Math.min(90, Number.isFinite(Number(v)) ? Math.round(Number(v)) : 35));
const pos = (v) => Math.round(v * 1000) / 1000;
const point = (x, y, r, angle) => [pos(x + r * Math.cos(angle * D)), pos(y - r * Math.sin(angle * D))];
const arc = (x, y, r, angle) => {
  const [endX, endY] = point(x, y, r, angle);
  return angle === 0 ? '' : `M${x + r} ${y}A${r} ${r} 0 0 ${angle > 0 ? 0 : 1} ${endX} ${endY}`;
};
export function latitudeModel(value) {
  const angle = bounded(value);
  const [gx, gy] = point(103, 123, 58, angle);
  const [sx, sy] = point(76, 126, 106, angle);
  const latitude = angle === 0 ? '赤道（0°）' : `${angle < 0 ? '南緯' : '北緯'}${Math.abs(angle)}°`;
  const altitude = angle < 0 ? `−${Math.abs(angle)}°` : `${angle}°`;
  const state = angle < 0 ? '地平線の下（見えない）' : angle === 0 ? '地平線と同じ高さ' : angle === 90 ? '真上' : '地平線より上';
  return {
    angle, latitude, altitude, state, gx, gy, sx, sy,
    tx: pos(gx - 42 * Math.sin(angle * D)),
    ty: pos(gy - 42 * Math.cos(angle * D)),
    arcSky: arc(76, 126, 47, angle),
    arcEarth: arc(103, 123, 31, angle),
  };
}
export function wireLatitudeModel(root) {
  if (!root) return;
  const $ = (name) => root.querySelector('#' + name);
  const input = $('p-latitude');
  if (!input) return;
  const buttons = Array.from(root.querySelectorAll('[data-latitude]'));
  const setLine = (name, x1, y1, x2, y2) => {
    for (const [k, v] of Object.entries({x1, y1, x2, y2})) $(name).setAttribute(k, v);
  };
  const render = (value) => {
    const v = latitudeModel(value);
    input.value = v.angle; input.setAttribute('aria-valuetext', v.latitude);
    $('p-location').textContent = v.latitude;
    $('p-altitude').textContent = v.altitude; $('p-state').textContent = v.state;
    $('p-observer').setAttribute('cx', v.gx); $('p-observer').setAttribute('cy', v.gy);
    setLine('p-radius', 103, 123, v.gx, v.gy);
    setLine('p-axis-parallel', v.gx, v.gy, v.gx, v.gy - 42);
    setLine('p-tangent', v.gx, v.gy, v.tx, v.ty);
    $('p-latitude-arc').setAttribute('d', v.arcEarth);
    setLine('p-sightline', 76, 126, v.sx, v.sy);
    $('p-sightline').setAttribute('stroke-dasharray', v.angle < 0 ? '5 4' : 'none');
    $('p-pole').setAttribute('transform', `translate(${v.sx} ${v.sy})`);
    $('p-pole').setAttribute('data-below', String(v.angle < 0));
    $('p-altitude-arc').setAttribute('d', v.arcSky);
    for (const b of buttons) b.setAttribute('aria-pressed', String(Number(b.dataset.latitude) === v.angle));
    return v;
  };
  const announce = (v) => { $('p-announce').textContent = `${v.latitude}。天の北極は${v.altitude}、${v.state}。`; };
  render(input.value);
  input.addEventListener('input', () => render(input.value));
  input.addEventListener('change', () => announce(render(input.value)));
  for (const b of buttons) b.addEventListener('click', () => announce(render(b.dataset.latitude)));
  $('p-controls').hidden = false;
}
if (typeof document !== 'undefined') wireLatitudeModel(document.querySelector('[data-polaris-model]'));
