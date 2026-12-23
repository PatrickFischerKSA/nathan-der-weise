'use strict'
// Positionen beziehen sich auf den unveränderten Antworttext.
function leseRueckweg(area,teil){
 const {value,selectionStart,selectionEnd}=area
 const start=teil?.start??selectionStart,end=teil?.end??selectionEnd
 return ()=>{
  if(!area.isConnected)return
  area.focus({preventScroll:true})
  if(area.value===value){
   area.setSelectionRange(start,end)
   const layer=area.previousElementSibling
   const mark=layer?.querySelector('mark[data-start="'+start+'"]')
   if(mark)layer.scrollTop=area.scrollTop=Math.max(0,mark.offsetTop-area.clientHeight/3)
  }
  area.scrollIntoView({block:'center',behavior:'instant'})
 }
}

// Normalisierte Zeichenpositionen zurück auf die Textknoten abbilden.
// So bleiben Kursivschrift und die Auswahl zum Zitieren erhalten.
function leseMarken(el,von,bis){
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
 const teile=[]
 let pos=0,leer=false
 for(let node=walker.nextNode();node;node=walker.nextNode()){
  let a,b
  for(let i=0;i<node.length;i++){
   if(/\s/.test(node.data[i])){leer=pos>0;continue}
   if(leer)pos++
   leer=false
   if(pos>=von&&pos<bis){a??=i;b=i+1}
   pos++
  }
  if(a!==undefined)teile.push({node,a,b})
 }
 return teile.map(({node,a,b})=>{
  const r=document.createRange()
  r.setStart(node,a)
  r.setEnd(node,b)
  const m=document.createElement('mark')
  m.className='lesefund'
  r.surroundContents(m)
  return m
 })
}

function leseSprung(dialog,stellen,rueck,hinweis=''){
 const kopf=dialog.querySelector('form')
 const taste=document.createElement('button')
 taste.type='button'
 taste.className='leserueck'
 taste.textContent='↩ Zur Aussage zurück'
 taste.onclick=()=>{
  getSelection()?.removeAllRanges()
  dialog.close()
  rueck()
 }
 if(rueck)kopf.prepend(taste)
 const marken=stellen.flatMap(({el,von,bis})=>{
  if(von!=null)return leseMarken(el,von,bis)
  el.classList.add('lesefund')
  return [el]
 })
 const ziel=marken[0]||stellen[0]?.el
 const info=document.createElement('small')
 if(hinweis){info.textContent=hinweis;kopf.append(info)}
 kopf.classList.add('lesekopf')
 dialog.showModal()
 const ausrichten=()=>{
  if(!dialog.open||!ziel)return
  const oben=dialog.getBoundingClientRect().top+kopf.offsetHeight+20
  const fuss=dialog.querySelector('.quellwahl,.religionswahl')
  const frei=dialog.clientHeight-kopf.offsetHeight-(fuss?.offsetHeight||0)-38
  dialog.scrollTop+=ziel.getBoundingClientRect().top-oben-Math.max(0,frei*.2)
 }
 ausrichten()
 let breite=dialog.clientWidth,hoehe=dialog.clientHeight
 const observer=new ResizeObserver(()=>{
  if(breite===dialog.clientWidth&&hoehe===dialog.clientHeight)return
  breite=dialog.clientWidth
  hoehe=dialog.clientHeight
  ausrichten()
 })
 observer.observe(dialog)
 dialog.addEventListener('close',()=>{
  observer.disconnect()
  taste.remove()
  info.remove()
  kopf.classList.remove('lesekopf')
  for(const m of marken){
   if(m.tagName==='MARK')m.replaceWith(...m.childNodes)
   else m.classList.remove('lesefund')
  }
  for(const {el} of stellen)el.normalize()
 },{once:true})
}
