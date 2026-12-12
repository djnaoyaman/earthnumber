const CX=210,CY=112,RX=172,INNER=92;
export function ringProjection(value){
 const n=Number(value),angle=Number.isFinite(n)?Math.min(45,Math.max(0,Math.round(n))):30;
 const ratio=Math.sin(angle*Math.PI/180),y=(RX*ratio).toFixed(3),inner=(INNER*ratio).toFixed(3);
 const a=CX-RX,b=CX+RX,c=CX-INNER,d=CX+INNER;
 const half=(sweep)=>`M${a} ${CY} A${RX} ${y} 0 0 ${sweep} ${b} ${CY} L${d} ${CY} A${INNER} ${inner} 0 0 ${1-sweep} ${c} ${CY} Z`;
 return {angle,ratio,percent:(ratio*100).toFixed(1),back:angle?half(1):'',front:angle?half(0):'',line:angle?'':`M${a} ${CY}H${c} M${d} ${CY}H${b}`,height:2*RX*ratio};
}
export function wireRing(root){
 const find=k=>root.querySelector('#sr-'+k);
 const [controls,range,degree,percent,back,front,line,announce,caption]=['controls','angle','degree','percent','back','front','line','announce','caption'].map(find);
 if(!controls||!range||!degree||!percent||!back||!front||!line||!announce||!caption)return;
 const buttons=[...root.querySelectorAll('[data-angle]')];
 function update(tell=false){
  const s=ringProjection(range.value);
  degree.textContent=s.angle+'°';percent.textContent=s.percent+'%';
  for(const [path,d] of [[back,s.back],[front,s.front],[line,s.line]]) path.setAttribute('d',d);
  range.setAttribute('aria-valuetext',s.angle+'度');
  for(const b of buttons)b.setAttribute('aria-pressed',String(Number(b.dataset.angle)===s.angle));
  caption.textContent=s.angle===0?'真横から見ると、厚みを無視した輪は一本の線に重なります。':'同じ大きさの輪でも、真横に近づくほど縦につぶれて見えます。';
  if(tell)announce.textContent=`輪の面から${s.angle}度。見かけの縦幅は横幅の${s.percent}パーセント。`;
 }
 for(const b of buttons)b.addEventListener('click',()=>{range.value=b.dataset.angle;update(true);});
 range.addEventListener('input',()=>update());range.addEventListener('change',()=>update(true));
 update();controls.hidden=false;
}
if(typeof document!=='undefined'){const root=document.querySelector('[data-saturn-ring]');if(root)wireRing(root);}
