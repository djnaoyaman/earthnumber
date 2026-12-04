export const SUN=Object.freeze({radius:695700,min:147100000,ref:149600000,max:152100000});
export const MOON=Object.freeze({radius:1737.4,min:357000,ref:384400,max:407000});
export const angularMinutes=(radius,distance)=>{
  if(!Number.isFinite(radius)||!Number.isFinite(distance)||radius<=0||distance<=radius) throw new RangeError('Observer must be outside the object.');
  return 2*Math.asin(radius/distance)*10800/Math.PI;
};
export const equalMoonDistance=sunDistance=>sunDistance*MOON.radius/SUN.radius;
export const scale=7.45;
export function state(sd=SUN.ref,md=MOON.ref){
  const sun=angularMinutes(SUN.radius,sd);
  const moon=angularMinutes(MOON.radius,md);
  return {sun,moon,delta:sun-moon,sunR:sun*scale/2,moonR:moon*scale/2};
}
