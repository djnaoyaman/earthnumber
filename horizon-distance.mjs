export const earthRadiusMetres = 6371000;
export function horizonKilometres(metres) {
  if (!Number.isFinite(metres) || metres < 0) throw new RangeError("Non-negative finite height required");
  return Math.sqrt(metres * (2 * earthRadiusMetres + metres)) / 1000;
}
if (typeof document !== "undefined") {
  const by = id => document.getElementById(id);
  const controls = by("h-controls");
  const slider = by("h-height");
  const buttons = [...controls.querySelectorAll("button[data-height]")];
  function update(announce = true) {
    const metres = Number(slider.value);
    const km = horizonKilometres(metres);
    const value = km.toFixed(1);
    by("h-value").textContent = value + " km";
    by("h-elevation").textContent = "海面からの目の高さ " + metres + " m";
    by("h-metres").textContent = metres + " m";
    by("h-bar").style.width = `${km / 80 * 100}%`;
    const spoken = `${metres}メートル、水平線まで約${value}キロメートル`;
    slider.setAttribute("aria-valuetext",spoken);
    buttons.forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.height) === metres)));
    if (announce) by("h-status").textContent = spoken;
  }
  buttons.forEach(b=>b.addEventListener("click",()=>{slider.value=b.dataset.height;update();}));
  slider.addEventListener("input",()=>update(false));
  update(false);
  controls.hidden=false;
}
