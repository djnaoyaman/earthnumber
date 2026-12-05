const el=document.querySelector('.ss-controls'), b=el.querySelector('button'), s=el.querySelector('.ss-status');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let jobs=[];
const rows=[...document.querySelectorAll('.ss-row')];
const final='1 kmを通過。速い順：40 °C、20 °C、0 °C、−20 °C。';
el.hidden=false;
b.addEventListener('click',e=>{
 if(jobs.some(a=>a.playState==='running'))return;
 e.earthNumberSsPlayed=true;
 if(reduce.matches || typeof Element.prototype.animate!=='function'){s.textContent=final;return;}
 s.textContent='同時に出発しました。';
 jobs=rows.map(row=>row.querySelector('.ss-fill').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:Number(row.dataset.time)*1000,easing:'linear'}));
 Promise.allSettled(jobs.map(a=>a.finished)).then(()=>s.textContent=final);
});
reduce.addEventListener?.('change',e=>{if(e.matches)for(const job of jobs)job.cancel();});
