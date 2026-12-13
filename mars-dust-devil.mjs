const controls = document.querySelector('.dd-picks');
const source = document.querySelector('.dd-scale');
const status = document.querySelector('#dd-status');
if (controls && source && status) {
  const buttons = [...controls.querySelectorAll('button')];
  const fill = document.querySelector('[data-estimate-bar]');
  const desc = {
    visible:'地面から同じものさしで、写った下部は約118 m。青い実線で表示。',
    estimate:'渦が鉛直だと仮定すると全高は約2,000 m。写真にない推定分はしま模様で表示。'
  };
  const choose = (mode, announce) => {
    buttons.forEach(b => {
      const active = b.dataset.mode === mode;
      b.setAttribute('aria-pressed', String(active));
      document.getElementById(b.getAttribute('aria-controls')).hidden = !active;
    });
    fill.hidden = mode === 'visible';
    source.setAttribute('aria-label', desc[mode]);
    if (announce) status.textContent = desc[mode];
  };
  choose('visible', false);
  controls.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => choose(button.dataset.mode, true)));
}
