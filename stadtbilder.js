'use strict'
{
 const jerusalem='Jerusalem – Ewiger Kampf um die Heilige Stadt'
 const stadtbilder=[
  ['felsendom','Felsendom','Blick über die Arkaden auf den Felsendom und die Dächer Jerusalems',jerusalem,2,172,182],
  ['tempelberg','Tempelberg','Luftaufnahme des Tempelbergs mit dem Felsendom und der Altstadt','Terra X – Welches Geheimnis verbirgt sich unter dem Tempelberg?',0,45,71],
  ['westmauer','Westmauer','Blick auf den Platz vor der Westmauer in Jerusalem',jerusalem,2,165,172]
 ]
 const dom=['Smarthistory · Felsendom','https://smarthistory.org/the-dome-of-the-rock-qubbat-al-sakhra/']
 const lukas=['Lukas 19,45–48','https://bible.usccb.org/bible/luke/19']
 const mauer=['Jüdisches Museum Berlin · Jerusalem (PDF)','https://www.jmberlin.de/sites/default/files/media/documents/oliver_glatz_jerusalem_deutsch_imprimatur_v6_2seitig.pdf']
 const orte={
  felsendom:{
   geschichte:'Unter der goldenen Kuppel liegt ein freiliegender Fels. Kalif Abd al-Malik liess darüber ein islamisches Heiligtum errichten, das 691/692 fertig wurde.',
   Judentum:'Der Fels liegt auf dem Tempelberg, wo einst der jüdische Tempel stand. Die religiöse Bedeutung des Ortes reicht damit weit vor den Kuppelbau zurück.',
   Christentum:'Nach der Eroberung Jerusalems 1099 nutzten Kreuzfahrer den Felsendom als Kirche. Sie nannten ihn «Templum Domini», Tempel des Herrn.',
   Islam:'Nach islamischer Überlieferung stieg der Prophet Muhammad von diesem Felsen aus in den Himmel auf.',
   quellen:[dom,['Smarthistory · Kreuzzüge','https://smarthistory.org/reframing-art-history/material-culture-of-the-crusades/']]
  },
  tempelberg:{
   geschichte:'Der Tempelberg ist die grosse Plattform über der Altstadt. Im Jahr 70 n. Chr. zerstörten römische Truppen den Zweiten Tempel, der hier stand.',
   Judentum:'Der Tempel war das Zentrum des jüdischen Gottesdienstes. Bis heute erinnert das Gebet an der Westmauer an das verlorene Heiligtum.',
   Christentum:'Das Lukasevangelium erzählt, wie Jesus auf dem Tempelgelände lehrte und Händler vertrieb. Er erinnerte daran, dass der Tempel ein Ort des Gebets sei.',
   Islam:'Muslime nennen das Gelände Haram asch-Scharif, «das edle Heiligtum». Hier stehen zwei verschiedene Bauwerke, der Felsendom und die Al-Aqsa-Moschee.',
   quellen:[dom,mauer,lukas]
  },
  westmauer:{
   geschichte:'Die Westmauer stützt die Plattform des Tempelbergs. Ihre grossen Steinquader gehören zur Einfassung des Tempelbezirks. Das eigentliche Tempelgebäude stand weiter oben.',
   Judentum:'Die Nähe zum einstigen Tempel macht die Mauer zu einem wichtigen Gebetsort. Viele Menschen kommen hierher, um des zerstörten Tempels zu gedenken.',
   Christentum:'Für Christen liegt der Bezug im Tempelbezirk oberhalb der Mauer. Dort lehrte Jesus nach dem Lukasevangelium. Die Mauer erinnert damit an die jüdische Welt, in der Jesus lebte.',
   Islam:'Die Mauer heisst auch Al-Buraq-Mauer. Nach islamischer Überlieferung band Muhammad hier vor seiner Himmelsreise sein Reittier Buraq an.',
   quellen:[mauer,['Land Rheinland-Pfalz · Jerusalem (PDF)','https://bildung.rlp.de/fileadmin/user_upload/rfb.bildung.rlp.de/Evangelische_Religion/Sasse/Jerusalem__Arbeitshilfe_-komprimiert.pdf#page=84'],lukas]
  }
 }
 function ortsinfo(ort){
  const block=document.createElement('section')
  block.className='ortsinfo'
  function zeile(tag,text){
   const el=document.createElement(tag)
   el.textContent=text
   block.append(el)
  }
  zeile('h3','Geschichte des Ortes')
  zeile('p',ort.geschichte)
  for(const religion of ['Judentum','Christentum','Islam']){
   zeile('h4',religion)
   zeile('p',ort[religion])
  }
  const details=document.createElement('details')
  const summary=document.createElement('summary')
  summary.textContent='Quellen und Vertiefung'
  details.append(summary)
  for(const [name,url] of ort.quellen){
   const a=document.createElement('a')
   a.textContent=name+' ↗'
   a.href=url
   a.target='_blank'
   a.rel='noopener'
   details.append(a)
  }
  block.append(details)
  return block
 }
 function filmstelle({id,name},nurBild=false){
  const [,ort,,,film,zeit,bis]=stadtbilder.find(([datei])=>datei===id)
  // Die thematischen Ausschnitte stammen aus dem Geschichtsblock.
  let [nr,start,ende,titel]=[film,zeit,bis,'Ortsansicht '+ort]
  if(!nurBild&&id==='felsendom'&&name==='Islam'){
   [nr,start,ende,titel]=[0,965,985,'Felsendom und Himmelsreise']
  }else if(!nurBild&&(id==='tempelberg'||id==='westmauer')&&['Geschichte des Ortes','Judentum'].includes(name)){
   [nr,start,ende,titel]=[0,43,71,'Tempel und Westmauer']
  }
  const uhr=t=>new Date(t*1000).toISOString().slice(14,19)
  const url=freigaben[nr].replace('&dl=0','&raw=1')+'#t='+start+(ende?','+ende:'')
  return {url,start,ende,id,quelle:stadtbilder.find(b=>b[4]===nr)[3],titel:titel+' · '+uhr(start)+(ende?'–'+uhr(ende):'')}
 }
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
  const [datei,titel,alt,quelle,film,start,ende]=stadtbilder[index]
  const zeit=new Date(start*1000).toISOString().slice(14,19)
  if(schritt)bild.src='jerusalem/'+datei+'.jpg'
  bild.alt=alt
  link.href=freigaben[film].replace('&dl=0','&raw=1')+'#t='+start+','+ende
  link.title=titel+' · Film ab '+zeit+' ansehen und Ortsgeschichte lesen'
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
  const [datei]=stadtbilder[index]
  const dialog=document.createElement('dialog')
  dialog.className='stadtfilm'
  dialog.setAttribute('aria-labelledby','stadtfilmtitel')
  const kopf=document.createElement('div')
  kopf.className='row'
  const name=document.createElement('h2')
  name.id='stadtfilmtitel'
  const zu=document.createElement('button')
  zu.textContent='Schliessen'
  zu.onclick=()=>dialog.close()
  kopf.append(name,zu)
  const player=document.createElement('video')
  player.controls=true
  player.playsInline=true
  const status=document.createElement('p')
  status.setAttribute('role','status')
  status.textContent='Film wird geladen …'
  const direkt=document.createElement('a')
  direkt.target='_blank'
  direkt.rel='noopener'
  const inhalt=document.createElement('div')
  inhalt.className='stadtfilminhalt'
  const film=document.createElement('div')
  film.className='stadtfilmvideo'
  film.append(player,status,direkt)
  const panel=ortsinfo(orte[datei])
  const sprung=document.createElement('button')
  sprung.className='zurBildfrage'
  sprung.textContent='Zur Verständnisfrage ↓'
  let abbauen
  // Beim Wechsel der Quelle auch die bisherige Stoppzeit und Ladeversuche lösen.
  function abspielen(clip,autostart=true){
   abbauen?.()
   name.textContent=clip.titel
   player.setAttribute('aria-label',clip.titel)
   player.poster='jerusalem/'+clip.id+'.jpg'
   direkt.href=clip.url
   direkt.textContent=clip.quelle+' · Direktlink ↗'
   const stopp=sequenzStopp(player,clip,status,sprung)
   const beenden=geschichtsfilm(player,clip.url,status,autostart)
   abbauen=()=>{stopp();beenden()}
  }
  const frage=bildfrage(panel,datei,player,dialog,orte,filmstelle,sprung,abspielen)
  sprung.onclick=()=>frage.scrollIntoView({block:'start'})
  film.append(sprung)
  inhalt.append(film,panel)
  dialog.append(kopf,inhalt)
  document.querySelectorAll('audio,video').forEach(m=>m.pause())
  document.body.append(dialog)
  dialog.showModal()
  dialog.onclose=()=>{
   abbauen()
   if(dialog.contains(aktiverTipp?.area))schliesseTipp()
   player.pause()
   player.removeAttribute('src')
   player.load()
   dialog.remove()
   link.focus({preventScroll:true})
  }
  abspielen(filmstelle({id:datei},true))
 }
 function oeffneBildfrage(){
  const ziel=stadtbilder.findIndex(([id])=>location.hash==='#bild-'+id)
  if(ziel<0||document.querySelector('.stadtfilm[open]'))return
  wechseln(ziel-index)
  link.click()
  document.querySelector('.stadtfilm .bildfrage')?.scrollIntoView({block:'start'})
 }
 window.addEventListener('hashchange',oeffneBildfrage)
 oeffneBildfrage()
}
