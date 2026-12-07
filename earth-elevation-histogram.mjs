const el = id => document.getElementById('eh-' + id);
const controls = el('controls');
const data = [["−11 〜 −10 km", "0.05%未満", "0.0", 1828.37269], ["−10 〜 −9 km", "0.05%未満", "0.0", 37793.398553], ["−9 〜 −8 km", "0.05%未満", "0.1", 111513.675945], ["−8 〜 −7 km", "0.1%", "0.3", 329535.709714], ["−7 〜 −6 km", "0.6%", "3.2", 3189419.585812], ["−6 〜 −5 km", "14.3%", "73.1", 73092668.766647], ["−5 〜 −4 km", "22.7%", "115.6", 115598461.94037], ["−4 〜 −3 km", "15.8%", "80.3", 80349398.578557], ["−3 〜 −2 km", "6.0%", "30.8", 30806680.164966], ["−2 〜 −1 km", "3.2%", "16.1", 16082825.319189], ["−1 〜 0 km", "8.2%", "42.0", 41971981.238382], ["0 〜 +1 km", "21.6%", "110.2", 110159523.312738], ["+1 〜 +2 km", "4.3%", "22.2", 22175969.784308], ["+2 〜 +3 km", "1.7%", "8.6", 8628974.565861], ["+3 〜 +4 km", "1.0%", "4.9", 4908909.983292], ["+4 〜 +5 km", "0.4%", "1.9", 1894506.864539], ["+5 〜 +6 km", "0.1%", "0.7", 713083.738763], ["+6 〜 +7 km", "0.05%未満", "0.0", 12322.311032], ["+7 〜 +8 km", "0.05%未満", "0.0", 223.199105], ["+8 〜 +9 km", "0.05%未満", "0.0", 3.02812]];
const peak = 6;
if (controls) {
 const input=el('range'), buttons=[...controls.querySelectorAll('button[data-eh-target]')];
 const bars=[...document.querySelectorAll('[data-eh-bar]')];
 function render(index, announce=true) {
  if (!Number.isInteger(index) || index<0 || index>=data.length) return;
  const [name, label, area, km2] = data[index];
  el('band').textContent=name;
  el('share').textContent=/未満|^0%$/.test(label) ? label : '約 ' + label;
  el('area').textContent=km2 < 50000 ? Math.round(km2).toLocaleString('ja-JP') + ' km²' : '約 ' + area + ' 百万 km²';
  input.value=String(index); input.setAttribute('aria-valuetext',name);
  bars.forEach((b,j)=>b.setAttribute('fill',j===index ? '#0033ad' : j<11 ? '#547fb8' : '#257f79'));
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.ehTarget)===index)));
  const x=56+index*18.5;
  el('cursor').setAttribute('d',`M${x-5} 223H${x+5}L${x} 216Z`);
  if(announce) el('status').textContent=name + '、' + label;
 }
 input.addEventListener('input',()=>render(Number(input.value)));
 buttons.forEach(b=>b.addEventListener('click',()=>render(Number(b.dataset.ehTarget))));
 render(peak,false); controls.hidden=false;
}
