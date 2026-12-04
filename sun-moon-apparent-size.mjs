import {SUN,MOON,state,equalMoonDistance} from './apparent-size-model.mjs?v=angle43';
const root=document.getElementById('sun-moon-apparent-size');
const el=id=>document.getElementById(id);
const sun=el('sun-distance'),moon=el('moon-distance'),scene=el('sight'),reading=el('angle-reading');
const fmt=n=>Math.round(n).toLocaleString('ja-JP');
const num=n=>n.toFixed(2);
function render(){
  const sd=+sun.value,md=+moon.value,s=state(sd,md);
  el('sun-angle').textContent=num(s.sun);el('moon-angle').textContent=num(s.moon);
  el('sun-distance-text').textContent=fmt(sd)+' km';el('moon-distance-text').textContent=fmt(md)+' km';
  sun.setAttribute('aria-valuetext',fmt(sd)+'キロメートル');moon.setAttribute('aria-valuetext',fmt(md)+'キロメートル');
  for(const id of ['sun-outline','sun-disk'])el(id).setAttribute('r',s.sunR.toFixed(6));
  for(const id of ['moon-outline','moon-disk','moon-clip-boundary'])el(id).setAttribute('r',s.moonR.toFixed(6));
  el('moon-texture').setAttribute('transform','translate(170 151) scale('+(s.moonR/116).toFixed(6)+') translate(-170 -151)');
  const equal=num(s.sun)===num(s.moon)||Math.abs(s.delta)<0.0001;
  const bigger=equal?'ほぼ同じ大きさ':s.delta>0?'太陽のほうが大きい':'月のほうが大きい';
  el('angle-delta').textContent=equal?'0.00':num(Math.abs(s.delta));
  el('angle-which').textContent=bigger;
  scene.dataset.larger=equal?'equal':s.delta>0?'sun':'moon';
  const line='太陽 '+num(s.sun)+'分角、月 '+num(s.moon)+'分角。'+bigger+'。';
  reading.textContent=line;
  el('sight-desc').textContent=line+' 2つの円は同じ縮尺です。';
}
for(const e of [sun,moon]){
  e.addEventListener('input',render);
  e.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','PageUp','PageDown'].includes(event.key))return;
    const direction=['ArrowLeft','ArrowDown','PageDown'].includes(event.key)?-1:1;
    const step=(e===moon?1000:250000)*(event.shiftKey||event.key.startsWith('Page')?5:1);
    event.preventDefault();
    e.value=Math.min(+e.max,Math.max(+e.min,+e.value+direction*step));render();
  });
}
el('angle-reset').addEventListener('click',()=>{sun.value=SUN.ref;moon.value=MOON.ref;render();});
el('angle-equal').addEventListener('click',()=>{moon.value=Math.round(equalMoonDistance(+sun.value));render();});
el('angle-near').addEventListener('click',()=>{moon.value=MOON.min;render();});
render();document.getElementById('angle-controls').hidden=false;
