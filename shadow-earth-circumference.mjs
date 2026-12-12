export function estimate(angle, distance=800) {
  if (!Number.isFinite(angle) || angle<0 || angle>30 || !Number.isFinite(distance) || distance<=0) throw new RangeError("model input");
  return {shadow:100*Math.tan(angle*Math.PI/180), turns:angle ? 360/angle : null, circumference:angle ? distance*360/angle : null};
}
const $=(s)=>document.querySelector(s);
const page=typeof document==="undefined" ? null : $("[data-shadow-model]");
if (page) {
  const buttons=[...page.querySelectorAll("[data-angle]")];
  const n=(v,f=0)=>v.toLocaleString("ja-JP",{minimumFractionDigits:f,maximumFractionDigits:f});
  const stamp=(selector,values)=>{for(const [k,v] of Object.entries(values)) $(selector).setAttribute(k,v);};
  function render(angle,announce) {
    const m=estimate(angle), r=angle*Math.PI/180, c=Math.cos(r), s=Math.sin(r);
    const x=120+99*s,y=152-99*c, px=120+130*s,py=152-130*c;
    stamp("#s-dot",{cx:x,cy:y});stamp("#s-stem",{x1:x,y1:y,x2:px,y2:py});
    stamp("#s-radial",{x1:x,y1:y});stamp("#s-light",{x1:px,x2:px,y2:py});
    stamp("#s-arc",{d:angle ? `M120 53 A99 99 0 0 1 ${x} ${y}` : ""});
    const sx=60+m.shadow*1.12;
    stamp("#s-shadow",{x2:sx,opacity:angle?1:0});stamp("#s-inset-light",{x2:sx});
    $("#s-angle").textContent=n(angle,1)+"°";
    $("#s-length").textContent=n(m.shadow,1)+" cm";
    $("#s-total").textContent=m.circumference===null?"この条件では求められない":"約 "+n(m.circumference)+" km";
    $("#s-formula").textContent=m.turns===null?"角度差が0°なら、何倍にすれば一周になるかが分かりません。":"360° ÷ "+n(angle,1)+"° ＝ "+n(m.turns)+"。800 km × "+n(m.turns)+" ＝ "+n(m.circumference)+" km";
    buttons.forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.angle)===angle)));
    if(announce) $("#s-announce").textContent=`角度差 ${n(angle,1)}度、Bの影 ${n(m.shadow,1)}センチ。地球一周、${$("#s-total").textContent}。`;
  }
  buttons.forEach(btn=>btn.addEventListener("click",()=>render(Number(btn.dataset.angle),true)));
  render(7.2,false);$("#s-controls").hidden=false;
}
