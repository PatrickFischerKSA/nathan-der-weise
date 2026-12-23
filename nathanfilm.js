'use strict'
// Dieselbe Zeitleiste für den Film, alle Auftritte und den Geschichtsblock.
const nathanFilm=(()=>{
 const original='https://github.com/PatrickFischerKSA/nathan-der-weise/releases/download/film-v1/Nathan.mp4'
 const stream='film/film.m3u8'
 const laufend=new WeakMap()
 function beenden(video){
  laufend.get(video)?.()
  laufend.delete(video)
 }
 function laden(video,start=0,mp4=false){
  beenden(video)
  const events=new AbortController()
  const opt={signal:events.signal}
  let hls,timer,position=start
  function ende(){
   events.abort()
   clearTimeout(timer)
   hls?.destroy()
  }
  laufend.set(video,ende)
  video.preload='auto'
  video.dataset.filmquelle=mp4?'mp4':'stream'
  video.addEventListener('loadedmetadata',()=>{
   if(position>0)video.currentTime=position
  },{...opt,once:true,capture:true})
  if(mp4){
   video.src=original+'?start='+Date.now()
   return
  }
  function ersatz(e){
   e?.stopImmediatePropagation()
   if(events.signal.aborted||!video.isConnected)return
   const zeit=video.currentTime||position
   laden(video,zeit,true)
   video.play().catch(()=>{})
  }
  function warten(){
   clearTimeout(timer)
   timer=setTimeout(()=>{if(video.readyState<2&&!video.paused)ersatz()},15000)
  }
  video.addEventListener('error',ersatz,{...opt,capture:true})
  video.addEventListener('timeupdate',()=>{if(video.readyState>=2)position=video.currentTime},opt)
  video.addEventListener('waiting',warten,opt)
  video.addEventListener('playing',()=>clearTimeout(timer),opt)
  warten()
  // Bei grossen Zeitsprüngen lädt der native Chrome-Player teilweise alle
  // dazwischenliegenden Segmente. Über MediaSource gezielt am Ziel puffern.
  const nativ=video.canPlayType('application/vnd.apple.mpegurl')
  if(window.Hls?.isSupported()&&(!nativ||window.MediaSource&&!video.webkitSupportsPresentationMode)){
   hls=new Hls({startPosition:start,maxBufferLength:30,maxMaxBufferLength:60,backBufferLength:30})
   hls.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal)ersatz()})
   hls.loadSource(stream)
   hls.attachMedia(video)
  }else if(nativ)video.src=stream
  else laden(video,start,true)
 }
 return {laden,beenden,original}
})()
