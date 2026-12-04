import {measure,svgGeometry} from './ice-model.mjs';
const s=document.querySelector('#melt'),out=document.querySelector('#melt-out'),status=document.querySelector('#comparison-status');
const radios=Array.from(document.querySelectorAll('input[name="medium"]'));
const num=(v)=>v<0.00001?'0.00':'+'+v.toFixed(2);
function draw(){
 const mode=radios.find(r=>r.checked).value;
 const r=measure(s.value,mode),pct=Math.round(r.percent);
 for(const side of ['float','land']){
  const g=svgGeometry(r,side);
  const find=(name)=>document.getElementById(side+'-'+name);
  find('read').textContent=num(side==='float'?r.floatingMm:r.landMm);
  find('water').setAttribute('y',g.waterY.toFixed(3));
  find('water').setAttribute('height',g.waterHeight.toFixed(3));
  find('level').setAttribute('y1',g.waterY.toFixed(3));
  find('level').setAttribute('y2',g.waterY.toFixed(3));
  find('ice').setAttribute('transform',`translate(${g.iceX} ${g.iceY.toFixed(3)}) scale(${g.iceScale.toFixed(4)})`);
  find('ice').setAttribute('visibility',pct===100?'hidden':'visible');
 }
 const full=measure(100,mode);
 out.textContent=pct+'%';
 s.setAttribute('aria-valuetext',pct+'パーセント、うく氷は'+num(r.floatingMm)+'ミリ、陸の氷は'+num(r.landMm)+'ミリ');
 document.querySelector('#liquid-note').textContent=mode==='fresh'?'浮いた氷は、とける前から水を押しのけています。':'この海水モデルでは、ういた氷もわずかに水面を上げます。';
 document.querySelector('#zoom').hidden=mode!=='salt';
 document.querySelector('#zoom-current').textContent=num(r.floatingMm);
 document.querySelector('#zoom-plot').value=r.floatingMm;
 document.querySelector('#zoom-caption').textContent=`全部とけた場合：浮く氷は約 ${full.floatingMm.toFixed(2)} mm、陸の氷は ${full.landMm.toFixed(2)} mm。`;
 return r;
}
function announce(){const r=draw();status.textContent=`${Math.round(r.percent)}%とけたとき、うく氷は${num(r.floatingMm)}ミリ、陸の氷は${num(r.landMm)}ミリ。`;}
s.disabled=false;for(const b of radios)b.disabled=false;
s.addEventListener('input',draw);s.addEventListener('change',announce);
for(const b of radios)b.addEventListener('change',announce);
draw();document.body.dataset.ready='true';
