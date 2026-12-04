import {noonProjection,beamGeometry} from './irradiance-model.mjs';
const $=id=>document.getElementById(id), slider=$('latitude');
const seasons=[['summer',23.44,'6月ごろ'],['winter',-23.44,'12月ごろ']];
const presets=[...document.querySelectorAll('[data-lat]')], tilts=[...document.querySelectorAll('[data-tilt]')];
let tilted=true;
const placeName=n=>n===0?'赤道':(n>0?'北緯':'南緯')+' '+Math.abs(n).toFixed(2)+'°';
const fmt=n=>n>=1000?n.toLocaleString('ja-JP',{maximumFractionDigits:0}):n.toFixed(2);
function setPanel(id,p,label){
 const el=$(id),g=beamGeometry(p),unlit=p.fraction===0;
 const percent=p.relativePerSquareMetre.toFixed(1);
 const area=unlit?'—':fmt(p.oneSquareMetreBeamFootprint);
 el.querySelector('.percent').textContent=percent;
 el.querySelector('.area').textContent=area;
 el.querySelector('.altitude').textContent=unlit?(p.altitude===0?'太陽は地平線上':'太陽は地平線の下'):'正午の太陽の高さ '+p.altitude.toFixed(2)+'°';
 el.querySelector('.plot-note').textContent=unlit?'水平な地面に直射なし':!g?'光が広がる範囲は図の外まで続きます':'床に当たる広さ：'+area+' m²';
 el.querySelector('.beam').classList.toggle('absent',!g);
 el.querySelector('.foot').classList.toggle('absent',!g);
 if(g){
  const points=g.points.map(x=>x.map(v=>v.toFixed(4)).join(',')).join(' ');
  el.querySelector('.beam').setAttribute('points',points);
  el.querySelector('.foot').setAttribute('x1',g.start.toFixed(4));
  el.querySelector('.foot').setAttribute('x2',g.end.toFixed(4));
 } else {el.querySelector('.beam').removeAttribute('points');}
 el.querySelector('svg').setAttribute('aria-label',unlit?label+'：水平面に直射なし':label+'：直射する面積は '+area+' 平方メートル、真上を100%とした強さ '+percent+'%');
 return percent;
}
function update(){
 const lat=Number(slider.value);
 const place=placeName(lat);
 $('place').textContent=place;
 $('lat-reading').textContent=place;
 slider.setAttribute('aria-valuetext',place);
 const values=seasons.map(([id,d,label])=>setPanel(id,noonProjection(lat,tilted?d:0),label));
 for(const b of presets)b.setAttribute('aria-pressed',String(Number(b.dataset.lat)===lat));
 for(const b of tilts)b.setAttribute('aria-pressed',String((b.dataset.tilt==='yes')===tilted));
 $('read-change').textContent=place+'、地軸の傾き'+(tilted?'23.44度':'なし')+'。真上からの光を100%として、6月 '+values[0]+'%、12月 '+values[1]+'%。';
}
for(const b of presets)b.addEventListener('click',()=>{slider.value=b.dataset.lat;update()});
for(const b of tilts)b.addEventListener('click',()=>{tilted=b.dataset.tilt==='yes';update()});
slider.addEventListener('input',update);
slider.addEventListener('keydown',e=>{
 const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];
 if(d===undefined)return; e.preventDefault();
 slider.value=Math.max(-90,Math.min(90,+slider.value+d));update();
});
update();$('irradiance-controls').hidden=false;
