export const DEPTH_KM=2900, SPEEDS=Object.freeze([1,2,4]), CLOCK_YEARS_PER_MS=25000;
export function yearsFor(speed){return SPEEDS.includes(speed)?DEPTH_KM*100000/speed:null}
export function kmAt(years,speed){return yearsFor(speed)!==null&&Number.isFinite(years)&&years>=0?Math.min(DEPTH_KM, years*speed/100000):null}
const d=globalThis.document, el=(x)=>d?.getElementById('mt-'+x), controls=el('controls');
const nf=new Intl.NumberFormat('ja-JP');
function label(years){const n=Math.floor(years/10000),a=Math.floor(n/10000),b=n%10000;return (a?a+'億':'')+(b?nf.format(b)+'万':'')+(n?'年':'0年')}
if(controls){
 let rate=2,t=0,frame=0,previous=null;
 const button=el('play'),say=(s)=>{el('status').textContent=s};
 const reduced=globalThis.matchMedia('(prefers-reduced-motion: reduce)');
 const playing=()=>frame!==0;
 function draw(){const km=kmAt(t,rate); el('dot').style.setProperty('--depth',String(km/DEPTH_KM));el('elapsed').textContent='経過 '+label(t);el('distance').textContent='移動 '+nf.format(Math.floor(km))+' km'}
 function stop(){if(frame)cancelAnimationFrame(frame);frame=0;previous=null;button.textContent='時間を早送り'}
 function tick(now){if(previous!==null)t=Math.min(yearsFor(rate),t+(now-previous)*CLOCK_YEARS_PER_MS);previous=now;draw();
  if(t>=yearsFor(rate)){stop();say('約'+label(t)+'で、模型の底まで到達しました。');return}frame=requestAnimationFrame(tick)}
 function step(){stop();t=Math.min(yearsFor(rate),t+25e6);draw();say('経過 '+label(t)+'、移動 '+nf.format(Math.floor(kmAt(t,rate)))+' km。')}
 function select(r){if(yearsFor(r)===null)return;stop();rate=r;t=0;el('rate').textContent='1年に'+r+' cmで、';el('result').textContent='約'+label(yearsFor(r))+'。';
 for(const b of controls.querySelectorAll('[data-rate]'))b.setAttribute('aria-pressed',String(Number(b.dataset.rate)===r));
 draw();say('年'+r+' cmで、約'+label(yearsFor(r))+'。')}
 function syncMotion(){stop();button.hidden=reduced.matches}
 for(const b of controls.querySelectorAll('[data-rate]'))b.addEventListener('click',()=>select(Number(b.dataset.rate)));
 button.addEventListener('click',()=>{if(playing()){stop();say('経過 '+label(t)+'で停止。');return}if(t>=yearsFor(rate))t=0;draw();button.textContent='早送りを停止';frame=requestAnimationFrame(tick)});
 el('step').addEventListener('click',step);el('reset').addEventListener('click',()=>select(rate));d.addEventListener('visibilitychange',()=>{if(d.hidden&&playing())stop()});reduced.addEventListener('change',syncMotion);
 select(2);syncMotion();controls.hidden=false;
}
