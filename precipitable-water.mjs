const root=document.querySelector('#precipitable-water');
if(root){
 const controls=root.querySelector('.pw-controls'), buttons=[...root.querySelectorAll('button[data-pw-volume]')];
 const dots=[...root.querySelectorAll('.pw-dots circle')], liquid=root.querySelector('#pw-liquid'), mark=root.querySelector('#pw-waterline');
 let depth=25;
 if(controls&&buttons.length===3&&dots.length===50&&liquid&&mark){
   controls.hidden=false;
   for(const button of buttons) button.addEventListener('click',event=>{
    const n=Number(button.dataset.pwVolume);
    if(![10,25,50].includes(n)||n===depth)return;
    depth=n;
    for(const b of buttons)b.setAttribute('aria-pressed',String(Number(b.dataset.pwVolume)===n));
    for(let i=0;i<dots.length;i++)dots[i].classList.toggle('solid',i<n);
    liquid.setAttribute('y',String(121-2*n)); liquid.setAttribute('height',String(2*n));
    mark.setAttribute('y1',String(121-2*n)); mark.setAttribute('y2',String(121-2*n));
    root.querySelector('#pw-depth').textContent=String(n);
    root.querySelector('#pw-liters').textContent=String(n);
    event.earthNumberPwChanged=true;
   });
 }
}

