export const absorbedSun=240;
export const stefanBoltzmann=5.670374419e-8;
// One uniform, shortwave-transparent and longwave-gray layer; a black surface.
export function balance(e){
 if(!Number.isFinite(e)||e<0||e>1)throw new RangeError('Atmospheric absorption fraction must be between 0 and 1.');
 const surfaceIR=absorbedSun/(1-e/2);
 const skyIR=surfaceIR*e/2;
 const directIR=surfaceIR*(1-e);
 const t=(surfaceIR/stefanBoltzmann)**.25;
 return Object.freeze({e,surfaceIR,skyIR,directIR,t,c:t-273.15});
}
const app=typeof document==='undefined'?null:document.querySelector('[data-greenhouse]');
if(app){
 const form=app.querySelector('form'),slider=form.querySelector('input'),tiles=app.querySelectorAll('[data-key]');
 const set=k=>{
  const e=Number(k)/100,b=balance(e),fmt=v=>Math.abs(v)<.05?'0':v.toFixed(1).replace(/\.0$/,'');
  const dict={strength:k+'%',c:(b.c<0?'−':'+')+Math.abs(b.c).toFixed(1),t:b.t.toFixed(1),direct:fmt(b.directIR),sky:fmt(b.skyIR),ground:fmt(b.surfaceIR),back:fmt(b.skyIR)};
  tiles.forEach(x=>{x.textContent=dict[x.dataset.key]});
  app.style.setProperty('--direct',100*b.directIR/absorbedSun+'%');
  app.style.setProperty('--sky',100*b.skyIR/absorbedSun+'%');
  app.dataset.off=String(b.e===0);
  slider.setAttribute('aria-valuetext',k+'パーセント');
  form.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x.value===String(k))));
 };
 form.hidden=false;slider.addEventListener('input',()=>set(slider.value));
 for(const btn of form.querySelectorAll('button'))btn.addEventListener('click',()=>{slider.value=btn.value;set(slider.value);slider.focus()});
 set(slider.value);
}
