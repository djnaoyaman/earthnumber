const slider=document.getElementById('ozone-amount')
const set=slider.closest('fieldset')
const du=document.getElementById('oz-du')
const mm=document.getElementById('oz-mm')
const ruler=document.getElementById('oz-ruler')
const fill=document.getElementById('oz-fill')
const buttons=[...set.querySelectorAll('[data-du]')]
const render=n=>{
 const val=(n/100).toFixed(2)
 du.value=String(n);mm.value=val
 slider.setAttribute('aria-valuetext',n+' DU、'+val+'ミリメートル')
 ruler.setAttribute('aria-label',n+' DUのオゾンは0度、1気圧で'+val+'ミリメートル')
 const height=n*23/100
 fill.setAttribute('height',height.toFixed(2));fill.setAttribute('y',(145-height).toFixed(2))
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.du)===n)))
}
slider.addEventListener('input',()=>render(Number(slider.value)))
buttons.forEach(b=>b.addEventListener('click',event=>{
 if(Number(slider.value)===Number(b.dataset.du))return
 slider.value=b.dataset.du;render(Number(slider.value));event.earthNumberOzoneChanged=true
}))
set.hidden=false
