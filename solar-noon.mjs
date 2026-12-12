const WEST=128, EAST=142, REFERENCE=135, NOON=720;
const pad=n=>String(n).padStart(2,'0');
export function solarNoon(value){
 const n=Number(value);
 const degree=Number.isFinite(n)?Math.min(EAST,Math.max(WEST,Math.round(n))):REFERENCE;
 const minutes=NOON-4*(degree-REFERENCE);
 const shift=minutes-NOON;
 const difference=shift===0?'時計の12:00と同じ':`時計の12:00より${Math.abs(shift)}分${shift<0?'早い':'遅い'}`;
 const time=`${pad(Math.floor(minutes/60))}:${pad(minutes%60)}`;
 return {degree,time,minutes,shift,difference,x:42+(degree-WEST)*336/(EAST-WEST)};
}
export function wireSolarNoon(root){
 const select=key=>root.querySelector('#sn-'+key);
 const controls=select('controls'),range=select('east'),degree=select('degree'),time=select('time'),
       shift=select('difference'),mark=select('marker'),announce=select('announce');
 if(!controls||!range||!degree||!time||!shift||!mark||!announce)return;
 const buttons=Array.from(root.querySelectorAll('[data-east]'));
 function update(tell=false){
  const state=solarNoon(range.value);
  degree.textContent=`東経${state.degree}°`;
  time.textContent=state.time; time.setAttribute('datetime',state.time);
  shift.textContent=state.difference;
  mark.setAttribute('transform',`translate(${state.x} 0)`);
  range.setAttribute('aria-valuetext',`東経${state.degree}度`);
  for(const button of buttons)button.setAttribute('aria-pressed',String(Number(button.dataset.east)===state.degree));
  if(tell) announce.textContent=`東経${state.degree}度、模型で影が最短になるのは${state.time}。 ${state.difference}。`;
 }
 for(const button of buttons)button.addEventListener('click',()=>{range.value=button.dataset.east;update(true);});
 range.addEventListener('input',()=>update());range.addEventListener('change',()=>update(true));
 update();controls.hidden=false;
}
if(typeof document!=='undefined'){const root=document.querySelector('[data-solar-noon]');if(root)wireSolarNoon(root);}
