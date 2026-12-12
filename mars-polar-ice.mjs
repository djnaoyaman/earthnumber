const root = document.querySelector('[data-polar-ice]');
if (root) {
  const states = [...root.querySelectorAll('[data-state]')];
  const controls = root.querySelector('fieldset');
  const status = root.querySelector('#mp-status');
  const show = (announce = false) => {
    const selected = controls.querySelector('input:checked')?.value;
    const next = states.find(state => state.dataset.state === selected);
    if (!next) return;
    states.forEach(state => { state.hidden = state !== next; });
    if (announce) status.textContent = next.dataset.announce;
  };
  controls.addEventListener('change', () => show(true));
  window.addEventListener('pageshow', () => show());
  show();
  controls.hidden = false;
}
