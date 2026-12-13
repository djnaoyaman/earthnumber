const SPEED=Object.freeze({earth:343,high:250,low:240});
export function arrivals(m){
 const times=Object.fromEntries(Object.entries(SPEED).map(([name,v])=>[name,m/v*1000]));
 return {...times,gap:times.low-times.high};
}
const card=globalThis.document?.querySelector('[data-mars-sound]');
if(card){
 const input=card.querySelector('#ms-distance'), btns=[...card.querySelectorAll('[data-m]')];
 const txt=(key,v)=>card.querySelectorAll(key).forEach(el=>el.textContent=v);
 function draw(notify=false){
  const m=Number(input.value), a=arrivals(m), f=v=>v.toFixed(1);
  txt('[data-distance]',m);
  for(const key of Object.keys(SPEED)){
   txt('[data-time="'+key+'"]',f(a[key]));
   card.querySelector('[data-marker="'+key+'"]').style.setProperty('--at',a[key]/1250*100+'%');
  }
  txt('[data-gap]',f(a.gap));
  card.querySelector('[data-gap-marker]').style.setProperty('--at',a.gap/50*100+'%');
  input.setAttribute('aria-valuetext',m+'メートル');
  for(const b of btns)b.setAttribute('aria-pressed',String(Number(b.dataset.m)===m));
  if(notify)txt('#ms-status',m+'メートル。高い音は低い音より'+f(a.gap)+'ミリ秒先に到着。');
 }
 input.addEventListener('input',()=>draw(true));
 for(const b of btns)b.addEventListener('click',()=>{input.value=b.dataset.m;draw(true);});
 draw();
 card.querySelector('.ms-controls').hidden=false;
}
