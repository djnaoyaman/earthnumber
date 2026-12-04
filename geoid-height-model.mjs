// EGM2008 2.5' NGA values via the PROJ data archive, rounded to the millimetre for internal consistency.
export const samples=Object.freeze([{"id":"tokyo","name":"東京付近","lat":35.68,"lon":139.77,"N":36.372,"h_example":100,"H_example":63.628},{"id":"reykjavik","name":"レイキャビク付近","lat":64.15,"lon":-21.94,"N":66.484,"h_example":100,"H_example":33.516},{"id":"indian","name":"インド洋の赤道上","lat":0,"lon":80,"N":-102.592,"h_example":100,"H_example":202.592}].map(Object.freeze));
export const factors=Object.freeze([1,3]);
export function compare(id,h=100,factor=1){
 const row=samples.find(p=>p.id===id);
 if(!row||!Number.isFinite(h)||!factors.includes(factor))throw new RangeError('bad geoid display');
 return {id:row.id,N:row.N,h,H:h-row.N,factor,displayOffset:factor*row.N};
}
