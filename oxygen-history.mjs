
const rows=JSON.parse(document.getElementById('numbers').textContent), slider=document.querySelector('input[type=range]'), labels=document.querySelectorAll('.stops button');
const query=id=>document.getElementById(id), px=i=>58+656*i/541,py=v=>266-248*v/45;
const year=ma=>ma===0?'現在':ma>=100?Math.floor(ma/100)+'億'+(ma%100?String(ma%100).padEnd(2,'0')+'00万':'')+'年前':ma*100+'万年前';
function show(i) {
 let [ma,l,m,h]=rows[i];
 const plain=ma===0?'現在':(ma>=100?Math.floor(ma/100)+'億'+(ma%100?(ma%100)*100+'万':''):ma*100+'万')+'年前';
 query('tLabel').textContent=plain;slider.setAttribute('aria-valuetext',plain);
 query('v1').textContent=m.toFixed(1); 
 query('r1').textContent='論文がまとめた推定の幅：'+l.toFixed(1)+'〜'+h.toFixed(1)+'％';
 query('b1').style.setProperty('--pct',100*m/45+'%');
 for (const [id,value] of [['c1',m]]) {query(id).setAttribute('cx',px(i));query(id).setAttribute('cy',py(value));}
 query('sel').setAttribute('x1',px(i));query('sel').setAttribute('x2',px(i));
 labels.forEach(a=>a.setAttribute('aria-pressed',Number(a.dataset.year)===ma));
}
labels.forEach(a=>a.addEventListener('click',event=>{const next=541-Number(a.dataset.year);if(next===Number(slider.value))return;slider.value=next;show(next);event.earthNumberOxygenChanged=true}));slider.addEventListener('input',()=>show(+slider.value));
document.querySelector('fieldset').hidden=false;show(+slider.value);
