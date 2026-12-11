(() => {
  const gallery = document.querySelector('#water .water-gallery');
  if (!gallery) return;
  const buttons = Array.from(gallery.querySelectorAll('button[data-water]'));
  const caption = gallery.querySelector('#waterText');
  if (!caption || buttons.length !== 3) return;
  function select(button) {
    gallery.dataset.waterActive = button.dataset.water;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    caption.textContent = button.dataset.caption;
  }
  buttons.forEach(button => {
    button.addEventListener('click', () => select(button));
    button.disabled = false;
  });
})();
