import {reading, DAY, LAST, DAY27} from './moon-orbit-model.mjs?v=orbit41';
const el=id=>document.getElementById(id), range=el('time-slider'), panel=el('orbit-controls'), title=el('live-reading');
const pad=v=>String(v).padStart(2,'0');
const desc=(h,m)=>h+'時間'+m+'分';
function draw(){
 const r=reading(range.value), angle=r.angleOrbit*Math.PI/180;
 el('clock-hand').setAttribute('transform','rotate('+r.angleDay+' 120 120)');
 el('orbit-moon').setAttribute('cx',120+83*Math.sin(angle));
 el('orbit-moon').setAttribute('cy',120-83*Math.cos(angle));
 el('orbit-trace').setAttribute('stroke-dasharray',r.angleOrbit/3.6+' 100');
 el('day-progress').setAttribute('stroke-dasharray',r.angleDay/3.6+' 100');
 el('day-count').textContent=String(r.days);
 el('day-time').textContent=pad(r.h)+':'+pad(r.m);
 el('daybars').style.setProperty('--elapsed',r.days);
 el('daybars').querySelectorAll('i:not(:last-child)').forEach((mark,n)=>mark.classList.toggle('active',n<r.days));
 el('last-bar').style.setProperty('--remaining-day',r.days===27?r.angleDay/360:0);
 const time=r.days+'日と'+desc(r.h,r.m);
 range.setAttribute('aria-valuetext',time);
 title.textContent=r.done?'月が目印の星と同じ方向に戻りました。':(r.remaining===0?'月が目印の方向へ戻る直前です。':'月の一周まで、あと '+Math.floor(r.remaining/DAY)+'日 '+Math.floor(r.remaining%DAY/60)+'時間 '+r.remaining%60+'分。');
}
panel.hidden=false;
range.addEventListener('input',draw);
panel.addEventListener('click',e=>{
 const v=e.target.closest('button[data-set]')?.dataset.set;
 if(v===undefined)return;
 range.value=v==='prev'?Math.max(0,+range.value-DAY):v==='next'?Math.min(LAST,+range.value+DAY):v==='checkpoint'?DAY27:v==='end'?LAST:0;
 range.dispatchEvent(new Event('input',{bubbles:true}));
});
draw();
