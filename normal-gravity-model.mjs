export const reference = Object.freeze({a:6378137,invF:298.257223563,equator:9.7803253359,pole:9.8321849378,standard:9.80665,heightGradient:0.000003086});
const f=1/reference.invF,e2=f*(2-f),k=(1-f)*reference.pole/reference.equator-1;
export function gravity(latitude,height) {
 if(!Number.isFinite(latitude)||Math.abs(latitude)>90||!Number.isFinite(height)||height<0||height>3000)throw new RangeError('latitude or ellipsoidal height outside exhibit range');
 const q=Math.sin(latitude*Math.PI/180)**2;
 return reference.equator*(1+k*q)/Math.sqrt(1-e2*q)-reference.heightGradient*height;
}
export const fixedScaleGrams = g => 1000*g/reference.standard;
