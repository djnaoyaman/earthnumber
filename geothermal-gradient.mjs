const depths=new Set([25,50,100]);
const rates=Object.freeze({a:12.4,b:37.9});
export function rise(m,key){if(!depths.has(m)||!Object.hasOwn(rates,key))return null;return rates[key]*m/1000}
const d=globalThis.document;
const root=d?.querySelector('.gg96');
const pick=(id)=>root?.querySelector('#gg-'+id);
const controls=pick('control');
if(controls){
 const status=pick('status'),depth=pick('depth'),a=pick('a'),b=pick('b'),av=pick('aval'),bv=pick('bval');
 function render(m){
  if(!depths.has(m))return;
  const y=50+m*1.75;depth.setAttribute('y1',y);depth.setAttribute('y2',y);
  for(const [k,dot,num] of [['a',a,av],['b',b,bv]]){const v=rise(m,k);dot.setAttribute('cx',65+v*75);dot.setAttribute('cy',y);num.textContent='+'+v.toFixed(2)+'°C'}
  status.textContent=m+' m深くなると、約'+av.textContent.slice(1)+'と約'+bv.textContent.slice(1)+'上昇。';
  for(const btn of controls.querySelectorAll('button'))btn.setAttribute('aria-pressed',String(Number(btn.dataset.metres)===m));
 }
 for(const b of controls.querySelectorAll('button'))b.addEventListener('click',()=>render(Number(b.dataset.metres)));
 render(100);controls.hidden=false;
}
