(() => {
  const control = document.querySelector('#gj-time');
  const stage = document.querySelector('.gj-experiment');
  if (!control || !stage) return;
  const moons = [...stage.querySelectorAll('[data-moon]')];
  const pulses = [...stage.querySelectorAll('.gj-pulses')].map(lane => [...lane.children]);
  const progress = stage.querySelector('#gj-progress');
  const status = stage.querySelector('#gj-status');
  const steps = [4, 2, 1], radii = [63, 101, 140], phases = [Math.PI, 0, 0];
  function update() {
    const t = Number(control.value) / 16;
    const laps = steps.map(n => Math.floor(n * t));
    moons.forEach((moon, i) => {
      const angle = phases[i] + 2 * Math.PI * steps[i] * t;
      moon.setAttribute('cx', (190 + radii[i] * Math.cos(angle)).toFixed(3));
      moon.setAttribute('cy', (165 - radii[i] * Math.sin(angle)).toFixed(3));
      pulses[i].forEach((tick, k) => tick.classList.toggle('lit', k < laps[i]));
    });
    progress.value = `${Math.round(t * 100)}%`;
    control.setAttribute('aria-valuetext', `ガニメデ1周の${progress.value}`);
    const nextStatus = `完了した周回：イオ${laps[0]}・エウロパ${laps[1]}・ガニメデ${laps[2]}`;
    if (status.textContent !== nextStatus) status.textContent = nextStatus;
  }
  control.addEventListener('input', update);
  stage.classList.add('gj-enabled');
  update();
  control.closest('.gj-controls').hidden = false;
})();
