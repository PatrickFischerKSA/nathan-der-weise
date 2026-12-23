const $=id=>document.getElementById(id)
const rom=['','I','II','III','IV']
const nameVon=a=>'Akt '+rom[a.akt]+' · '+(a.akt==='2'?'Predigtteil ':'Szene ')+a.szene
const schluessel=a=>a.akt+'.'+a.szene
const seiten=s=>'S. '+s.replace('-','–')
const antworten=new Map()
let speicher=true,aktiv,pdf,seite,aufruf=0
function add(parent,typ,inhalt='',klasse=''){
 const e=document.createElement(typ)
 e.textContent=inhalt
 e.className=klasse
 parent.append(e)
 return e
}
for(const a of abschnitte){
 $('scene').add(new Option(nameVon(a)+' · '+a.titel,schluessel(a)))
 for(const f of a.fragen){
  try{antworten.set(f.id,localStorage.getItem('messias-v1-'+f.id)||'')}catch{speicher=false}
 }
}
function fortschritt(){
 const n=[...antworten.values()].filter(t=>t.trim()).length
 $('progress').textContent=n+' von 34 bearbeitet'
 $('saved').textContent=speicher?'Lokal gespeichert':'Nur in diesem Tab'
}
let groesse,wechsel,rueckziel
function verwerfeZiel(){
 rueckziel=null
 $('blatt').querySelectorAll('.fundstelle').forEach(el=>el.classList.remove('fundstelle'))
 $('pdfNav').hidden=true
 $('pdfStatus').textContent=''
}
function merkeZiel(area,teil,zitat){
 if(!area)return
 const {start=area.selectionStart,end=area.selectionEnd}=teil||{}
 rueckziel={area,start,end,wert:area.value,zitat}
 $('pdfZurueck').textContent='↩ '+(teil?'Zur Aussage':start!==end?'Zur Markierung':'Zur Antwort')+' zurück'
 $('pdfNav').hidden=false
}
$('pdfZurueck').onclick=()=>{
 if(!rueckziel)return
 const {area,start,end,wert}=rueckziel
 if(wechsel)beendeWechsel()
 schliesseTipp()
 getSelection()?.removeAllRanges()
 verwerfeZiel()
 if(!area.isConnected)return
 area.focus({preventScroll:true})
 if(area.value===wert){
  area.setSelectionRange(start,end)
  const layer=area.previousElementSibling
  const mark=layer?.querySelector('mark[data-start="'+start+'"]')
  if(mark)area.scrollTop=layer.scrollTop=Math.max(0,mark.offsetTop-area.clientHeight/3)
 }
 area.scrollIntoView({block:'center',behavior:'instant'})
}
function markiereText(container){
 const ziel=rueckziel
 if(!ziel||!container?.isConnected)return
 const spans=[...container.querySelectorAll('span[data-y]')]
 const bereich=messiasStellen[ziel.area.id]?.[seite]
 const wort=ziel.zitat?.seite===seite&&normBeleg(ziel.zitat.wort||'')
 let treffer=[],meldung=''
 if(wort){
  let text=''
  const laengen=spans.map(el=>(text+=normBeleg(el.textContent)).length)
  for(let i=text.indexOf(wort);i>=0;i=text.indexOf(wort,i+wort.length)){
   const teile=spans.filter((el,j)=>laengen[j]>i&&(laengen[j-1]||0)<i+wort.length)
   treffer.push(...teile)
  }
  if(treffer.length)meldung='Zitat im Zusammenhang'
 }
 if(!treffer.length&&bereich){
  treffer=spans.filter(el=>+el.dataset.y>=bereich[0]&&+el.dataset.y<=bereich[1])
  if(treffer.length)meldung='Lesestelle zu Frage '+ziel.area.id.slice(2)
 }
 $('pdfStatus').textContent='S. '+seite+' · '+(meldung||'Keine eindeutige Markierung')
 for(const el of treffer)el.classList.add('fundstelle')
 if(!treffer.length)return
 const blatt=$('blatt'),rahmen=blatt.getBoundingClientRect(),r=treffer[0].getBoundingClientRect()
 blatt.scrollTop+=r.top-rahmen.top-Math.min(55,blatt.clientHeight*.17)
 blatt.scrollLeft+=r.left-rahmen.left-16
}
function beendeWechsel(){
 wechsel=null
 $('wechsel').hidden=true
 $('bisher').textContent=''
 leereZitat()
}
$('abbruch').onclick=()=>{
 const {area,start,end}=wechsel
 beendeWechsel()
 verwerfeZiel()
 area.focus()
 area.setSelectionRange(start,end)
 area.scrollIntoView({block:'nearest'})
}
function starteWechsel(area,z,text,von,auswahl,rueck){
 if(!area.isConnected||area.value!==text)return
 schliesseTipp()
 const start=z.start,end=z.q?.end??z.end
 wechsel={area,start,end,text,z,auswahl,rueck}
 $('wechselTitel').textContent='Zitat in Antwort '+area.id.slice(2)+' ersetzen'
 $('bisher').textContent=text.slice(start,end)
 $('wechsel').hidden=false
 springe(von,area,z.aussage||z)
 $('wechsel').scrollIntoView({block:'start'})
}
function ersetzeBeleg(auftrag,zitat){
 if(wechsel!==auftrag)return
 const {area,start,end,text,z,auswahl,rueck}=auftrag
 beendeWechsel()
 verwerfeZiel()
 if(!area.isConnected||area.value!==text)return
 const zwischen=z.q?text.slice(z.end,z.q.start).trim():''
 const neu=zitat+zwischen
 const alt=text.slice(start,end)
 const zuordnung=[...auswahl]
 function tausche(wert,bis,delta){
  area.setRangeText(wert,start,bis,'select')
  area.dispatchEvent(new Event('input',{bubbles:true}))
  for(const [pos,i] of zuordnung)auswahl.set(pos>start?pos+delta:pos,i)
  area.focus()
  area.scrollIntoView({block:'nearest'})
 }
 getSelection().removeAllRanges()
 tausche(neu,end,neu.length-alt.length)
 const stand=area.value
 rueck.hidden=false
 rueck.onclick=()=>{
  if(area.value===stand)tausche(alt,start+neu.length,0)
 }
}

