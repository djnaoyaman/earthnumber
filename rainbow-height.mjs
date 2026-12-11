const red=42, deg=Math.PI/180, scale=2.35, horizon=120;
const colors=['#ce4548','#d76c22','#ad7917','#31835c','#2c75a9','#735199'];
export function angles(h){return {anti:-h,top:red-h};}
// Altitude/azimuth plot on the celestial sphere. theta=0 moves toward zenith.
export function ray(h,r,theta){
 const phi=-h*deg,a=r*deg,t=theta*deg;
 const alt=Math.asin(Math.sin(phi)*Math.cos(a)+Math.cos(phi)*Math.sin(a)*Math.cos(t));
 const az=Math.atan2(Math.sin(t)*Math.sin(a)*Math.cos(phi),Math.cos(a)-Math.sin(phi)*Math.sin(alt));
 return [az/deg,alt/deg];
}
export function band(h,r){
 let d='';
 if(h>=r)return d;
 for(let t=-95;t<=95;t+=.5){
  const [az,alt]=ray(h,r,t);
  const x=216+az*2.95,y=horizon-alt*scale;
  d+=(d?'L':'M')+x.toFixed(2)+' '+y.toFixed(2);
 }
 return d;
}
export function response(h){
 return h<42?'主虹の赤い帯が、水平線の上に出ます。':
        h===42?'赤い帯の一番上が、水平線に届く高さです。':
          'この高さでは、主虹は水平線の上に出ません。';
}
export function mount(d){
 const el=s=>d.getElementById(s), sliders=el('rb-sun'), paths=[...d.querySelectorAll('[data-rb-band]')], presets=[...d.querySelectorAll('[data-rb-sun]')];
 if(!sliders)return;
 const show=()=>{
  const h=Number(sliders.value), {anti,top}=angles(h);
  const fmt=v=>v<0?'−'+Math.abs(v):String(v);
  el('rb-sun-value').textContent=h+'°';
  el('rb-top').textContent=fmt(top)+'°';
  el('rb-anti').textContent=fmt(anti)+'°';
  el('rb-status').textContent=response(h);
  sliders.setAttribute('aria-valuetext',h+'度');
  presets.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.rbSun)===h)));
  paths.forEach((p,i)=>p.setAttribute('d',band(h,Number(p.dataset.rbBand))));
  el('rb-center').setAttribute('transform','translate(0 '+(-anti*scale).toFixed(2)+')');
  el('rb-marker').setAttribute('cy',(horizon-top*scale).toFixed(2));
  el('rb-marker').setAttribute('visibility',h>42?'hidden':'visible');
  el('rb-desc').textContent='背後の太陽は'+h+'度。影が指す方向は'+fmt(anti)+'度、主虹の外側の赤い帯の頂点は'+fmt(top)+'度。'+response(h);
 };
 sliders.addEventListener('input',show);
 presets.forEach(b=>b.addEventListener('click',()=>{sliders.value=b.dataset.rbSun;show()}));
 show();el('rb-controls').hidden=false;
}
if(typeof document!=='undefined')mount(document);
