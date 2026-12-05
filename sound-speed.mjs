const el=document.querySelector('.ss-controls'), b=el.querySelector('button'), s=el.querySelector('.ss-status');
const endpoint=document.querySelector('[data-ss-end]');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let jobs=[], generation=0;
const rows=[...document.querySelectorAll('.ss-row')], labels={500:'500 m',1000:'1 km',2000:'2 km'};
let distance=1000;
const final=()=>labels[distance]+'に到着。速い順：40 °C、20 °C、0 °C、−20 °C。';
el.hidden=false;
function cancel(){generation++;for(const job of jobs)job.cancel();jobs=[];}
function setDistance(value){
 if(!Object.hasOwn(labels,value))return;
 cancel();distance=value;endpoint.textContent=labels[value];s.textContent='';
 for(const row of rows){
  const time=distance/Number(row.dataset.speed);
  row.dataset.time=time.toFixed(9);
  row.querySelector('.ss-time').textContent=time.toFixed(2)+' 秒';
 }
}
el.addEventListener('change',e=>{if(e.target.name==='distance'&&e.target.checked)setDistance(Number(e.target.value));});
b.addEventListener('click',e=>{
 if(jobs.some(a=>a.playState==='running'))return;
 e.earthNumberSsPlayed=true;
 if(reduce.matches || typeof Element.prototype.animate!=='function'){s.textContent=final();return;}
 s.textContent='同時に出発しました。';
 const id=++generation;
 jobs=rows.map(row=>row.querySelector('.ss-fill').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:Number(row.dataset.time)*1000,easing:'linear'}));
 Promise.allSettled(jobs.map(a=>a.finished)).then(()=>{if(generation===id)s.textContent=final();});
});
reduce.addEventListener?.('change',e=>{if(e.matches&&jobs.some(a=>a.playState==='running')){cancel();s.textContent=final();}});
