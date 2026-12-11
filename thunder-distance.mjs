export const distanceForSeconds = seconds => Number(seconds) * 343;
if (typeof document !== "undefined") {
  const $ = id => document.getElementById(id);
  const slider = $("th-seconds");
  const options = [...document.querySelectorAll("[data-delay]")];
  const meters = new Intl.NumberFormat("ja-JP");
  function render() {
    const s = Number(slider.value), d = distanceForSeconds(s), km = (d / 1000).toFixed(1);
    const x = 48 + s / 30 * 338;
    $("th-km").textContent = km;
    $("th-equation").textContent = `${s} 秒 × 343 m/秒 ＝ ${meters.format(d)} m`;
    $("th-delay").textContent = `${s} 秒`;
    $("th-span").setAttribute("x2", x);
    $("th-marker").setAttribute("transform", `translate(${x} 0)`);
    $("th-desc").textContent = `稲妻が見えた0秒から雷鳴まで${s}秒。音が約${km}キロメートル進むモデルです。`;
    slider.setAttribute("aria-valuetext", `${s}秒、距離の目安は約${km}キロメートル`);
    options.forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.delay) === s)));
  }
  function announce() { $("th-announce").textContent = slider.getAttribute("aria-valuetext"); }
  slider.addEventListener("input", render);
  slider.addEventListener("change", announce);
  options.forEach(b => b.addEventListener("click", () => { slider.value = b.dataset.delay; render(); announce(); }));
  render();
  $("th-controls").hidden = false;
}
