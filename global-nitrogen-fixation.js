(()=>{'use strict';
const c=document.querySelector('.n-mode'),inputs=[...c.querySelectorAll('input')],a=document.querySelector('#totals-view'),b=document.querySelector('#details-view'),s=document.querySelector('#n-status');
function update(el,announce){const detailed=el.value==='details';a.hidden=detailed;b.hidden=!detailed;s.textContent=announce?(detailed?'6つの内訳を表示。自然は海・陸の微生物と雷、人の活動は工場・農業の微生物・燃焼です。':'全体の比較を表示。自然は約203、人の活動は約210。'):'';
}
for(const e of inputs)e.addEventListener('change',()=>{if(e.checked)update(e,true)});
update(inputs.find(e=>e.checked),false);c.hidden=false;
})();
