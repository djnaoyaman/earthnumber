const main=document.querySelector('#heat-storage');
const grid=main?.querySelector('.heat-grid'),controls=main?.querySelector('.heat-controls');
if(grid&&controls){
  const btns=[...controls.querySelectorAll('button')];
  const row=main.querySelector('[data-key=surface]');
  const caption=main.querySelector('#heat-caption');
  const total=main.querySelector('#heat-total');
  const title=main.querySelector('#heat-diagram-title');
  controls.hidden=false;
  for(const b of btns)b.addEventListener('click',event=>{
    const mode=b.dataset.heatMode;
    if(mode===grid.dataset.mode)return;
    grid.dataset.mode=mode;event.earthNumberHeatChanged=true;
    const depth=mode==='depth';
    btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    title.firstChild.textContent=depth?'浅い海に ':'海に ';
    total.textContent=depth?'約56':'91';
    caption.textContent=depth?'1個の意味は同じ。海の青を3色に分けると、水深700 mまでに約56個分が入ります。':'青の91個が海。残る9個分は、陸・氷の融解・大気に分かれます。';
    row.firstChild.nextSibling.textContent=depth?'表面〜700 m ':'海 ';
    row.querySelector('b').textContent=depth?'約56%':'91%';
    main.querySelector('[data-key=mid]').hidden=!depth;
    main.querySelector('[data-key=deep]').hidden=!depth;
    grid.setAttribute('aria-label',depth?'表面から700 mまで56、700〜2,000 mは28、2,000 mより深い海7、陸5、氷の融解3、大気1。1個は地球全体の約1パーセント。':'海91、陸5、氷の融解3、大気1。1個は全体のおよそ1パーセント。');
  });
}
