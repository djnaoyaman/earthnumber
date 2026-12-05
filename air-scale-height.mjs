const controls=document.querySelector('.scale-controls');
const buttons=[...document.querySelectorAll('[data-scale-step]')];
const rungs=[...document.querySelectorAll('[data-rung]')];
const status=document.querySelector('#scale-highlight');
const H=8314.32/28.9644*288.15/9.80665/1000;
let step=1;
if(controls&&buttons.length===4&&rungs.length===4&&status){
  controls.hidden=false;
  for(const b of buttons) b.addEventListener('click',event=>{
    const next=Number(b.dataset.scaleStep);
    if(!Number.isInteger(next)||next<0||next>3||next===step)return;
    step=next;
    event.earthNumberScaleChanged=true;
    for(const x of buttons)x.setAttribute('aria-pressed',String(Number(x.dataset.scaleStep)===step));
    for(const x of rungs)x.dataset.selected=String(Number(x.dataset.rung)===step);
    const label=document.createElement('strong');
    label.textContent=(step*H).toFixed(1)+' km｜'+(100*Math.exp(-step)).toFixed(1)+'%';
    const note=step===0?'　海面を基準の100%とします。':step===1?'　海面を100%とすると、約37%まで下がります。':'　ひとつ下の段の約37%。海面からの割合はさらに小さくなりました。';
    status.replaceChildren(label,note);
  });
}
