import {measure, formats} from './pressure-model.mjs';
const page=document.querySelector('[data-altitude-work]');
if(page){
  const find=id=>page.querySelector('#'+id);
  const control=find('altitude-input'), line=find('selected-pressure-line'), dot=find('selected-pressure-dot'), guide=find('selected-altitude-tick');
  const read={km:find('read-altitude'), kPa:find('read-kpa'), seaPct:find('read-sea-pct')};
  const summary=find('pressure-summary');
  function render(){
    const v=measure(control.valueAsNumber), label=formats(v);
    for(const key of Object.keys(read)) read[key].textContent=label[key];
    line.setAttribute('x2',v.x.toFixed(3));
    line.setAttribute('y1',v.y.toFixed(3));
    line.setAttribute('y2',v.y.toFixed(3));
    dot.setAttribute('cx',v.x.toFixed(3));
    dot.setAttribute('cy',v.y.toFixed(3));
    guide.setAttribute('cy',v.y.toFixed(3));
    control.setAttribute('aria-valuetext',`海面から ${label.km} キロメートル。気圧は ${label.kPa} キロパスカル、海面の ${label.seaPct} パーセント`);
    summary.textContent=`海面から ${label.km} km：${label.kPa} kPa。海面の ${label.seaPct}%。`;
  }
  control.addEventListener('input',render);
  render();
  page.dataset.ready='true';
  control.disabled=false;
}
