const root = document.querySelector('[data-canyons]');
if (root) {
  const modes = [...root.querySelectorAll('[data-mode]')];
  const group = root.querySelector('.cv-switch');
  const status = root.querySelector('#cv-status');
  const show = (name, announce) => {
    const active = modes.find(mode => mode.dataset.mode === name);
    if (!active) return;
    modes.forEach(mode => { mode.hidden = mode !== active; });
    if (announce) status.textContent = active.dataset.announcement;
  };
  const sync = (announce) => show(group.querySelector('input:checked')?.value, announce);
  group.addEventListener('change', () => sync(true));
  window.addEventListener('pageshow', () => sync(false));
  sync(false);
  group.hidden = false;
}
