(()=>{'use strict';
const mode=document.querySelector('.water-mode');
const controls=[...mode.querySelectorAll('input')];
const v=document.querySelector('#volume-view'),s=document.querySelector('#sectors-view');
const status=document.querySelector('#water-status');
function update(control,announce){
 const sector=control.value==='sectors';
 v.hidden=sector;s.hidden=!sector;
 status.textContent=announce?(sector?'取水量を100%に拡大しました。農業72%、工業15%、生活用など13%。':'再生可能な淡水資源と取水量を同じ目盛りに戻しました。'):'';
}
controls.forEach(c=>c.addEventListener('change',()=>{if(c.checked)update(c,true);}));
update(controls.find(c=>c.checked),false);mode.hidden=false;
})();
