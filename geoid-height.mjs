import {samples,compare} from './geoid-height-model.mjs';
const el=id=>document.getElementById(id);
let place='tokyo',mag=1;
const controls=el('geo-controls'), offset=el('geo-offset'),line=el('geo-line'),arrow=el('geo-arrow'),label=el('geo-line-label');
const fmt=n=>(n<0?'−':'＋')+Math.abs(n).toFixed(1)+' m';
function draw(){
 const data=compare(place,100,mag),name=samples.find(s=>s.id===place).name;
 const y=180-.48*data.displayOffset, tip=data.N>0?6:-6,sense=data.N>0?'上':'下';
 el('geo-place').textContent=name;el('geo-number').textContent=fmt(data.N);
 el('geo-direction').textContent='基準楕円体より'+sense;el('geo-scale').textContent='差 '+mag+'×';
 el('geo-title').textContent=name+'。ジオイドは基準楕円体より'+Math.abs(data.N).toFixed(1)+'メートル'+sense+'。差は'+mag+'倍表示。';
 el('geo-status').textContent=el('geo-title').textContent;
 offset.classList.toggle('negative',data.N<0);
 for(const attr of ['y1','y2'])line.setAttribute(attr,y);
 label.setAttribute('y',y+(data.N>0?-12:26));
 if(y>326)label.setAttribute('y',y-10);
 arrow.setAttribute('d',`M134 180V${y}m-6 ${tip} 6 ${-tip} 6 ${tip}`);
 controls.querySelectorAll('[data-site]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.site===place)));
 controls.querySelectorAll('[data-mag]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.mag===mag)));
}
controls.addEventListener('click',e=>{
 const b=e.target.closest('button'); if(!b)return;
 const p=b.dataset.site??place,m=b.dataset.mag?Number(b.dataset.mag):mag;
 if(p===place&&m===mag)return;
 place=p;mag=m;draw();e.earthNumberGeoidChanged=true;
});
draw();controls.hidden=false;
