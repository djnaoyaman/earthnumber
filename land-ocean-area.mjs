import {tiles} from './land-ocean-area-model.mjs?v=landocean48';
const grid=document.querySelector('.area-grid');
const controls=document.querySelector('#area-controls');
const status=document.querySelector('#area-status');
const buttons=[...controls.querySelectorAll('[data-area-layout]')];
const cells=[...grid.children];
if(cells.length===100){
  controls.hidden=false;
  function render(layout){
    tiles(layout==='scattered').forEach(({kind},i)=>{
      cells[i].className='area-cell is-'+kind;
    });
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.areaLayout===layout)));
    status.textContent=(layout==='ordered'?'種類ごとに並べました。':'ばらばらに置きました。')+'海は71マス、海ではない部分は29マスです。';
  }
  buttons.forEach(b=>b.addEventListener('click',event=>{
    if(b.getAttribute("aria-pressed")!=="true"){render(b.dataset.areaLayout);event.earthNumberAreaChanged=true;}
  }));
}
