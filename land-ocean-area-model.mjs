export const STEP=100, OCEAN=71, OTHER=STEP-OCEAN;
export function tiles(randomize=false){
 const key=i=>randomize?(i*37+23)%STEP:i;
 return Array.from({length:STEP},(_,i)=>({i,kind:key(i)<OCEAN?'ocean':'other'}));
}
export const oceanTimes=OCEAN/OTHER;
