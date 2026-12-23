'use strict'
const $=id=>document.getElementById(id)
const ton=$('ton')
const stream='https://www.dropbox.com/scl/fi/5l6wul4ywvl5rln07rr2e/Man-verbot-ihm-das-Streiten-seine-Antwort-Nathan-der-Weise.mp3?rlkey=ssmclxdbfct3ej3me3i0rhl84&st=mju93dv6&raw=1'
$('extern').href=stream.replace('raw=1','dl=0')
const mp3Adresse=new URL(stream)
mp3Adresse.hostname='dl.dropboxusercontent.com'
mp3Adresse.searchParams.delete('st')
mp3Adresse.searchParams.delete('raw')
const tonquellen=[mp3Adresse.href,stream]
ton.src=tonquellen[0]
const zeit=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0')
let zurueck,antwortZiel,hoerRueckweg
function element(el,tag,text,klasse=''){
 const kind=document.createElement(tag)
 kind.textContent=text
 kind.className=klasse
 el.append(kind)
 return kind
}
// Hauptaufnahme und Belegvergleich bleiben unabhängig voneinander.
function hoerPlayer(player,meldung,amEnde,fehler){
 let abschnitt=null,timer,warten,versuch=0,auftrag=0,position=0,vorbereitet=false,fertig=false
 function reset(){
  clearTimeout(timer)
  clearTimeout(warten)
  auftrag++
 }
 function pruefen(){
  clearTimeout(timer)
  if(!abschnitt||!vorbereitet||fertig||player.seeking||player.readyState<1)return
  const t=player.currentTime
  if(!Number.isFinite(t))return
  position=t
  if(!abschnitt.bis)return
  const rest=abschnitt.bis-t
  if(rest<=.001){
   fertig=true
   player.pause()
   if(rest!==0)player.currentTime=abschnitt.bis
   amEnde(abschnitt.bis)
  }else if(!player.paused&&player.playbackRate>0){
   timer=setTimeout(pruefen,Math.max(10,rest*1000/player.playbackRate))
  }
 }
 function sprung(){
  if(!abschnitt||vorbereitet||player.readyState<1)return
  vorbereitet=true
  if(Math.abs(player.currentTime-position)>.001)player.currentTime=position
 }
 function timeout(){
  clearTimeout(warten)
  warten=setTimeout(()=>{
   if(abschnitt&&!player.paused&&player.readyState<3)wechsel()
  },15000)
 }
 function wechsel(){
  if(!abschnitt||!player.isConnected)return
  if(versuch++===0){
   meldung('Zweiter Ladeversuch …')
   laden(true)
  }else{
   reset()
   abschnitt=null
   player.pause()
   fehler()
  }
 }
 function laden(wechseln=false){
  reset()
  const nr=auftrag
  vorbereitet=false
  fertig=false
  if(wechseln||!player.src||player.error){
   player.src=tonquellen[versuch]
  }
  sprung()
  timeout()
  player.play().catch(e=>{
   if(nr!==auftrag||e.name==='AbortError'||player.error)return
   if(e.name==='NotAllowedError'){
    clearTimeout(warten)
    player.controls=true
    player.hidden=false
    meldung('Zum Starten auf ▶ tippen.')
   }else wechsel()
  })
 }
 player.addEventListener('loadedmetadata',sprung)
 player.addEventListener('error',wechsel)
 player.addEventListener('waiting',timeout)
 player.addEventListener('playing',()=>{
  clearTimeout(warten)
  if(!fertig)meldung('')
  pruefen()
 })
 player.addEventListener('play',()=>{
  if(!abschnitt&&player===ton){
   abschnitt={von:0,bis:null}
   vorbereitet=true
   fertig=false
   versuch=player.src===stream?1:0
   timeout()
  }
  if(fertig&&abschnitt){
   fertig=false
   player.currentTime=abschnitt.von
  }
 })
 player.addEventListener('seeked',()=>{
  if(fertig&&abschnitt&&player.currentTime<abschnitt.bis-.001){
   fertig=false
   meldung('')
  }
  pruefen()
 })
 for(const typ of ['timeupdate','pause','ratechange','ended'])player.addEventListener(typ,pruefen)
 return {
  starten(von,bis){
   player.pause()
   abschnitt={von,bis}
   position=von
   versuch=player.src===stream&&!player.error?1:0
   laden()
  },
  stoppen(){
   reset()
   abschnitt=null
   player.pause()
  },
  weiter(){
   const t=fertig&&abschnitt?abschnitt.bis:vorbereitet?player.currentTime:position
   this.starten(t,null)
  },
  get grenze(){return fertig?abschnitt?.bis:null}
 }
}
const meldung=text=>{$('fehler').textContent=text}
const hauptton=hoerPlayer(ton,meldung,bis=>{
 meldung('Hörstelle beendet · '+zeit(bis))
 const ziel=zurueck?$('zurueck'):$('nochmal')
 if(!document.querySelector('dialog[open]')&&!document.activeElement?.matches('textarea,input')){
  ziel.focus({preventScroll:true})
  ziel.scrollIntoView({block:'nearest'})
 }
},()=>meldung('Die Aufnahme lädt nicht. Bitte erneut starten oder die MP3 über Dropbox öffnen.'))
function ruecksprung(area){
 const {value,selectionStart,selectionEnd}=area
 return ()=>{
  area.focus({preventScroll:true})
  if(area.value===value)area.setSelectionRange(selectionStart,selectionEnd)
  area.scrollIntoView({block:'center'})
 }
}
function abspielen(start,bis,titel,rueckweg,zeigePlayer=true){
 schliesseTipp()
 meldung('')
 zurueck=rueckweg
 if(zeigePlayer&&rueckweg&&!rueckweg.portraet)hoerRueckweg=rueckweg
 $('zurueck').hidden=!zurueck
 $('zurueck').textContent=rueckweg?.portraet?'Zum Porträt zurück':'Zur Antwort zurück'
 $('weiter').hidden=$('nochmal').hidden=!bis
 $('nochmal').onclick=()=>abspielen(start,bis,titel,rueckweg,zeigePlayer)
 $('titel').textContent=titel
 if(zeigePlayer)$('hoeren').scrollIntoView({block:'nearest'})
 ton.dispatchEvent(new CustomEvent('hoersprung',{detail:start}))
 hauptton.starten(start,bis)
}
$('ganz').onclick=()=>abspielen(0,null,'Gesamter Beitrag · 30:31')
$('weiter').onclick=()=>{
 $('weiter').hidden=$('nochmal').hidden=true
 $('titel').textContent='Gesamter Beitrag · 30:31'
 meldung('')
 hauptton.weiter()
}
$('zurueck').onclick=()=>{ton.pause();zurueck?.()}
function hoerstelle(el,f,i,rueckweg){
 const [von,bis,name]=f.teile[i]
 if(f.id==='H.4'&&!el.classList.contains('zeiten')){
  element(el,'button','Mendelssohn · Abs. 4','wieder').onclick=()=>vergleichLesen('mendelssohn',4,null,rueckweg)
  const nr=i===0?2043:2034
  element(el,'button','Ringparabel · V. '+nr,'wieder').onclick=()=>vergleichLesen('ringleser',nr,null,rueckweg)
 }
 const titel=name+' · '+zeit(Math.floor(von))+'–'+zeit(Math.floor(bis))
 element(el,'button','▶ '+titel,'wieder').onclick=()=>abspielen(von,bis,titel,rueckweg||ruecksprung($('antwort-'+f.id)))
}
function auswerten(f,satz,v,ref,daten){
 const score=i=>{
  let dot=0,norm=0
  for(let k=0;k<v.length;k++){
   const x=daten[i*v.length+k]
   dot+=v[k]*x
   norm+=x*x
  }
  return dot/Math.sqrt(norm)
 }
 const werte=ref.gruppen.map(g=>Math.max(...g.map(score)))
 const best=Math.max(...werte),i=werte.indexOf(best)
 const gegen=Math.max(...ref.falsch.map(score))
 const unsicher=/\b(?:nicht|nie|kein\w*|niemals)\b/i.test(satz)
 let art='offen'
 if(satz.length<=420&&(satz.match(/\p{L}+/gu)||[]).length>=3&&!satz.endsWith('?')&&score(ref.frage)<.92){
  if(gegen>.73&&gegen>best+.04)art='falsch'
  else if(best>.69&&best>gegen+.045&&(!unsicher||best>.86))art='richtig'
  else if(best>.46)art='teil'
 }
 const hinweis=art==='richtig'?'Ihre Aussage passt zum Schwerpunkt „'+f.teile[i][2]+'“.':(art==='falsch'?'Hier könnte eine Verwechslung vorliegen. ':art==='teil'?'Präzisieren Sie den Zusammenhang. ':'Der Bezug ist noch unklar. ')+f.teile[i][3]
 const bezug=ref.belege&&Object.entries(ref.belege).map(([name,gruppe])=>[name,Math.max(...gruppe.map(score))]).sort((a,b)=>b[1]-a[1])
 return {art,i,hinweis,bezug}
}
function feedback(area,f,box){
 const feld=markierfeld(area)
 const panel=element(box,'details','','feedback')
 element(panel,'summary','Sofortfeedback')
 const body=element(panel,'div','')
 body.setAttribute('aria-live','polite')
 element(panel,'p',f.id==='H.4'?'Der automatische Vergleich ist eine Lernhilfe. Prüfen Sie die Hinweise am Porträt und an der Ringparabel.':'Der automatische Vergleich ist eine Lernhilfe. Prüfen Sie die Hinweise am Hörtext.','hint')
 const wahl=new Map()
 let timer,revision=0,lauf=-1
 async function pruefen(vergleich=null){
  if(lauf===revision)return
  const n=lauf=revision,text=area.value
  const befund=leseHoerbelege(text,f.id),teile=aussagen(text,befund)
  for(const z of befund.zitate)z.i=wahl.get(z.start)??Math.max(0,teile.findLastIndex(t=>t.start<z.start))
  if(!vergleich){
   for(const i of new Set(befund.zitate.filter(z=>z.fund).map(z=>z.i))){
    if(teile[i])sammleBelege(f.id,teile[i].satz,befund.zitate.find(z=>z.i===i&&z.fund),befund.zitate.filter(z=>z.fund))
   }
  }
  if(f.id==='H.4'&&!vergleich?.leseverlauf){
   const gelesen=befund.zitate.filter(z=>z.leseart)
   for(const i of new Set(gelesen.map(z=>z.i))){
    if(teile[i])lesebelegeMerken(teile[i].satz,gelesen.filter(z=>z.i===i))
   }
  }
  const verlauf=vergleich?.sammeln?.(befund.zitate,teile)??[]
  function zeichne(urteile=[]){
   zeigeHoerbelege(body,f,befund,teile,feld,area,wahl,()=>{revision++;pruefen()})
   feld.draw(teile,urteile,befund)
   if(vergleich){
    const z=befund.zitate.find(x=>x.start===vergleich.start)
    vergleich.anzeigen(z,teile[z?.i],urteile[z?.i],f,verlauf)
   }
  }
  const status=s=>{if(n===revision)body.textContent=s}
  if(!teile.length){
   status('Formulieren Sie eine eigene Antwort.')
   for(const z of befund.zitate)hoerBezug(f,z)
   zeichne()
   return
  }
  status(geladen?'Vergleiche Aussagen …':'Das Sprachmodell wird geladen. Beim ersten Mal ca. 145 MB …')
  try{
   const urteile=[],aussageVektoren=[]
   for(let k=0;k<teile.length;k+=10){
    const gruppe=teile.slice(k,k+10)
    const [vektoren,[index,daten]]=await analysieren(gruppe.map(t=>t.satz.slice(0,420)),status,['hoeren.json?v=3','hoeren.bin?v=3'])
    if(n!==revision)return
    aussageVektoren.push(...vektoren)
    gruppe.forEach((t,j)=>urteile.push(auswerten(f,t.satz,vektoren[j],index[f.id],daten)))
   }
   for(const z of befund.zitate)z.thema=urteile[z.i].i
   const zitate=[...new Set([...befund.zitate,...verlauf])].filter(z=>z.fund||z.leseart&&z.q.art==='richtig')
   for(let k=0;k<zitate.length;k+=10){
    const gruppe=zitate.slice(k,k+10)
    const [vektoren]=await analysieren(gruppe.map(z=>z.wort.slice(0,420)),status,['hoeren.json?v=3','hoeren.bin?v=3'])
    if(n!==revision)return
    gruppe.forEach((z,j)=>{
     if(z.leseart){
      z.naehe=vektoren[j].reduce((sum,x,k)=>sum+x*aussageVektoren[z.i][k],0)
      return
     }
     hoerBezug(f,z,teile[z.i],urteile[z.i],aussageVektoren[z.i],vektoren[j])
    })
   }
   if(f.id==='H.4')pruefeLesebelege(befund.zitate,teile,urteile,vergleich?.leseverlauf?verlauf:[])
   body.replaceChildren()
   const erkannt=new Set(urteile.filter(u=>u.art==='richtig').map(u=>u.i))
   element(body,'b',erkannt.size===f.teile.length?(f.id==='H.4'?'Alle drei Vergleichspunkte erkannt':'Beide Gedanken erkannt'):'Noch zu prüfen')
   f.teile.forEach((t,i)=>{
    if(!erkannt.has(i))hoerstelle(element(body,'p',t[3]+' '),f,i)
   })
   urteile.forEach((u,j)=>{
    u.inhalt=()=>{
     const p=document.createElement('p')
     element(p,'b',kategorie[u.art])
     p.append(u.hinweis)
     hoerstelle(p,f,u.i,()=>area.value===text?feld.select(teile[j]):area.focus())
     for(const z of befund.zitate.filter(z=>z.i===j&&z.leseart)){
      element(p,'button','Zum Beleg · '+zitatKontext(z).ortText,'wieder').onclick=()=>vergleichLesen(z.leseart,null,null,leseRueckweg(area,teile[j]),z)
     }
     return p
    }
    const b=element(body,'button',kategorie[u.art],'satzwahl '+u.art)
    element(b,'span',teile[j].satz)
    b.onclick=()=>feld.select(teile[j])
    element(body,'p',u.hinweis)
   })
   element(body,'p','Klicken Sie auf eine markierte Aussage, ein Zitat oder eine Quellenangabe oder drücken Sie Alt + Enter, um Hinweise zur Stelle zu erhalten.','hint')
   zeichne(urteile)
  }catch{
   if(n!==revision)return
   stoppen()
   status('Der Vergleich konnte nicht geladen werden. ')
   zeichne()
   element(body,'button','Erneut versuchen').onclick=()=>{lauf=-1;pruefen()}
  }
 }
 area.addEventListener('lesevergleich',e=>{
  clearTimeout(timer)
  panel.open=true
  revision++
  pruefen(lesevergleichOeffnen(e.detail))
 })
 area.addEventListener('hoervergleich',e=>{
  clearTimeout(timer)
  panel.open=true
  revision++
  pruefen(oeffneHoervergleich(e.detail,f))
 })
 panel.ontoggle=()=>{if(panel.open)pruefen()}
 area.addEventListener('input',()=>{
  revision++
  wahl.clear()
  feld.clear()
  clearTimeout(timer)
  body.textContent='Warte auf Schreibpause …'
  if(!area.value.trim()){panel.open=false;return}
  timer=setTimeout(()=>{panel.open=true;pruefen()},850)
 })
}
let speicherbar=true
function stand(){
 const n=hoerfragen.filter(f=>$('antwort-'+f.id).value.trim()).length
 $('stand').textContent=n+' von '+hoerfragen.length+' · '+(speicherbar?'Lokal gespeichert':'Nur in diesem Tab')
}
for(const f of hoerfragen){
 const box=element($('questions'),'article','')
 box.id=f.id
 element(box,'small',(f.id==='H.4'?'Vergleichsfrage':'Hörfrage '+f.id.slice(2))+' · '+f.title)
 const label=element(box,'label',f.q)
 const leiste=element(box,'div','','zeiten')
 const area=element(box,'textarea','')
 area.id=label.htmlFor='antwort-'+f.id
 area.value=hoerAntwort(f.id)
 area.setSelectionRange(area.value.length,area.value.length)
 area.placeholder='Ihre Antwort in eigenen Worten …'
 area.onfocus=()=>{antwortZiel=area;hoerRueckweg=null}
 area.oninput=()=>{
  try{localStorage.setItem('lessing-hoeren-'+f.id,area.value)}catch{speicherbar=false}
  stand()
 }
 f.teile.forEach((t,i)=>hoerstelle(leiste,f,i))
 feedback(area,f,box)
 if(f.id==='H.4')vergleichsQuellen(leiste,area)
}
stand()
if(hoerfragen.some(f=>f.id===location.hash.slice(1)))$(location.hash.slice(1)).scrollIntoView()
