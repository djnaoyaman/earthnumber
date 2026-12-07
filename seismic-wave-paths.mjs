const read = id => document.getElementById(id);
const states = JSON.parse(read('sw-data').textContent);
const buttons = [...document.querySelectorAll('[data-station]')];
const byWave = {P: [read('sw-p'), read('sw-p-dot')], S:[read('sw-s'), read('sw-s-dot')]};
const fmt = seconds => {const n=Math.round(seconds); return `${Math.floor(n/60)}分${String(n%60).padStart(2,'0')}秒`;};
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let current=40, phase='idle', start=0, elapsed=0, frame=0;
const toggle=(element,show)=>element.style.display=show?'':'none';
function point(xy,coords){xy.setAttribute('cx',coords[0]);xy.setAttribute('cy',coords[1]);}
function plot(t){
 const waves = states[current].waves;
 for (const [name,[line,dot]] of Object.entries(byWave)){
  const pts=waves[name]?.points;
  toggle(dot,!!pts);
  if(!pts)continue;
  let i=pts.findIndex(p=>p[2]>t);
  let pos=i<0?pts.at(-1):pts[0];
  if(i>0){
   const a=pts[i-1],b=pts[i],f=(t-a[2])/(b[2]-a[2]||1);
   pos=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
  }
  point(dot,pos);
 }
}
function finish(){
 phase='done';plot(elapsed);read('sw-play').textContent='もう一度再生';
 read('sw-status').textContent='再生終了。'+states[current].summary;
}
function tick(now){
 if(phase!=='running')return;
 if(!start)start=now-elapsed*10;
 const duration=states[current].duration;
 elapsed=Math.min((now-start)/10,duration);
 plot(elapsed);
 read('sw-clock').textContent=fmt(elapsed);
 if(elapsed>=duration){finish();return;}
 frame=requestAnimationFrame(tick);
}
function select(ang){
 cancelAnimationFrame(frame);
 current=ang;phase='idle';start=0;elapsed=0;
 const state=states[ang];
 for (const b of buttons)b.setAttribute('aria-pressed',Number(b.dataset.station)===ang);
 for(const [name,[line,dot]] of Object.entries(byWave)){
  const wave=state.waves[name];
  toggle(line,!!wave);toggle(dot,false);
  if(wave)line.setAttribute('points',wave.points.map(p=>p.slice(0,2).join(',')).join(' '));
 }
 toggle(read('sw-shadow'),ang===120);
 point(read('sw-station'),state.station);
 read('sw-station-label').setAttribute('x',state.label[0]);
 read('sw-station-label').setAttribute('y',state.label[1]);
 read('sw-station-label').textContent=`観測点 ${ang}°`;
 read('sw-heading').textContent=state.heading;
 read('sw-p-time').textContent=state.p;
 read('sw-s-time').textContent=state.s;
 read('sw-detail').textContent=state.detail;
 read('sw-svg-desc').textContent=state.summary;
 read('sw-clock').textContent='0分00秒';
 read('sw-play').textContent='波を再生';
 read('sw-play').hidden=!state.duration;
 read('sw-status').textContent=state.summary;
}
read('sw-play').addEventListener('click',()=>{
 if(phase==='running'){
  phase='paused';cancelAnimationFrame(frame);start=0;read('sw-play').textContent='続きを再生';
  read('sw-status').textContent='一時停止。';return;
 }
 if(phase!=='paused')elapsed=0;
 if(reduced.matches){
  elapsed=states[current].duration;read('sw-clock').textContent=fmt(elapsed);finish();return;
 }
 phase='running';start=0;read('sw-play').textContent='一時停止';
 read('sw-status').textContent='再生中。100秒を1秒に縮めています。';
 frame=requestAnimationFrame(tick);
});
reduced.addEventListener('change',ev=>{
 if(ev.matches&&phase==='running'){cancelAnimationFrame(frame);elapsed=states[current].duration;read('sw-clock').textContent=fmt(elapsed);finish();}
});
for(const b of buttons)b.addEventListener('click',()=>select(Number(b.dataset.station)));
select(40);
read('sw-controls').hidden=false;
