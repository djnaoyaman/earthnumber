(() => {
 'use strict';
 const controls=document.querySelector('#met-controls'), species=document.querySelector('#species'), display=document.querySelector('#picked-data');
 const stats=JSON.parse(document.querySelector('#met-species').textContent);
 const number=(n,max)=>new Intl.NumberFormat('ja-JP',{maximumFractionDigits:max}).format(n);
 function render() {
  const mode=controls.querySelector('input[name=axis]:checked').value;
  document.querySelectorAll('[data-panel]').forEach(figure => { figure.hidden=figure.dataset.panel!==mode; });
  document.querySelectorAll('[data-pick]').forEach(mark => { mark.toggleAttribute('hidden',mark.dataset.pick!==species.value); });
  const s=stats[species.value], mass=s.mass_g/1000, specific=s.oxygen_ml_h/mass;
  const label=document.createElement('strong');label.textContent=s.label;
  display.replaceChildren(label,document.createTextNode(`：体重${number(mass,5)} kg、体全体${number(s.oxygen_ml_h,1)} mL O₂/h、1 kgあたり${number(specific,1)} mL O₂/h/kg。`));
 }
 controls.addEventListener('change',render);
 render();
 controls.hidden=false;
})();
