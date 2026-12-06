export const DEPTHS=Object.freeze([5000,100,10]);
export function propagationAt(meters){
 if(!Number.isFinite(meters)||meters<=0)throw new RangeError('Depth must be positive');
 const speedMS=Math.sqrt(9.8*meters);
 return {speedMS,speedKMH:speedMS*3.6,oneMinuteKM:speedMS*.06};
}
const root=typeof document==='undefined'?null:document.querySelector('#tsunami-speed-depth');
const controls=root?.querySelector('.depth-controls');
if(controls){
 const buttons=[...controls.querySelectorAll('button')],mode=root.querySelector('#d78-mode'),title=root.querySelector('#d78-title'),status=root.querySelector('#d78-status'),plot=root.querySelector('.depth-plot');
 let active=5000;
 controls.hidden=false;
 for(const button of buttons)button.addEventListener('click',ev=>{
  const h=Number(button.dataset.depthChoice);
  if(h===active)return;
  const {speedKMH,oneMinuteKM}=propagationAt(h);
  active=h;
  ev.earthNumberDepthChanged=true;
  for(const b of buttons)b.setAttribute('aria-pressed',String(b===button));
  plot.dataset.depthCurrent=String(h);
  mode.textContent='水深'+h.toLocaleString('ja-JP')+' m ／ 波が伝わる速さ';
  title.firstChild.textContent='約'+Math.round(speedKMH).toLocaleString('ja-JP')+' ';
  status.textContent='1分で約'+oneMinuteKM.toFixed(2)+' km。海水そのものがこの距離を移動するのではありません。';
 });
}
