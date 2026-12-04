import {track,scenes} from './earth-escape-model.mjs';
const el=id=>document.getElementById(id),controls=el('escape-controls');
const labels={orbit:'地球の周りを回る',edge:'離れていく境目',out:'地表に沿う向きで離れる',tilt:'斜め外向きに離れる'};
let active='orbit';
function draw(id){
 const m=track(id),s=scenes.find(x=>x.id===id);
 el('escape-path').setAttribute('d',m.points.map(([x,y],i)=>(i?'L':'M')+(215+40*x).toFixed(2)+' '+(190-40*y).toFixed(2)).join(' '));
 el('escape-path').dataset.kind=m.type;
 const speed=s.v.toFixed(2)+' km/s'; el('escape-speed').textContent=speed;el('escape-kind').textContent=labels[id];
 const status=speed+'。'+labels[id]+'。'+(id==='tilt'?'地表に沿う向きから30度外向き。':'');
 el('escape-title').textContent=status;el('escape-status').textContent=status;
 for(const b of controls.querySelectorAll('button')) b.setAttribute('aria-pressed',String(b.dataset.track===id));
}
controls.addEventListener('click',e=>{const b=e.target.closest('[data-track]');if(!b||b.dataset.track===active)return;active=b.dataset.track;draw(active);e.earthNumberEscapeChanged=true;});
draw(active);controls.hidden=false;
