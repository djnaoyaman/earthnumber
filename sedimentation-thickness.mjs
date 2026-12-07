const choices=new Set([10000,100000,1000000]);
const rates=Object.freeze({young:11,old:34});
export function thickness(years,rate){
 if(!choices.has(years)||!Object.values(rates).includes(rate))return null;
 return rate*(years/1000000);
}
const d=globalThis.document;
const controls=d?.querySelector('#sed-times');
const status=d?.querySelector('#sed-status');
const columns=d&&Object.fromEntries([...d.querySelectorAll('[data-column]')].map(x=>[x.dataset.column,x]));
const numbers=d&&Object.fromEntries([...d.querySelectorAll('[data-depth]')].map(x=>[x.dataset.depth,x]));
const fmt=new Intl.NumberFormat('ja-JP',{maximumFractionDigits:2});
function select(y){
 if(!choices.has(y))return;
 for(const k of Object.keys(rates)){
  const value=thickness(y,rates[k]);
  columns[k].style.setProperty('--height',value/40*100+'%');
  numbers[k].textContent=fmt.format(value)+' m';
 }
 for(const b of controls.querySelectorAll('button'))b.setAttribute('aria-pressed',String(Number(b.dataset.years)===y));
 status.textContent=`${fmt.format(y/10000)}万年で、約${numbers.young.textContent}と約${numbers.old.textContent}。`;
}
if(controls&&status&&columns?.young&&columns?.old&&numbers?.young&&numbers?.old){
 for(const b of controls.querySelectorAll('button'))b.addEventListener('click',()=>select(Number(b.dataset.years)));
 select(1000000);
 controls.hidden=false;
}
