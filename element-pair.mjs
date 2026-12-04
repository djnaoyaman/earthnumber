import { reads,keys,names } from './element-pair-model.mjs?v=elements37';
const select=[...document.querySelectorAll('input[name="element"]')];
function update(key,announce=false){
 const v=reads(key);
 document.querySelectorAll('.specimen').forEach((pane,i)=>{
  const n=v[i]; pane.querySelector('.mass').textContent=n.toFixed(1);
  pane.querySelector('.filling').style.setProperty('--fill',n+'%');
  pane.querySelector('.figure-name').textContent=names[key];
 });
 if(announce)document.querySelector('.sr[role="status"]').textContent=names[key]+'。大陸の地殻 '+v[0].toFixed(1)+' kg、地球全体 '+v[1].toFixed(1)+' kg。';
 const [a,b]=v; const p=document.querySelector('.explain'); 
 p.textContent=key==='Fe'?'地球全体には中心の核も入ります。核は鉄を多く含むと考えられています。':key==='O'?'大陸の地殻の酸素の多くは、空気ではなく、岩石をつくる鉱物に含まれます。':(a>b?'大陸の地殻のほうに、同じ100 kgあたり多く含まれます。':'地球全体のほうに、同じ100 kgあたり多く含まれます。');
}
for(const x of select){if(keys.includes(x.value))x.disabled=false;x.addEventListener('change',()=>update(x.value,true));}
document.querySelector('body').dataset.ready='true';
