const data=JSON.parse(document.getElementById('mc-data').textContent);
const controls=document.getElementById('mc-controls');
const buttons=[...controls.querySelectorAll('button[data-edition]')];
const count=document.getElementById('mc-count'), edition=document.getElementById('mc-edition'), net=document.getElementById('mc-net');
const text=document.getElementById('mc-remainder'), figureDescription=document.getElementById('mc-desc'), zoom=document.getElementById('mc-zoom-net');
const [prior,latest]=data.snapshots;
const fullRows=Math.floor(prior.validSpecies/data.columns);
const baseRemainder=prior.validSpecies%data.columns;
const delta=latest.validSpecies-prior.validSpecies;
if (delta===data.netDifference && fullRows===62 && baseRemainder===39 && delta===13 && data.columns===100) {
  function show(id) {
    const chosen=data.snapshots.find(snapshot=>snapshot.edition===id);
    if(!chosen)return;
    const compared=chosen===latest;
    const [year,month]=id.split('-').map(Number);
    const n=chosen.validSpecies;
    edition.textContent=year+'年'+month+'月版';
    count.textContent=n.toLocaleString('ja-JP');
    const trailing=n%data.columns;
    net.toggleAttribute('hidden',!compared);
    zoom.toggleAttribute('hidden',!compared);
    text.textContent=(compared?'青39粒と茶13粒で52粒。全体は6,200＋52。':'青39粒。全体は6,200＋39。');
    figureDescription.textContent=edition.textContent+'の'+count.textContent+'種。100粒の列が'+fullRows+'列、最後に'+trailing+'粒。'+(compared?'うち13粒を二つの版の件数差として示します。':'');
    buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.edition===id)));
  }
  controls.addEventListener('click',event=>{
    const button=event.target.closest('button[data-edition]');
    if(button)show(button.dataset.edition);
  });
  controls.addEventListener('keydown',event=>{
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key) || !buttons.includes(event.target))return;
    event.preventDefault();
    const index=event.key==='Home'?0:event.key==='End'?buttons.length-1:(buttons.indexOf(event.target)+1)%buttons.length;
    buttons[index].focus();show(buttons[index].dataset.edition);
  });
  controls.hidden=false;
}
