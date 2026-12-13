const root = document.querySelector('[data-md]');
if(root){
  const steps = [...root.querySelectorAll('button[data-phase]')];
  const panels = [...root.querySelectorAll('.md-panel')];
  const status = root.querySelector('#md-status');
  function select(phase, announce=false){
    const item = steps.find(b => b.dataset.phase === phase);
    if(!item)return;
    for(const button of steps)button.setAttribute('aria-pressed', String(button===item));
    for(const panel of panels)panel.hidden = item.getAttribute('aria-controls') !== panel.id;
    if(announce){
      const active = panels.find(p => !p.hidden);
      status.textContent = item.innerText + '。' + active.querySelector('h3').textContent + (phase==='quarter'?'約25%。':'。');
    }
  }
  for(const b of steps)b.addEventListener('click',()=>select(b.dataset.phase,true));
  select('quarter');
  root.querySelector('.md-steps').hidden=false;
}
