const select=document.querySelector('#tc-select');
const figure=document.querySelector('.tc-figure');
const control=document.querySelector('.tc-controls');
const output=document.querySelector('#tc-output');
const descriptions=new Map([
 ['all','三つのものさしを表示中。'],
 ['height','高さ：左83.8 m、右約21.0 m。左のセコイアが高い。'],
 ['crown','平均樹冠幅：左32.5 m、右約41.8 m。右のオークが横に広い。'],
 ['trunk','幹の直径：左は根元最大11.1 m、右は円相当約2.2 m。測る位置・方法は異なります。']
]);
function update(){const mode=descriptions.has(select.value)?select.value:'all';figure.dataset.mode=mode;output.textContent=descriptions.get(mode);}
if(select&&figure&&control&&output){select.addEventListener('change',update);update();control.hidden=false;}
