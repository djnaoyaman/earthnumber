// TEOS-10 gsw_t_freezing_poly fixtures, fixed p=0 dbar and dissolved-air fraction 0.
const panel = document.querySelector('.ice82-panel');
const rows = [...panel.querySelectorAll('[data-freezing]')];
const controls = panel.querySelector('.ice-controls');
const buttons = [...controls.querySelectorAll('button[data-temperature]')];
const status = panel.querySelector('.ice-status');
const title = panel.querySelector('h2');
const names = new Map([[-2,'−2'],[-1,'−1'],[-.5,'−0.5'],[.1,'＋0.1']]);
function show(temperature) {
  if (!names.has(temperature)) return;
  panel.style.setProperty('--water-temp', `${(temperature + 2.2) / 2.4 * 100}%`);
  let below = 0;
  rows.forEach(row => {
    const colder = temperature < Number(row.dataset.freezing);
    row.dataset.ice = colder ? 'below' : 'above';
    row.querySelector('.ice-condition').textContent = colder ? '境目より低い' : '境目より高い';
    if (colder) below++;
  });
  buttons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.temperature) === temperature)));
  title.textContent = `${names.get(temperature)} ℃なら、凍り始めるのは？`;
  status.textContent = `${names.get(temperature)} ℃では、4つのうち${below}つが凍る境目より低くなります。`;
}
buttons.forEach(b => b.addEventListener('click', () => show(Number(b.dataset.temperature))));
show(-1);
controls.hidden = false;
