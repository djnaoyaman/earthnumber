(() => {
  const select = document.getElementById('r-view');
  const whole = document.getElementById('r-whole');
  const zoom = document.getElementById('r-zoom');
  if (!select || !whole || !zoom) return;
  const refresh = () => {
    const onlyRoots = select.value === 'zoom';
    whole.hidden = onlyRoots;
    zoom.hidden = !onlyRoots;
  };
  select.closest('.r-control').hidden = false;
  select.addEventListener('change', refresh);
  refresh();
})();
