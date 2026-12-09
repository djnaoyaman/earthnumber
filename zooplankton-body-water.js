(()=>{'use strict';
 const root=document.querySelector('#picks'), a=document.querySelector('#pick-a'), b=document.querySelector('#pick-b'), live=document.querySelector('#water-diff');
 if(!root||!a||!b||!live)return;
 const data=new Map(JSON.parse(document.querySelector('#water-data').textContent).map(row=>[row.key,row]));
 const apply=(slot,row)=>{
  const el=document.querySelector('.water-row[data-slot="'+slot+'"]');
  el.querySelector('[data-lab]').textContent=row.label;
  el.querySelector('.water-bar').style.setProperty('--loss',row.loss+'%');
  el.querySelector('[data-loss]').textContent=row.loss;
  el.querySelector('[data-dry]').textContent=row.dry;
 };
 const change=()=>{
  const top=data.get(a.value), bottom=data.get(b.value);
  if(!top||!bottom)return;
  apply('a',top);apply('b',bottom);
  if(top.key===bottom.key){live.textContent='同じ仲間なので、乾燥で減った割合に差はありません。';return;}
  const d=document.createElement('strong');
  d.textContent=Math.abs(Number(top.loss)-Number(bottom.loss)).toFixed(1)+'ポイント';
  live.replaceChildren('乾燥で減った割合の差は ',d,'。どちらも、乾燥で減った分が大半です。');
 };
 root.hidden=false; a.addEventListener('change',change);b.addEventListener('change',change);
})();
