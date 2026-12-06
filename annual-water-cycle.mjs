const buttons=[...document.querySelectorAll('[data-focus]')];
const rows=[...document.querySelectorAll('[data-group]')];
const status=document.querySelector('[data-wc-status]');
const modes={
  all:'どの棒も同じ目盛りです。水が貯まっている量ではなく、1年で移動する量を示します。',
  land:'陸：降る116,500 − 大気へ戻る70,600 ＝ 海へ流出する45,900 km³/年。',
  sea:'海：蒸発449,400 − 降る403,500 ＝ 大気から陸へ渡る45,900 km³/年。',
  exchange:'海から陸へは大気を通り、陸から海へは川などを通ります。差し引きでは、どちらも45,900 km³/年。'
};
if(buttons.length&&status){
  buttons[0].parentElement.hidden=false;
  buttons.forEach(button=>button.addEventListener('click',()=>{
    const mode=button.dataset.focus;
    if(!Object.hasOwn(modes,mode))return;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    rows.forEach(r=>r.toggleAttribute('data-current',r.dataset.group===mode));
    status.textContent=modes[mode];
  }));
}
