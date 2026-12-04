export const SIDEREAL=27.32166, SYNODIC=29.53059;
const RADIANS=Math.PI/180, MID=180;
const almost=(a,b)=>Math.abs(a-b)<1e-7;
export function positions(t,frame='sun'){
  const day=Math.max(0,Math.min(SYNODIC,t));
  const absoluteMoon=360*day/SIDEREAL, elongation=360*day/SYNODIC;
  const absoluteSun=absoluteMoon-elongation, rotation=frame==='sun'?absoluteSun:0;
  return {day,moon:absoluteMoon-rotation,sun:absoluteSun-rotation,star:-rotation,remaining:Math.max(0,360-elongation)};
}
function point(angle,r){
  return [MID+r*Math.cos(angle*RADIANS),MID+r*Math.sin(angle*RADIANS)];
}
function drawLine(node,p){
  node.setAttribute('x2',p[0]);node.setAttribute('y2',p[1]);
}
function boot(){
 const $=id=>document.getElementById(id), controls=$('phase-controls');
 if(!controls)return;
 const slider=$('day-slider'), text=$('day-number'), reading=$('reading'), description=$('orbit-description');
 const stops=[...controls.querySelectorAll('button[data-day]')], radios=[...controls.querySelectorAll('input[name=frame]')];
 const FIRST=2776, LAST=3000;
 const dayFor=step=>step<=FIRST?SIDEREAL*step/FIRST:SIDEREAL+(SYNODIC-SIDEREAL)*(step-FIRST)/(LAST-FIRST);
 const stepFor=day=>Math.round(day<=SIDEREAL?day/SIDEREAL*FIRST:FIRST+(day-SIDEREAL)/(SYNODIC-SIDEREAL)*(LAST-FIRST));
 let frame='sun', day=SIDEREAL;
 const message=a=>almost(a.day,0)?'新月からスタート。図では、月・太陽・目印の星が同じ方向です。':
  almost(a.day,SIDEREAL)?'月は最初と同じ星の方向に戻りました。太陽の方向までは、あと約27°。':
  almost(a.day,SYNODIC)?'月が再び太陽と同じ方向に。次の新月です。':
  a.day>SIDEREAL?'星を目印にした一周は完了。月が太陽の方向に近づいています。':
  '月と太陽の方向を見比べてみましょう。月が一周する間に、二つの方向の関係が変わります。';
 const render=()=>{
   const a=positions(day,frame), m=point(a.moon,106), s=point(a.sun,147), star=point(a.star,136);
   drawLine($('moon-ray'),m);drawLine($('sun-ray'),s);drawLine($('star-ray'),star);
   $('moon-mark').setAttribute('cx',m[0]);$('moon-mark').setAttribute('cy',m[1]);
   $('sun-mark').setAttribute('transform','translate('+s.join(' ')+')');
   $('star-mark').setAttribute('transform','translate('+star.join(' ')+')');
   const arc=$('missing'), tail=point(a.moon,77), head=point(a.sun,77);
   arc.setAttribute('visibility',a.day>=SIDEREAL&&a.remaining>2?'visible':'hidden');
   arc.setAttribute('d','M'+tail.join(' ')+' A77 77 0 0 1 '+head.join(' '));
   const visibleDay=a.day.toFixed(2)+'日';
   slider.value=stepFor(day);text.value=visibleDay;slider.setAttribute('aria-valuetext',visibleDay);
   for(const b of stops)b.setAttribute('aria-pressed',String(almost(day,Number(b.dataset.day))));
   const msg=message(a);
   if(reading.textContent!==msg)reading.textContent=msg;
   description.textContent=visibleDay+'。'+msg;
 };
 slider.addEventListener('input',()=>{day=dayFor(Number(slider.value));render()});
 slider.addEventListener('keydown',e=>{
   const direction={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageDown:-5,PageUp:5}[e.key];
   if(direction!==undefined){e.preventDefault();day=dayFor(stepFor(Math.max(0,Math.min(SYNODIC,day+direction))));render();}
 });
 for(const b of stops)b.addEventListener('click',()=>{day=Number(b.dataset.day);render()});
 for(const radio of radios)radio.addEventListener('change',()=>{if(radio.checked){frame=radio.value;render()}});
 render();controls.hidden=false;
}
if(typeof document!=='undefined')boot();
