'use strict'
const freigaben=[
 "https://www.dropbox.com/scl/fi/eytzheuzrpnx89x3y1hv8/Welches-Geheimnis-verbirgt-sich-unter-dem-Tempelberg-Terra-X.mp4?rlkey=i4yaty4lww3ak6tdt5fe9k6u8&st=4af66ycq&dl=0",
 "https://www.dropbox.com/scl/fi/b8mc1ni8y589e99buw24h/Kreuzz-ge-im-Mittelalter.mp4?rlkey=mk7cx8yik0el7v7gaq3inwr95&st=mgofd83y&dl=0",
 "https://www.dropbox.com/scl/fi/t9vtk1kwlrfr58qgieo9x/Doku-Reportage-Jerusalem-Ewiger-Kampf-um-die-Heilige-Stadt.mp4?rlkey=0562exymp1oy8n29ty7iw0naf&st=m625hau8&dl=0",
 "https://www.dropbox.com/scl/fi/7jjjh4q9njvc2jk3jmtd8/Was-Du-ber-den-Nahostkonflikt-wissen-musst-Terra-X.mp4?rlkey=kn836fz5k50b5sjnc3jkw2dkv&st=sumqj2r3&dl=0",
 "https://www.dropbox.com/scl/fi/8gn0bfonv4d9ov3lskzn9/M-nchen-1972-Terror-gegen-Olympia-Doku.mp4?rlkey=pjrl4p6npur9qc8ezaxr45a6z&st=j3gy2ko4&dl=0",
 "https://www.dropbox.com/scl/fi/8yzt1y1axv79awa3gag7b/Angriff-auf-Israel-Was-am-Tag-des-Terrors-wirklich-passiert-ist-ZDFzeit.mp4?rlkey=3bf3ooq9z3jzzmbdb1kx3c3si&st=5b0ybd6k&dl=0"
]

// Die direkte Medienadresse vermeidet die Weiterleitung der Freigabeseite.
// Bei Ladefehlern bleibt die zuletzt gewählte Filmposition erhalten.
function geschichtsfilm(video,url,status,autostart=true){
 const events=new AbortController()
 const direkt=new URL(url)
 direkt.hostname='dl.dropboxusercontent.com'
 for(const key of ['st','raw','dl'])direkt.searchParams.delete(key)
 const quellen=[direkt.href,url]
 let position=Number(direkt.hash.slice(3).split(',')[0])||0
 let timer,versuch=0,aktiv=true,gestartet=false,erneut=false
 const retry=document.createElement('button')
 retry.type='button'
 retry.textContent='Erneut versuchen'
 retry.onclick=()=>{versuch=0;laden()}
 function meldung(text){
  status.hidden=false
  status.textContent=text
 }
 function warten(){
  clearTimeout(timer)
  timer=setTimeout(()=>{
   if(video.isConnected&&aktiv&&video.readyState<3&&(!video.paused||video.seeking))wechsel()
  },18000)
 }
 function wechsel(){
  if(!aktiv||!video.isConnected)return
  clearTimeout(timer)
  if(++versuch<quellen.length)laden()
  else{
   aktiv=false
   meldung('Der Film lädt nicht. Öffnen Sie den Direktlink oder versuchen Sie es erneut. ')
   status.append(retry)
  }
 }
 function laden(){
  aktiv=true
  gestartet=false
  erneut=false
  const nr=versuch
  meldung(nr?'Zweiter Ladeversuch …':'Film wird geladen …')
  video.onloadedmetadata=()=>{if(aktiv&&position)video.currentTime=position}
  video.onerror=wechsel
  // Nur einmal springen. Der zusätzliche Medienfragment-Sprung kann WebKit blockieren.
  video.src=quellen[nr].split('#')[0]
  if(!autostart){
   meldung('Zum Starten im Film auf ▶ tippen.')
   return
  }
  warten()
  video.play().catch(error=>{
   if(versuch!==nr||!aktiv||!video.isConnected)return
   if(error.name==='AbortError'){
    if(!gestartet&&video.paused)meldung('Zum Starten im Film auf ▶ tippen.')
    return
   }
   if(error.name==='NotAllowedError'){
    clearTimeout(timer)
    meldung('Drücken Sie im Film auf ▶, um die Wiedergabe zu starten.')
   }else if(!video.error)wechsel()
  })
 }
 video.addEventListener('pause',()=>{erneut=true},{signal:events.signal})
 video.onplaying=()=>{autostart=true;gestartet=true;aktiv=true;clearTimeout(timer);status.hidden=true}
 video.addEventListener('canplay',()=>{
  if(!gestartet&&video.paused&&aktiv&&!status.hidden&&!video.error)meldung('Zum Starten im Film auf ▶ tippen.')
 },{signal:events.signal})
 // WebKit kann den ersten Start beim Sprung nach loadedmetadata unterbrechen.
 video.addEventListener('seeked',()=>{
  if(!autostart||!aktiv||gestartet||erneut||!video.paused||video.error||!video.isConnected)return
  erneut=true
  video.play().catch(()=>{
   if(aktiv&&!gestartet&&video.paused)meldung('Zum Starten im Film auf ▶ tippen.')
  })
 },{signal:events.signal})
 video.onwaiting=warten
 video.onseeking=()=>{
  if(video.readyState>=1)position=video.currentTime
  warten()
 }
 video.addEventListener('timeupdate',()=>{
  if(video.readyState>=2&&!video.seeking&&!video.error)position=video.currentTime
 },{signal:events.signal})
 laden()
 return ()=>{
  aktiv=false
  clearTimeout(timer)
  events.abort()
  video.onloadedmetadata=video.onerror=video.onplaying=video.onwaiting=video.onseeking=null
  video.pause()
 }
}

function sequenzStopp(video,clip,status,back,bereit=()=>true){
 let timer,beendet=false
 const events=new AbortController()
 const opt={signal:events.signal}
 function pruefen(){
  clearTimeout(timer)
  if(!bereit()||!video.isConnected||video.seeking||beendet||!Number.isFinite(video.currentTime))return
  const rest=clip.ende-video.currentTime
  if(rest<=0.001){
   beendet=true
   video.pause()
   if(rest!==0)video.currentTime=clip.ende
   status.hidden=false
   status.textContent='Ausschnitt beendet · '+new Date(clip.ende*1000).toISOString().slice(clip.ende>=3600?11:14,19)
   if(back?.isConnected&&!back.closest('[hidden]')&&(!document.querySelector('dialog[open]')||back.closest('dialog[open]'))&&!document.activeElement?.matches('textarea,input')){
    back.focus({preventScroll:true})
    back.scrollIntoView({block:'nearest'})
   }
  }else if(!video.paused){
   timer=setTimeout(pruefen,Math.max(10,rest*1000/video.playbackRate))
  }
 }
 video.addEventListener('play',()=>{
  if(!bereit())return
  if(video.currentTime>=clip.ende||beendet)video.currentTime=clip.start
  status.hidden=true
  beendet=false
 },opt)
 video.addEventListener('seeked',()=>{
  if(video.currentTime<clip.ende-0.001&&beendet){beendet=false;status.hidden=true}
  pruefen()
 },opt)
 for(const event of ['playing','timeupdate','pause','ratechange'])video.addEventListener(event,pruefen,opt)
 return ()=>{events.abort();clearTimeout(timer)}
}
