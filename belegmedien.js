'use strict'
// Sekunden in der veröffentlichten Bühnenaufnahme. Null kennzeichnet gestrichene Szenen.
const starts={
 '1.1':116,'1.2':712,'1.3':1300,'1.4':1725,'1.5':1805,'1.6':2418,
 '2.1':2673,'2.2':3048.65,'2.3':3512,'2.4':3637,'2.5':3736,
 '2.6':4229,'2.7':4275,'2.8':4363,'2.9':4379,
 '3.1':4786,'3.2':5169.8,'3.3':5600,'3.4':5769,'3.5':5961,
 '3.6':6208,'3.7':6326,'3.8':7000,'3.9':7260,'3.10':7420,
 '4.1':7850,'4.2':8033.6,'4.3':8557,'4.4':8655,'4.5':9108,
 '4.6':9195,'4.7':9366,'4.8':10078,
 '5.1':null,'5.2':null,'5.3':10188.44,'5.4':10320.8,'5.5':10331,
 '5.6':10619,'5.7':10919,'5.8':11043
}
function sceneEnd(k){
 const keys=Object.keys(werk)
 return keys.slice(keys.indexOf(k)+1).map(x=>starts[x]).find(t=>t!=null)??11596.28
}
// Filmziele der Feedback-Popups. Der Film folgt den Zeitmarken, nicht der
// Druckreihenfolge (einige Verse wurden in der Inszenierung umgestellt).
function tippSequenzen(k,a,b){
 const nummern=versnummern[k],zeiten=zeitmarken[k]?.cues
 if(!zeiten||!nummern||!(a>0&&b>=a))return []
 const indices=[]
 nummern.forEach((n,i)=>{
  const ende=k==='1.1'&&i===195?n+1:n
  if(n<=b&&ende>=a)indices.push(i)
 })
 if(!indices.length)return []
 const first=indices[0],last=indices.at(-1)
 const gruppen=[]
 let gruppe=null
 for(const cue of zeiten){
  if(cue[2]<first||cue[2]>last){
   gruppe=null
   continue
  }
  if(!gruppe){gruppe=[];gruppen.push(gruppe)}
  gruppe.push(cue)
 }
 const vorhanden=new Set(gruppen.flat().map(c=>c[2]))
 const gekuerzt=indices.some(i=>!vorhanden.has(i))
 return gruppen.map(g=>({
  key:k,a,b,first,last,anker:g[0][2],gekuerzt,
  start:Math.max(starts[k],g[0][0]/100),
  end:Math.min(sceneEnd(k),g.at(-1)[1]/100),
  ref:['','I','II','III','IV','V'][k[0]]+','+k.slice(2)+' · V. '+a+(a===b?'':'–'+b)
 })).filter(s=>s.end>s.start)
}

// Beim Markieren im Lesetext verlieren manche Browser die Textfeldauswahl.
const vorschauPositionen=new WeakMap()
function merkeVorschauPosition(event){
 if(event?.target.closest?.('#quoteBar,#hoerzitat,.belegmedium'))return
 const area=document.activeElement
 if(area?.matches('textarea')&&!area.readOnly){
  const {value,selectionStart:start,selectionEnd:end}=area
  vorschauPositionen.set(area,{value,start,end})
 }
}
document.addEventListener('pointerdown',merkeVorschauPosition,true)
document.addEventListener('keydown',merkeVorschauPosition,true)
document.addEventListener('selectionchange',()=>{
 const sel=getSelection()
 if(sel?.isCollapsed||document.activeElement?.contains(sel?.anchorNode))merkeVorschauPosition()
})
function vorschauRueckweg(area){
 const pos=vorschauPositionen.get(area)
 return leseRueckweg(area,pos?.value===area.value?pos:null)
}

