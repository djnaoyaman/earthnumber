export const thickness = Object.freeze({grounded:2148, inclusive:1948, maximum:4757, tower:634, scale:5000});
export const pct = m => 100*m/thickness.scale;
export const towers = m => m/thickness.tower;
if (typeof document !== 'undefined') {
 const controls = document.querySelector('[data-ice-controls]');
 if(controls){
  const mount=document.querySelector('[data-ice-mean]');
  const shape=document.querySelector('[data-ice-shape]');
  const meanContext=document.querySelector('[data-ice-context]');
  const live=document.querySelector('[data-ice-status]');
  const modes=[...controls.querySelectorAll('button[data-mode]')];
  for (const button of modes) button.addEventListener('click',() => {
   const mode=button.dataset.mode, m=thickness[mode], context=mode==='grounded'?'棚氷を除く':'棚氷を含む';
   for(const option of modes)option.setAttribute('aria-pressed',String(option===button));
   mount.textContent=m.toLocaleString('ja-JP');meanContext.textContent=context;
   shape.style.setProperty('--ice-pct',pct(m)+'%');shape.setAttribute('data-m',String(m));
   live.textContent=context+'平均 '+m.toLocaleString('ja-JP')+'メートル。東京スカイツリーの高さの約'+towers(m).toFixed(2)+'倍。';
  });
  controls.hidden=false;
 }
}
