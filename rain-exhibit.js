'use strict';
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const areas = new Map([[1,1],[25,1],[100,1],[10000,100],[1000000,10000]]);
  const fmt = new Intl.NumberFormat('ja-JP');
  function model(inputArea,inputDepth){
    const area = Number(inputArea);
    const mm = Math.min(100, Math.max(0, Math.round(Number(inputDepth) || 0)));
    if(!areas.has(area)) throw new RangeError('Unknown rain area');
    const liters = area * mm;
    let perBottle = 1;
    while (liters > 100 * perBottle) perBottle *= 10;
    const perTile = areas.get(area);
    return {area, mm, liters, perTile, tiles:area/perTile, perBottle, full:Math.floor(liters/perBottle), partial:(liters%perBottle)/perBottle};
  }
  if(typeof module === 'object') module.exports = model;
  if(typeof document === 'undefined') return;
  const root=document.querySelector('#rain-volume');
  if(!root) return;
  const el=id=>root.querySelector('#'+id);
  const area=el('rainArea'), depth=el('rainMm');
  const land=el('rainTiles'), bottles=el('rainBottles');
  const tile=(x,y,size,highlight) => {const n=document.createElementNS(NS,'rect');Object.entries({x,y,width:size-1,height:size-1,class:highlight?'first':''}).forEach(([key,v])=>n.setAttribute(key,v));return n};
  const symbol = (x,y,filled) => {
    const n=document.createElementNS(NS,'use');
    n.setAttribute('href',filled ? '#rainBottleFilled' : '#rainBottleOutline');n.setAttribute('x',x);n.setAttribute('y',y);
    return n;
  };
  function render() {
    const m=model(area.value,depth.value);
    const prevArea=root.dataset.rainArea;
    const prevMm=root.dataset.rainMm;
    if(prevArea===String(m.area) && prevMm===String(m.mm)) return;
    root.dataset.rainArea=m.area;root.dataset.rainMm=m.mm;
    root.dataset.liters=m.liters;root.dataset.tileLiters=m.perTile*m.mm;
    el('rainMmLabel').textContent=m.mm+' mm';
    depth.setAttribute('aria-valuetext',m.mm+' ミリメートル');
    el('rainResult').textContent=fmt.format(m.liters);
    el('rainResult').parentElement.dataset.wide=m.liters>=100000;
    el('rainAreaReadout').textContent=m.area===1000000?'1 km²':fmt.format(m.area)+' m²';
    el('rainDepthReadout').textContent=m.mm+' mm';
    el('rainTileReadout').textContent='1マス '+fmt.format(m.perTile)+' m²';
    el('rainTileVolume').textContent=fmt.format(m.perTile*m.mm)+' L';
    el('rainCountReadout').textContent=m.liters===0 ? '水はたまりません' : '1記号 '+fmt.format(m.perBottle)+' L';
    el('rainPartialReadout').textContent=m.partial ? '最後の記号 '+fmt.format(m.liters % m.perBottle)+' L' : '';
    const h=m.mm*.9;
    const water=el('rainWater');
    water.setAttribute('height',h);
    water.setAttribute('y',105-h);
    const surface=el('rainSurface');
    surface.setAttribute('y1',105-h);
    surface.setAttribute('y2',105-h);
    surface.style.visibility=m.mm?'visible':'hidden';
    if (prevArea!==String(m.area)){
      const side=Math.sqrt(m.tiles);
      land.replaceChildren(...Array.from({length:m.tiles},(_,i)=>tile(25+(i%side)*10,11+Math.floor(i/side)*10,10,i===0)));
    }
    const nodes=Array.from({length:m.full},(_,i)=>symbol(8+(i%20)*7.5,16+Math.floor(i/20)*18,true));
    if(m.partial || !m.liters){
      const x=8+(m.full%20)*7.5, y=16+Math.floor(m.full/20)*18;
      nodes.push(symbol(x,y,false));
      if (m.partial){
        const partial=symbol(x,y,true), cut=el('rainFractionRect'); const phi=14*m.partial;
        cut.setAttribute('x',x);cut.setAttribute('y',y+14-phi);cut.setAttribute('height',phi);
        partial.setAttribute('clip-path','url(#rainFractionClip)');nodes.push(partial);
      }
    }
    bottles.replaceChildren(...nodes);
  }
  window.earthRain=Object.freeze({render});
  render();
  area.disabled=depth.disabled=false;
  root.querySelectorAll('[data-player="rain"] button').forEach(button=>{button.disabled=false;});
})();