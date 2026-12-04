export const equatorial=6378137,inverseFlattening=298.257223563,flattening=1/inverseFlattening,
 polar=equatorial*(1-flattening), halfMarathon=21097.5, radiusDifference=equatorial-polar,
 diameterDifference=2*radiusDifference, supported=Object.freeze([1,30]);
export function section(px,amplification=1){
 if(!Number.isFinite(px)||px<=0||!supported.includes(amplification))throw new RangeError('unsupported section dimensions');
 const rx=px/2,ry=rx*(1-amplification*flattening);
 return {rx,ry,poleOffset:rx-ry,amplification};
}
