export function erosion(years) {
  if (!Number.isInteger(years) || years < 100 || years > 10000 || years % 100) throw new RangeError('years: 100–10000 in steps of 100');
  const slowMm = 27 * years / 1000;
  const fastMm = 27 * years / 10;
  return {slowMm, fastMm};
}
export function depthLabel(mm) {
  const [n, u] = mm >= 1000 ? [mm / 1000, 'm'] : mm >= 10 ? [mm / 10, 'cm'] : [mm, 'mm'];
  return '約 ' + new Intl.NumberFormat('ja-JP',{maximumFractionDigits:2}).format(n) + ' ' + u;
}
if (typeof document !== 'undefined') {
  const el = id => document.querySelector('#er-' + id);
  const range = el('years'), pairs = [...document.querySelectorAll('[data-er]')];
  function render(announce) {
    const years = range.valueAsNumber, y = years.toLocaleString('ja-JP') + '年';
    const {slowMm, fastMm} = erosion(years);
    const slow = depthLabel(slowMm), fast = depthLabel(fastMm);
    el('current').textContent = y; range.setAttribute('aria-valuetext', y);
    el('slow').textContent = slow; el('fast').textContent = fast;
    const dims = [slowMm / 200, fastMm / 200];
    for (const [i, type] of ['slow','fast'].entries()) {
      el('bar-' + type).setAttribute('height', dims[i]);
      el('mark-' + type).setAttribute('d', 'M' + (i ? 260 : 90) + ' ' + (69 + dims[i]) + 'H' + (i ? 348 : 178));
    }
    el('inset').setAttribute('width', dims[0] * 100);
    el('svg-desc').textContent = y + '分でスモーキー山地が' + slow + '、高ヒマラヤが' + fast + '。下にスモーキー山地の100倍拡大図。';
    pairs.forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.er) === years)));
    if (announce) el('status').textContent = y + '分：' + slow + 'と' + fast;
  }
  range.addEventListener('input', () => render(true));
  for (const b of pairs) b.addEventListener('click', () => { range.value = b.dataset.er; render(true); });
  render(false); el('controls').hidden = false;
}
