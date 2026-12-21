'use strict'
;(()=>{
 const liste=$('protokoll'),folge=$('folgen'),kapitel=$('kapitel')
 let aktiv=-1,automatisch=true,ausstehend=null
 const abschnitte=[]
 function springen(i){
  const [start]=hoertext[i]
  abspielen(start,null,'Gesamter Beitrag · 30:31',zurueck,false)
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
   verwerfen()
   springen(i)
  }
  return knopf
 })
 let zitat='',vorher=false
 const box=$('hoerzitat')
 function markierung(){
  const sel=getSelection()
  if(!sel.rangeCount||sel.isCollapsed||!liste.contains(sel.anchorNode)||!liste.contains(sel.focusNode))return null
  return sel.getRangeAt(0)
 }
 function verwerfen(){
  if(box.hidden)return
  box.hidden=true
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
 element($('zitatwahl'),'button','Abbrechen').onclick=verwerfen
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
  const beginn=zeit(Math.floor(hoertext[von][0]))
  const ende=zeit(Math.floor(hoertext[bis+1]?.[0]??1825))
  const quelle='Hörbeitrag, '+beginn+'–'+ende
  const wortlaut='«'+woerter.join(' ')+'»'
  zitat=wortlaut+' ('+quelle+')'
  $('zeitraum').textContent='Zitat einfügen · '+quelle
  $('vorschau').textContent=wortlaut
  box.hidden=false
 })
 document.addEventListener('keydown',e=>{if(e.key==='Escape')verwerfen()})
 function folgeModus(an){
  automatisch=an
  folge.setAttribute('aria-pressed',String(an))
  folge.textContent=an?'Mitscrollen an':'Mitscrollen fortsetzen'
 }
 function anzeigen(t,sofort=false){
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
 kapitel.onchange=()=>springen(+kapitel.value)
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
   verwerfen()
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
  verwerfen()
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
