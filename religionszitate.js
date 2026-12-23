'use strict'
let religionsLesen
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
    if(halter.open)halter.close()
    einsetzen(f.id,zitat)
   }
  }
  element(tasten,'button','Verwerfen','verwerfen').onclick=()=>{
   leeren()
   getSelection().removeAllRanges()
  }
  bar.onmousedown=e=>e.preventDefault()
  document.addEventListener('selectionchange',()=>{
   if(document.querySelector('.belegmedium[open]'))return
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
   if(id==='ringleser')belegFilmLinks(vorschau,'3.7',beleg.von,beleg.bis,ziel?()=>{
    const back=dialog.querySelector('.leserueck')
    if(back)back.click()
    else{dialog.close();leseRueckweg(antwort(ziel))()}
   }:null)
   for(const btn of tasten.querySelectorAll('[data-ziel]'))btn.classList.toggle('ziel',btn.dataset.ziel===ziel)
   bar.hidden=false
  })
  if(halter!==document.body)halter.addEventListener('close',leeren)
 }
 zitatleiste(info,abschnitte,'infobox',document.body)
 zitatleiste(lesetext,verse,'ringleser',dialog)
 // Dieselben Textblöcke und Quellen wie in der eingebetteten Infobox.
 const fenster=document.getElementById('religionsinfo')
 const kopie=info.cloneNode(true)
 kopie.removeAttribute('id')
 fenster.append(kopie)
 const original=[...info.querySelectorAll('*')],elemente=kopie.querySelectorAll('*')
 const zielElement=new Map(abschnitte.map(({el})=>[el,elemente[original.indexOf(el)]]))
 const zeilen=abschnitte.map(({el,nr})=>({el:zielElement.get(el),nr}))
 zitatleiste(kopie,zeilen,'infobox',fenster)
 let zurueck
 function ringLesen(von,bis,rueck){
  const stellen=verse.filter(t=>t.nr>=von&&t.nr<=bis)
  leseSprung(dialog,stellen,rueck)
 }
 for(const box of [info,kopie])box.querySelector('a').onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault()
  const ausDialog=fenster.open
  if(ausDialog)fenster.close()
  ringLesen(2041,2047,ausDialog?zurueck:ziel?leseRueckweg(antwort(ziel)):null)
 }
 religionsLesen=(area,teil,thema,fund,ring=false)=>{
  schliesseTipp()
  ziel=area.id.replace('antwort-','')
  getSelection()?.removeAllRanges()
  zurueck=leseRueckweg(area,teil)
  if(fund){
   const stellen=fund.teile.map(({el,start})=>({
    el:fund.ring?el:zielElement.get(el),von:Math.max(0,fund.start-start),bis:fund.end-start
   }))
   return leseSprung(fund.ring?dialog:fenster,stellen,zurueck)
  }
  if(ring){
   if(ziel==='richter'&&thema===0)return ringLesen(1962,1964,zurueck)
   return ringLesen(2041,2047,zurueck)
  }
  let stellen
  if(ziel==='jesus'){
   const name=geschichtsKriterien.jesus[thema]?.[0]
   stellen=zeilen.filter(t=>t.el.tagName==='P'&&(!name||t.nr===name)&&t.el.closest('.glauben'))
  }else if(ziel==='richter')stellen=[zeilen.at(-1)]
  else{
   const el=zeilen[0].el,text=lesewortlaut(el.textContent)
   const grenze=text.indexOf(' und berufen')
   stellen=[{el,von:thema===1?grenze+5:text.indexOf('Alle drei'),bis:thema===0?grenze:text.indexOf('genannt.')+8}]
  }
  leseSprung(fenster,stellen,zurueck)
 }
 for(const f of fragen){
  const feld=antwort(f.id)
  feld.addEventListener('input',()=>{
   if(!feld.value.trim())loescheReligionsverlauf(f.id)
  })
  feld.addEventListener('focus',()=>{ziel=f.id})
  const leiste=document.createElement('div')
  leiste.className='belegquellen'
  feld.closest('.antwortfeld').before(leiste)
  element(leiste,'button','Infobox zitieren').onclick=()=>religionsLesen(feld)
  element(leiste,'button','Ringparabel zitieren').onclick=()=>religionsLesen(feld,null,null,null,true)
 }
 const id=location.hash.slice(1)
 if(new URLSearchParams(location.search).get('zitat')==='ring'&&fragen.some(f=>f.id===id)){
  history.replaceState(null,'',location.pathname+'#'+id)
  const zitat=sessionStorage.getItem('religionszitat')
  sessionStorage.removeItem('religionszitat')
  if(zitat)einsetzen(id,zitat)
 }
})()
