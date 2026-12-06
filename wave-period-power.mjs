export function waveAt(height,period){
 if(!Number.isFinite(height)||height<=0||!Number.isFinite(period)||period<=0)throw new RangeError('Positive height and period required');
 const rho=1025,g=9.8;
 const kjM2=rho*g*height**2/8000,groupSpeed=g*period/(4*Math.PI);
 return {kjM2,groupSpeed,kwM:kjM2*groupSpeed};
}
const root=typeof document==='undefined'?null:document.querySelector('#wave-period-power');
const controls=root?.querySelector('.wave-controls');
if(controls){
 const controlsArr=[...controls.querySelectorAll('button')];
 const q=(selector)=>root.querySelector(selector);
 let active='2-6';controls.hidden=false;
 for(const button of controlsArr)button.addEventListener('click',ev=>{
  const which=button.dataset.waveCase;if(which===active)return;
  const [h,t]=which.split('-').map(Number),{kjM2,kwM}=waveAt(h,t);
  active=which;ev.earthNumberWaveChanged=true;
  const e=kjM2.toFixed(2),p=kwM.toFixed(1);
  for(const b of controlsArr)b.setAttribute('aria-pressed',String(b===button));
  q('#w79-mode').textContent='波高'+h+' m・周期'+t+'秒';
  q('#w79-title').firstChild.textContent=p+' ';
  q('#w79-status').textContent='海面のエネルギーは1 m²あたり約'+e+' kJ。波の進む向きに直角な幅1 mを、1秒に約'+p+' kJが通ります。';
  q('#density-bar').style.setProperty('--pct',100*kjM2/5.5+'%');
  q('#power-bar').style.setProperty('--pct',100*kwM/50+'%');
  q('.wave-plot').setAttribute('aria-label','波高'+h+' m・周期'+t+'秒。海面1平方メートルあたり約'+e+'キロジュール、幅1メートルあたり約'+p+'キロワット。');
 });
}
