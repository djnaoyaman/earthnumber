export const samples = Object.freeze([[0, 78.084, 20.947, 0.934], [1, 77.3, 20.7, 0.92], [2, 76.52, 20.53, 0.91], [3, 75.74, 20.32, 0.9], [4, 74.96, 20.11, 0.89]].map(Object.freeze));
export function portions(i){
  if(!Number.isInteger(i)||i<0||i>=samples.length) return null;
  const [w,n,o,a]=samples[i]; return [n,o,a,w,Number((100-n-o-a-w).toFixed(4))];
}
export function cells(i){
  const values=portions(i); if(!values)return null;
  const result=[];let lo=0;
  values.forEach((v,k)=>{const hi=lo+v;
    for(let m=Math.floor(lo);m<Math.ceil(hi);m++){const start=Math.max(lo,m)-m,end=Math.min(hi,m+1)-m;if(m<100&&end-start>1e-9)result.push([m,k,start,end-start]);}
    lo=hi;
  });return result;
}
