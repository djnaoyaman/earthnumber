export function phaseAt(deg){
 if(!Number.isFinite(deg)||deg<0||deg>360)throw new RangeError('Phase angle must be 0–360');
 const rad=deg*Math.PI/180,cos=Math.cos(rad);
 const name=({0:'新月',90:'上弦の月',180:'満月',270:'下弦の月',360:'新月'})[deg]??(deg<90?'満ちていく細い月':deg<180?'満月に近づく月':deg<270?'欠けはじめた月':'新月に近づく月');
 return {name,day:deg/360*29.5,percent:(1-cos)*50,cos,wx:212-101*cos,wy:119+81*Math.sin(rad),waxing:deg<=180};
}
export function diskPath({cos,waxing,percent}){
 if(percent<1e-10)return '';
 const cx=180,cy=119,r=73,sign=waxing?1:-1,points=[];
 for(let i=0;i<=64;i++){const a=i*Math.PI/64,y=cy-r*Math.cos(a);points.push([cx+sign*cos*r*Math.sin(a),y]);}
 for(let i=63;i>0;i--){const a=i*Math.PI/64;points.push([cx+sign*r*Math.sin(a),cy-r*Math.cos(a)]);}
 return 'M'+points.map(([x,y])=>x.toFixed(3)+','+y.toFixed(3)).join('L')+'Z';
}
if(typeof document!=='undefined'){
 const get=id=>document.getElementById(id);
 const controls=get('m-controls'),input=get('m-angle');
 if(controls&&input){
  const buttons=[...controls.querySelectorAll('button[data-phase]')];
  function render(value,announce=false){
   const p=phaseAt(value), pct=String(Math.round(p.percent)),day=p.day.toFixed(1);
   get('m-orbit-moon').setAttribute('transform','translate('+p.wx.toFixed(2)+' '+p.wy.toFixed(2)+')');
   get('m-visible-lit').setAttribute('d',diskPath(p));
   get('m-percent').textContent=pct+'%';get('m-day').textContent=day;
   get('m-phase').textContent=p.name;
   const message=p.name+'、新月から約'+day+'日、明るく見える面は'+pct+'パーセント';
   get('m-disk-title').textContent=message;input.setAttribute('aria-valuetext',message);
   buttons.forEach(b=>b.setAttribute('aria-pressed', String(Number(b.dataset.phase)===value)));
   if(announce)get('m-announce').textContent=message;
  }
  input.addEventListener('input',()=>render(Number(input.value)));
  input.addEventListener('change',()=>render(Number(input.value),true));
  buttons.forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.phase;render(Number(input.value),true);}));
  controls.hidden=false;
 }
}
