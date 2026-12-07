export const TOTAL_W=47e12, AREA_M2=510064472e6;
const sizes=new Set([1,10,100]);
export function heatAt(side){return sizes.has(side)?TOTAL_W/AREA_M2*side**2:null}
const d=globalThis.document,el=(id)=>d?.querySelector('#eh-'+id), controls=el('controls');
const format=new Intl.NumberFormat('ja-JP');
function amount(w){return w<1?Math.round(w*1000)+' mW':Number(w.toPrecision(2))+' W'}
if(controls){
 function select(side){const w=heatAt(side);if(w===null)return;const area=format.format(side**2)+' m²';const value='約'+amount(w);
  el('sheet').dataset.scale=String(side);el('dim').textContent=side+' m';el('value').textContent=value;el('area').textContent=area;
  el('status').textContent=area+'から流れる熱は、'+value+'。';
  el('caption').textContent=side===100?'太い目盛りは10 mごと。枠を広げる代わりに縮尺を切り替えて表示します。':'1マスは1 m²。枠を広げる代わりに縮尺を切り替えて表示します。';
  for(const b of controls.querySelectorAll('button'))b.setAttribute('aria-pressed',String(Number(b.dataset.side)===side));
 }
 for(const b of controls.querySelectorAll('button'))b.addEventListener('click',()=>select(Number(b.dataset.side)));
 select(1);controls.hidden=false;
}
