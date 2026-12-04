export const YEAR_CYCLE=26000;
export const TILT=23.4;
export function axisAt(year) {
 if(!Number.isFinite(year))throw new TypeError('finite years required');
 const phase=((year%YEAR_CYCLE)+YEAR_CYCLE)%YEAR_CYCLE/YEAR_CYCLE;
 const θ=phase*2*Math.PI, r=TILT*Math.PI/180;
 return {phase, degrees:phase*360, vector:[Math.sin(r)*Math.cos(θ),Math.sin(r)*Math.sin(θ),Math.cos(r)]};
}
export function poleSeparation(year1,year2=0){
 const a=axisAt(year1).vector,b=axisAt(year2).vector;
 const cross=Math.hypot(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]);
 return Math.atan2(cross,a.reduce((s,n,i)=>s+n*b[i],0))*180/Math.PI;
}
