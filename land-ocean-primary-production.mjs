'use strict';
const controls=document.querySelector('#npp-control'),panels=[...document.querySelectorAll('[data-npp]')],status=document.querySelector('#npp-status');
const summary={whole:'地球ぜんぶ。陸56.4、海48.5ペタグラム炭素／年。',area:'同じ1平方メートル。陸426、海140グラム炭素／平方メートル／年。'};
function show(key,announce=false){for(const el of panels)el.hidden=el.dataset.npp!==key;if(announce)status.textContent=summary[key];}
controls.addEventListener('change',e=>{if(e.target.name==='range')show(e.target.value,true);});
show(controls.querySelector(':checked').value);controls.hidden=false;
