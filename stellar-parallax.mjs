export function angles(parsecs) {
  if (!Number.isFinite(parsecs) || parsecs <= 0) throw new RangeError("Positive finite distance required");
  return {parallax: 1 / parsecs, spread: 2 / parsecs};
}
if (typeof document !== "undefined") {
 const by = id => document.getElementById(id);
 const controls = by("p-controls");
 const slider = by("p-slider");
 const buttons = [...controls.querySelectorAll("button[data-pc]")];
 function update(announce = true) {
   const pc = Number(slider.value), {parallax,spread} = angles(pc);
   const magnitude = 120 * parallax;
   const from = 180 + magnitude, to = 180 - magnitude;
   const p = parallax.toFixed(2), s = spread.toFixed(2);
   by("p-first").setAttribute("transform",`translate(${from} 121)`);
   by("p-second").setAttribute("transform",`translate(${to} 131)`);
   by("p-span").setAttribute("d",`M${to} 126H${from}`);
   by("p-distance").textContent = `星まで ${pc} pc`;
   by("p-read").textContent = `${pc} pc`;
   by("p-angle").textContent = s;
   by("p-half").textContent = p;
   const spoken = `${pc}パーセク、半年の最大差${s}秒角、年周視差${p}秒角`;
   slider.setAttribute("aria-valuetext",spoken);
   by("p-svg-desc").textContent = spoken + "。表示は拡大。";
   buttons.forEach(b => b.setAttribute("aria-pressed",String(Number(b.dataset.pc)===pc)));
   if (announce) by("p-status").textContent = spoken;
 }
 buttons.forEach(b=>b.addEventListener("click",()=>{slider.value=b.dataset.pc;update();}));
 slider.addEventListener("input",()=>update(false));
 update(false);
 controls.hidden = false;
}
