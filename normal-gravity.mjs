import {gravity,fixedScaleGrams} from './normal-gravity-model.mjs?v=gravity52';
const $=id=>document.getElementById(id), controls=$('gravity-controls');
const state={lat:0,alt:0}, names={0:'赤道',45:'北緯45°',90:'北極'};
function show(){
 const {lat,alt}=state, g=gravity(lat,alt), angle=lat*Math.PI/180;
 const point=[158+96*Math.cos(angle),149-96*Math.sin(angle)], unit=[Math.cos(angle),-Math.sin(angle)];
 const radius=96+24*alt/3000, raised=[158+radius*unit[0],149+radius*unit[1]];
 const perc=Math.max(0,Math.min(100,(g-9.76)/.08*100));
 const ball=$('gravity-dot'),line=$('gravity-height-line'),base=$('gravity-base-dot');
 for(const [i,axis] of ['x','y'].entries()){
  ball.setAttribute('c'+axis,raised[i]);base.setAttribute('c'+axis,point[i]);
  line.setAttribute(axis+'1',point[i]);line.setAttribute(axis+'2',raised[i]);
 }
 $('gravity-newtons').textContent=g.toFixed(5);
 $('gravity-grams').textContent=fixedScaleGrams(g).toFixed(1)+' g';
 $('gravity-label').textContent=names[lat]+'・'+alt.toLocaleString('ja-JP')+' m';
 $('gravity-meter').style.setProperty('--needle',perc+'%');
 $('gravity-svg-title').textContent=names[lat]+'、楕円体から'+alt+'メートルの地点。高さ方向は模式的に拡大。';
 for(const b of controls.querySelectorAll('button'))b.setAttribute('aria-pressed',String(Number(b.dataset.value)===state[b.dataset.dimension]));
}
controls.addEventListener('click',e=>{
 const b=e.target.closest('button[data-dimension]');if(!b)return;
 const k=b.dataset.dimension, v=Number(b.dataset.value);
 if((k==='lat'?![0,45,90].includes(v):k==='alt'?![0,1000,3000].includes(v):true)||state[k]===v)return;
 state[k]=v;show();e.earthNumberGravityChanged=true;
 $('gravity-status').textContent=$('gravity-label').textContent+'、'+$('gravity-newtons').textContent+' ニュートン。';
});
show();controls.hidden=false;
