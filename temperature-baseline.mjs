const r=document.querySelector('#temperature-baseline'),d=JSON.parse(r.querySelector('#data73').textContent);
const raw=new Map(d.series),moving=new Map(Object.entries(d.moving).map(([k,v])=>[Number(k),v]));
const year=r.querySelector('#year73');let basis='old';
const x=y=>46+(y-1880)*2.08,y=t=>155-t*78;
function fmt(z){return (z<0?'−':'+')+Math.abs(z).toFixed(2)+' ℃';}
function draw(){
 const a=basis==='old'?0:Number(d.base),k=Number(year.value),t=raw.get(k)-a,has=moving.has(k),g=has?moving.get(k)-a:null;
 const txt=basis==='old'?'1951〜1980年':'1981〜2010年';
 r.querySelector('#active-base').textContent=txt+'の平均を基準とした差';
 r.querySelector('#current-year').textContent=k;
 r.querySelector('#annual').textContent=fmt(t);
 r.querySelector('#trend').textContent=has?fmt(g):'データなし';
 r.querySelector('[role=status]').textContent=k+'年、'+txt+'比 '+fmt(t)+'、直近10年の平均 '+(has?fmt(g):'データなし');
 for(const [data,cl] of [[raw,'.annual-line'],[moving,'.trend-line']]){
  r.querySelector(cl).setAttribute('points',[...data].map(([k,z])=>x(k)+','+y(z-a)).join(' '));
 }
 const c=r.querySelector('#cursor73');c.setAttribute('x1',x(k));c.setAttribute('x2',x(k));
 for(const [sel,v] of [['#annual-dot',t],['#trend-dot',g]]){
  const m=r.querySelector(sel);m.setAttribute('visibility',v===null?'hidden':'visible');if(v===null)continue;m.setAttribute('cx',x(k));m.setAttribute('cy',y(v));
 }
 year.setAttribute('aria-valuetext',k+'年');
 for(const b of r.querySelectorAll('[data-baseline]'))b.setAttribute('aria-pressed',String(basis===b.dataset.baseline));
}
r.querySelector('.controls73').hidden=false;year.addEventListener('input',draw);
for(const b of r.querySelectorAll('[data-baseline]'))b.addEventListener('click',event=>{event.earthNumberTempChanged=basis!==b.dataset.baseline;basis=b.dataset.baseline;draw();});
draw();
