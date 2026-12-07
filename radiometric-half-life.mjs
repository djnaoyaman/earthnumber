const data=JSON.parse(document.getElementById('rh-data').textContent);
const controls=document.getElementById('rh-controls');
const range=document.getElementById('rh-years');
const time=document.getElementById('rh-time');
const figureTime=document.getElementById('rh-figure-time');
const buttons=[...controls.querySelectorAll('button[data-time]')];
const rows=data.parent.map(x=>({...x,row:document.querySelector('[data-isotope="'+x.id+'"]')}));
function render(t) {
  if(!Number.isFinite(t)||t<0||t>data.limitGa)return;
  const label=t===0?'0年':(t*10).toLocaleString('ja-JP',{maximumFractionDigits:2})+'億年';
  time.textContent=label;
  figureTime.textContent=t===0?'はじまり':label+'後';
  range.setAttribute('aria-valuetext',label);
  rows.forEach(x=>{
    const p=data.initialPercent*Math.pow(2,-t/x.halfLifeGa);
    const small=p<.01;
    x.row.querySelector('.rh-value').textContent=small?'0.01%未満':p.toFixed(2)+'%';
    x.row.querySelector('.rh-filled').setAttribute('width',String(p));
    x.row.querySelector('.rh-beads').setAttribute('aria-label','最初にあった'+x.name+'のうち'+(small?'0.01パーセント未満':p.toFixed(2)+'パーセント')+'が残る');
  });
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.time)===t)));
}
if(rows.every(x=>x.row&&x.halfLifeGa>0)&&Number(range.max)===data.limitGa){
  range.addEventListener('input',()=>render(range.valueAsNumber));
  controls.addEventListener('click',event=>{
    const button=event.target.closest('button[data-time]');
    if(!button)return;
    range.value=button.dataset.time;
    render(range.valueAsNumber);
  });
  render(range.valueAsNumber);
  controls.hidden=false;
}
