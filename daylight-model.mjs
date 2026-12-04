const rad = Math.PI / 180;
export const HORIZON_DEG = -0.8333;
export const SEASONS = Object.freeze({
  june:  {label:'6月ごろ',decl:23.44, opposite:'dec'},
  dec:   {label:'12月ごろ',decl:-23.44,opposite:'june'},
  march: {label:'3月ごろ',decl:0,opposite:'sept'},
  sept:  {label:'9月ごろ',decl:0,opposite:'march'}
});
export function sunlight(lat, key) {
  if (!Number.isFinite(lat) || Math.abs(lat)>89 || !Object.hasOwn(SEASONS,key)) throw new RangeError('Invalid latitude/season');
  const a=Math.sin(lat*rad)*Math.sin(SEASONS[key].decl*rad);
  const b=Math.cos(lat*rad)*Math.cos(SEASONS[key].decl*rad);
  const horizon=Math.sin(HORIZON_DEG*rad);
  if (a-b >= horizon) return {min:1440,start:0,end:1440,status:'always'};
  if (a+b <= horizon) return {min:0,start:720,end:720,status:'never'};
  const d=Math.acos(Math.max(-1,Math.min(1,(horizon-a)/b)))/rad*4;
  return {min:2*d,start:720-d,end:720+d,status:'crossing'};
}
export function duration(min) {
  const n=Math.round(min);
  return {hours:Math.floor(n/60),minutes:n%60};
}
export function clock(min) {
  const {hours,minutes}=duration(min);
  return String(hours).padStart(2,'0')+':'+String(minutes).padStart(2,'0');
}
export function latitudeLabel(lat) {
  return lat===0?'赤道 0°':(lat>0?'北緯 ':'南緯 ')+Math.abs(lat).toLocaleString('ja-JP',{maximumFractionDigits:2})+'°';
}
