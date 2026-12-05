const controls=document.querySelector('.rs-controls');
const btn=controls.querySelector('button'), status=controls.querySelector('[role=status]');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let animations=[];
controls.hidden=false;
btn.addEventListener('click', e=>{
  if (animations.some(a=>a.playState==='running')) return;
  e.earthNumberRsPlayed=true;
  if (reduced.matches || typeof Element.prototype.animate!=='function'){
    status.textContent='1秒の距離：4.03 m、6.49 m、8.83 m、9.09 m。';
    return;
  }
  status.textContent='1秒の落下を再生中。';
  const runners=[...document.querySelectorAll('.rs-runner')];
  animations=runners.map(r=>r.animate([{transform:'translateY(0px)',opacity:1},{transform:'translateY('+r.parentElement.style.getPropertyValue('--distance')+')',opacity:1}],{duration:1000,easing:'linear'}));
  Promise.allSettled(animations.map(a=>a.finished)).then(()=>{status.textContent='1秒後：4.03 m、6.49 m、8.83 m、9.09 m。';});
});
reduced.addEventListener?.('change', e=>{if(e.matches)for(const a of animations)a.cancel();});
