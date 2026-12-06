const buttons=[...document.querySelectorAll('[data-metric]')];
const figures=[...document.querySelectorAll('[data-comparison]')];
const status=document.querySelector('[data-lake-status]');
if(buttons.length===3&&figures.length===3&&status){
  function show(code,announce){
    const current=figures.find(f=>f.dataset.comparison===code);
    if(!current)return;
    figures.forEach(f=>{f.hidden=f!==current;});
    buttons.forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.metric===code));});
    if(announce)status.textContent=current.querySelector('figcaption').textContent;
  }
  show('area',false);
  buttons[0].parentElement.hidden=false;
  buttons.forEach(b=>b.addEventListener('click',()=>show(b.dataset.metric,true)));
}
