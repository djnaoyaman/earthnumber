const data = JSON.parse(document.querySelector('#sm-data').textContent);
const station = document.querySelector('#sm-station');
const depth = document.querySelector('#sm-depth');
const volume = document.querySelector('#sm-volume');
const output = document.querySelector('#sm-result');
const plots = [...document.querySelectorAll('[data-station]')];
const jp = new Intl.NumberFormat('ja-JP');
function showCount(cells) {
  const hundredMillion = Math.floor(cells / 100_000_000);
  const tenThousand = (cells % 100_000_000) / 10_000;
  return (hundredMillion ? jp.format(hundredMillion) + '億' : '') + (tenThousand ? jp.format(tenThousand) + '万' : '');
}
function draw() {
  const where = data.sites[station.value];
  const d = Number(depth.value);
  const i = data.depthsM.indexOf(d);
  const amount = Number(volume.value);
  if (!where || i === -1 || ![1,1000].includes(amount)) return;
  const count = where.cellsPerMillilitre[i];
  const unit = amount === 1 ? '1 mL' : '1 L（換算）';
  const prefix = where.label + '・水深' + jp.format(d) + ' mの海水' + unit + '：';
  output.textContent = prefix + (count === null ? '論文の表に値がありません。' : '約' + showCount(count * amount) + '細胞');
  for (const plot of plots) {
    plot.hidden = plot.dataset.station !== station.value;
    for (const row of plot.querySelectorAll('[data-depth]')) {
      row.dataset.selected = String(Number(row.dataset.depth) === d);
    }
  }
}
[station,depth,volume].forEach(e => e.addEventListener('change',draw));
draw();
document.querySelector('.sm-settings').hidden = false;
