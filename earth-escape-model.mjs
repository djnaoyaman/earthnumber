// Educational point-mass model: imaginary coast in a vacuum, no vehicle model.
const GM=398600.435507, EARTH=6371, H=700, R=EARTH+H;
export const constants=Object.freeze({GM,EARTH,H,R,groundThreshold:Math.sqrt(2*GM/EARTH),threshold:Math.sqrt(2*GM/R)});
export const scenes=Object.freeze([
 Object.freeze({id:'orbit',v:Math.sqrt(GM/R),angle:0}),
 Object.freeze({id:'edge',v:constants.threshold,angle:0}),
 Object.freeze({id:'out',v:12,angle:0}),
 Object.freeze({id:'tilt',v:12,angle:30})
]);
export function track(id){
 const p=scenes.find(s=>s.id===id);if(!p)throw RangeError('unknown experiment scene');
 const gamma=p.angle*Math.PI/180, speed=p.v,vr=speed*Math.sin(gamma),vt=speed*Math.cos(gamma),h=R*vt;
 const eps=speed**2/2-GM/R, eccentricity=Math.sqrt(Math.max(0,1+2*eps*h*h/(GM*GM))), latus=h*h/GM;
 const n0=eccentricity<1e-7?0:Math.atan2(vr*h/GM,latus/R-1),points=[];
 let done=false;
 for(let i=0;i<=360;i++){
 const a=(2*Math.PI*i)/360,den=1+eccentricity*Math.cos(n0+a);
 if(den<=0){done=true;break;}
 const r=latus/den;
 if(r>4*EARTH){done=true;break;}
 points.push([r*Math.cos(a)/EARTH,r*Math.sin(a)/EARTH]);
 }
 return {id,eps,eccentricity,points,done,type: Math.abs(eps)<1e-10?'threshold':eps<0?'bound':'escape'};
}
