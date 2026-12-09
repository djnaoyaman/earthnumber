(()=>{'use strict';
 const controls=document.getElementById('zoom-controls'), select=document.getElementById('zoom-level'), graph=document.getElementById('micro-diagram'), region=document.getElementById('micro-scroll'), status=document.getElementById('zoom-status');
 if(!controls||!select||!graph||!region||!status)return;
 const scales={'100':'標準（1倍）','150':'1.5倍','200':'2倍'};
 function apply(){
  const v=select.value;
  if(!Object.hasOwn(scales,v))return;
  graph.style.setProperty('--micro-zoom',v+'%');
  region.scrollTo({left:0,behavior:'instant'});
  status.textContent='図の倍率：'+scales[v]+(v==='100'?'':'。図は横に移動できます。');
 }
 select.addEventListener('change',apply);
 region.addEventListener('keydown',e=>{
  if(e.target!==region||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||region.scrollWidth<=region.clientWidth)return;
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const next=e.key==='Home'?0:e.key==='End'?region.scrollWidth:region.scrollLeft+(e.key==='ArrowLeft'?-1:1)*Math.max(40,region.clientWidth/4);
  region.scrollTo({left:next,behavior:'instant'});
 });
 controls.hidden=false;
})();
