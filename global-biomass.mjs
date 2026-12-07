const controls = document.querySelector('#bm-controls');
const selector = document.querySelector('#bm-reference');
const output = document.querySelector('#bm-ratio');
const source = JSON.parse(document.querySelector('#bm-data').textContent);
const groups = new Map(source.groups.map(group => [group.id, group]));
const rows = [...document.querySelectorAll('[data-bm-group]')];
const format = new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 1});

function showComparison() {
  const chosen = groups.get(selector.value);
  if (!chosen || !['animals', 'fungi', 'bacteria'].includes(chosen.id)) return;
  const ratio = groups.get('plants').carbonGtC / chosen.carbonGtC;
  output.textContent = `${chosen.name}を1とすると、植物は約${format.format(ratio)}倍。`;
  for (const row of rows) {
    if (row.dataset.bmGroup === chosen.id) row.dataset.bmFocus = 'true';
    else delete row.dataset.bmFocus;
  }
}
selector.addEventListener('change', showComparison);
showComparison();
controls.hidden = false;
