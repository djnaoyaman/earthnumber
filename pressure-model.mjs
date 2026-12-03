/** U.S. Standard Atmosphere 1976, metric geometric altitude within one lapse layer. */
export const SEA_KPA = 101.325;
export const MAX_M = 10000;
const EARTH_RADIUS_M = 6356766;
const BASE_K = 288.15;
const LAPSE_K_PER_M = .0065;
const EXPONENT = 9.80665 * 28.9644 / (8314.32 * LAPSE_K_PER_M);
export const frame = Object.freeze({ left:114, right:456, top:61, bottom:348 });
export function measure(m) {
  if (!Number.isFinite(m) || m < 0 || m > MAX_M) throw RangeError('Geometric altitude: 0–10000 m');
  const geopotentialM = EARTH_RADIUS_M * m / (EARTH_RADIUS_M + m);
  const fraction = (1 - LAPSE_K_PER_M * geopotentialM / BASE_K) ** EXPONENT;
  const altitudeKm=m/1000;
  return {geometricM:m, geopotentialM, altitudeKm, kPa:SEA_KPA*fraction, seaPct:100*fraction,
    x:frame.left+(frame.right-frame.left)*fraction,
    y:frame.bottom-(frame.bottom-frame.top)*m/MAX_M};
}
export function outline() {
  const pair = ({x,y}) => x.toFixed(3)+','+y.toFixed(3);
  const samples = Array.from({length:101},(_,i)=>measure(i*100));
  return `M${frame.left},${frame.bottom} L${samples.map(pair).join(' L')} L${frame.left},${frame.top} Z`;
}
export const formats = v => ({km:v.altitudeKm.toFixed(1), kPa:v.kPa.toFixed(1), seaPct:String(Math.round(v.seaPct))});