function leereZitat(){
 $('ziele').replaceChildren()
 $('auswahl').textContent=wechsel?'Markieren Sie den neuen Beleg auf dieser Seite.':'Text im Stück markieren und als Zitat in eine Antwort übernehmen.'
 $('zitate').hidden=!pdf||seite===1
}
async function textebene(blatt,papier){
 const {TextLayer}=await import('./pdfjs/pdf.min.mjs')
 const viewport=blatt.getViewport({scale:1})
 const container=add(papier,'div','','pdfText')
 const content=await blatt.getTextContent()
 const layer=new TextLayer({container,viewport,textContentSource:content})
 await layer.render()
 let i=0
 for(const item of content.items){
  if(typeof item.str!=='string')continue
  const el=layer.textDivs[i++]
  if(el)el.dataset.y=Math.round(blatt.view[3]-item.transform[5])
 }
 // Die Fusszeile der Verlagsausgabe steht im Textstrom vor dem Stück.
 for(const el of container.querySelectorAll('span')){
  if(parseFloat(el.style.top)>93)el.remove()
 }
 if(!papier.isConnected)return
 let breite
 const anpassen=()=>{
  if(!papier.isConnected)return
  const w=papier.getBoundingClientRect().width
  if(w===breite)return
  const neueBreite=breite!==undefined
  breite=w
  container.style.transform='scale('+(w/viewport.width)+')'
  markiereText(container)
  if(neueBreite&&rueckziel&&!wechsel){
   requestAnimationFrame(()=>{
    const r=container.querySelector('.fundstelle')?.getBoundingClientRect()
    const sicht=$('blatt').getBoundingClientRect()
    if(!r||!container.isConnected||sicht.bottom<0||sicht.top>innerHeight)return
    if(r.top<$('pdfNav').getBoundingClientRect().bottom||r.top<0||r.bottom>innerHeight){
     $('seitenleiste').scrollIntoView({block:'start',behavior:'instant'})
    }
   })
  }
 }
 groesse=new ResizeObserver(anpassen)
 groesse.observe(papier)
 anpassen()
}
function fundort(vorher){
 const teile=abschnitte.filter(a=>{
  const [von,bis]=a.seiten.split('-').map(Number)
  return seite>=von&&seite<=bis
 })
 const a=teile[0]
 if(a.akt==='2')return 'Akt II · Predigt'
 if(teile.length===1)return nameVon(a)
 const grenze=new RegExp(teile[1].szene+'\\.?\\s*Szene','i')
 return nameVon(grenze.test(vorher)?teile[1]:a)
}
function zitiere(f,text){
 verwerfeZiel()
 const feld=$(f.id),pos=feld.selectionEnd
 const davor=feld.value.slice(0,pos),danach=feld.value.slice(pos)
 feld.setRangeText((/\S$/.test(davor)?' ':'')+text+(/^[\p{L}\p{N}]/u.test(danach)?' ':''),pos,pos,'end')
 feld.dispatchEvent(new Event('input',{bubbles:true}))
 getSelection().removeAllRanges()
 leereZitat()
 feld.focus()
 feld.scrollIntoView({block:'nearest'})
}
document.addEventListener('selectionchange',()=>{
 const sel=getSelection(),ebene=$('blatt').querySelector('.pdfText')
 if(!ebene||!sel.rangeCount||sel.isCollapsed||!ebene.contains(sel.anchorNode)||!ebene.contains(sel.focusNode))return
 const r=sel.getRangeAt(0),vor=document.createRange()
 vor.selectNodeContents(ebene)
 vor.setEnd(r.startContainer,r.startOffset)
 const fragment=r.cloneContents()
 fragment.querySelectorAll('br').forEach(br=>br.replaceWith(' '))
 const wortlaut=fragment.textContent.replace(/\s+/g,' ').trim()
 if(!wortlaut)return
 const start=fundort(vor.toString()),ende=fundort(vor.toString()+wortlaut)
 $('ziele').replaceChildren()
 if(start!==ende){
  $('auswahl').textContent='Diese Auswahl umfasst zwei Szenen. Markieren Sie jede Szene einzeln.'
  return
 }
 const quelle='('+start+', S. '+seite+')'
 const zitat='«'+wortlaut+'» '+quelle
 $('auswahl').textContent='«'+(wortlaut.length>84?wortlaut.slice(0,81)+'…':wortlaut)+'» '+quelle
 if(wechsel){
  const auftrag=wechsel
  const b=add($('ziele'),'button','Zitat und Quelle ersetzen','ersatzOK')
  b.onmousedown=e=>e.preventDefault()
  b.onclick=()=>ersetzeBeleg(auftrag,zitat)
  return
 }
 for(const f of aktiv.fragen){
  const b=add($('ziele'),'button','Zitat in Antwort '+f.id.slice(2))
  b.onmousedown=e=>e.preventDefault()
  b.onclick=()=>zitiere(f,zitat)
 }
})
async function zeigeSeite(n){
 const nr=++aufruf
 seite=Math.max(1,Math.min(55,n))
 n=seite
 $('pdfStatus').textContent='S. '+n+' wird geladen …'
 groesse?.disconnect()
 leereZitat()
 $('seite').value=n
 $('links').disabled=n<=1
 $('rechts').disabled=n>=55
 document.querySelectorAll('[data-seite]').forEach(e=>e.setAttribute('aria-pressed',String(+e.dataset.seite===n)))
 if(!pdf){
  if(!laedtKlasse)$('pdfStatus').textContent='S. '+n+' · Bitte PDF öffnen'
  return
 }
 $('blatt').textContent='Seite wird geladen …'
 try{
  const blatt=await pdf.getPage(n)
  const canvas=document.createElement('canvas')
  const viewport=blatt.getViewport({scale:2.5})
  canvas.width=viewport.width
  canvas.height=viewport.height
  canvas.setAttribute('aria-label','Seite '+n+' von Nathan Messias')
  await blatt.render({canvasContext:canvas.getContext('2d'),viewport}).promise
  if(nr!==aufruf)return
  const papier=document.createElement('div')
  papier.className='papier'
  papier.append(canvas)
  $('blatt').replaceChildren(papier)
  $('blatt').scrollTo(0,0)
  if(n>1)try{await textebene(blatt,papier)}catch{if(nr===aufruf)$('auswahl').textContent='Die Textauswahl ist auf dieser Seite nicht verfügbar.'}
  if(nr!==aufruf)return
  if(!$('blatt').querySelector('.pdfText span'))$('pdfStatus').textContent='Seite '+n
 }catch{if(nr===aufruf)$('blatt').textContent='Seite konnte nicht angezeigt werden. Öffnen Sie die Ausgabe im PDF-Programm.'}
}
for(let i=1;i<=55;i++)$('seite').add(new Option('Seite '+i,i))
$('seite').onchange=()=>zeigeSeite(+$('seite').value)
$('links').onclick=()=>zeigeSeite(seite-1)
$('rechts').onclick=()=>zeigeSeite(seite+1)
$('zoom').onclick=()=>{
 const gross=$('blatt').classList.toggle('gross')
 $('zoom').textContent=gross?'Einpassen':'Vergrössern'
 $('zoom').setAttribute('aria-pressed',String(gross))
}
$('laden').onclick=()=>$('datei').click()
$('datei').onchange=async()=>{
 const file=$('datei').files[0]
 if(!file)return
 $('datei').value=''
 $('dateiInfo').textContent='Die PDF wird auf Ihrem Gerät geöffnet …'
 try{
  await oeffneBuch(await file.arrayBuffer())
 }catch{$('dateiInfo').textContent='Bitte öffnen Sie die 55-seitige PDF-Ausgabe von Nathan Messias. Die Seitenangaben beziehen sich auf diese Fassung.'}
}
async function oeffneBuch(daten){
  const lib=await import('./pdfjs/pdf.min.mjs')
  lib.GlobalWorkerOptions.workerSrc='./pdfjs/pdf.worker.min.mjs'
  const buch=await lib.getDocument({data:daten,isEvalSupported:false}).promise
  if(buch.numPages!==55){buch.destroy();throw Error()}
  pdf?.destroy()
  pdf=buch
  document.querySelectorAll("#questions textarea").forEach(el=>el.dispatchEvent(new Event("buchwechsel")))
  $('laden').textContent='PDF wechseln'
  document.body.classList.add('mitText')
  $('seitenleiste').hidden=$('blatt').hidden=false
  $('dateiInfo').textContent=''
  await zeigeSeite(seite)
  if(rueckziel)$('seitenleiste').scrollIntoView({block:'start'})
}
let laedtKlasse=false
async function klassenAusgabe(){
 const speicherort='nathan-messias-klasse-v1'
 const hash=new URLSearchParams(location.hash.slice(1))
 let code=hash.get('klasse')
 if(code)history.replaceState(null,'',location.pathname+location.search+'#1.1')
 else try{code=sessionStorage.getItem(speicherort)}catch{}
 if(!code||laedtKlasse)return
 laedtKlasse=true
 $('laden').disabled=true
 $('dateiInfo').textContent='Die Klassenausgabe wird geöffnet …'
 try{
  if(!/^[A-Za-z0-9_-]{43}$/.test(code))throw Error()
  const bytes=Uint8Array.from(atob(code.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
  const key=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt'])
  const res=await fetch('./messias-klasse.dat')
  if(!res.ok)throw Error()
  const data=new Uint8Array(await res.arrayBuffer())
  const buch=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},key,data.subarray(12))
  await oeffneBuch(buch)
  try{sessionStorage.setItem(speicherort,code)}catch{}
  $('laden').hidden=true
 }catch{
  $('dateiInfo').textContent='Die Klassenausgabe konnte nicht geöffnet werden. Prüfen Sie die Verbindung und öffnen Sie den vollständigen Klassenlink erneut.'
 }finally{
  laedtKlasse=false
  $('laden').disabled=false
 }
}
function springe(n,area,teil,zitat){
 schliesseTipp()
 merkeZiel(area,teil,zitat)
 zeigeSeite(n)
 if(pdf)$('seitenleiste').scrollIntoView({block:'start'})
 else if(!laedtKlasse)$('datei').click()
}
function aufgabe(a,f){
 const box=add($('questions'),'section','','aufgabe')
 const label=add(box,'label')
 label.htmlFor=f.id
 add(label,'b','Frage '+f.id.slice(2)+' · '+seiten(f.seiten))
 label.append(f.q)
 const leiste=add(box,'div','','seiten')
 const [von,bis=von]=f.seiten.split('-').map(Number)
 for(let n=von;n<=bis;n++){
  const b=add(leiste,'button','S. '+n)
  b.dataset.seite=n
  b.onclick=()=>springe(n,feld)
 }
 const hilfe=add(box,'details')
 add(hilfe,'summary','Lesehinweis')
 add(hilfe,'p',f.h,'hinweis')
 const feld=add(box,'textarea')
 feld.id=f.id
 feld.value=antworten.get(f.id)||''
 feld.placeholder='Ihre Antwort mit Textbeleg …'
 feld.setSelectionRange(feld.value.length,feld.value.length)
 feld.oninput=()=>{
  antworten.set(f.id,feld.value)
  try{localStorage.setItem('messias-v1-'+f.id,feld.value)}catch{speicher=false}
  fortschritt()
 }
 const quelle=add(leiste,'button','Quelle einfügen')
 quelle.onclick=()=>{
  const pos=feld.selectionEnd,n=pdf?seite:null
  const ort=n&&!(n>=+a.seiten.split('-')[0]&&n<=+a.seiten.split('-').at(-1))?'Nathan Messias':nameVon(a)
  const ref=' ('+ort+', '+(n?'S. '+n:seiten(f.seiten))+')'
  feld.setRangeText(ref,pos,pos,'end')
  feld.dispatchEvent(new Event('input',{bubbles:true}))
  feld.focus()
 }
 messiasFeedback(box,feld,f,von)
}
function render(){
 verwerfeZiel()
 if(wechsel)beendeWechsel()
 schliesseTipp()
 let i=abschnitte.findIndex(a=>schluessel(a)===location.hash.slice(1))
 if(i<0)i=0
 aktiv=abschnitte[i]
 const a=aktiv
 $('acts').replaceChildren()
 for(let j=1;j<=4;j++){
  const link=add($('acts'),'a','Akt '+rom[j])
  link.href='#'+j+'.1'
  if(+a.akt===j)link.setAttribute('aria-current','page')
 }
 $('scene').value=schluessel(a)
 for(const [btn,d] of [['prev',-1],['next',1]]){
  $(btn).disabled=!abschnitte[i+d]
  $(btn).onclick=()=>location.hash=schluessel(abschnitte[i+d])
 }
 $('rubrik').textContent=nameVon(a)+' · '+seiten(a.seiten)
 $('titel').textContent=a.titel
 $('intro').textContent=a.intro
 $('predigt').hidden=a.akt!=='2'
 $('bruecke').replaceChildren()
 const link={'1.3':['1.2','Recha und die Rettung'],'2.2':['3.7','Die Ringparabel'],'4.5':['5.8','Das Schlussbild']}[schluessel(a)]
 if(link){
  const l=add($('bruecke'),'a','Vergleich mit Lessing · '+link[1]+' ↗')
  l.href='index.html#'+link[0]
  l.target='_blank'
  l.rel='noopener'
 }
 $('questions').replaceChildren()
 for(const f of a.fragen)aufgabe(a,f)
 $('questions').scrollTop=0
 zeigeSeite(+a.seiten.split('-')[0])
 fortschritt()
 document.title=a.titel+' · Nathan Messias'
}
$('scene').onchange=()=>location.hash=$('scene').value
window.onhashchange=()=>{
 if(location.hash.startsWith('#klasse='))klassenAusgabe()
 render()
}
$('heft').onclick=()=>{
 const liste=$('entries')
 liste.replaceChildren()
 for(const a of abschnitte){
  const link=add(add(liste,'h3'),'a',nameVon(a)+' · '+a.titel)
  link.href='#'+schluessel(a)
  link.onclick=()=>$('notes').close()
  for(const f of a.fragen){
   add(liste,'b',f.id.slice(2)+'. '+f.q+' ('+seiten(f.seiten)+')')
   add(liste,'p',antworten.get(f.id)||'—')
  }
 }
 $('notes').showModal()
 $('notes').scrollTop=0
}
$('drucken').onclick=()=>window.print()
$('download').onclick=()=>{
 const link=document.createElement('a')
 link.download='Nathan-Messias.txt'
 link.href=URL.createObjectURL(new Blob(['Nathan Messias\n\n'+$('entries').innerText],{type:'text/plain;charset=utf-8'}))
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
// Zwei Gedanken je Musterantwort, eine typische Fehlinterpretation und die Frage.
function messiasFeedback(box,area,f,von){
 const feld=markierfeld(area)
 const details=add(box,'details','','feedback')
 add(details,'summary','Sofortfeedback')
 const body=add(details,'div')
 body.setAttribute('aria-live','polite')
 add(details,'p','Der automatische Vergleich ordnet Deutungen nur ungefähr ein. Auch eine andere Lesart kann mit einem Textbeleg überzeugen.','hint')
 const rueck=add(box,'button','Ersetzung rückgängig machen','ersatzZurueck')
 rueck.hidden=true
 details.before(rueck)
 const auswahl=new Map()
 let timer,revision=0,lauf=-1
 async function pruefen(){
  if(lauf===revision)return
  const n=lauf=revision
  const text=area.value
  const belege=erkenneBelege(text)
  belege.ohneFilm=true
  const teile=aussagen(text,belege)
  for(const z of belege.zitate){
   z.ersetzen=()=>starteWechsel(area,z,text,von,auswahl,rueck)
   z.i=auswahl.get(z.start)??Math.max(0,teile.findLastIndex(t=>t.start<z.start))
  }
  for(const z of [...belege.zitate,...belege.stellen]){
   const beleg=z.z||z
   z.aussage=teile[beleg.i]||teile.findLast(t=>t.start<z.start)
   z.anzeigen=n=>springe(n,area,z.aussage||z,beleg)
  }
  const urteile=[],gefunden=new Set(),vektorenText=[]
  const update=()=>{
   feld.draw(teile,urteile,belege)
   zeigeBelege(body,belege,teile,feld,auswahl,()=>{revision++;pruefen()})
  }
  const aktuell=()=>area.isConnected&&revision===n
  const status=t=>{if(aktuell())body.textContent=t}
  let index
  if(belege.zitate.length&&pdf){
   status('Vergleiche den Wortlaut mit der PDF …')
   if(!messiasIndex.has(pdf))messiasIndex.set(pdf,leseMessias(pdf))
   try{index=await messiasIndex.get(pdf)}catch{if(aktuell())messiasIndex.delete(pdf)}
   if(!aktuell())return
  }
  pruefeFundstellen(belege,index,von)
  if(!teile.length){
   status('Schreiben Sie zunächst eine eigene Antwort.')
   for(const z of belege.zitate)pruefeBezug(z)
   update()
   return
  }
  status(geladen?'Vergleiche Ihre Aussagen …':'Sprachmodell wird geladen. Beim ersten Mal ca. 145 MB …')
  try{

   for(let i=0;i<teile.length;i+=12){
    const saetze=teile.slice(i,i+12).map(t=>t.satz.slice(0,420))
    const [vektoren,[indizes,werte]]=await analysieren(saetze,status,['messias.json','messias.bin'])
    if(!aktuell())return
    vektorenText.push(...vektoren)
    vektoren.forEach((v,j)=>{
     const scores=[0,1,2,3].map(k=>{
      const offset=(indizes[f.id]+k)*v.length
      let dot=0,norm=0
      for(let r=0;r<v.length;r++){const w=werte[offset+r];dot+=w*v[r];norm+=w*w}
      return dot/Math.sqrt(norm)
     })
     const [a,b,gegen,frage]=scores,best=Math.max(a,b)
     const satz=saetze[j]
     let art='offen'
     if((satz.match(/\p{L}+/gu)||[]).length>=3&&frage<.91&&!satz.endsWith('?')&&teile[i+j].satz.length<=420){
      if(gegen>.75&&gegen>best+.055)art='falsch'
      else if(best>.71&&best>gegen+.055&&(!/\b(nicht|nie|kein\w*)\b/i.test(satz)||best>.9))art='richtig'
      else if(best>.5)art='teil'
     }
     if(art==='richtig')gefunden.add(a>=b?0:1)
     const hinweis=art==='richtig'?'Dieser Gedanke passt zur Frage. Prüfen Sie, ob Sie ihn am Wortlaut oder an der Regie belegen.':(art==='falsch'?'Prüfen Sie den möglichen Widerspruch im Text. ':art==='offen'?'Der Zusammenhang ist noch unklar. ':'Führen Sie den Gedanken genauer aus. ')+f.h
     urteile.push({art,hinweis,inhalt:()=>{
      const p=document.createElement('p')
      add(p,'b',kategorie[art])
      p.append(hinweis)
      const z=belege.zitate.find(z=>z.i===i+j&&z.seite)
      if(z)add(p,'button','Zum Beleg · S. '+z.seite).onclick=()=>z.anzeigen(z.seite)
      for(const n of Object.keys(messiasStellen[f.id])){
       add(p,'button','Zur Textstelle · S. '+n).onclick=()=>springe(+n,area,teile[i+j])
      }
      return p
     }})
    })
   }
   const gefundenZitate=belege.zitate.filter(z=>z.seite)
   for(let i=0;i<gefundenZitate.length;i+=12){
    const gruppe=gefundenZitate.slice(i,i+12)
    const [vektoren]=await analysieren(gruppe.map(z=>(z.figur?z.figur+' sagt „'+z.wort+'“':z.wort).slice(0,420)),status,['messias.json','messias.bin'])
    if(!aktuell())return
    gruppe.forEach((z,j)=>pruefeBezug(z,teile[z.i],urteile[z.i],vektorenText[z.i],vektoren[j],f))
   }
   body.replaceChildren()
   add(body,'b',gefunden.size===2?'Beide Hauptgedanken erkannt':gefunden.size?'Ein Hauptgedanke erkannt':'Bezug zur Frage prüfen')
   add(body,'p',gefunden.size===2?'Verbinden Sie Ihre Beobachtungen zu einer begründeten Deutung.':f.h)
   if(!belege.zitate.length&&!belege.stellen.length)add(body,'p','Markieren Sie eine Stelle im Stück und übernehmen Sie sie mit Quellenangabe als Zitat.')
   urteile.forEach((u,i)=>{
    const b=add(body,'button',(i+1)+' · '+kategorie[u.art],'satzwahl '+u.art)
    add(b,'span',teile[i].satz)
    b.onclick=()=>feld.select(teile[i])
   })
   add(body,'p','Klick auf die Markierung oder Alt + Enter öffnet den Hinweis.','hint')
   update()
  }catch{
   if(!aktuell())return
   stoppen()
   body.textContent='Inhaltlicher Vergleich derzeit nicht verfügbar. '+f.h
   update()
   add(body,'button','Erneut versuchen').onclick=()=>{lauf=-1;pruefen()}
  }
 }
 details.ontoggle=()=>{if(details.open)pruefen()}
 area.addEventListener('buchwechsel',()=>{revision++;if(details.open)pruefen()})
 area.addEventListener('input',()=>{
  if(wechsel?.area===area)beendeWechsel()
  rueck.hidden=true
  rueck.onclick=null
  auswahl.clear()
  revision++
  feld.clear()
  clearTimeout(timer)
  body.textContent='Warte auf Schreibpause …'
  if(!area.value.trim()){details.open=false;return}
  timer=setTimeout(()=>{if(area.isConnected){details.open=true;pruefen()}},850)
 })
}
render()
klassenAusgabe()
