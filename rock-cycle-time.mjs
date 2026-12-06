const copy=Object.freeze({
 lava:'約3か月。キラウエアで、噴火が始まってから主要な溶岩流が止まるまでです。',
 garnet:'60万 ± 40万年。アルプスの一つの試料で、ざくろ石の内側と外側の年代差から推定しました。',
 canyon:'500万〜600万年。コロラド川が現在の谷を刻んできた時間の目安です。谷の岩自体はもっと古いものがあります。',
 zircon:'44億400万 ± 800万年。ジルコンの一粒ができてからの年数。育つのにかかった時間ではありません。'
});
const controls=document.querySelector('#time-choice');
const focus=document.querySelector('#time-focus');
const rows=[...document.querySelectorAll('[data-case]')];
const buttons=[...document.querySelectorAll('[data-rock]')];
function select(key){
 if(!Object.hasOwn(copy,key) || !focus) return;
 for(const b of buttons) b.setAttribute('aria-pressed',String(b.dataset.rock===key));
 for(const row of rows) row.classList.toggle('is-current',row.dataset.case===key);
 focus.textContent=copy[key];
}
if(controls&&focus&&rows.length===4&&buttons.length===4){
 for(const b of buttons) b.addEventListener('click',()=>select(b.dataset.rock));
 select('lava');
 controls.hidden=false;
}
