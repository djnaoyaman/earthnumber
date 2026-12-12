export const days=Object.freeze({start:0,earth:365.256,mars:686.980});
export const solHours=24.6597;
export const percent=(elapsed,period)=>100*Math.min(1,elapsed/period);
const root=globalThis.document?.querySelector('[data-mars-year]');
if(root){
 const controls=root.querySelector('fieldset');
 const render=({value:key,checked})=>{
  if(!checked||!Object.hasOwn(days,key))return;
  const n=days[key];
  root.querySelector('#my-time strong').textContent=n.toFixed(3);
  for(const p of ['earth','mars']){
   const v=percent(n,days[p]);
   root.querySelector('#my-'+p).setAttribute('width',String(v*10));
   root.querySelector('#my-'+p+'-note').textContent=v===100?'1周完了':v===0?'0％':'約'+v.toFixed(1)+'％';
  }
  root.querySelector('#my-result').textContent={
   start:'地球も火星も、1周目を出発しました。',
   earth:'地球が1周したとき、火星の1年は約53.2％が過ぎ、残りは約322地球日です。',
   mars:'火星が1周しました。地球は2周目に入り、出発から地球の約1.88年が過ぎました。'
  }[key];
 };
 controls.addEventListener('change',e=>render(e.target));
 globalThis.addEventListener('pageshow',()=>render(controls.querySelector('input:checked')));
 controls.hidden=false;
}
