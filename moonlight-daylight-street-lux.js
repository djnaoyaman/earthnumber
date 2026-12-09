(()=>{'use strict';
const cases=[{"key":"moon","label":"明るい満月の夜","short":"満月の夜","lux":0.26,"shown":"0.26"},{"key":"street","label":"街灯のある自転車道","short":"自転車道","lux":14.87,"shown":"14.87"},{"key":"day","label":"晴れた夏の昼","short":"晴れた昼","lux":96000,"shown":"約96,000"}];
const q=s=>document.querySelector(s);
const select=q('#lux-base');
if(!select)return;
const more=new Intl.NumberFormat('ja-JP',{maximumSignificantDigits:2});
function ratio(v,isBase){
 if(isBase)return '1倍（基準）';
 return '約'+(v>=1e5?more.format(v/1e4)+'万':more.format(v))+'倍';
}
function set(){
 const b=cases.find(a=>a.key===select.value);
 if(!b)return;
 q('#lux-caption').textContent=b.short+'（'+b.shown+' lx）を1とすると：';
 for(const a of cases){
  q('#ratio-'+a.key).textContent=ratio(a.lux/b.lux,a===b);
  q('[data-lux-mark="'+a.key+'"]').toggleAttribute('data-selected',a===b);
 }
}
select.addEventListener('change',set);
q('.lux-control').hidden=false;
set();
})();
