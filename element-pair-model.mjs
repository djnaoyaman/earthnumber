const weight={O:15.999,Fe:55.845,Si:28.085,Mg:24.305,Ti:47.867,Al:26.982,Mn:54.938,Ca:40.078,Na:22.990,K:39.098,P:30.974};
export const oxides=Object.freeze([['Si',1,2,60.6],['Ti',1,2,.7],['Al',2,3,15.9],['Fe',1,1,6.7],['Mn',1,1,.10],['Mg',1,1,4.7],['Ca',1,1,6.4],['Na',2,1,3.1],['K',2,1,1.8],['P',2,5,.1]]);
export const oxideTotal=oxides.reduce((s,row)=>s+row[3],0);
const crust={O:0};
for(const [element,atoms,ox,mass] of oxides){
 const ratio=weight[element]*atoms/(weight[element]*atoms+weight.O*ox);
 crust[element]=100*mass*ratio/oxideTotal;
 crust.O+=100*mass*(1-ratio)/oxideTotal;
}
const showKeys=['Fe','O','Si','Mg'];
crust.other=100-showKeys.reduce((s,key)=>s+crust[key],0);
export const earth=Object.freeze({Fe:32.0,O:29.7,Si:16.1,Mg:15.4,other:6.8});
export const crustModel=Object.freeze(crust);
export const keys=Object.freeze([...showKeys,'other']);
export const names=Object.freeze({Fe:'鉄',O:'酸素',Si:'ケイ素',Mg:'マグネシウム',other:'その他'});
export const reads=key=>[crustModel[key],earth[key]].map(n=>Number(n.toFixed(1)));
