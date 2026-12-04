export const DAY=1440, ORBIT=DAY*27.32166, LAST=Math.ceil(ORBIT), DAY27=27*DAY;
export function reading(input){
 const min=Math.max(0, Math.min(ORBIT, Number.isFinite(+input)?+input:0));
 const rounded=Math.round(min), days=Math.floor(rounded/DAY), wall=rounded%DAY;
 return {min,days,h:Math.floor(wall/60),m:wall%60,angleDay: (min%DAY)/DAY*360,angleOrbit:min/ORBIT*360,remaining:Math.round(ORBIT-min),done:min===ORBIT};
}
