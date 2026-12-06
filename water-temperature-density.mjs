export const PEAK_C=3.983035;
export const ICE_DENSITY=916.72;
export const ICE_ML=1e6/ICE_DENSITY;
export const BASE_ML=1e6/999.974950;
export const SETTINGS=Object.freeze([0,PEAK_C,20,40]);
export function waterDensity(t){
 if(typeof t!=='number'||!Number.isFinite(t)||t<0||t>40)throw new RangeError('Water temperature outside 0–40 °C');
 return 999.974950*(1-(((t-PEAK_C)**2)*(t+301.797))/(522528.9*(t+69.34881)));
}
export function liquidModel(t){
 const density=waterDensity(t),ml=1e6/density;
 return {density,ml,extra:ml-BASE_ML};
}
if(typeof document!=='undefined'){
 const controls=document.querySelector('[data-density-controls]');
 if(controls){
  const buttons=[...controls.querySelectorAll('button')], masses=document.querySelector('[data-liquid-ml]'),
  dif=document.querySelector('[data-zoom-delta]'), bar=document.querySelector('.density92-liquid'),
  point=document.querySelector('.density92-dot'), temp=document.querySelector('[data-temp]'),
  status=document.querySelector('[data-density-status]');
  const f=new Intl.NumberFormat('ja-JP',{minimumFractionDigits:2,maximumFractionDigits:2});
  function draw(n,announce){
   const t=SETTINGS[n], result=liquidModel(t); const name=n===1?'約4 ℃':t+' ℃';
   temp.textContent=name;masses.textContent=f.format(result.ml);dif.textContent=f.format(result.extra);
   bar.style.width=(result.ml/12)+'%';
   point.setAttribute('cx',String(17+t*6.5));
   point.setAttribute('cy',String(86-result.extra*8.5));
   for(const b of buttons)b.setAttribute('aria-pressed',String(Number(b.dataset.choice)===n));
   if(announce)status.textContent=name+'の水1 kgは約'+f.format(result.ml)+' mL。約4 ℃との差は'+f.format(result.extra)+' mL。';
  }
  controls.addEventListener('click',e=>{ const b=e.target.closest('button[data-choice]'); const n=Number(b?.dataset.choice);if(Number.isInteger(n)&&n>=0&&n<SETTINGS.length)draw(n,true); });
  controls.hidden=false;draw(0,false);
 }
}
