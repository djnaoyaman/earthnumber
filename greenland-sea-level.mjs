const modes = Object.freeze({
  full: Object.freeze({value:7.42, max:8, unit:"m", label:"全融解を仮定", ticks:["8 m","6","4","2","0"]}),
  record: Object.freeze({value:13.5, max:20, unit:"mm", label:"1992〜2020年の寄与", ticks:["20 mm","15","10","5","0"]}),
});
const controls=document.querySelector("[data-green-controls]");
if(controls){
  const get = selector => document.querySelector(selector);
  const buttons=Array.from(controls.querySelectorAll("[data-case]"));
  const ticks=Array.from(document.querySelectorAll("[data-tick]"));
  const present=(key)=>{
    if(!Object.hasOwn(modes,key)) return;
    const {value,max,unit,label,ticks:labels}=modes[key];
    const result=value+" "+unit;
    const scale="0〜"+max+" "+unit+"の目盛り";
    get("[data-green-plot]").style.setProperty("--green-rise", (Math.round(value/max*10000)/100)+"%");
    get("[data-green-value]").textContent=result;
    get("[data-green-tag]").textContent=label;
    get("[data-green-scale]").textContent=scale;
    ticks.forEach((tick,index)=>tick.textContent=labels[index]);
    buttons.forEach(button=>button.setAttribute("aria-pressed", String(button.dataset.case===key)));
    get("[data-green-status]").textContent=label+"、"+result+"。"+scale+"。";
  };
  buttons.forEach(button=>button.addEventListener("click",()=>present(button.dataset.case)));
  controls.hidden=false;
}
