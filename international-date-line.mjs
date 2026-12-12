const base = Date.UTC(2026,5,1,20);
const msPerHour = 3600000;
const weekdays = "日月火水木金土";
export function localReading(offset, reference = base) {
 if (offset!==12 && offset!==-12) throw new RangeError("model offsets are ±12 hours");
 const d = new Date(reference + offset*msPerHour);
 if (!Number.isFinite(+d)) throw new RangeError("invalid reference");
 const pad = n => String(n).padStart(2,"0");
 return {day: d.getUTCFullYear()+"-"+pad(d.getUTCMonth()+1)+"-"+pad(d.getUTCDate()),
  date: (d.getUTCMonth()+1)+"月"+d.getUTCDate()+"日（"+weekdays[d.getUTCDay()]+"）",
  clock: pad(d.getUTCHours())+":"+pad(d.getUTCMinutes())};
}
export function crossing(direction) {
 if (direction!=="east" && direction!=="west") throw new RangeError("use east or west");
 const east = direction==="east";
 return {before:localReading(east?12:-12), after:localReading(east?-12:12), change:east?-1:1};
}
const app = typeof document==="undefined" ? null : document.querySelector("[data-dateline]");
if (app) {
 const group=app.querySelector("[data-dl-controls]"), buttons=[...group.querySelectorAll("button")];
 const get=attr=>app.querySelector("[data-dl-"+attr+"]");
 function show(direction,announce) {
  const r=crossing(direction), east=r.change<0;
  app.dataset.direction=direction;
  buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.go===direction)));
  get("side-west").textContent=east?"出発側":"到着側";
  get("side-east").textContent=east?"到着側":"出発側";
  get("arrow-east").hidden=!east; get("arrow-west").hidden=east;
  get("result").textContent=east?"暦を1日戻す":"暦を1日進める";
  get("from").textContent=r.before.date;
  get("to").textContent=r.after.date;
  if (announce) get("announce").textContent=(east?"東へ。":"西へ。")+r.before.date+"から"+r.after.date+"。"+get("result").textContent;
 }
 buttons.forEach(b=>b.addEventListener("click",()=>show(b.dataset.go,true)));
 show("east",false);
 group.hidden=false;
}
