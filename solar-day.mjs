const radians = d => d*Math.PI/180;
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
export const solarConstant=.082; // MJ per m² per minute, at a fixed mean orbital distance
export function daily(lat,declination){
  if(!Number.isFinite(lat)||Math.abs(lat)>80)throw new RangeError("Latitude outside demonstration range");
  const phi=radians(lat),delta=radians(declination);
  const A=Math.sin(phi)*Math.sin(delta),B=Math.cos(phi)*Math.cos(delta);
  const half=Math.acos(clamp(-A/B,-1,1));
  return {hours:24*Math.max(0,half)/Math.PI, energy:1440/Math.PI*solarConstant*Math.max(0,half*A+B*Math.sin(half)),flux:h=>Math.max(0,A+B*Math.cos((h-12)*Math.PI/12))};
}
const root=typeof document==='undefined'?null:document.querySelector('[data-solarday]');
if(root){
 const controls=root.querySelector('.sd-controls');
 const latInput=controls.querySelector('input[type=range]');
 const format=n=>n.toFixed(1);
 const blockKeys=[['june',23.4],['equinox',0],['dec',-23.4]];
 const selected=()=>Number(controls.querySelector('[name=hemisphere]:checked').value)*Number(latInput.value);
 function apply(){
  const lat=selected(),l=lat===0?'赤道（0°）':(lat>0?'北緯':'南緯')+Math.abs(lat)+'°';
  root.querySelector('[data-lat]').textContent=l;
  controls.querySelector('output').textContent=Math.abs(lat)+'°';
  root.querySelector('[data-lat-status]').textContent=l+'の比較';
  const rows=[];
  for(const [key,declination] of blockKeys){
   const value=daily(lat,declination);
   const node=root.querySelector('[data-season="'+key+'"]');
   node.querySelector('[data-mj]').textContent=format(value.energy);
   node.querySelector('[data-hours]').textContent=format(value.hours);
   const f=Array.from({length:97},(_,i)=>[36+5*i,165-132*value.flux(i/4)]);
   const d='M'+f.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L');
   root.querySelector('[data-trace="'+key+'"]').setAttribute('d',d);
   rows.push(node.querySelector('h3').textContent+' '+format(value.energy));
  }
  root.querySelector('[data-sol-summary]').textContent=l+'、'+rows.join('、')+'メガジュール毎平方メートル。';
 }
 controls.querySelectorAll('input').forEach(el=>el.addEventListener('input',apply));
 controls.querySelectorAll('[data-lat-preset]').forEach(el=>el.addEventListener('click',()=>{latInput.value=el.dataset.latPreset;apply()}));
 controls.hidden=false;apply();
}
