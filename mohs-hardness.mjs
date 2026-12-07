const byId = (id) => document.getElementById(id);
const { minerals } = JSON.parse(byId('mh-data').textContent);
const A=byId('mh-a'), B=byId('mh-b');
let wiped=false;
export function trial(a,b){
 if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<1||a>10||b>10)throw new RangeError('Mohs rank 1–10 expected');
 const x=minerals[a-1],y=minerals[b-1];
 return { x,y,scratch:a===b?null:a>b,rankDiff:Math.abs(a-b),gpaDiff:x.gpa===null||y.gpa===null?null:Math.abs(x.gpa-y.gpa)};
}
const gpa=(m)=>m.gpa===null?'同試験では未測定':m.gpa.toFixed(m.gpa<10?2:1)+' GPa';
function draw(){
 const {x,y,scratch,rankDiff,gpaDiff}=trial(+A.value,+B.value);
 byId('mh-pair').textContent='A '+x.name+'（'+x.rank+'） → B '+y.name+'（'+y.rank+'）';
 byId('mh-tip').setAttribute('fill',x.color);
 byId('mh-base').setAttribute('fill',y.color);
 for(const k of ['mh-cut','mh-edge']) byId(k).toggleAttribute('hidden',!wiped||scratch!==true);
 byId('mh-dust').toggleAttribute('hidden',wiped);
 const message=!wiped?'こすった直後。白い跡は、粉かもしれません。':scratch===null?'同じ順位。この比較だけでは溝が残るか判定しません。':scratch?'粉をぬぐうと、Bの'+y.name+'に溝が残る。':'粉をぬぐうと、Bの'+y.name+'に溝は残らない。';
 byId('mh-outcome').textContent=message;
 byId('mh-diagram-desc').textContent='鉱物Aの'+x.name+'で鉱物Bの'+y.name+'をこする模型。'+message;
 byId('mh-wipe').textContent=wiped?'もう一度こする':'粉をぬぐう';
 [['a',x],['b',y]].forEach(([letter,m])=>{
   byId('mh-'+letter+'bar-name').textContent=letter.toUpperCase()+' '+m.name;
   byId('mh-'+letter+'val').textContent=gpa(m);
   byId('mh-'+letter+'bar').style.width=(m.gpa===null?0:m.gpa*5)+'%';
 });
 byId('mh-gap').textContent='モースの差 '+rankDiff+'段 ／ '+(gpaDiff===null?'同試験の値は比較不可':'この実験の差 '+gpaDiff.toFixed(2)+' GPa');
}
[A,B].forEach(c=>c.addEventListener('change',()=>{wiped=false;draw();}));
byId('mh-swap').addEventListener('click',()=>{[A.value,B.value]=[B.value,A.value];wiped=false;draw();});
byId('mh-wipe').addEventListener('click',()=>{wiped=!wiped;draw();});
draw();
byId('mh-controls').hidden=false;
