export const HEAT_PER_KG = Object.freeze({melt:334,warm:335.3,steam:2256.4});
export const VIEW_MAX_KG = 7;
export const ENERGY_CHOICES = Object.freeze([334,1000,2256.4]);
export function massFor(energy){
 if(typeof energy!=='number'||!ENERGY_CHOICES.includes(energy))throw new RangeError('Invalid exhibit energy');
 return Object.fromEntries(Object.entries(HEAT_PER_KG).map(([key,perKg])=>[key,energy/perKg]));
}
if(typeof document!=='undefined'){
 const controls=document.querySelector('[data-heat91-controls]');
 if(controls){
  const buttons=[...controls.querySelectorAll('button')];
  const status=document.querySelector('[data-heat91-status]');
  const energyLabel=document.querySelector('[data-heat91-available]');
  const digits=new Intl.NumberFormat('ja-JP',{minimumFractionDigits:2,maximumFractionDigits:2});
  const energyFormat=new Intl.NumberFormat('ja-JP',{maximumFractionDigits:1});
  const rows=[...document.querySelectorAll('[data-heat91-row]')];
  function draw(energy,announce){
   const masses=massFor(energy);energyLabel.textContent=energyFormat.format(energy);
   for(const row of rows){
    const m=masses[row.dataset.heat91Row];
    row.querySelector('[data-heat91-mass]').textContent=digits.format(m);
    row.querySelector('.heat91-fill').style.width=(100*m/VIEW_MAX_KG)+'%';
   }
   for(const b of buttons)b.setAttribute('aria-pressed',String(Number(b.dataset.energy)===energy));
   if(announce) status.textContent=energyFormat.format(energy)+' kJ。とける氷 '+digits.format(masses.melt)+' kg、温まる水 '+digits.format(masses.warm)+' kg、水蒸気になる水 '+digits.format(masses.steam)+' kg。';
  }
  controls.addEventListener('click',e=>{
   const b=e.target.closest('button[data-energy]');if(b)draw(Number(b.dataset.energy),true);
  });
  controls.hidden=false;draw(1000,false);
 }
}
