export const DATA=Object.freeze({jupiter:Object.freeze([71488,66842]),earth:Object.freeze([6378.1,6356.8])});
export function flattening([a,b]){return (a-b)/a;}
export function silhouette(mode,planet){
  if(!Object.hasOwn(DATA,planet)||!['width','pole','scale'].includes(mode))throw new RangeError('Unknown diagram view');
  const [a,b]=DATA[planet];
  return {sx:mode==='scale'?a/DATA.jupiter[0]:1,sy:mode==='scale'?b/DATA.jupiter[0]:mode==='pole'?1:b/a};
}
const area=typeof document==='undefined'?null:document.querySelector('[data-jupiter-shape]');
if(area){
  const get=id=>area.querySelector('#'+id);
  const controls=get('jf-controls');
  const buttons=[...controls.querySelectorAll('[data-jf-view]')];
  const texts={
    width:['横幅を100とすると、木星の縦は93.50、地球の縦は99.67。','赤道の方向から見た形。横幅だけを同じにそろえています。点線は真円。','縦の長さ：横幅の'],
    pole:['北極の上から見ると、どちらも円に見えます。','横幅は同じ。回転軸に沿って見た輪郭だけを表示。横から見た扁平率は変わりません。','縦の長さ：横幅の'],
    scale:['同じ縮尺では、木星の横幅は地球の約11.2倍。','両方を赤道の方向から見た形。木星の横幅を100とすると、地球は約8.9です。','横の長さ：木星の']
  };
  function show(mode){
    const [line,note,label]=texts[mode];
    area.dataset.view=mode;
    for(const id of Object.keys(DATA)){
      const {sx,sy}=silhouette(mode,id);
      get('jf-'+id).setAttribute('transform','scale('+sx.toFixed(7)+' '+sy.toFixed(7)+')');
      get('jf-circle-'+id).toggleAttribute('hidden',mode!=='width');
      get('jf-value-'+id).textContent=((mode==='scale'?sx:sy)*100).toFixed(2)+'%';
      get('jf-axis-'+id).textContent=label;
    }
    get('jf-readout').textContent=line;
    get('jf-note').textContent=note;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.jfView===mode)));
  }
  buttons.forEach(b=>b.addEventListener('click',()=>show(b.dataset.jfView)));
  show('width');
  controls.hidden=false;
}
