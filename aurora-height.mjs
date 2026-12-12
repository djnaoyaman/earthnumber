export const cloudRanges = Object.freeze({
  polar: Object.freeze({label: '極域', lower: 3, upper: 8}),
  temperate: Object.freeze({label: '温帯', lower: 5, upper: 13}),
  tropical: Object.freeze({label: '熱帯', lower: 6, upper: 18}),
});
export function cloudBand(key, max) {
  const r = cloudRanges[key];
  if (!r || ![20, 300].includes(max)) return null;
  const factor = 270 / max;
  return {y: 306-r.upper*factor, height: (r.upper-r.lower)*factor};
}
export function chooseRegion(key, root = document) {
  const r = cloudRanges[key]; if (!r) return;
  for (const el of root.querySelectorAll('[data-cloud-band]')) {
    const b = cloudBand(key, Number(el.dataset.cloudBand));
    if (b) { el.setAttribute('y', b.y.toFixed(3)); el.setAttribute('height', b.height.toFixed(3)); }
  }
  for (const button of root.querySelectorAll('[data-aurora-region]')) {
    button.setAttribute('aria-pressed', String(button.dataset.auroraRegion === key));
  }
  const full = root.querySelector('#aurora-full-title');
  const zoom = root.querySelector('#aurora-zoom-title');
  full.textContent = `高さ0から300 km。緑のオーロラはおよそ100から200 km、赤はおよそ200 kmより上。巻雲の${r.label}の目安は${r.lower}から${r.upper} km。`;
  zoom.textContent = `地上側だけを0から20 kmまで拡大。巻雲は${r.label}で${r.lower}から${r.upper} kmが目安。`;
  root.querySelector('#aurora-region-value').textContent = `${r.label}の巻雲：${r.lower}〜${r.upper} km`;
}
if (typeof document !== 'undefined') {
  const controls = document.querySelector('#aurora-controls');
  if (controls) {
    const buttons = [...controls.querySelectorAll('[data-aurora-region]')];
    for (const button of buttons) button.addEventListener('click', () => chooseRegion(button.dataset.auroraRegion));
    controls.hidden = false;
  }
}
