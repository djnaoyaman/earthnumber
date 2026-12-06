const cases={"shallow":{"k":"shallow","name":"浅い群","depth":[3,4],"age":[1.5,6.5],"display":"約1.5〜6.5年","open":false,"color":"#8be9ff"},"middle":{"k":"middle","name":"中間の群","depth":[8,19],"age":[10,25],"display":"約10〜25年","open":false,"color":"#a5bffb"},"deep":{"k":"deep","name":"深い群","depth":[24,26],"age":[30,40],"display":"約30年〜40年超","open":true,"color":"#f9d88e"}};
const panel=document.querySelector('.gw84-panel'), group=panel.querySelector('.gw-controls');
const buttons=[...group.querySelectorAll('[data-choose]')], items=[...panel.querySelectorAll('[data-key]')], status=panel.querySelector('.gw-status');
group.addEventListener('click',e=>{
  const b=e.target.closest('button[data-choose]'); if(!b || !group.contains(b)) return;
  const k=b.dataset.choose; if(!Object.hasOwn(cases,k)) return;
  const c=cases[k];
  buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  items.forEach(x=>x.classList.toggle('is-current',x.dataset.key===k));
  status.textContent=c.name+'：地下水面下'+c.depth.join('〜')+' m、移動時間は'+c.display+'。';
});
group.hidden=false;
