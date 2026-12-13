const controls=document.querySelector('.jz-picks');
if(controls){
  const buttons=[...controls.querySelectorAll('button')];
  const panels=buttons.map(button=>document.getElementById(button.getAttribute('aria-controls')));
  const status=document.getElementById('jz-status');
  const activate=(index,announce)=>{
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    panels.forEach((panel,i)=>{panel.hidden=i!==index;});
    if(announce)status.textContent=panels[index].querySelector('h3').textContent;
  };
  if(buttons.length===3&&panels.every(Boolean)&&status){
    buttons.forEach((button,i)=>button.addEventListener('click',()=>activate(i,true)));
    activate(0,false);
    controls.hidden=false;
  }
}
