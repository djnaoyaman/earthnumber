const root=document.querySelector('#ocean-average-depth');
const controls=root?.querySelector('.d76-controls');
if(controls){
 const uneven=[600,3600,6846.6],even=[3682.2,3682.2,3682.2];
 const columns=[...root.querySelectorAll('.d76-cell i')], labels=[...root.querySelectorAll('.d76-readings span')], buttons=[...controls.querySelectorAll('button')];
 const status=root.querySelector('#d76-status'),plot=root.querySelector('.d76-plot');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let mode='uneven', frame=0, current=uneven.slice();
 const display=n=>n.toLocaleString('ja-JP',{maximumFractionDigits:1})+' m';
 const paint=values=>{current=values;values.forEach((n,i)=>{columns[i].style.setProperty('--height',n/80+'%');labels[i].textContent=display(n);});};
 controls.hidden=false;
 for(const btn of buttons)btn.addEventListener('click',ev=>{
  const to=btn.dataset.depth76Mode;if(to===mode)return;mode=to;ev.earthNumberDepthChanged=true;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  cancelAnimationFrame(frame); const from=current.slice(),target=mode==='even'?even:uneven;
  plot.setAttribute('aria-label','等面積の水柱3本：'+target.map(display).join('、')+'。0〜8,000 mの同一縮尺。');
  status.textContent=mode==='even'?'3本とも3,682.2 m。海の広さも、水の量も変わりません。':'深さの違う、同じ広さの3本の水柱。水の量を変えずに、ならしてみましょう。';
  if(motion.matches){paint(target.slice());return;}
  const start=performance.now();function step(t){const f=Math.max(0,Math.min((t-start)/520,1));paint(from.map((v,i)=>(1-f)*v+f*target[i]));if(f<1)frame=requestAnimationFrame(step);}
  frame=requestAnimationFrame(step);
 });
 motion.addEventListener?.('change',()=>{if(motion.matches){cancelAnimationFrame(frame);paint((mode==='even'?even:uneven).slice());}});
}
