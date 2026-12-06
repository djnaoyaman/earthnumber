export function snowBudget(flux, albedoPercent) {
  if (!Number.isFinite(flux) || flux<0 || !Number.isInteger(albedoPercent) || albedoPercent<0 || albedoPercent>100) throw new RangeError('Invalid flux or albedo');
  const reflected=flux*albedoPercent/100;
  return {reflected, absorbed:flux-reflected};
}
if (typeof document !== 'undefined') {
  const get=s=>document.querySelector(s);
  const controls=get('[data-snow-controls]');
  if (controls) {
    const buttons=[...controls.querySelectorAll('button')];
    const states=[['fresh',90],['aged',50]];
    const available=new Set([100,300]);
    const apply=flux=>{
      if(!available.has(flux)) return;
      get('[data-incoming]').textContent=flux;
      const absorbed=[];
      for (const [id,albedo] of states) {
        const b=snowBudget(flux,albedo);
        get(`[data-snow-case="${id}"] [data-reflected]`).textContent=b.reflected;
        get(`[data-snow-case="${id}"] [data-absorbed]`).textContent=b.absorbed;
        absorbed.push(b.absorbed);
      }
      buttons.forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.flux)===flux)));
      get('[data-snow-status]').textContent=`日差し ${flux} W/m²。雪に入る分は新雪 ${absorbed[0]}、古い雪 ${absorbed[1]} W/m²。`;
    };
    buttons.forEach(x=>x.addEventListener('click',()=>apply(Number(x.dataset.flux))));
    controls.hidden=false;
  }
}
