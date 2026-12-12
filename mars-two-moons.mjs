export const periods=Object.freeze({phobos:.31891*24,deimos:1.26244*24,mars:24.6229});
export function model(hours,surface=false){
 const rotation=hours/periods.mars;
 return Object.fromEntries(['phobos','deimos','mars'].map(k=>{
   const turns=hours/periods[k];
   const offset=(turns-(surface?rotation:0))*2*Math.PI;
   return [k,{turns,x:300+({phobos:86,deimos:215,mars:31})[k]*-Math.sin(offset),y:250-({phobos:86,deimos:215,mars:31})[k]*Math.cos(offset)}];
 }));
}
const root=globalThis.document?.querySelector('[data-two-moons]');
if(root){
 const panel=root.querySelector('fieldset');
 const show=()=>{
  const key=panel.querySelector('[name=moon-time]:checked').value;
  const surface=panel.querySelector('[name=moon-view]:checked').value==='surface';
  const h=key==='start'?0:periods[key];
  const pos=model(h,surface);
  for(const k of ['phobos','deimos','mars']){
   const cell=root.querySelector('#tm-'+k);
   cell.setAttribute('transform',`translate(${pos[k].x.toFixed(4)} ${pos[k].y.toFixed(4)})`);
  }
  root.querySelector('#tm-result').textContent=`${h.toFixed(2)}時間：フォボス ${pos.phobos.turns.toFixed(2)}周、ダイモス ${pos.deimos.turns.toFixed(2)}周（遠くの星を基準）。`;
  root.querySelector('#tm-frame').textContent=surface?'火星の地面と一緒に回すと、二つの月は反対向きへ。空を見上げた図ではなく、北の上空から見たまま地面を固定した図です。':'遠くの星を基準にすると、二つとも北の上空から見て反時計回りに進みます。';
 };
 panel.addEventListener('change',show);
 globalThis.addEventListener('pageshow',show);
 panel.hidden=false;
 show();
}
