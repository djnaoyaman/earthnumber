const controls=document.querySelector('.fi-picks');
if(controls){
  const buttons=[...controls.querySelectorAll('button')];
  const panels=buttons.map(button=>document.getElementById(button.getAttribute('aria-controls')));
  const status=document.getElementById('fi-status');
  const activate=(index,announce)=>{
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    panels.forEach((panel,i)=>{panel.hidden=i!==index;});
    if(announce){
      const title=panels[index].querySelector('h3').cloneNode(true);
      title.querySelectorAll('rt,rp').forEach(node=>node.remove());
      status.textContent=title.textContent;
    }
  };
  if(buttons.length===3&&panels.every(Boolean)&&status){
    buttons.forEach((button,i)=>button.addEventListener('click',()=>activate(i,true)));
    activate(1,false);
    controls.hidden=false;
  }
}
