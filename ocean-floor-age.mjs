export const ageDistances = Object.freeze([10,20,40]);
export function ridgeDistance(ageMyr, cmPerYear) {
  if (!ageDistances.includes(ageMyr) || ![2,5].includes(cmPerYear)) return null;
  return ageMyr * cmPerYear * 10;
}
function init() {
  const b=document.getElementById('floor93-controls');
  if (!b) return;
  const format=new Intl.NumberFormat('ja-JP');
  const buttons=[...b.querySelectorAll('[data-select-age]')];
  const rows=[...document.querySelectorAll('.floor93-row')];
  const status=document.getElementById('floor93-status');
  for (const button of buttons) button.addEventListener('click',()=>{
    const age=Number(button.dataset.selectAge);
    if (!ageDistances.includes(age)) return;
    const ageLabel=format.format(age*100)+'万年前';
    document.querySelector('[data-age]').textContent=ageLabel;
    buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
    const values=rows.map(row=>{
      const d=ridgeDistance(age,Number(row.dataset.rate));
      const dx=d/2000*176;
      row.querySelector('[data-distance]').textContent=format.format(d);
      for (const marker of row.querySelectorAll('[data-age-mark]')) marker.setAttribute('transform',`translate(${200+Number(marker.dataset.ageMark)*dx} 0)`);
      return format.format(d);
    });
    status.textContent=`${ageLabel}。ゆっくり：片側${values[0]}キロメートル、速い：片側${values[1]}キロメートル。`;
  });
  b.hidden=false;
}
if (typeof document!=='undefined') init();
