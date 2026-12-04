export const spec=Object.freeze({massG:500, areaCm2:500, rhoFresh:1, rhoSea:1.025});
export function measure(percent, kind='fresh'){
 const fraction=Number.isFinite(+percent)?Math.max(0,Math.min(100,+percent))/100:0;
 if(kind!=='fresh'&&kind!=='salt')throw new RangeError('Unknown liquid');
 const waterDensity=kind==='salt'?spec.rhoSea:spec.rhoFresh;
 const meltG=spec.massG*fraction;
 const mlFresh=meltG/spec.rhoFresh,mlPreviouslyDisplaced=meltG/waterDensity;
 const floatingMl=mlFresh-mlPreviouslyDisplaced,landMl=mlFresh;
 return {percent:fraction*100,remainingG:spec.massG-meltG,meltG,mlFresh,mlPreviouslyDisplaced,
 floatingMl,landMl,floatingMm:floatingMl/spec.areaCm2*10,landMm:landMl/spec.areaCm2*10};
}
export const levelY=(mm)=>174-mm*7.7;
export function svgGeometry(result, side){
 const y=levelY(side==='float'?result.floatingMm:result.landMm);
 const scale=Math.sqrt(result.remainingG/spec.massG);
 return {waterY:y,waterHeight:259-y,iceScale:scale,iceY:side==='float'?y+32*scale:84,iceX:side==='float'?183:86};
}
