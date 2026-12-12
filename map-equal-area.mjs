const rad = Math.PI / 180;
const states = [0,35,55], halfSin = Math.sin(rad);
const projectMerc = phi => Math.atanh(Math.sin(phi));
export function region(lat) {
 if (!states.includes(lat)) throw new RangeError('unsupported latitude');
 const s = Math.sin(lat * rad);
 const north = Math.asin(s + halfSin), south = Math.asin(s - halfSin);
 const mercHeight = (projectMerc(north) - projectMerc(south)) / rad * 18;
 const equalHeight = (Math.sin(north) - Math.sin(south)) / rad * 18;
 return {north,south,mercHeight,equalHeight,mercRatio:mercHeight/(36*Math.atanh(halfSin)/rad),equalRatio:equalHeight/(36*halfSin/rad)};
}
const app = typeof document === 'undefined' ? null : document.querySelector('[data-e147]');
if (app) {
 const get = k => app.querySelector('[data-area-'+k+']');
 const bs = [...get('controls').querySelectorAll('button')];
 function show(lat,announce) {
  const r = region(lat);
  bs.forEach(b => b.setAttribute('aria-pressed',String(Number(b.dataset.latitude)===lat)));
  for (const type of ['merc','equal']) {
   const h = r[type+'Height'];
   get(type+'-rect').setAttribute('height',h.toFixed(4));
   get(type+'-rect').setAttribute('y',(158-h).toFixed(4));
   get(type).textContent=r[type+'Ratio'].toFixed(2);
  }
  const label = lat ? '北緯'+lat+'°' : '赤道';
  get('caption').textContent=label;
  if (announce) get('announce').textContent=label+'。メルカトル '+r.mercRatio.toFixed(2)+'倍、正積円筒 '+r.equalRatio.toFixed(2)+'倍。';
 }
 bs.forEach(b => b.addEventListener('click',()=>show(Number(b.dataset.latitude),true)));
 show(55,false);
 get('controls').hidden=false;
}
