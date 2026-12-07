const config = JSON.parse(document.getElementById('sc-data').textContent);
const byId = (s) => document.getElementById(s);
const range = byId('sc-range');
const whole = new Intl.NumberFormat('ja-JP');
const decimal = new Intl.NumberFormat('ja-JP',{minimumFractionDigits:2,maximumFractionDigits:2});

export function sampleAt(depthCm) {
  if (!Number.isInteger(depthCm) || depthCm < 0 || depthCm > 100) throw new RangeError('Depth must be an integer from 0 to 100 cm');
  const stockKgC = config.hypotheticalLayers.reduce((sum,layer)=>{
    const thickM = Math.max(0, Math.min(depthCm,layer.toCm) - layer.fromCm) / 100;
    return sum + config.areaM2 * thickM * (1 - layer.coarseVolumePct / 100) * layer.dryFineEarthKgM3 * layer.carbonPct / 100;
  },0);
  return {volumeL: depthCm * config.areaM2 * 10,stockKgC};
}
function update(speak=false) {
  const depth = range.valueAsNumber;
  const {volumeL,stockKgC}=sampleAt(depth);
  const volume=whole.format(volumeL)+' L';
  const stock=decimal.format(stockKgC)+' kg C';
  range.setAttribute('aria-valuetext','深さ'+depth+' cm');
  byId('sc-depth').textContent=depth+' cm';
  byId('sc-volume').textContent=volume;
  byId('sc-stock').textContent=stock;
  const y=38+depth*2.4;
  byId('sc-highlight').setAttribute('height',depth===0?0:(y-37).toFixed(1));
  byId('sc-marker').setAttribute('d','M242 '+y.toFixed(1)+'H271');
  byId('sc-svg-depth').setAttribute('y',String(y+5));
  byId('sc-svg-depth').textContent=depth+' cm';
  byId('sc-core-desc').textContent='仮想の土。0〜30 cmと30〜100 cmで性質が異なる。現在は深さ'+depth+' cmまでを選択。';
  document.querySelectorAll('[data-sc-to]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.scTo)===depth)));
  if (speak) byId('sc-announcement').textContent='深さ '+depth+' cm、体積 '+volume+'、有機炭素 '+stock+'。';
}
range.addEventListener('input',()=>update());
range.addEventListener('change',()=>update(true));
document.querySelectorAll('[data-sc-to]').forEach(b=>b.addEventListener('click',()=>{
  range.value=b.dataset.scTo; update(true);
}));
update();
byId('sc-controls').hidden=false;
