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
async function zeigeSeite(n){
 const nr=++aufruf
 seite=n
 $('seite').value=n
 $('links').disabled=n<=1
 $('rechts').disabled=n>=55
 document.querySelectorAll('[data-seite]').forEach(e=>e.setAttribute('aria-pressed',String(+e.dataset.seite===n)))
 if(!pdf)return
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
  $('blatt').replaceChildren(canvas)
  $('blatt').scrollTop=0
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
  $('laden').textContent='PDF wechseln'
  document.body.classList.add('mitText')
  $('seitenleiste').hidden=$('blatt').hidden=false
  $('dateiInfo').textContent=''
  await zeigeSeite(seite)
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
function springe(n){
 zeigeSeite(n)
 if(pdf)$('seitenleiste').scrollIntoView({block:'nearest'})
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
  b.onclick=()=>springe(n)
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
 let timer,revision=0,lauf=-1
 async function pruefen(){
  if(lauf===revision)return
  const n=lauf=revision
  const text=area.value
  const teile=[]
  // Quellen beim Vergleich auslassen und die Positionen im Eingabefeld erhalten.
  const eigen=text.replace(/\((?:Akt [IV]+ · (?:Predigtteil|Szene) \d+|Nathan Messias), S\. \d+(?:–\d+)?\)/g,m=>' '.repeat(m.length))
  for(const m of eigen.matchAll(/[^.!?\n]+[.!?]*/gu)){
   const satz=m[0].trim(),start=m.index+m[0].search(/\S/)
   if(!satz||!/[\p{L}]/u.test(satz))continue
   const end=start+satz.length
   teile.push({start,end,satz,ranges:[[start,end]]})
  }
  const aktuell=()=>area.isConnected&&revision===n
  const status=t=>{if(aktuell())body.textContent=t}
  if(!teile.length){status('Schreiben Sie zunächst eine eigene Antwort.');return}
  status(geladen?'Vergleiche Ihre Aussagen …':'Sprachmodell wird geladen. Beim ersten Mal ca. 145 MB …')
  try{
   const urteile=[],gefunden=new Set()
   for(let i=0;i<teile.length;i+=12){
    const saetze=teile.slice(i,i+12).map(t=>t.satz.slice(0,420))
    const [vektoren,[indizes,werte]]=await analysieren(saetze,status,['messias.json','messias.bin'])
    if(!aktuell())return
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
      add(p,'button',pdf||laedtKlasse?'Zur Textstelle · '+seiten(f.seiten):'PDF öffnen · '+seiten(f.seiten)).onclick=()=>{schliesseTipp();springe(von)}
      return p
     }})
    })
   }
   body.replaceChildren()
   add(body,'b',gefunden.size===2?'Beide Hauptgedanken erkannt':gefunden.size?'Ein Hauptgedanke erkannt':'Bezug zur Frage prüfen')
   add(body,'p',gefunden.size===2?'Verbinden Sie Ihre Beobachtungen zu einer begründeten Deutung.':f.h)
   if(!/\bS\.\s*\d+/.test(text))add(body,'p','Ergänzen Sie die Seite Ihres Belegs. Die Schaltfläche „Quelle einfügen“ hilft dabei.')
   urteile.forEach((u,i)=>{
    const b=add(body,'button',(i+1)+' · '+kategorie[u.art],'satzwahl '+u.art)
    add(b,'span',teile[i].satz)
    b.onclick=()=>feld.select(teile[i])
   })
   add(body,'p','Klick auf die Markierung oder Alt + Enter öffnet den Hinweis.','hint')
   feld.draw(teile,urteile,{zitate:[],stellen:[]})
  }catch{
   if(!aktuell())return
   stoppen()
   body.textContent='Vergleich derzeit nicht verfügbar. '+f.h
   add(body,'button','Erneut versuchen').onclick=()=>{lauf=-1;pruefen()}
  }
 }
 details.ontoggle=()=>{if(details.open)pruefen()}
 area.addEventListener('input',()=>{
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
