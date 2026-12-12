const ORBIT=.723,REF=135,DEG=Math.PI/180;
export function venusState(v){
 const n=Number(v),angle=Number.isFinite(n)?Math.max(0,Math.min(180,Math.round(n))):10;
 const t=angle*DEG,c=Math.cos(t),s=Math.sin(t),d=Math.hypot(1-ORBIT*c,ORBIT*s);
 const lit=Math.min(1,Math.max(0,(1+(ORBIT-c)/d)/2));
 return {angle,d,lit,percent:(100*lit).toFixed(1),radius:16/d,x:144+90*ORBIT*c,y:118-90*ORBIT*s};
}
export function phasePath({lit,radius:r}){
 if(lit===0)return '';
 const w=Math.abs(2*lit-1)*r;
 return `M0 ${-r} A${r} ${r} 0 0 1 0 ${r} `+
  (w<1e-8?`L0 ${-r} Z`:`A${w} ${r} 0 0 ${lit>=.5?1:0} 0 ${-r} Z`);
}
const far=venusState(REF);
export function connectVenus(root){
 const el=k=>root.querySelector('#vp-'+k);
 const controls=el('controls'),slider=el('angle'),pct=el('percent'),size=el('ratio'),dist=el('distance'),disk=el('disk'),light=el('light'),point=el('point'),line=el('line'),status=el('announce'),end=el('alignment');
 if([controls,slider,pct,size,dist,disk,light,point,line,status,end].some(x=>!x))return;
 const buttons=[...root.querySelectorAll('[data-vp-angle]')];
 const update=(announce=false)=>{
  const z=venusState(slider.value),ratio=(far.d/z.d).toFixed(2);
  pct.textContent=z.percent+'%';size.textContent=ratio+'倍';dist.textContent=z.d.toFixed(3)+' AU';
  disk.setAttribute('r',z.radius);light.setAttribute('d',phasePath(z));
  point.setAttribute('cx',z.x);point.setAttribute('cy',z.y);
  line.setAttribute('x2',z.x);line.setAttribute('y2',z.y);
  slider.setAttribute('aria-valuetext',`太陽を中心に${z.angle}度`);
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.vpAngle)===z.angle)));
  end.hidden=z.angle!==0&&z.angle!==180;
  if(announce)status.textContent=`明るい部分は${z.percent}パーセント。見かけの直径は基準の${ratio}倍。`;
 };
 buttons.forEach(b=>b.addEventListener('click',()=>{slider.value=b.dataset.vpAngle;update(true);}));
 slider.addEventListener('input',()=>update());slider.addEventListener('change',()=>update(true));
 update();controls.hidden=false;
}
if(typeof document!=='undefined'){const root=document.querySelector('[data-venus-phases]');if(root)connectVenus(root);}
