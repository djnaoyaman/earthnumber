const panel=document.querySelector('.ph83-panel');
const controls=panel.querySelector('.ph-controls');
const buttons=[...controls.querySelectorAll('[data-ph]')];
const dots=[...panel.querySelectorAll('[data-sample] circle')];
const label=panel.querySelector('[data-ph-label]');
const ratio=panel.querySelector('[data-ph-ratio]');
const status=panel.querySelector('.ph-status');
const describe={6:'10倍',7:'同じ（1倍）',8:'10分の1'};
function render(value){
  if(!Object.hasOwn(describe,value))return;
  const count=Math.round(10**(8-value));
  dots.forEach((dot,i)=>dot.classList.toggle('is-on',i<count));
  label.textContent=`pH ${value}`;
  ratio.textContent=`点${count}個 ｜ ${describe[value]}`;
  status.textContent=`pH ${value}の水素イオン活量は、pH 7と比べて${describe[value]}です。`;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.ph)===value)));
}
controls.addEventListener('click',e=>{
 const button=e.target.closest('button[data-ph]');
 if(button && controls.contains(button))render(Number(button.dataset.ph));
});
controls.hidden=false;
