export const siderealHours = 23.9345;
export const angle = (latitude, hours) => 360 * hours / siderealHours * Math.sin(latitude * Math.PI / 180);
const names = new Map([[90,"北極"], [49,"パリ（北緯49°）"], [0,"赤道"], [-90,"南極"]]);
export const direction = (degrees) => Math.abs(degrees) < 0.05 ? "ずれなし" : degrees > 0 ? "時計回り" : "反時計回り";
export function arc(degrees) {
  if (Math.abs(degrees) < 0.05) return "";
  const sweep = Number(degrees > 0);
  if (Math.abs(degrees) >= 360) return `M160 39 A121 121 0 0 ${sweep} 160 281 A121 121 0 0 ${sweep} 160 39`;
  const rad = degrees * Math.PI / 180;
  return `M160 39 A121 121 0 ${Number(Math.abs(degrees)>180)} ${sweep} ${160+121*Math.sin(rad)} ${160-121*Math.cos(rad)}`;
}
if (typeof document !== "undefined") {
 const by = (id) => document.getElementById(id);
 const controls = by("f-controls");
 const time = by("f-time");
 const update = (announce = true) => {
  const lat = Number(controls.querySelector("input[name=latitude]:checked").value);
  const h = Number(time.value);
  const degrees = angle(lat, h);
  const value = Math.abs(degrees).toFixed(1) + "°";
  const label = names.get(lat), text = `${h}時間後・${direction(degrees)}`;
  by("f-place").textContent = label;
  by("f-value").textContent = value;
  by("f-description").textContent = text;
  by("f-hours").textContent = h + "時間";
  by("f-svg-desc").textContent = `${label}。${text}。${value}。`;
  by("f-track").setAttribute("transform", `rotate(${degrees} 160 160)`);
  by("f-arc").setAttribute("d", arc(degrees));
  time.setAttribute("aria-valuetext", `${h}時間、${value}、${direction(degrees)}`);
  if (announce) by("f-status").textContent = `${label}。${text}。${value}。`;
 };
 controls.addEventListener("change",()=>update());
 time.addEventListener("input",()=>update(false));
 update(false);
 controls.hidden = false;
}
