import {compareArea,JAPAN_AREA} from './surface-area-model.mjs?v=surfacearea47';
const {sideFraction}=compareArea(JAPAN_AREA),scale=176*sideFraction;
const exact=document.querySelector('#exact-japan'),zoom=document.querySelector('#zoom-japan'),buttons=[...document.querySelectorAll('[data-zoom]')],cap=document.querySelector('#zoom-caption'),status=document.querySelector('#scale-status');
function size(el,w){el.setAttribute('width',w.toFixed(5));el.setAttribute('height',w.toFixed(5));}
function set(z,announce=false){
 const w=scale*z;size(zoom,w);zoom.setAttribute('x',(112-w/2).toFixed(5));zoom.setAttribute('y',(106-w/2).toFixed(5));
 cap.textContent=z===1?'等倍で表示':z+'倍に拡大';
 document.querySelector('#zoom-svg').setAttribute('aria-label','日本の正方形。一辺約615キロメートル。左の図と比べて'+(z===1?'等倍':z+'倍')+'で表示');
 for(const b of buttons)b.setAttribute('aria-pressed',String(+b.dataset.zoom===z));
 if(announce)status.textContent=cap.textContent+'。地球と日本の面積は変わりません。';
}
size(exact,scale);
for(const b of buttons)b.addEventListener('click',()=>set(+b.dataset.zoom,true));
set(16);document.querySelector('#surface-controls').hidden=false;
