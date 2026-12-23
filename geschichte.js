const filme=[
 [['Welches Geheimnis verbirgt sich unter dem Tempelberg?',0,'Terra X · 17:52'],['Kreuzzüge im Mittelalter',1,'12:59']],
 [['Jerusalem – Ewiger Kampf um die Heilige Stadt',2,'Reportage · 43:32'],['Was du über den Nahostkonflikt wissen musst',3,'Terra X · 26:09']],
 [['München 1972 – Terror gegen Olympia',4,'Dokumentation · 88:52'],['Angriff auf Israel – Was am Tag des Terrors wirklich passiert ist',5,'ZDFzeit · Perspektive vom Oktober 2023']]
]
const blickpunkte=[
 'Achten Sie darauf, welche Spuren früherer Bauten zu sehen sind und welche Bedeutung ihnen verschiedene Glaubensgemeinschaften geben.',
 'Unterscheiden Sie bei den Kreuzzügen zwischen den Motiven der Beteiligten und den Folgen für die Stadtbevölkerung.',
 'Achten Sie bei historischen Bildern und Karten auf den Zeitpunkt. Wer kontrolliert die Altstadt in der gezeigten Phase?',
 'Vergleichen Sie die Grenzen im Teilungsplan mit der tatsächlichen Aufteilung nach dem Krieg.',
 'Achten Sie darauf, wie der Film Täter, Geiseln und die Verantwortung der Sicherheitsbehörden auseinanderhält.',
 'Unterscheiden Sie Augenzeugenberichte von der späteren Einordnung. Der Film entstand im Oktober 2023 und zeigt einen frühen Wissensstand.'
]
const yt='https://www.youtube.com/watch?v=1d_lACAcrDE'
function youtubeLink(link,start=0){
 link.href=yt+(start?'&t='+start+'s':'')
 link.target='_blank'
 link.rel='noopener'
}
function element(el,art,text,klasse=''){
 const x=document.createElement(art)
 x.className=klasse
 x.textContent=text
 el.append(x)
 return x
}
function fortschritt(){
 const n=[...document.querySelectorAll('textarea')].filter(t=>t.value.trim()).length
 document.getElementById('stand').textContent=n+' von '+geschichtsfragen.length+' Antworten bearbeitet'
}
const tempel=[0,43,71,'Tempel und Westmauer']
const islam=[0,965,985,'Felsendom und Himmelsreise']
const kirche=[2,247,297,'Jesus und die Grabeskirche']
const vertrag=[1,506,532,'Saladin und der Friedensvertrag']
const muenchen=[4,1576,1600,'München · Überfall im Olympischen Dorf']
const oktober=[5,170,219,'7. Oktober · Festival und Wohnorte']
const rat=[6,6760.29,6773.43,'Lessing · Rat des Richters, III,7']
const ausschnitte={
 richter:[[rat],[rat]],
 stadt:[[tempel],[islam],[kirche],[vertrag],[vertrag]],
 staaten:[[[3,274,314,'Teilungsplan und Jerusalem']],[[2,55,83,'Die Teilung Jerusalems']],[[3,655,702,'Sechstagekrieg und Ostjerusalem']],[[3,567,600,'Heilige Orte und Machtansprüche']],[[3,1318,1360,'Staatlichkeit und Anerkennung']]],
 gewalt:[[muenchen],[oktober],[muenchen,oktober],[rat],[rat,muenchen,oktober]]
}
function zeit(t){return new Date(t*1000).toISOString().slice(t>=3600?11:14,19)}
function filmHinweis(p,id,themen,zurueck){
 if(!ausschnitte[id])return
 const ziele=[...new Set(themen.flatMap(t=>ausschnitte[id][t]))]
 if(ziele.some(z=>z[0]===4||z[0]===5))element(p,'span',' · Hinweis auf belastende Bilder')
 for(const [i,start,ende,titel] of ziele){
  const taste=element(p,'button','▶ '+titel+' · '+zeit(start)+'–'+zeit(ende),'sequenz')
  taste.onclick=()=>{
   schliesseTipp()
   const bereich=document.getElementById(id)
   const kasten=bereich.querySelector('.medium')
   const wahl=[...bereich.querySelectorAll('.filmwahl')].find(b=>+b.dataset.film===i)
   filmStart(kasten,wahl,titel,i,{start,ende,zurueck})
   kasten.scrollIntoView({block:'center'})
   kasten.querySelector('video,iframe,.zurAussage').focus({preventScroll:true})
  }
 }
}
function youtubePlayer(titel,clip){
  const frame=document.createElement('iframe')
  frame.title=titel
  frame.referrerPolicy='strict-origin-when-cross-origin'
  frame.allowFullscreen=true
  frame.allow='autoplay; encrypted-media; picture-in-picture'
  frame.src='https://www.youtube-nocookie.com/embed/1d_lACAcrDE?autoplay=1&playsinline=1'+(clip?'&start='+clip.start+'&end='+clip.ende+'&enablejsapi=1&origin='+encodeURIComponent(location.origin):'')
  return frame
}
// Die Start- und Endparameter wirken auch, wenn die API nicht geladen wird.
let youtubeBereit
function youtubeSequenz(container,titel,clip){
 const frame=youtubePlayer(titel,clip)
 container.append(frame)
 const status=element(container,'p','Bei Bedarf auf ▶ tippen. Der Ausschnitt stoppt bei '+zeit(clip.ende)+'.','hint')
 status.setAttribute('role','status')
 let player,timer,geschlossen=false,beendet=false,gestartet=false
 function fertig(){
  if(geschlossen||beendet)return
  beendet=true
  clearInterval(timer)
  player?.pauseVideo?.()
  frame.hidden=true
  frame.style.display='none'
  status.textContent='Ausschnitt beendet · '+zeit(clip.ende)
  const back=container.querySelector('.zurAussage')
  back.focus({preventScroll:true})
  back.scrollIntoView({block:'nearest'})
 }
 function pruefen(){
  if(!gestartet||beendet||geschlossen)return
  if(player.getCurrentTime()>=clip.ende)fertig()
 }
 function fehler(){
  if(!geschlossen&&!beendet)status.textContent='Falls der Player nicht startet, öffnen Sie den YouTube-Link unten. Dort bitte bei '+zeit(clip.ende)+' stoppen.'
 }
 if(!youtubeBereit)youtubeBereit=new Promise((resolve,reject)=>{
  if(window.YT?.Player)return resolve()
  window.onYouTubeIframeAPIReady=resolve
  const script=document.createElement('script')
  script.src='https://www.youtube.com/iframe_api'
  script.onerror=()=>{youtubeBereit=null;reject()}
  document.head.append(script)
 })
 youtubeBereit.then(()=>{
  if(geschlossen)return
  player=new YT.Player(frame,{events:{
   onReady:({target})=>{
    if(geschlossen||beendet)return
    gestartet=target.getPlayerState()===1
    if(target.getPlayerState()===0)return fertig()
    timer=setInterval(pruefen,100)
   },
   onStateChange:({data})=>{
    if(geschlossen||beendet)return
    if(data===1){
     gestartet=true
     status.textContent='Automatischer Stopp bei '+zeit(clip.ende)+'.'
    }
    if(data===2&&gestartet)status.textContent='Pausiert. Mit ▶ fortsetzen bis '+zeit(clip.ende)+'.'
    if(data===0)fertig()
   },
   onError:fehler
  }})
 }).catch(fehler)
 const wartezeit=setTimeout(()=>{if(!gestartet)fehler()},12000)
 return ()=>{
  geschlossen=true
  clearInterval(timer)
  clearTimeout(wartezeit)
  player?.destroy?.()
 }
}
let aktiv
function filmStart(container,taste,titel,i,clip){
 if(aktiv){
  aktiv.abbauen?.()
  nathanFilm.beenden(aktiv.container.querySelector('video'))
  aktiv.container.replaceChildren()
  aktiv.taste?.setAttribute('aria-pressed','false')
 }
 aktiv={container,taste}
 taste?.setAttribute('aria-pressed','true')
 if(clip)element(container,'b',titel+' · '+zeit(clip.start)+'–'+zeit(clip.ende))
 const bereich=clip?'#t='+clip.start+','+clip.ende:''
 const adresse=i===6?nathanFilm.original:freigaben[i]?.replace('&dl=0','&raw=1')
 if(i===5&&clip){
  aktiv.abbauen=youtubeSequenz(container,titel,clip)
 }else if(i===5){
  container.append(youtubePlayer(titel))
  element(container,'p','Falls der Film nicht startet, tippen Sie im YouTube-Player auf ▶ oder öffnen Sie den Link unten.','hint')
 }else{
  const video=element(container,'video','')
  video.controls=true
  video.playsInline=true
  video.setAttribute('aria-label',titel)
  if(i===6)nathanFilm.laden(video,clip?.start||0)

  if(clip){
   video.ontimeupdate=()=>{if(!video.seeking&&video.currentTime>=clip.ende)video.pause()}
   video.onplay=()=>{if(video.currentTime>=clip.ende)video.currentTime=clip.start}
  }
  const status=element(container,'p','','hint')
  status.setAttribute('role','status')
  if(i===6){
   video.onerror=()=>{status.textContent='Wiedergabe nicht möglich. Nutzen Sie den Direktlink.'}
   video.play().catch(()=>{if(!video.error)status.textContent='Drücken Sie im Film auf ▶.'})
   video.onplaying=()=>{status.textContent=''}
  }else geschichtsfilm(video,adresse+bereich,status)
 }
 if(clip){
  const back=element(container,'button','↩ Zur Aussage zurück','zurAussage')
  back.onclick=()=>{zu.click();clip.zurueck()}
  if(i===5){
   const nochmal=element(container,'button','↻ Sequenz neu starten')
   nochmal.onclick=()=>filmStart(container,taste,titel,i,clip)
  }
 }else element(container,'p',blickpunkte[i],'blickpunkt')
 const link=element(container,'a',i===5?(clip?'Auf YouTube ab '+zeit(clip.start)+' · ohne automatischen Stopp ↗':'Auf YouTube öffnen ↗'):i===6?'Film öffnen ↗':'Auf Dropbox öffnen ↗')
 link.target='_blank'
 link.rel='noopener'
 if(i===5){
  youtubeLink(link,clip?.start)
  if(clip)link.onclick=()=>{
   aktiv.abbauen?.()
   delete aktiv.abbauen
   container.querySelector('iframe')?.remove()
   container.querySelector('[role=status]').textContent='Auf YouTube bitte bei '+zeit(clip.ende)+' stoppen.'
  }
 }
 else link.href=clip||i===6?adresse+bereich:freigaben[i]
 const zu=element(container,'button','Film schliessen')
 zu.onclick=()=>{
  aktiv.abbauen?.()
  nathanFilm.beenden(container.querySelector('video'))
  container.replaceChildren()
  taste?.setAttribute('aria-pressed','false')
  taste?.focus({preventScroll:true})
  aktiv=null
 }
}
function filmeAnzeigen(abschnitt,i){
 const auswahl=abschnitt.querySelector('.filme')
 const medien=element(auswahl,'div','','filmliste')
 element(medien,'small','Filme zum Thema')
 const player=document.createElement('div')
 player.className='medium'
 for(const [name,n,info] of filme[i]){
  const taste=element(medien,'button','','filmwahl')
  element(taste,'span','▶ '+name)
  element(taste,'span',info)
  taste.setAttribute('aria-pressed','false')
  taste.dataset.film=n
  taste.onclick=()=>filmStart(player,taste,name,n)
 }
 medien.append(player)
 element(medien,'p','Erst beim Start wird eine Verbindung zu Dropbox oder YouTube hergestellt.','hint')
}
geschichtsfragen.forEach(({id,frage,titel,check,info},i)=>{
 const abschnitt=document.getElementById(id)
 if(!info)filmeAnzeigen(abschnitt,i)
 const aufgabe=info?abschnitt:abschnitt.querySelector(':scope > .auftrag')
 const label=element(aufgabe,'label','')
 element(label,'b',(info?'Frage '+info:'Aufgabe '+(i+1))+' · '+titel)
 label.append(frage)
 label.htmlFor='antwort-'+id
 const feld=element(aufgabe,'textarea','')
 feld.id=label.htmlFor
 feld.rows=4
 feld.value=geschichtsAntwort(id)
 feld.setSelectionRange(feld.value.length,feld.value.length)
 feld.placeholder=info?'Ihre Antwort in zwei bis drei Sätzen …':'Ihre Antwort in drei bis fünf Sätzen …'
 const leiste=element(aufgabe,'div','','kontrolle')
 const details=element(leiste,'details','')
 element(details,'summary','Antwort selbst prüfen')
 element(details,'p',check)
 const status=element(leiste,'span',feld.value?'Lokal gespeichert':'Speicherung in diesem Browser','hint')
 feld.oninput=()=>{
  try{
   localStorage.setItem('nathan-geschichte-v1-'+id,feld.value)
   status.textContent='Lokal gespeichert'
  }catch{status.textContent='Speichern nicht möglich'}
  fortschritt()
 }
 geschichtsFeedback(feld,id,aufgabe)
})
fortschritt()
window.addEventListener('pageshow',e=>{
 if(!e.persisted)return
 for(const {id} of geschichtsfragen){
  const feld=document.getElementById('antwort-'+id)
  if(feld.value!==geschichtsAntwort(id)){
   feld.value=geschichtsAntwort(id)
 feld.setSelectionRange(feld.value.length,feld.value.length)
   feld.dispatchEvent(new Event('input'))
  }
 }
 fortschritt()
})
