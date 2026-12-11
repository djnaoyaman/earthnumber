const get = id => document.getElementById(id);
const slider = get('d-speed'), presets = [...document.querySelectorAll('[data-speed]')];
const c = 343, f = 700;
export function calc(kmh) {
  const speed = kmh / 3.6;
  return { near:c*f/(c-speed), far:c*f/(c+speed), nearGap:(c-speed)/f, farGap:(c+speed)/f };
}
const path = (gap, direction) => {
  const step = 46 * gap;
  const marks = [];
  for (let x=180+direction*(10+step/2); x>=20&&x<=340; x+=direction*step) marks.push('M'+x.toFixed(2)+' 51V93');
  return marks.join('');
};
const render = (announce = false) => {
  const kmh = Number(slider.value), d = calc(kmh);
  const near=Math.round(d.near), far=Math.round(d.far);
  get('d-high').textContent = near; get('d-low').textContent = far;
  get('d-diff').textContent = Math.round(d.near-d.far);
  get('d-near-gap').textContent = d.nearGap.toFixed(2);
  get('d-far-gap').textContent = d.farGap.toFixed(2);
  get('d-speed-value').value = kmh+' km/h';
  slider.setAttribute('aria-valuetext','時速'+kmh+'キロメートル');
  get('d-left-waves').setAttribute('d',path(d.farGap,-1));
  get('d-right-waves').setAttribute('d',path(d.nearGap,1));
  get('d-arrow').style.visibility = kmh ? 'visible':'hidden';
  get('d-fig-desc').textContent = kmh ? '時速'+kmh+'キロメートル。進む側の波の間隔は'+d.nearGap.toFixed(2)+'メートル、後ろは'+d.farGap.toFixed(2)+'メートル。' : '音源が止まっていると、前後の波の間隔は同じです。';
  presets.forEach(button => button.setAttribute('aria-pressed',String(Number(button.dataset.speed)===kmh)));
  if (announce) get('d-status').textContent = '近づく音 '+near+' Hz、遠ざかる音 '+far+' Hz';
};
slider.addEventListener('input',()=>render());
slider.addEventListener('change',()=>render(true));
presets.forEach(button=>button.addEventListener('click',()=>{slider.value=button.dataset.speed;render(true)}));
render();
get('d-controls').hidden=false;
const Audio = window.AudioContext || window.webkitAudioContext;
let ctx, osc;
if (Audio) {
  get('d-listen').hidden=false;
  document.querySelectorAll('[data-tone]').forEach(button=>button.addEventListener('click',async()=>{
    try {
      ctx ||= new Audio(); await ctx.resume();
      if (osc) {try {osc.stop()} catch {}}
      const tone=button.dataset.tone, d=calc(Number(slider.value));
      const frequency=tone==='base'?f:d[tone];
      const source=ctx.createOscillator(), gain=ctx.createGain(), t=ctx.currentTime;
      osc=source;source.frequency.value=frequency;gain.gain.setValueAtTime(0,t);
      gain.gain.linearRampToValueAtTime(.035,t+.045);gain.gain.setValueAtTime(.035,t+.43);gain.gain.linearRampToValueAtTime(0,t+.51);
      source.connect(gain).connect(ctx.destination);source.start();source.stop(t+.52);
      source.onended=()=>{source.disconnect();gain.disconnect();if(osc===source)osc=null};
      get('d-audio-status').textContent=Math.round(frequency)+' Hz の短い合成音';
    } catch {get('d-audio-status').textContent='音を再生できませんでした。上の数値と図で比べられます。'}
  }));
}
