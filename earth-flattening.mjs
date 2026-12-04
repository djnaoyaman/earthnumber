import {section} from './earth-flattening-model.mjs?v=flattening49';
const c=document.querySelector('#flat-controls'),el=document.querySelector('#flat-ellipse'),mode=document.querySelector('#flat-mode'),status=document.querySelector('#flat-status');
c.hidden=false;
const buttons=[...c.querySelectorAll('[data-flat]')];
for(const button of buttons)button.addEventListener('click',event=>{
 if(button.getAttribute('aria-pressed')==='true')return;
 const n=Number(button.dataset.flat),p=section(182,n);
 el.setAttribute('ry',p.ry.toFixed(6));
 const s=n===1?'実際の比 1×':'極の側の差だけ30×';
 mode.textContent=s;
 document.querySelector('#flat-svg').setAttribute('aria-label','点線の円と地球。'+s+'。横の幅は固定。');
 status.textContent=s+'に切り替えました。';
 buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
 event.earthNumberFlatChanged=true;
});
