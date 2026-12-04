export function noonProjection(latitude, declination) {
 if(!Number.isFinite(latitude)||!Number.isFinite(declination)||Math.abs(latitude)>90||Math.abs(declination)>23.44)throw new RangeError('out of range');
 const altitude=90-Math.abs(latitude-declination);
 const fraction=altitude>0?Math.sin(altitude*Math.PI/180):0;
 return {altitude, fraction,relativePerSquareMetre:100*fraction, oneSquareMetreBeamFootprint: fraction?1/fraction:null};
}
export function beamGeometry(p) {
 const x=160,y=116, u=p.oneSquareMetreBeamFootprint;
 if(u===null || u>5)return null;
 const a=p.altitude*Math.PI/180, width=26*u, start=x-width/2, end=x+width/2;
 const dx=87*Math.cos(a),dy=87*Math.sin(a);
 const cutA=[start-dx,y-dy], cutB=[cutA[0]+26*Math.sin(a),cutA[1]-26*Math.cos(a)];
 const points=[[start,y],[end,y],[end-dx,y-dy],[start-dx,y-dy]];
 if(p.altitude<89.999) {
  const shift=26*Math.cos(a); cutA[0]-=Math.cos(a)*shift/2;cutA[1]-=Math.sin(a)*shift/2;
  cutB[0]=cutA[0]+26*Math.sin(a);cutB[1]=cutA[1]-26*Math.cos(a);
 }
 return {points, start,end,y,cutA,cutB};
}
