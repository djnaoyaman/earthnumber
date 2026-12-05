export const R=287.04;
export const reference={t:20,p:101.325};
export const temperatures=[-10,0,20,40];
export const pressures=[80,90,101.325,110];
export function mass(t,p){
 if(!Number.isFinite(t)||!Number.isFinite(p)||t<=-273.15||p<=0) return NaN;
 return p*1000/(R*(t+273.15));
}
function sequence(i,base){let x=0,f=1/base;while(i){x+=f*(i%base);i=Math.floor(i/base);f/=base;}return x;}
export function dots(m){return Array.from({length:Math.round(m*100)},(_,i)=>[32+140*sequence(i+1,2),30+140*sequence(i+1,3)]);}
export const bar=m=>156*m/1.5;
