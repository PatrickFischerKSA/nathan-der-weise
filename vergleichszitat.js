'use strict'
const lesestellen={}
function vergleichLesen(id,zeile){
 schliesseTipp()
 ton.pause()
 const dialog=$(id)
 dialog.showModal()
 const ziel=zeile||(id==='ringleser'?dialog.querySelector('[data-vers="2033"]'):$('glaubensfreiheit'))
 ziel.scrollIntoView({block:'center'})
}
function lesereferenz(id,a,b){
 const titel=id==='ringleser'?'Lessing, Nathan der Weise, Akt III, 7. Auftritt, V. ':'Porträt Moses Mendelssohn, Abs. '
 return '('+titel+a+(a===b?'':'–'+b)+')'
}
function lesewortlaut(text){
 return text.replace(/\s+/g,' ').trim()
}
function pruefeLesestelle(z){
 const q=z.q
 z.leseart=q.wert.startsWith('(Lessing')?'ringleser':'mendelssohn'
 const zeilen=lesestellen[z.leseart]
 const bereich=q.wert.match(/(\d+)(?:–(\d+))?\)$/)
 const a=Number(bereich?.[1]),b=Number(bereich?.[2]||a)
 const auszug=zeilen.filter(t=>t.nr>=a&&t.nr<=b)
 z.zeile=auszug[0]?.el
 const wort=lesewortlaut(z.wort)
 const stimmt=wort&&auszug.some(t=>t.nr===a)&&auszug.some(t=>t.nr===b)&&
  lesereferenz(z.leseart,a,b)===q.wert&&lesewortlaut(auszug.map(t=>t.el.textContent).join(' ')).includes(wort)
 z.art='offen'
 z.info=stimmt?'Der Wortlaut steht an der angegebenen Stelle. Erklären Sie, wie er Ihre Aussage stützt.':'Prüfen Sie den Wortlaut im Lesetext und markieren Sie die Stelle erneut.'
 q.art=stimmt?'richtig':'teil'
 q.info=stimmt?'Der angegebene Textbereich enthält das Zitat.':'Wortlaut und Quellenangabe lassen sich so nicht zuordnen.'
}
function vergleichsQuellen(leiste,area){
 const ring=verseAufbauen($('ringverse'),'3.7')
 for(const el of ring)if(+el.dataset.vers>=2033&&+el.dataset.vers<=2047)el.classList.add('rat')
 const abs=[...$('mendelssohn').querySelectorAll('p:not(.denkfrage,.quellen)')]
 abs.forEach((el,i)=>el.dataset.abs=i+1)
 lesestellen.mendelssohn=abs.map((el,i)=>({el,nr:i+1}))
 lesestellen.ringleser=ring.map(el=>({el,nr:+el.dataset.vers}))
 $('zumRing').onclick=()=>{
  $('mendelssohn').close()
  vergleichLesen('ringleser')
 }
 for(const [id,zeilen] of Object.entries(lesestellen)){
  const dialog=$(id)
  const titel=id==='ringleser'?'Ringparabel · III, 7 · V. 2033–2047':'Mendelssohn · Handeln und Glauben'
  const auf=element(leiste,'button',titel+' · Zitieren')
  auf.setAttribute('aria-haspopup','dialog')
  auf.onclick=()=>vergleichLesen(id)
  const bar=element(dialog,'div','','quellwahl')
  const info=element(bar,'span','')
  info.setAttribute('aria-live','polite')
  const taste=element(bar,'button','In Vergleichsantwort übernehmen')
  let zitat=''
  function auswahl(){
   zitat=''
   taste.disabled=true
   info.textContent='Markieren Sie eine Textstelle für die Vergleichsfrage.'
   const sel=getSelection()
   if(!dialog.open||!sel.rangeCount||sel.isCollapsed)return
   const r=sel.getRangeAt(0)
   if(!dialog.contains(r.commonAncestorContainer))return
   const teile=[]
   for(const {el,nr} of zeilen){
    if(!r.intersectsNode(el))continue
    const teil=r.cloneRange()
    if(!el.contains(r.startContainer))teil.setStart(el,0)
    if(!el.contains(r.endContainer))teil.setEnd(el,el.childNodes.length)
    const wort=lesewortlaut(teil.toString())
    if(wort)teile.push({wort,nr})
   }
   if(!teile.length)return
   const quelle=lesereferenz(id,teile[0].nr,teile.at(-1).nr)
   const text=teile.map(t=>t.wort).join(' ')
   if(!/\p{L}/u.test(text))return
   info.textContent='«'+(text.length>64?text.slice(0,61)+'…':text)+'» '+quelle
   zitat='«'+text+'» '+quelle
   taste.disabled=false
  }
  auswahl()
  document.addEventListener('selectionchange',()=>{if(dialog.open)auswahl()})
  dialog.addEventListener('close',auswahl)
  taste.onmousedown=e=>e.preventDefault()
  taste.onclick=()=>{
   if(!zitat)return
   getSelection().removeAllRanges()
   dialog.close()
   einsetzen(zitat)
  }
 }
 function einsetzen(zitat){
  const pos=area.selectionEnd
  const davor=pos&&!/\s$/.test(area.value.slice(0,pos))?' ':''
  const danach=/^[\p{L}\p{N}«]/u.test(area.value.slice(pos))?' ':''
  area.setRangeText(davor+zitat+danach,pos,pos,'end')
  area.dispatchEvent(new Event('input',{bubbles:true}))
  location.hash='H.4'
  area.focus({preventScroll:true})
  area.scrollIntoView({block:'center'})
 }
 if(new URLSearchParams(location.search).get('zitat')==='ring'){
  history.replaceState(null,'',location.pathname+'#H.4')
  const zitat=sessionStorage.getItem('ringzitat')
  sessionStorage.removeItem('ringzitat')
  if(zitat)einsetzen(zitat)
 }
}
