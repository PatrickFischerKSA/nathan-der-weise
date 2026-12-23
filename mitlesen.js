'use strict'
;(()=>{
 const liste=$('protokoll'),folge=$('folgen'),kapitel=$('kapitel')
 let aktiv=-1,automatisch=true,ausstehend=null
 const abschnitte=[]
 function springen(i,kapitelwahl=false){
  const [start,,titel]=hoertext[i]
  const bis=kapitelwahl?(hoertext.slice(i+1).find(t=>t[2])?.[0]??1831):hoerZeit(i,i).end
  const name=kapitelwahl?titel:'Transkript'
  abspielen(start,bis,name+' · '+zeit(start)+'–'+zeit(bis),hoerRueckweg||(antwortZiel&&ruecksprung(antwortZiel))||zurueck,false)
 }
 const zeilen=hoertext.map(([start,text,titel],i)=>{
  if(titel){
   element(liste,'h2',titel)
   kapitel.add(new Option(zeit(Math.floor(start))+' · '+titel,i))
  }
  abschnitte.push(kapitel.options.length-1)
  const knopf=element(liste,'div','','passage')
  knopf.setAttribute('role','button')
  knopf.tabIndex=i===0?0:-1
  element(knopf,'time',zeit(Math.floor(start)))
  element(knopf,'span',text)
  knopf.onclick=()=>{
   if(markierung())return
   springen(i)
  }
  return knopf
 })
 let zitat='',vorher=false,tausch=null
 const box=$('hoerzitat')
 function vorschauLink(fund){
  $('hoerVorschauLink')?.remove()
  if(!fund)return
  const auftrag=tausch
  const area=auftrag?.area||antwortZiel
  const teil=auftrag&&aussagen(area.value,leseHoerbelege(area.value,area.id.slice(8)))[auftrag.altBeleg.i]
  const ziel=area&&(teil?leseRueckweg(area,teil):vorschauRueckweg(area))
  const taste=belegTaste(box,'▶ Hörstelle und Transkript',()=>belegTon(fund,ziel&&(()=>{
   verwerfen()
   ziel()
  })))
  taste.id='hoerVorschauLink'
  $('zitatwahl').before(taste)
 }
 function markierung(){
  const sel=getSelection()
  if(!sel.rangeCount||sel.isCollapsed||!liste.contains(sel.anchorNode)||!liste.contains(sel.focusNode))return null
  return sel.getRangeAt(0)
 }
 function auswahlLeeren(){
  if(!tausch){verwerfen();return}
  zitat=''
  ersetzen.disabled=true
  $('zeitraum').textContent='Neuen Beleg für Antwort '+tausch.area.id.split('.').pop()+' markieren'
  $('vorschau').textContent='Bisher '+tausch.wert.slice(tausch.start,tausch.ende)
  vorschauLink(tausch.altBeleg.fund)
  box.hidden=false
 }
 function verwerfen(){
  if(box.hidden)return
  box.hidden=true
  tausch=null
  box.classList.remove('imTausch')
  ersetzen.hidden=true
  zitat=''
  if(markierung())getSelection().removeAllRanges()
  if(vorher){
   folgeModus(true)
   anzeigen(ausstehend??ton.currentTime,true)
  }
 }
 function uebernehmen(f){
  if(!zitat)return
  const area=$('antwort-'+f.id),pos=area.selectionEnd
  const davor=/\S$/.test(area.value.slice(0,pos))?' ':''
  const danach=/^[\p{L}\p{N}«]/u.test(area.value.slice(pos))?' ':''
  area.setRangeText(davor+zitat+danach,pos,pos,'end')
  area.dispatchEvent(new Event('input',{bubbles:true}))
  verwerfen()
  area.focus({preventScroll:true})
  area.scrollIntoView({block:'nearest'})
 }
 for(const f of hoerfragen){
  const knopf=element($('zitatwahl'),'button','Antwort '+f.id.slice(2))
  knopf.dataset.ziel=f.id
  knopf.title=f.q
  knopf.onmousedown=e=>e.preventDefault()
  knopf.onclick=()=>uebernehmen(f)
 }
 const ersetzen=element($('zitatwahl'),'button','Zitat und Zeit ersetzen')
 ersetzen.id='tauschen'
 ersetzen.hidden=true
 ersetzen.onmousedown=e=>e.preventDefault()
 document.addEventListener('hoertausch',e=>{
  verwerfen()
  ton.pause()
  getSelection().removeAllRanges()
  if(e.detail.nurVerlauf){austausch(e.detail);return}
  tausch=e.detail
  vorher=automatisch
  folgeModus(false)
  box.classList.add('imTausch')
  ersetzen.hidden=false
  auswahlLeeren()
  const i=hoertext.findIndex(([t])=>t>=tausch.von)
  liste.scrollTo({top:zeilen[Math.max(0,i)].offsetTop,behavior:'instant'})
  $('schrift').scrollIntoView({block:'nearest'})
 })
 document.addEventListener('input',e=>{
  if(tausch?.area===e.target)verwerfen()
 })
 ersetzen.onclick=()=>{
  if(!tausch||!zitat)return
  const auftrag=tausch,ersteWahl=zitat
  verwerfen()
  austausch(auftrag,ersteWahl)
 }
 function austausch({area,start,ende,wert,wahl,zwischen,altBeleg,aussage},ersteWahl){
  const alt=wert.slice(start,ende)
  const bezug=[...wahl]
  if(area.value!==wert||!area.isConnected)return
  function setze(text,bis,delta){
   area.setRangeText(text,start,bis,'select')
   area.dispatchEvent(new Event('input',{bubbles:true}))
   for(const [pos,i] of bezug)wahl.set(pos>start?pos+delta:pos,i)
   area.focus({preventScroll:true})
   area.scrollIntoView({block:'center'})
  }
  function einsetzen(auswahl,bis){
   const neu=auswahl+zwischen
   setze(neu,bis,neu.length-alt.length)
   const stand=area.value
   const rueck=document.createElement('button')
   rueck.className='tauschRueck'
   rueck.textContent='Ersetzung rückgängig machen'
   area.closest('.antwortfeld').after(rueck)
   area.addEventListener('input',()=>rueck.remove(),{once:true})
   rueck.onclick=()=>{if(area.value===stand)setze(alt,start+neu.length,0)}
   const erneut=text=>{
    if(area.value!==stand||!area.isConnected)return
    einsetzen(text,start+neu.length)
   }
   const detail={altBeleg,aussage,alt,neu,start,rueck,erneut}
   area.dispatchEvent(new CustomEvent('hoervergleich',{detail}))
  }
  if(ersteWahl)einsetzen(ersteWahl,ende)
  else{
   const erneut=text=>{if(area.value===wert&&area.isConnected)einsetzen(text,ende)}
   const detail={altBeleg,aussage,alt,neu:alt,start,erneut,nurVerlauf:true}
   area.dispatchEvent(new CustomEvent('hoervergleich',{detail}))
  }
 }
 function abbrechen(){
  const ziel=tausch
  verwerfen()
  if(ziel){
   ziel.area.focus()
   ziel.area.setSelectionRange(ziel.start,ziel.ende)
   ziel.area.scrollIntoView({block:'center'})
  }
 }
 element($('zitatwahl'),'button','Abbrechen').onclick=abbrechen
 document.addEventListener('selectionchange',()=>{
  const r=markierung()
  if(!r)return
  const woerter=[]
  let von,bis
  for(const [i,zeile] of zeilen.entries()){
   const text=zeile.querySelector('span').firstChild
   if(!r.intersectsNode(text))continue
   const teil=text.data.slice(r.startContainer===text?r.startOffset:0,r.endContainer===text?r.endOffset:undefined).trim()
   if(!teil)continue
   von??=i
   bis=i
   woerter.push(teil)
  }
  if(!woerter.length)return
  if(box.hidden)vorher=automatisch
  folgeModus(false)
  const quelle='Hörbeitrag, '+hoerZeit(von,bis).label
  const wortlaut='«'+woerter.join(' ')+'»'
  zitat=wortlaut+' ('+quelle+')'
  ersetzen.disabled=false
  $('zeitraum').textContent=(tausch?'Neuer Beleg · ':'Zitat einfügen · ')+quelle
  $('vorschau').textContent=wortlaut
  vorschauLink({...hoerZeit(von,bis),a:von,b:bis})
  box.hidden=false
 })
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('.belegmedium[open]'))abbrechen()})
 function folgeModus(an){
  automatisch=an
  folge.setAttribute('aria-pressed',String(an))
  folge.textContent=an?'Mitscrollen an':'Mitscrollen fortsetzen'
 }
 function anzeigen(t,sofort=false){
  if(hauptton.grenze&&t>=hauptton.grenze)t=hauptton.grenze-.001
  let l=0,r=hoertext.length
  while(l<r){
   const m=(l+r)>>1
   if(hoertext[m][0]<=t)l=m+1
   else r=m
  }
  const i=l-1
  if(aktiv===i&&!sofort)return
  if(aktiv>=0){
   zeilen[aktiv].removeAttribute('aria-current')
   zeilen[aktiv].tabIndex=-1
  }
  aktiv=i
  if(i<0){zeilen[0].tabIndex=0;return}
  const knopf=zeilen[i]
  knopf.tabIndex=0
  knopf.setAttribute('aria-current','true')
  kapitel.selectedIndex=abschnitte[i]
  if(!automatisch)return
  const weich=!sofort&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  liste.scrollTo({top:knopf.offsetTop-Math.max(0,(liste.clientHeight-knopf.offsetHeight)*.42),behavior:weich?'smooth':'instant'})
 }
 kapitel.onchange=()=>springen(+kapitel.value,true)
 folge.onclick=()=>{
  folgeModus(!automatisch)
  if(automatisch)anzeigen(ausstehend??ton.currentTime,true)
 }
 for(const event of ['wheel','touchmove'])liste.addEventListener(event,()=>folgeModus(false),{passive:true})
 liste.addEventListener('pointerdown',e=>{if(e.target===liste)folgeModus(false)})
 liste.addEventListener('keydown',e=>{
  if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(e.key))folgeModus(false)
  const i=zeilen.indexOf(e.target)
  if(i>=0&&(e.key==='Enter'||e.key===' ')){
   e.preventDefault()
   springen(i)
   return
  }
  const ziel={ArrowUp:i-1,ArrowDown:i+1,Home:0,End:zeilen.length-1}[e.key]
  if(i>=0&&zeilen[ziel]){
   e.preventDefault()
   zeilen[ziel].focus()
  }
 })
 ton.addEventListener('hoersprung',e=>{
  auswahlLeeren()
  ausstehend=e.detail
  folgeModus(true)
  anzeigen(ausstehend,true)
 })
 ton.addEventListener('playing',()=>{
  if(automatisch&&liste.getBoundingClientRect().top>innerHeight*.65)$('hoeren').scrollIntoView({block:'start'})
 })
 ton.addEventListener('timeupdate',()=>{
  if(ausstehend!==null&&Math.abs(ton.currentTime-ausstehend)<1)ausstehend=null
  if(ausstehend===null)anzeigen(ton.currentTime)
 })
 ton.addEventListener('seeked',()=>{ausstehend=null;anzeigen(ton.currentTime,true)})
 ton.addEventListener('ended',()=>anzeigen(-1))
 ton.addEventListener('error',()=>{ausstehend=null})
 anzeigen(ton.currentTime,true)
})()
