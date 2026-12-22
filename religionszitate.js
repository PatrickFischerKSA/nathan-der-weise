'use strict'
;(()=>{
 const fragen=geschichtsfragen.filter(f=>f.info)
 const info=document.getElementById('religionstext')
 const dialog=document.getElementById('religionsring')
 const lesetext=document.getElementById('ringlesetext')
 const antwort=id=>document.getElementById('antwort-'+id)
 let ziel
 // Einzelne Textblöcke halten auch bei spaltenübergreifender Auswahl die Wortgrenzen fest.
 const abschnitte=[]
 for(const block of info.children){
  if(block.classList.contains('glauben')){
   for(const karte of block.children){
    const nr=karte.querySelector('h4').textContent
    for(const el of karte.children)abschnitte.push({el,nr})
   }
  }else abschnitte.push({el:block,nr:block.querySelector('b').textContent})
 }
 const verse=verseAufbauen(lesetext,'3.7').map(el=>({el,nr:+el.dataset.vers}))
 erfasseReligionstext(abschnitte,verse)
 function einsetzen(id,zitat){
  const feld=antwort(id),pos=feld.selectionEnd
  const links=feld.value.slice(0,pos),rechts=feld.value.slice(pos)
  const davor=links&&!/[\s([]$/.test(links)?' ':''
  const danach=rechts&&!/^[\s.,!?:;)\]]/.test(rechts)?' ':''
  feld.setRangeText(davor+zitat+danach,pos,pos,'end')
  merkeReligionszitate(id,[zitat])
  feld.dispatchEvent(new Event('input',{bubbles:true}))
  history.replaceState(null,'',location.pathname+'#'+id)
  feld.focus({preventScroll:true})
  feld.scrollIntoView({block:'center'})
 }
 function zitatleiste(quelle,zeilen,id,halter){
  const bar=element(halter,'div','','religionswahl')
  bar.hidden=true
  bar.setAttribute('role','group')
  bar.setAttribute('aria-label','Zitat in eine Verständnisfrage übernehmen')
  const vorschau=element(bar,'div','','belegvorschau')
  vorschau.setAttribute('aria-live','polite')
  const tasten=element(bar,'div','','belegziele')
  let beleg
  function leeren(){
   bar.hidden=true
   beleg=null
  }
  for(const f of fragen){
   const btn=element(tasten,'button','Frage '+f.info+' · '+f.titel)
   btn.dataset.ziel=f.id
   btn.onclick=()=>{
    if(!beleg)return
    const zitat=beleg.zitat
    leeren()
    getSelection().removeAllRanges()
    if(dialog.open)dialog.close()
    einsetzen(f.id,zitat)
   }
  }
  element(tasten,'button','Verwerfen','verwerfen').onclick=()=>{
   leeren()
   getSelection().removeAllRanges()
  }
  bar.onmousedown=e=>e.preventDefault()
  document.addEventListener('selectionchange',()=>{
   const sel=getSelection()
   if(!sel.rangeCount||sel.isCollapsed){
    if(!bar.contains(document.activeElement))leeren()
    return
   }
   const r=sel.getRangeAt(0)
   if(!quelle.contains(r.commonAncestorContainer))return leeren()
   beleg=leseAuswahl(r,zeilen,id)
   if(!beleg)return leeren()
   vorschau.textContent=beleg.vorschau
   for(const btn of tasten.querySelectorAll('[data-ziel]'))btn.classList.toggle('ziel',btn.dataset.ziel===ziel)
   bar.hidden=false
  })
  if(halter===dialog)dialog.addEventListener('close',leeren)
 }
 zitatleiste(info,abschnitte,'infobox',document.body)
 zitatleiste(lesetext,verse,'ringleser',dialog)
 for(const f of fragen){
  const feld=antwort(f.id)
  feld.addEventListener('input',()=>{
   if(!feld.value.trim())loescheReligionsverlauf(f.id)
  })
  feld.addEventListener('focus',()=>{ziel=f.id})
  const leiste=document.createElement('div')
  leiste.className='belegquellen'
  feld.closest('.antwortfeld').before(leiste)
  element(leiste,'button','Infobox zitieren').onclick=()=>{
   ziel=f.id
   const stelle=f.id==='jesus'?info.querySelector('.glauben'):f.id==='richter'?info.lastElementChild:info
   stelle.scrollIntoView({block:'start'})
  }
  element(leiste,'button','Ringparabel zitieren').onclick=()=>{
   ziel=f.id
   getSelection().removeAllRanges()
   dialog.showModal()
   lesetext.querySelector('[data-vers="2043"]').scrollIntoView({block:'center'})
  }
 }
 const id=location.hash.slice(1)
 if(new URLSearchParams(location.search).get('zitat')==='ring'&&fragen.some(f=>f.id===id)){
  history.replaceState(null,'',location.pathname+'#'+id)
  const zitat=sessionStorage.getItem('religionszitat')
  sessionStorage.removeItem('religionszitat')
  if(zitat)einsetzen(id,zitat)
 }
})()
