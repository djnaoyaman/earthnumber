const root = document.querySelector('.ab');
const choices = {
  asphalt: {name:'黒い舗装', reflected:5, color:'#343945'},
  ocean: {name:'外洋', reflected:6, color:'#316ea3'},
  forest: {name:'森林', reflected:10, color:'#386044'}
};
if (root) {
 const options = root.querySelector('.ab-switch');
 const tile = root.querySelector('[data-ab-change]');
 const s = root.querySelector('[data-ab-status]');
 const apply = key => {
  if (!Object.hasOwn(choices,key)) return;
  const v = choices[key], rem = 100-v.reflected;
  tile.querySelector('h3').textContent=v.name;
  tile.querySelector('.ab-reflected').setAttribute('stroke-width',v.reflected*.6);
  tile.querySelector('.ab-remainder').setAttribute('stroke-width',rem*.6);
  tile.querySelector('.ab-swatch').setAttribute('fill',v.color);
  tile.querySelector('[data-reflected]').textContent=v.reflected;
  tile.querySelector('[data-remainder]').textContent=rem;
  s.textContent='新雪の80に対し、'+v.name+'は'+v.reflected+'。差は'+(80-v.reflected)+'ポイント。';
 };
 options.querySelectorAll('input').forEach(e=>e.addEventListener('change',()=>{if(e.checked)apply(e.value)}));
 options.hidden=false;
}
