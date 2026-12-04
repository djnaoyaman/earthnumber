export const EARTH_RADIUS=6371; // km, NASA NSSDCA volumetric mean radius
export const EARTH_A=6378.137, EARTH_B=6356.752; // fixed reference ellipsoid, km
export const JAPAN_AREA=377975.64; // km², GSI, 2024-10-01
export function sphereArea(radius){if(!Number.isFinite(radius)||radius<=0)throw new RangeError('positive radius required');return 4*Math.PI*radius**2;}
export function oblateArea(a,b){if(![a,b].every(Number.isFinite)||b<=0||a<b)throw new RangeError('0 < b <= a required');if(a===b)return sphereArea(a);const e=Math.sqrt((1-b/a)*(1+b/a));return 2*Math.PI*a*a*(1+(b/a)**2*Math.atanh(e)/e);}
export function compareArea(area,total=sphereArea(EARTH_RADIUS)){if(![area,total].every(Number.isFinite)||area<=0||area>total)throw new RangeError('0 < area <= total required');return {side:Math.sqrt(area),worldSide:Math.sqrt(total),areaFraction:area/total,sideFraction:Math.sqrt(area/total),times:total/area};}
