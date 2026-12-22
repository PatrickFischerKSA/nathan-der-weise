'use strict'
{
 const jerusalem='Jerusalem – Ewiger Kampf um die Heilige Stadt'
 const stadtbilder=[
  ['felsendom','Felsendom','Blick über die Arkaden auf den Felsendom und die Dächer Jerusalems',jerusalem,2,172],
  ['tempelberg','Tempelberg','Luftaufnahme des Tempelbergs mit dem Felsendom und der Altstadt','Terra X – Welches Geheimnis verbirgt sich unter dem Tempelberg?',0,45],
  ['westmauer','Westmauer','Blick auf den Platz vor der Westmauer in Jerusalem',jerusalem,2,165]
 ]
 const galerie=document.getElementById('stadtbilder')
 const bild=galerie.querySelector('img')
 const [zurueck,weiter]=galerie.querySelectorAll('button')
 const link=document.createElement('a')
 link.className='bildfilm'
 link.setAttribute('aria-haspopup','dialog')
 bild.before(link)
 link.append(bild)
 const info=galerie.querySelector('figcaption > div')
 let index=stadtbilder.findIndex(([datei])=>bild.getAttribute('src')==='jerusalem/'+datei+'.jpg')
 function wechseln(schritt){
  index=(index+schritt+stadtbilder.length)%stadtbilder.length
  const [datei,titel,alt,quelle,film,start]=stadtbilder[index]
  const zeit=new Date(start*1000).toISOString().slice(14,19)
  if(schritt)bild.src='jerusalem/'+datei+'.jpg'
  bild.alt=alt
  link.href=freigaben[film].replace('&dl=0','&raw=1')+'#t='+start
  link.title=titel+' · Film ab '+zeit+' ansehen'
  link.setAttribute('aria-label',link.title)
  info.querySelector('b').textContent=titel+' · '+(index+1)+' / '+stadtbilder.length
  info.querySelector('b + div').textContent=quelle+' · '+zeit
 }
 zurueck.onclick=()=>wechseln(-1)
 weiter.onclick=()=>wechseln(1)
 wechseln(0)
 info.onclick=()=>link.click()
 link.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  const [,titel,,quelle,,start]=stadtbilder[index]
  const dialog=document.createElement('dialog')
  dialog.className='stadtfilm'
  dialog.setAttribute('aria-labelledby','stadtfilmtitel')
  const kopf=document.createElement('div')
  kopf.className='row'
  const name=document.createElement('h2')
  name.id='stadtfilmtitel'
  name.textContent=titel+' · ab '+new Date(start*1000).toISOString().slice(14,19)
  const zu=document.createElement('button')
  zu.textContent='Schliessen'
  zu.onclick=()=>dialog.close()
  kopf.append(name,zu)
  const player=document.createElement('video')
  player.controls=true
  player.playsInline=true
  player.poster=bild.src
  player.setAttribute('aria-label',quelle)
  const status=document.createElement('p')
  status.setAttribute('role','status')
  status.textContent='Film wird geladen …'
  const direkt=document.createElement('a')
  direkt.href=link.href
  direkt.target='_blank'
  direkt.rel='noopener'
  direkt.textContent=quelle+' · Direktlink ↗'
  dialog.append(kopf,player,status,direkt)
  document.querySelectorAll('audio,video').forEach(m=>m.pause())
  document.body.append(dialog)
  dialog.showModal()
  dialog.onclose=()=>{
   player.pause()
   player.removeAttribute('src')
   player.load()
   dialog.remove()
   link.focus({preventScroll:true})
  }
  player.onloadedmetadata=()=>{player.currentTime=start}
  player.onplaying=()=>{status.hidden=true}
  player.onerror=()=>{
   status.hidden=false
   status.textContent='Film nicht verfügbar. Versuchen Sie den Direktlink.'
  }
  player.src=link.href
  player.play().catch(()=>{
   if(!player.error&&dialog.open)status.textContent='Zum Starten bitte im Film auf ▶ drücken.'
  })
 }
}
