const el=k=>document.getElementById('os-'+k), controls=el('controls');
if(controls) {
 const input=el('range'), rows=[...document.querySelectorAll('[data-os-row]')], buttons=[...controls.querySelectorAll('button[data-os-to]')], f=new Intl.NumberFormat('ja-JP');
 const data=JSON.parse(el('data').textContent), n=data.eligibleAreaKm2;
 function render(i,announce) {
  const v=data.thresholds[i]; if(!Number.isInteger(i)||!v)return;
  const name=`水深 ${f.format(v.belowM)} m 未満`, pct=100*v.km2/n;
  const label=pct>99.95&&pct<100?'99.9%超':`${pct.toFixed(1)}%`;
  el('name').textContent=name;el('pct').textContent=label;el('area').textContent=`約 ${f.format(Math.round(v.km2))} km²`;
  el('depth-title').textContent=name+'の面積';el('depth-bar').style.width=`${pct}%`;
  el('graphic-depth').setAttribute('aria-label',name+'は集計対象の海底の'+label);
  input.value=i;input.setAttribute('aria-valuetext',name);
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(i===Number(b.dataset.osTo))));
  rows.forEach((r,j)=>r.classList.toggle('is-active',i===j));
  if(announce)el('status').textContent=name+'、'+label;
 }
 input.addEventListener('input',()=>render(Number(input.value),true));
 buttons.forEach(b=>b.addEventListener('click',()=>render(Number(b.dataset.osTo),true)));
 render(1,false);controls.hidden=false;
}
