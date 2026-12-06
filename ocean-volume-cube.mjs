export const OCEAN_KM3=1_332_400_000;
export function cubeAt(ratio) {
 if(![.5,1,2].includes(ratio)) throw new RangeError('Unsupported comparison');
 return {sideKm:Math.cbrt(OCEAN_KM3)*ratio, volumeKm3:OCEAN_KM3*ratio**3, fraction:ratio**3};
}
const root=document.querySelector('#ocean-volume-cube');
const controls=root?.querySelector('.c77-controls');
if(controls){
 const buttons=[...controls.querySelectorAll('button')];
 const plot=root.querySelector('.c77-svg'),box=plot.querySelector('.c77-box');
 const mode=root.querySelector('#c77-mode'),title=root.querySelector('#c77-title'),status=root.querySelector('#c77-status');
 const rows={
  '.5':['比較用の箱　/　一辺','地球の海の量の8分の1。海水の量が変わったわけではありません。','地球の海の体積の8分の1'],
  '1':['地球の海　/　一辺','海水は約13億3,240万 km³。この箱が、地球の海と同じ量です。','地球の海と同じ体積'],
  '2':['比較用の箱　/　一辺','地球の海の量の8倍。たて・横・高さのすべてが2倍です。','地球の海の体積の8倍']
 };
 let active=1;
 controls.hidden=false;
 for(const b of buttons)b.addEventListener('click',ev=>{
  const r=Number(b.dataset.cubeRatio);if(r===active)return;
  const {sideKm}=cubeAt(r);
  const info=rows[r===.5?'.5':String(r)];
  const length=(Math.round(sideKm/10)*10).toLocaleString('ja-JP');
  active=r;ev.earthNumberCubeChanged=true;
  buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  box.setAttribute('transform','translate(180 115) scale('+r+')');
  plot.toggleAttribute('data-compare',r!==1);
  plot.setAttribute('aria-label',info[2]+'の立方体。一辺約'+length+'キロメートル。同じ縮尺で比較します。');
  mode.textContent=info[0];title.firstChild.textContent='約'+length+' ';status.textContent=info[1];
 });
}
