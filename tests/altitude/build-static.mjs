import {readFile,writeFile} from 'node:fs/promises';
import {measure,outline} from '../../pressure-model.mjs';
const html=new URL('../../altitude-pressure.html',import.meta.url);
const s=await readFile(html,'utf8');
const n=measure(5000);
const next=s.replace(/(<path id="pressure-shape" d=")[^"]*(")/,`$1${outline()}$2`)
 .replace(/(<line id="selected-pressure-line" x1="114" x2=")[^"]*(" y1=")[^"]*(" y2=")[^"]*(")/,
   (_,a,b,c,d)=>a+n.x.toFixed(3)+b+n.y.toFixed(3)+c+n.y.toFixed(3)+d)
 .replace(/(<circle id="selected-pressure-dot" cx=")[^"]*(" cy=")[^"]*(")/,
   (_,a,b,c)=>a+n.x.toFixed(3)+b+n.y.toFixed(3)+c)
 .replace(/(<circle id="selected-altitude-tick" cx="114" cy=")[^"]*(")/,(_,a,b)=>a+n.y.toFixed(3)+b);
if(process.argv.includes('--check')) {if(next!==s) throw Error('The static 5 km artwork no longer matches the model');}
else await writeFile(html,next);
