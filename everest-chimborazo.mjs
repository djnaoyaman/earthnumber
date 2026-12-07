const el = id => document.getElementById('ec-' + id);
const modes = {
  sea: { start: 0, end: 10, values: [8.848, 6.267254], labels: ['8,848 m', '6,267 m'], ticks: ['0','5','10 km'], scale: '海抜（0〜10 km）', result: '海抜では、エベレストが約2.58 km高い。', caption: '上は地球のふくらみを強調した模式図。下の棒は海抜0〜10 kmを同じ縮尺で描いたものです。' },
  core: { start: 6380, end: 6385, values: [6382.306772, 6384.418505], labels: ['6,382.307 km','6,384.419 km'], ticks: ['6,380','6,382.5','6,385 km'], scale: '中心距離の末端だけ（6,380〜6,385 km）', result: '中心からは、チンボラソが約2.11 km遠い。', caption: '上は地球のふくらみを強調した模式図。下は中心距離6,380 kmまでを省き、最後の5 kmだけを拡大した目盛りです。' }
};
const controls = el('controls');
if (controls) {
  const buttons = [...controls.querySelectorAll('button[data-mode]')];
  function update(key, announce = true) {
    const m = modes[key];
    if (!m) return;
    for (const [i, name] of ['everest','chimborazo'].entries()) {
      el(name).textContent = m.labels[i];
      el('bar-' + name).setAttribute('width', ((m.values[i] - m.start) * 270 / (m.end - m.start)).toFixed(6));
    }
    ['start','mid','end'].forEach((v, i) => el('tick-' + v).textContent = m.ticks[i]);
    el('scale-title').textContent = m.scale;
    el('result').textContent = m.result;
    el('cap').textContent = m.caption;
    if (announce) el('live').textContent = m.result;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === key)));
  }
  buttons.forEach(button => button.addEventListener('click', () => update(button.dataset.mode)));
  update('sea', false);
  controls.hidden = false;
}