// Das Ausgangsfenster bleibt unter dem Lesefenster erhalten.
function vergleichZurueck(area,teil,element){
 const rueck=leseRueckweg(area,teil)
 return ()=>{
  element.closest('dialog')?.close()
  schliesseTipp()
  rueck()
 }
}
function belegTaste(el,text,aktion){
 const b=document.createElement('button')
 b.type='button'
 b.className='belegSprung'
 b.textContent=text
 b.onmousedown=e=>e.preventDefault()
 b.onclick=aktion
 el.append(b)
 return b
}
function belegFenster(titel,rueck){
 const dialog=document.createElement('dialog')
 dialog.className='belegmedium'
 dialog.setAttribute('aria-label',titel)
 const kopf=document.createElement('strong')
 kopf.textContent=titel
 const text=document.createElement('div')
 text.className='belegLeser'
 text.tabIndex=0
 const status=document.createElement('small')
 status.setAttribute('role','status')
 const leiste=document.createElement('div')
 leiste.className='belegAktionen'
 dialog.append(kopf,text,status,leiste)
 const back=belegTaste(leiste,'↩ Zur Aussage zurück',()=>{
  dialog.close()
  rueck?.()
 })
 if(!rueck)back.hidden=true
 belegTaste(leiste,'Zurück zur Ansicht',()=>dialog.close())
 document.querySelectorAll('audio,video').forEach(el=>el.pause())
 document.body.append(dialog)
 dialog.addEventListener('close',()=>dialog.remove(),{once:true})
 let aktuell
 function zeige(el){
  if(!el)return
  aktuell?.classList.remove('gesprochen')
  aktuell=el
  el.classList.add('gesprochen')
  text.scrollTop+=el.getBoundingClientRect().top-text.getBoundingClientRect().top-text.clientHeight*.25
 }
 const observer=new ResizeObserver(()=>zeige(aktuell))
 observer.observe(text)
 dialog.addEventListener('close',()=>observer.disconnect(),{once:true})
 return {dialog,text,status,back,zeige}
}
function belegFilmLinks(el,k,a,b,rueck){
 const teile=tippSequenzen(k,a,b)
 for(const [i,seq] of teile.entries()){
  const name=teile.length>1?' · Teil '+(i+1):''
  belegTaste(el,'▶ Film und Text · '+seq.ref+name,()=>belegFilm(k,a,b,rueck,seq))
 }
 if(!teile.length)belegTaste(el,'Verse lesen · ohne Film',()=>belegFilm(k,a,b,rueck))
}
function belegFilm(k,a,b,rueck,seq){
 const {dialog,text,status,back,zeige}=belegFenster('Nathan der Weise · '+['','I','II','III','IV','V'][k[0]]+', '+k.slice(2)+' · V. '+a+(a===b?'':'–'+b),rueck)
 const zeilen=verseAufbauen(text,k)
 let erste
 for(const el of text.querySelectorAll('[data-vers]')){
  const nr=+el.dataset.vers
  if(nr<a||nr>b)continue
  el.classList.add('belegFund')
  erste??=el
 }
 if(!seq){
  const teile=tippSequenzen(k,a,b)
  if(teile.length)belegFilmLinks(status,k,a,b,rueck?()=>{dialog.close();rueck()}:null)
  else status.textContent='Diese Verse kommen in der Filmfassung nicht vor.'
  dialog.showModal()
  zeige(erste)
  return
 }
 if(seq.gekuerzt)dialog.querySelector('strong').append(' · im Film gekürzt')
 const v=document.createElement('video')
 v.controls=true
 v.playsInline=true
 text.before(v)
 dialog.showModal()
 zeige(zeilen[seq.anker])
 const zu=sequenzStopp(v,{start:seq.start,ende:seq.end},status,back,()=>v.readyState>=1)
 let index=seq.anker
 v.ontimeupdate=()=>{
  if(v.seeking||v.currentTime<seq.start||v.currentTime>=seq.end)return
  const cue=zeitmarken[k].cues.find(([von,bis])=>von<=100*v.currentTime&&100*v.currentTime<bis)
  if(cue&&cue[2]!==index)zeige(zeilen[index=cue[2]])
 }
 dialog.addEventListener('close',()=>{
  zu()
  v.pause()
  nathanFilm.beenden(v)
  v.removeAttribute('src')
  v.load()
 },{once:true})
 nathanFilm.laden(v,seq.start)
 v.onerror=()=>{status.hidden=false;status.textContent='Film konnte nicht geladen werden. Die Verse bleiben sichtbar.'}
 v.play().catch(e=>{
  if(e.name==='NotAllowedError'){status.hidden=false;status.textContent='Zum Starten im Film auf ▶ tippen.'}
 })
}

function belegTon(fund,rueck,kontext=false){
 const {dialog,text,status,back,zeige}=belegFenster((kontext?'Hörkontext · ':'Hörbeleg · ')+fund.label,rueck)
 const audio=document.createElement('audio')
 audio.controls=true
 text.before(audio)
 const zeilen=new Map()
 for(let i=Math.max(0,fund.a-1);i<=Math.min(hoertext.length-1,fund.b+1);i++){
  const [start,satz]=hoertext[i]
  const p=document.createElement('p')
  const zeitpunkt=document.createElement('b')
  zeitpunkt.textContent=zeit(start)+' '
  p.append(zeitpunkt)
  if(i>=fund.a&&i<=fund.b){
   const l=i===fund.a?fund.von??0:0,r=i===fund.b?fund.bis??satz.length:satz.length
   const m=document.createElement('mark')
   m.textContent=satz.slice(l,r)
   p.append(satz.slice(0,l),m,satz.slice(r))
  }else p.append(satz)
  text.append(p)
  zeilen.set(i,p)
 }
 dialog.showModal()
 zeige(zeilen.get(fund.a))
 const player=hoerPlayer(audio,s=>status.textContent=s,()=>{
  status.textContent='Hörstelle beendet · '+zeit(fund.end)
  if(!back.hidden)back.focus({preventScroll:true})
 },()=>status.textContent='Audio konnte nicht geladen werden. Das Transkript bleibt sichtbar.')
 let nr=fund.a
 audio.ontimeupdate=()=>{
  if(audio.seeking||audio.currentTime>=fund.end)return
  const i=hoertext.findLastIndex(([t])=>t<=audio.currentTime)
  if(i!==nr&&zeilen.has(i))zeige(zeilen.get(nr=i))
 }
 dialog.addEventListener('close',()=>{
  player.stoppen()
  audio.removeAttribute('src')
  audio.load()
 },{once:true})
 player.starten(fund.start,fund.end)
}
