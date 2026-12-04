import {cells,portions} from './air-composition-model.mjs?v=air57';
const colours=['#0033AD','#4588BE','#C28132','#53C5BB','#7E8BA2'], ns='http://www.w3.org/2000/svg';
const control=document.querySelector('#air-controls'), target=document.querySelector('#air-shapes');
const buttons=[...control.querySelectorAll('[data-air-choice]')];
let current=0;
control.addEventListener('click',e=>{
 const button=e.target.closest('[data-air-choice]');
 if(!button)return; const i=Number(button.dataset.airChoice), parts=portions(i);if(!parts||i===current)return;
 current=i;e.earthNumberAirChanged=true;
 const format=(n,k)=>n===0||k===3?String(n):n.toFixed(i===0?3:2);
 const list=cells(i).map(([m,k,start,width])=>{
  const rect=document.createElementNS(ns,'rect');
  rect.setAttribute('x',(m%10)*24+21*start);rect.setAttribute('y',Math.floor(m/10)*24);
  rect.setAttribute('width',21*width);rect.setAttribute('height',21);rect.setAttribute('fill',colours[k]);return rect;
 });
 target.replaceChildren(...list);
 parts.slice(0,4).forEach((n,k)=>document.querySelector('[data-air-reading="'+k+'"]').textContent=format(n,k));
 buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
 const status='水蒸気 '+i+'%、窒素 '+format(parts[0],0)+'%、酸素 '+format(parts[1],1)+'%、アルゴン '+format(parts[2],2)+'%。';
 document.querySelector('#air-status').textContent=status;
 document.querySelector('#air-svg-title').textContent=status+'空気全体を100マスに分けた図。';
});
control.hidden=false;
