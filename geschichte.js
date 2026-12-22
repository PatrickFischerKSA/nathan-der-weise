const freigaben=[
 "https://www.dropbox.com/scl/fi/eytzheuzrpnx89x3y1hv8/Welches-Geheimnis-verbirgt-sich-unter-dem-Tempelberg-Terra-X.mp4?rlkey=i4yaty4lww3ak6tdt5fe9k6u8&st=4af66ycq&dl=0",
 "https://www.dropbox.com/scl/fi/b8mc1ni8y589e99buw24h/Kreuzz-ge-im-Mittelalter.mp4?rlkey=mk7cx8yik0el7v7gaq3inwr95&st=mgofd83y&dl=0",
 "https://www.dropbox.com/scl/fi/t9vtk1kwlrfr58qgieo9x/Doku-Reportage-Jerusalem-Ewiger-Kampf-um-die-Heilige-Stadt.mp4?rlkey=0562exymp1oy8n29ty7iw0naf&st=m625hau8&dl=0",
 "https://www.dropbox.com/scl/fi/7jjjh4q9njvc2jk3jmtd8/Was-Du-ber-den-Nahostkonflikt-wissen-musst-Terra-X.mp4?rlkey=kn836fz5k50b5sjnc3jkw2dkv&st=sumqj2r3&dl=0",
 "https://www.dropbox.com/scl/fi/8gn0bfonv4d9ov3lskzn9/M-nchen-1972-Terror-gegen-Olympia-Doku.mp4?rlkey=pjrl4p6npur9qc8ezaxr45a6z&st=j3gy2ko4&dl=0"
]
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
   kasten.querySelector('video,iframe').focus({preventScroll:true})
  }
 }
}
let aktiv
function filmStart(container,taste,titel,i,clip){
 if(aktiv){
  aktiv.container.replaceChildren()
  aktiv.taste?.setAttribute('aria-pressed','false')
 }
 aktiv={container,taste}
 taste?.setAttribute('aria-pressed','true')
 if(clip)element(container,'b',titel+' · '+zeit(clip.start)+'–'+zeit(clip.ende))
 const bereich=clip?'#t='+clip.start+','+clip.ende:''
 const adresse=i===6?'https://github.com/PatrickFischerKSA/nathan-der-weise/releases/download/film-v1/Nathan.mp4':freigaben[i]?.replace('&dl=0','&raw=1')
 if(i===5){
  const frame=element(container,'iframe','')
  frame.title=titel
  frame.allowFullscreen=true
  frame.allow='autoplay; encrypted-media; picture-in-picture'
  frame.src='https://www.youtube-nocookie.com/embed/1d_lACAcrDE?autoplay=1'+(clip?'&start='+clip.start+'&end='+clip.ende:'')
 }else{
  const video=element(container,'video','')
  video.controls=true
  video.playsInline=true
  video.setAttribute('aria-label',titel)
  video.src=adresse+bereich
  if(clip){
   video.onloadedmetadata=()=>{video.currentTime=clip.start}
   video.ontimeupdate=()=>{if(!video.seeking&&video.currentTime>=clip.ende)video.pause()}
   video.onplay=()=>{if(video.currentTime>=clip.ende)video.currentTime=clip.start}
  }
  video.onerror=()=>element(container,'p','Wiedergabe nicht möglich. Nutzen Sie den Direktlink.')
  video.play().catch(()=>{})
 }
 if(clip){
  const back=element(container,'button','↩ Zur Aussage zurück','zurAussage')
  back.onclick=()=>{zu.click();clip.zurueck()}
 }else element(container,'p',blickpunkte[i],'blickpunkt')
 const link=element(container,'a',i===5?(clip?'Auf YouTube ab '+zeit(clip.start)+' ansehen ↗':'Auf YouTube öffnen ↗'):i===6?'Film öffnen ↗':'Auf Dropbox öffnen ↗')
 link.target='_blank'
 link.rel='noopener'
 link.href=i===5?yt+(clip?'&t='+clip.start+'s':''):clip?adresse+bereich:freigaben[i]
 const zu=element(container,'button','Film schliessen')
 zu.onclick=()=>{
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
