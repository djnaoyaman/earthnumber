export const redNM=650;
export const scatteringRelativeToRed=nm=>(redNM/nm)**4;
const byId=id=>document.getElementById(id);
if(typeof document!=='undefined'&&byId('s139-input')){
 const input=byId('s139-input'), ratio=byId('s139-ratio'), bar=byId('s139-bar'), wave=byId('s139-wavelength'), live=byId('s139-announce'), buttons=[...document.querySelectorAll('[data-light]')];
 function update(announce=false){
  const nm=Number(input.value), result=scatteringRelativeToRed(nm), shown=result.toFixed(2);
  ratio.textContent=shown; wave.textContent=nm+' nm';
  bar.style.setProperty('--fraction',(100*result/7).toFixed(3)+'%');
  const text=nm+'ナノメートル、赤の'+shown+'倍';input.setAttribute('aria-valuetext',text);
  for(const button of buttons)button.setAttribute('aria-pressed',String(Number(button.dataset.light)===nm));
  if(announce)live.textContent=text;
 }
 for(const button of buttons)button.addEventListener('click',()=>{input.value=button.dataset.light;update(true);});
 input.addEventListener('input',()=>update());input.addEventListener('change',()=>update(true));
 update();byId('s139-controls').hidden=false;
}
