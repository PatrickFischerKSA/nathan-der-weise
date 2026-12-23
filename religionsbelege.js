'use strict'
// Derselbe Lesetext dient zum Markieren und zum Nachschlagen von Teilzitaten.
const religionsQuellen=[]
function erfasseReligionstext(abschnitte,verse){
 for(const zeilen of [abschnitte,verse]){
  let text=''
  const blocks=zeilen.map(({nr,el})=>{
   if(text)text+=' '
   const start=text.length
   text+=lesewortlaut(el.textContent)
   return {nr,el,start,end:text.length}
  })
  religionsQuellen.push({text,blocks,ring:zeilen===verse})
 }
}
function religionsFundorte(wort){
 const fundorte=[]
 if(!wort)return fundorte
 for(const {text,blocks,ring} of religionsQuellen){
  for(let i=text.indexOf(wort);i>=0;i=text.indexOf(wort,i+1)){
   const teile=blocks.filter(b=>b.end>i&&b.start<i+wort.length)
   const a=teile[0].nr,b=teile.at(-1).nr
   const quelle=ring?lesereferenz('ringleser',a,b):infoboxReferenz(teile)
   fundorte.push({ring,a,b,quelle,teile,start:i,end:i+wort.length,vor:text.slice(teile[0].start,i)})
  }
 }
 return fundorte
}
function religionsBelege(text){
 const zitate=[],stellen=[]
 const muster=/«([^»]+)»|„([^“”]+)[“”]|"([^"]+)"|“([^”]+)”/gu
 const norm=s=>lesewortlaut(s).replace(/\s*[-–—]\s*/g,'–').replace(/["„“”]/g,'').toLowerCase()
 let m
 while((m=muster.exec(text))){
  const wort=lesewortlaut(m.slice(1).find(Boolean))
  const z={start:m.index,end:muster.lastIndex,wort}
  zitate.push(z)
  const angabe=text.slice(z.end).match(/^\s*[,.:;]?\s*(\([^()]{1,240}\))/u)
  if(angabe){
   muster.lastIndex+=angabe[0].length
   z.q={start:muster.lastIndex-angabe[1].length,end:muster.lastIndex}
   stellen.push(z.q)
  }
  const fundorte=religionsFundorte(wort)
  const passend=fundorte.filter(f=>angabe&&norm(f.quelle)===norm(angabe[1]))
  const eindeutig=new Set(fundorte.map(f=>f.quelle)).size===1
  z.treffer=passend.length?passend:fundorte
  z.fund=passend[0]||(eindeutig?fundorte[0]:null)
  const korrekt=passend.length>0
  z.quellenhinweis=korrekt?'Die Angabe stimmt mit der markierten Passage überein.':
   !fundorte.length?'Der Wortlaut ist in beiden Texten so nicht auffindbar. Markieren Sie die Passage erneut, damit die Fundstelle geprüft werden kann.':
   !z.fund?'Die Passage kommt mehrfach vor. Zitieren Sie einen längeren Ausschnitt mit der genauen Fundstelle.':
   (z.q?'Die Angabe passt nicht zum Wortlaut. Ersetzen Sie sie durch ':'Ergänzen Sie direkt nach dem Zitat ')+z.fund.quelle+'.'
  if(!z.q)z.quellenhinweis='Die Quellenangabe fehlt. '+z.quellenhinweis
  else z.q.art=korrekt?'richtig':z.fund?'falsch':'offen'
  z.mehrdeutig=(passend.length||fundorte.length)>1
 }
 return {zitate,stellen,ohneFilm:true}
}
function religionsBelegUrteil(id,z,satz,u){
 const f=z.fund,w=z.wort
 if(!f)return ['offen',z.mehrdeutig?'Erweitern Sie das Zitat, bis seine Bedeutung eindeutig ist.':'Prüfen Sie Schreibweise, Satzzeichen und Auslassungen am Original.']
 if(!satz)return ['offen','Formulieren Sie zuerst die Aussage, die dieser Ausschnitt belegen soll.']
 if(!u||u.art==='offen'||u.zuordnung||satz.endsWith('?'))return ['offen','Formulieren Sie eine einzelne, eindeutige Aussage und ordnen Sie das Zitat erneut zu.']
 const thema=u.abgedeckt.length===1?u.abgedeckt[0]:u.thema
 const frage=geschichtsKriterien[id][thema][1]
 if(u.art==='falsch')return ['falsch','Der Text stützt die Aussage in dieser Form vermutlich nicht. '+frage]
 if(z.mehrdeutig||w.length<5||f.a!==f.b&&!f.ring)return ['teil','Grenzen Sie den Beleg auf eine verständliche Aussage aus einem Abschnitt ein.']
 if(id==='jesus'){
  const religion=geschichtsKriterien.jesus[thema][0]
  if(f.a!==religion)return ['falsch','Ihre Aussage bezieht sich auf die Spalte „'+religion+'“. Suchen Sie in dieser Spalte die Aussage über Jesus.']
  if(/(?:weder(?: als)?|noch(?: als)?|kein)\s*$/i.test(f.vor))return ['falsch','Die Auswahl lässt einen Teil der Verneinung weg. Markieren Sie den ganzen Satz über Jesus.']
  const rollen=[/messias/i,/sohn gottes|gottes\s*sohn/i,/prophet|gesandt/i]
  const gesucht=rollen.filter(r=>r.test(satz))
  if(/nicht (?:als |ein )?prophet|kein prophet/i.test(satz)&&/prophet/i.test(w))return ['falsch','Prüfen Sie, ob sich die Verneinung im Text tatsächlich auf die Prophetenrolle bezieht.']
  if(!gesucht.length)return ['offen',frage]
  if(!gesucht.some(r=>r.test(w)))return ['falsch','Der Ausschnitt nennt die von Ihnen beschriebene Rolle nicht. '+frage]
  if(!gesucht.every(r=>r.test(w))||thema!==1&&/sohn gottes|messias/i.test(w)&&!/weder|kein/i.test(w))
   return ['teil','Zitieren Sie die ganze Aussage über die Rolle Jesu einschliesslich möglicher Verneinungen.']
  if(!/jesus|isa|\ber\b/i.test(w))return ['teil','Nehmen Sie ins Zitat auf, auf wen sich die Bezeichnung bezieht.']
  return ['richtig','Die Passage nennt die beschriebene Rolle Jesu aus der Sicht der genannten Religion.']
 }
 if(id==='abraham'){
  if(f.a!=='Gemeinsamkeiten')return ['falsch','Eine einzelne Tradition oder Figur belegt keine Gemeinsamkeit aller drei Religionen. Vergleichen Sie den ersten Absatz der Infobox.']
  const gott=/gott|götter|monothe/i.test(satz),person=/abraham|ibrahim|stammvater/i.test(satz)
  const eins=/einem Gott/i.test(w),name=/abraham|ibrahim/i.test(w)
  if(!gott&&!person)return ['offen',frage]
  if(person&&/(?:nicht|nie|kein\w*).{0,25}(?:abraham|ibrahim|stammvater)|abraham.{0,18}kein/i.test(satz))
   return ['teil','Prüfen Sie, ob sich Ihre Verneinung mit der genannten gemeinsamen Überlieferung vereinbaren lässt.']
  if(gott&&/viele götter|mehrere götter|nicht an einen gott|keinen gott|nicht monothe/i.test(satz))return ['falsch','Vergleichen Sie die Anzahl der Götter in Ihrer Aussage mit der im Beleg.']
  if(!(gott&&eins||person&&name))return ['falsch','Diese Stelle zeigt die genannte Gemeinsamkeit nicht. '+frage]
  if(gott&&!eins||person&&!name||/ibrahim/i.test(satz)&&!/ibrahim/i.test(w))return ['teil','Ein Teil Ihrer Aussage bleibt unbelegt. '+geschichtsKriterien.abraham[gott&&!eins?0:1][1]]
  if(!/alle drei/i.test(w)||person&&!/berufen sich/i.test(w))return ['teil','Erweitern Sie die Auswahl, damit erkennbar wird, für wen die Aussage gilt.']
  return ['richtig','Der Ausschnitt benennt die von Ihnen beschriebene Gemeinsamkeit.']
 }
 if(!f.ring)return ['falsch','Für den Rat des Richters brauchen Sie seine Worte oder die Erzählung vom Streit um die Ringe. Öffnen Sie die Ringparabel.']
 if(/nicht (?:gutes tun|sanftmütig|helfen)|kein\w* (?:sanftmut|wohltun|gute\w* tat)|sollen.{0,30}nicht handeln/i.test(satz))
  return ['teil','Prüfen Sie die Verneinung. Fordert der Richter diese Haltung oder lehnt er sie ab?']
 if(w.split(/\s+/).length===1)return ['teil','Zitieren Sie die Wendung um dieses Wort, damit der Zusammenhang deutlich wird.']
 const beweis=/nicht erweislich|unerweislich|nicht unterscheiden|nicht erweisen/i.test(w)
 const tat=/sanftmut|verträglichkeit|wohltun|ergebenheit|freien liebe|kraft.{0,60}an tag zu legen/i.test(w)
 const direkt=/sanftmut|verträglichkeit|wohltun|ergebenheit|freien liebe/i
 const begruendung=/beweis|nachweis|entscheid|feststell|erkenn|erweis|welcher ring/i.test(satz)
 const handeln=/handeln|verhalten|gutes tun|taten|liebe|hilfsbereit/i.test(satz)||direkt.test(satz)
 const brauchtGrund=begruendung||!handeln&&thema===0
 const brauchtTat=handeln||!begruendung&&thema===1
 if(!(brauchtGrund&&beweis||brauchtTat&&tat)){
  if(!beweis&&!tat&&brauchtTat&&f.a<=2047&&f.b>=2041)return ['teil','Lesen Sie bis zum Ende des Rats und zitieren Sie eine konkrete Haltung.']
  return ['falsch','Unterscheiden Sie den Anlass des Streits vom Rat des Richters. '+geschichtsKriterien.richter[brauchtGrund?0:1][1]]
 }
 if(brauchtGrund&&!beweis||brauchtTat&&!tat)return ['teil','Belegen Sie Begründung und Handlungsauftrag getrennt. '+geschichtsKriterien.richter[beweis?1:0][1]]
 if(/gutes tun|helfen|hilfsbereit|wohltätig/i.test(satz)&&!/wohltun/i.test(w))
  return ['teil','Der Rat enthält verschiedene Haltungen. Welche Wendung beschreibt konkret die Hilfe für andere?']
 const fehlt=['Sanftmut','Verträglichkeit','Wohltun','Ergebenheit'].find(x=>satz.toLowerCase().includes(x.toLowerCase())&&!w.toLowerCase().includes(x.toLowerCase()))
 if(fehlt)return ['teil','Sie nennen „'+fehlt+'“. Nehmen Sie die dazugehörige Wendung in den Beleg auf.']
 return ['richtig',tat?'Der Ausschnitt zeigt, woran die Kraft des Rings im Handeln sichtbar werden soll.':'Der Wortlaut verdeutlicht die Schwierigkeit, die Echtheit nachzuweisen.']
}
function zeigeReligionsbelege(body,area,id,befund,teile,urteile,wahl,wechsel,verweis){
 if(befund.zitate.length)merkeReligionszitate(id,befund.zitate.map(z=>area.value.slice(z.start,z.q?.end??z.end)))
 for(const [index,z] of befund.zitate.entries()){
  const i=wahl.get(z.start)??Math.max(0,teile.findLastIndex(t=>t.start<z.start))
  const u=urteile[i]
  const [art,hinweis]=religionsBelegUrteil(id,z,teile[i]?.satz,u)
  z.art=art
  const block=element(body,'section','','belegpruefung')
  element(block,'b','Beleg '+(index+1)+' · «'+(z.wort.length>55?z.wort.slice(0,52)+'…':z.wort)+'»')
  if(teile.length>1){
   const label=element(block,'label','Zugeordnete Aussage')
   const select=element(label,'select','')
   teile.forEach((t,j)=>select.add(new Option((j+1)+' · '+t.satz,j,false,i===j)))
   select.onchange=()=>wechsel(z.start,+select.value)
  }
  function zeige(parent,quelle){
   const p=element(parent,'p','')
   element(p,'b',(quelle?'Quelle':'Belegkraft')+' · '+(quelle&&!z.q?'Fehlt':kategorie[quelle?z.q.art:art]))
   p.append(' '+(quelle?z.quellenhinweis:hinweis)+' ')
   if(!quelle&&u&&art!=='richtig')verweis(p,u.thema,teile[i])
   if(quelle&&z.fund){
    const btn=element(p,'button','Fundstelle anzeigen')
    btn.onclick=()=>religionsLesen(area,teile[i]||z,u?.thema,z.fund)
   }
   return p
  }
  zeige(block,false)
  zeige(block,true)
  const verlauf=()=>religionsErsatz(area,z,null,teile[i]?.satz,u,id,wahl,urteile)
  element(block,'button','Bisherige Zitate vergleichen','kontextlink').onclick=verlauf
  function popup(nurQuelle){
   const div=document.createElement('div')
   if(!nurQuelle)zeige(div,false)
   zeige(div,true)
   const aktionen=element(div,'div','','popupZitat')
   element(aktionen,'b','Zitat ersetzen')
   for(const quelle of religionsQuellen){
    element(aktionen,'button',quelle.ring?'Aus der Ringparabel wählen':'Aus der Infobox wählen').onclick=()=>{
     religionsErsatz(area,z,quelle,teile[i]?.satz,u,id,wahl,urteile)
    }
   }
   element(div,'button','Bisherige Zitate vergleichen','kontextlink').onclick=verlauf
   return div
  }
  z.inhalt=()=>popup(false)
  if(z.q)z.q.inhalt=()=>popup(true)
 }
}

function religionsLeserZeilen(leser,quelle){
 return quelle.blocks.map(({nr,el:original})=>{
  const el=element(leser,'div',lesewortlaut(original.textContent),quelle.ring?'ersatzvers':original.tagName==='H4'?'ersatztitel':'')
  if(quelle.ring)el.dataset.vers=nr
  return {el,nr}
 })
}

function zeichneFundstelle(text,quelle,f,wert){
 const fragment=document.createDocumentFragment()
 for(const block of quelle.blocks){
  const {start,end,nr,el}=block
  const zeile=element(fragment,'div','',f.ring?'ersatzvers':el.tagName==='H4'?'ersatztitel':'')
  if(f.ring)zeile.dataset.vers=nr
  const von=Math.max(start,f.start),bis=Math.min(end,f.end)
  if(von>=bis)zeile.textContent=quelle.text.slice(start,end)
  else{
   zeile.append(quelle.text.slice(start,von))
   const mark=element(zeile,'mark',quelle.text.slice(von,bis))
   if(wert)markiereBeleg(mark,mark.textContent,wert.merkmale,wert.art,von-f.start)
   zeile.append(quelle.text.slice(bis,end))
  }
 }
 text.replaceChildren(fragment)
}
// Nach einem Wechsel ins Querformat können Verse neu umbrechen.
function beobachteFundstellen(dialog){
 const observer=new ResizeObserver(()=>{
  for(const text of dialog.querySelectorAll('.kontextleser'))zentriereFundstelle(text)
 })
 observer.observe(dialog)
 dialog.addEventListener('close',()=>observer.disconnect(),{once:true})
}
function zentriereFundstelle(text){
 const mark=text.querySelector('mark')
 if(!mark)return
 const rect=mark.getBoundingClientRect()
 text.scrollTop+=rect.top-text.getBoundingClientRect().top-(text.clientHeight-Math.min(rect.height,text.clientHeight))/2
}

function vorschauKontext(ziel,aktion,ausloeser,rueck){
 // Erst beim Öffnen nachschlagen. Beim Laden der gespeicherten Vorschau
 // stehen die Originaltexte noch nicht zur Verfügung.
 const z=religionsBelege(ziel).zitate[0]
 const dialog=element(document.body,'dialog','','vorschaukontext')
 dialog.setAttribute('aria-labelledby','vorschaukontexttitel')
 element(dialog,'h2',aktion+' · Vorschau').id='vorschaukontexttitel'
 const titel=element(dialog,'div','','kontextquelle')
 titel.setAttribute('aria-live','polite')
 let leser
 const medien=element(dialog,'div','','belegMedien')
 if(z?.treffer.length){
  const anzeigen=f=>{
   const quelle=religionsQuellen.find(q=>q.ring===f.ring)
   titel.textContent=(z.mehrdeutig?'Mögliche Fundstelle · ':'')+f.quelle.slice(1,-1)
   medien.replaceChildren()
   if(f.ring)belegFilmLinks(medien,'3.7',f.a,f.b,()=>dialog.querySelector('.vorschauaktionen button:last-child').click())
   zeichneFundstelle(leser,quelle,f)
   zentriereFundstelle(leser)
  }
  if(z.mehrdeutig){
   const wahl=element(dialog,'select','')
   wahl.setAttribute('aria-label','Mögliche Fundstellen')
   z.treffer.forEach((f,i)=>wahl.add(new Option((i+1)+' · '+f.quelle,i)))
   wahl.onchange=()=>anzeigen(z.treffer[+wahl.value])
  }else if(z.q?.art!=='richtig'){
   element(dialog,'p',z.q?'Die gespeicherte Quellenangabe weicht von dieser Fundstelle ab.':'Im gespeicherten Zitat fehlt die Quellenangabe.')
  }
  leser=element(dialog,'div','','kontextleser')
  leser.tabIndex=0
  leser.setAttribute('role','region')
  leser.setAttribute('aria-label','Originaltext mit markiertem Zitat')
  anzeigen(z.treffer[0])
 }else{
  titel.textContent='Der Wortlaut wurde weder in der Infobox noch in der Ringparabel gefunden.'
  element(dialog,'blockquote',ziel)
 }
 const aktionen=element(dialog,'div','','vorschauaktionen')
 element(aktionen,'button','Zurück zur Vorschau').onclick=()=>dialog.close()
 let direkt=false
 element(aktionen,'button','↩ Zur Aussage zurück').onclick=()=>{
  direkt=true
  dialog.close()
  rueck()
 }
 dialog.onclose=()=>{
  dialog.remove()
  if(!direkt)ausloeser.focus({preventScroll:true})
 }
 dialog.showModal()
 beobachteFundstellen(dialog)
 if(leser)zentriereFundstelle(leser)
}

// Vorschau und Klick verwenden denselben unveränderten Ausschnitt aus dem Verlauf.
function wechselVorschau(parent,kennung,zurueck,wieder,ausfuehren,rueck){
 parent.replaceChildren()
 for(const [aktion,schritt,label,klasse] of [
  ['zurueck',zurueck,'Übernahme rückgängig','belegundo'],
  ['wieder',wieder,'Wiederherstellen','belegredo']
 ]){
  if(!schritt)continue
  const ziel=aktion==='zurueck'?schritt.alt:schritt.neu
  const karte=element(parent,'div','','wechselkarte')
  const taste=element(karte,'button',label,klasse)
  const vorschau=element(karte,'div','','wechseltext')
  vorschau.id=kennung+'-'+aktion
  taste.setAttribute('aria-describedby',vorschau.id)
  element(vorschau,'span','Vorschau · Im Kontext lesen','wechseltitel')
  const original=element(vorschau,'div','','wechseloriginal')
  const angabe=ziel.match(/\s*\([^()]*\)$/u)
  const wortlaut=element(original,'button',angabe?ziel.slice(0,angabe.index):ziel,'wechselwortlaut')
  wortlaut.type='button'
  wortlaut.setAttribute('aria-label',label+' · Im Kontext lesen · '+wortlaut.textContent)
  wortlaut.setAttribute('aria-haspopup','dialog')
  wortlaut.onclick=()=>vorschauKontext(ziel,label,wortlaut,()=>rueck(schritt))
  if(angabe)element(original,'div',angabe[0],'wechselquelle')
  else element(vorschau,'div','Ohne Quellenangabe','wechselquelle')
  taste.onclick=()=>ausfuehren(aktion,schritt,ziel)
 }
}
// Popup und Antwortfeld teilen eine Folge von Änderungen pro Frage.
// Die Positionen beziehen sich immer auf den aktuellen Antworttext.
const belegwechselProFeld=new WeakMap()
function religionsRueckkehr(area,start,wahl){
 const befund=religionsBelege(area.value)
 const teile=geschichtsTeile(area.value,befund.zitate)
 const i=wahl.get(start)??Math.max(0,teile.findLastIndex(t=>t.start<start))
 leseRueckweg(area,teile[i]||befund.zitate.find(z=>z.start===start))()
}
function belegwechselEinrichten(area,id,wahl){
 const key='nathan-zitatwechsel-v1-'+id
 let text=area.value,schritte=[],index=0
 try{
  const daten=JSON.parse(localStorage.getItem(key))
  // Ältere gespeicherte Verläufe enthalten nur ausgeführte Schritte.
  const liste=Array.isArray(daten)?daten:daten?.schritte
  const pos=Array.isArray(daten)?daten.length:daten?.index
  if(Array.isArray(liste)&&Number.isInteger(pos)&&pos>=0&&pos<=liste.length&&
   liste.every(s=>Number.isInteger(s?.start)&&s.start>=0&&typeof s.alt==='string'&&
    typeof s.neu==='string'&&s.alt&&s.neu)){
   schritte=liste
   index=pos
  }
 }catch{}
 const letzter=()=>schritte[index-1],naechster=()=>schritte[index]
 const leiste=document.createElement('div')
 leiste.className='antwortundo'
 area.closest('.antwortfeld').after(leiste)
 const karten=element(leiste,'div','','wechselvorschau')
 const status=element(leiste,'span','','hint')
 status.setAttribute('role','status')
 function anzeigen(meldung=''){
  leiste.hidden=!schritte.length&&!meldung
  wechselVorschau(karten,area.id+'-vorschau',letzter(),naechster(),ausfuehren,s=>religionsRueckkehr(area,s.start,wahl))
  status.textContent=meldung
  try{
   if(schritte.length)localStorage.setItem(key,JSON.stringify({schritte,index}))
   else localStorage.removeItem(key)
  }catch{}
 }
 // Nach Eingaben ausserhalb des Zitats nur die Position verschieben.
 // Innerhalb eines bearbeiteten Belegs hat die manuelle Änderung Vorrang.
 function abgleichen(){
  if(!schritte.length){text=area.value;leiste.hidden=true;return}
  const jetzt=area.value,delta=jetzt.length-text.length
  let links=0,rechts=text.length
  while(links<Math.min(jetzt.length,text.length)&&jetzt[links]===text[links])links++
  while(rechts>links&&rechts+delta>links&&text[rechts-1]===jetzt[rechts+delta-1])rechts--
  // Pro Position zählt das zuletzt eingesetzte bzw. zuerst zurückgenommene Zitat.
  const aktuell=new Map(schritte.slice(0,index).map(s=>[s.start,s.neu]))
  for(const s of schritte.slice(index))if(!aktuell.has(s.start))aktuell.set(s.start,s.alt)
  const positionen=new Map()
  for(const [start,neu] of aktuell){
   const pos=start+neu.length<=links?start:start>=rechts?start+delta:-1
   if(pos>=0&&jetzt.startsWith(neu,pos))positionen.set(start,pos)
  }
  index=schritte.slice(0,index).filter(s=>positionen.has(s.start)).length
  schritte=schritte.filter(s=>positionen.has(s.start))
  for(const s of schritte)s.start=positionen.get(s.start)
  text=jetzt
  anzeigen()
 }
 function wechseln(start,end,neu,aktion='ersetzen'){
  const alt=area.value.slice(start,end)
  if(area.value!==text){abgleichen();return false}
  if(aktion==='zurueck'){
   const s=letzter()
   if(s?.start!==start||s.neu!==alt||s.alt!==neu)return false
   index--
  }else if(aktion==='wieder'){
   const s=naechster()
   if(s?.start!==start||s.alt!==alt||s.neu!==neu)return false
   index++
  }else if(alt!==neu){
   schritte.splice(index,schritte.length-index,{start,alt,neu})
   index++
  }
  const delta=neu.length-alt.length,zuordnung=[...wahl]
  for(const s of schritte)if(s.start>=end)s.start+=delta
  area.setRangeText(neu,start,end,'select')
  text=area.value
  area.dispatchEvent(new Event('input',{bubbles:true}))
  for(const [pos,i] of zuordnung)wahl.set(pos>=end?pos+delta:pos,i)
  anzeigen(meldungen[aktion])
  return true
 }
 const meldungen={zurueck:'Vorheriges Zitat wiederhergestellt.',wieder:'Zitatübernahme wiederhergestellt.'}
 function ausfuehren(aktion,s,ziel){
  const bisher=aktion==='zurueck'?s.neu:s.alt
  if(!wechseln(s.start,s.start+bisher.length,ziel,aktion))return
  area.focus({preventScroll:true})
  area.scrollIntoView({block:'center'})
 }
 area.addEventListener('input',()=>{if(area.value!==text)abgleichen()})
 belegwechselProFeld.set(area,{wechseln,letzter,naechster,meldungen})
 abgleichen()
}

// Die Auswahl bleibt bis zur Bestätigung unabhängig vom Antwortfeld.
function religionsErsatz(area,z,quelle,satz,u,id,wahl,urteile){
 const nurVerlauf=!quelle
 quelle??=religionsQuellen[0]
 const thema=u?.thema
 schliesseTipp()
 let vorher=area.value,end=z.q?.end??z.end
 const start=z.start
 const dialog=element(document.body,'dialog','','religionsersatz')
 dialog.setAttribute('aria-labelledby','ersatztitel')
 const kopf=element(dialog,'div','')
 element(kopf,'b','Zitat ersetzen · '+(quelle.ring?'Ringparabel':'Infobox'),'').id='ersatztitel'
 if(satz)element(kopf,'p',satz,'ersatzsatz')
 element(kopf,'small','Markieren Sie die neue Textstelle. Die Quellenangabe wird mit ersetzt.')
 const leser=element(dialog,'div','','ersatztext')
 leser.tabIndex=0
 const zeilen=religionsLeserZeilen(leser,quelle)
 const unten=element(dialog,'div','','religionswahl')
 const vorschau=element(unten,'div','Bisher · «'+(z.wort.length>65?z.wort.slice(0,62)+'…':z.wort)+'»','belegvorschau')
 vorschau.setAttribute('aria-live','polite')
 const tasten=element(unten,'div','','belegziele')
 const ok=element(tasten,'button','Zitat ersetzen','ziel')
 ok.disabled=true
 const schliessen=element(tasten,'button','↩ Zur Aussage zurück')
 schliessen.onclick=()=>dialog.close()
 // Nur der aktive Lesebereich darf eine neue Auswahl liefern.
 const lesebereiche=new WeakMap()
 function registrieren(text,zeilen,ring){
  lesebereiche.set(text,{zeilen,id:ring?'ringleser':'infobox'})
  verwerfen()
 }
 let auswahl
 function verwerfen(){
  auswahl=null
  ok.disabled=true
 }
 function markieren(){
  const sel=getSelection()
  if(!sel.rangeCount||sel.isCollapsed)return
  const r=sel.getRangeAt(0)
  const knoten=r.commonAncestorContainer
  const el=knoten.nodeType===1?knoten:knoten.parentElement
  const bereich=lesebereiche.get(el?.closest('.ersatztext,.kontextleser'))
  if(!dialog.contains(knoten)||unten.contains(knoten))return
  auswahl=bereich&&leseAuswahl(r,bereich.zeilen,bereich.id)
  ok.disabled=!auswahl
  vorschau.textContent=auswahl?auswahl.vorschau:'Markieren Sie eine Passage innerhalb eines Lesetextes.'
  if(auswahl&&bereich.id==='ringleser')belegFilmLinks(vorschau,'3.7',auswahl.von,auswahl.bis,()=>dialog.close())
 }
 registrieren(leser,zeilen,quelle.ring)
 document.addEventListener('selectionchange',markieren)
 ok.onmousedown=e=>e.preventDefault()
 ok.onclick=()=>{if(auswahl)uebernehmen(auswahl.zitat)}
 const verlauf=belegwechselProFeld.get(area)
 function uebernehmen(neuText,aktion='ersetzen'){
  if(!dialog.open)return
  if(area.value!==vorher){
   verwerfen()
   const hinweis=element(dialog.lastElementChild,'p','Die Antwort wurde inzwischen geändert. Öffnen Sie den Hinweis erneut.')
   hinweis.setAttribute('role','alert')
   return
  }
  const altText=vorher.slice(start,end)
  const neu=religionsBelege(neuText).zitate[0]
  if(!verlauf.wechseln(start,end,neuText,aktion))return
  // Auch nach mehreren Wechseln bleibt die Position im Antwortfeld massgeblich.
  vorher=area.value
  end=start+neuText.length
  const alt=z
  z=neu
  verwerfen()
  getSelection().removeAllRanges()
  merkeReligionszitate(id,[altText,neuText])
  religionsVergleich(dialog,id,satz,u,urteile,alt,neu,altText,neuText,auswahlleiste,uebernehmen)
  verlauftasten(aktion)
 }
 function verlauftasten(aktion){
  const kopf=dialog.querySelector('header')
  if(verlauf.meldungen[aktion]){
   const status=element(kopf,'div',verlauf.meldungen[aktion],'belegstatus')
   status.setAttribute('role','status')
  }
  const passend=s=>s?.start===start?s:null
  const karten=element(kopf,'div','','wechselvorschau')
  wechselVorschau(karten,'popup-vorschau',passend(verlauf.letzter()),passend(verlauf.naechster()),
   (richtung,schritt,ziel)=>uebernehmen(ziel,richtung),()=>dialog.close())
 }
 function auswahlleiste(){
  verwerfen()
  vorschau.textContent='Markieren Sie eine Passage. Sie ersetzt das aktuelle Zitat samt Quelle.'
  ok.textContent='Auswahl übernehmen'
  schliessen.textContent='↩ Zur Aussage zurück'
  return {unten,registrieren,uebernehmen,aktuell:vorher.slice(start,end)}
 }
 dialog.onclose=()=>{
  document.removeEventListener('selectionchange',markieren)
  dialog.remove()
  if(area.value===vorher)religionsRueckkehr(area,start,wahl)
  else area.focus()
 }
 dialog.showModal()
 beobachteFundstellen(dialog)
 if(nurVerlauf){
  const aktuell=vorher.slice(start,end)
  religionsVergleich(dialog,id,satz,u,urteile,z,z,aktuell,aktuell,auswahlleiste,uebernehmen,true)
  verlauftasten()
  return
 }
 const ziel=quelle.ring?(id==='richter'&&thema===0?1962:2043):
  id==='jesus'?geschichtsKriterien.jesus[thema]?.[0]:
  id==='richter'?'Bei Lessing':'Gemeinsamkeiten'
 const stelle=zeilen.find((t,i)=>t.nr===ziel&&(id!=='jesus'||quelle.ring||quelle.blocks[i].el.tagName==='P'))
 if(stelle){
  stelle.el.classList.add('lesefund')
  stelle.el.scrollIntoView({block:'center'})
 }
}

// Beide Belege beziehen sich auf denselben Satz, auch bei manueller Zuordnung.
function religionsBegruendung(id,satz,z,art,hinweis){
 if(art==='offen'||!z.fund)return hinweis
 if(art==='falsch'){
  if(z.fund.ring&&id!=='richter')return id==='jesus'?'Die Ringparabel beschreibt keine religiöse Sicht auf Jesus.':'Die Ringparabel benennt hier keine gemeinsame Glaubensüberzeugung der drei Religionen.'
  if(id==='richter'&&!z.fund.ring)return 'Die Infobox gibt den Wortlaut des Richters und den Streit um die Ringe nicht wieder.'
  if(id==='jesus'&&hinweis.includes('Spalte'))return 'Der Beleg stammt aus dem Abschnitt „'+z.fund.a+'“. '+hinweis.split('. ')[0]+'.'
  if(id==='richter'&&hinweis.startsWith('Unterscheiden')){
   if(/nicht erweislich|unerweislich/i.test(z.wort))return 'Die Passage erklärt die Schwierigkeit des Beweises. Ein Beispiel für das Handeln der Söhne fehlt.'
   if(/wohltun|sanftmut|verträglichkeit/i.test(z.wort))return 'Die Passage nennt eine Haltung der Söhne. Warum der Richter die Echtheit nicht klären kann, bleibt hier offen.'
  }
  return hinweis.split('. ')[0].replace(/[.]?$/,'.')
 }
 const details=[]
 function erklaere(begriff,muster,grund){
  const wort=z.wort.match(muster)?.[0]
  if(wort&&begriff.test(satz))details.push('«'+wort+'» '+grund)
 }
 if(id==='abraham'&&z.fund.a==='Gemeinsamkeiten'){
  erklaere(/gott|monothe/i,/einem Gott/i,'benennt die Zahl der verehrten Götter.')
  erklaere(/abraham|ibrahim|stammvater/i,/berufen sich auf Abraham/i,'beschreibt die gemeinsame religiöse Überlieferung.')
  erklaere(/ibrahim/i,/im Islam Ibrahim genannt/i,'verknüpft die beiden Namen ausdrücklich.')
  if(details.length)erklaere(/./,/alle drei Religionen/i,'zeigt, für wen diese Aussage gilt.')
 }else if(id==='jesus'&&!z.fund.ring){
  erklaere(/prophet|gesandt/i,/Jesus \(Isa\) als Propheten/i,'ordnet Jesus die von Ihnen beschriebene Rolle zu.')
  erklaere(/messias|sohn/i,/weder als Messias noch als Sohn Gottes/i,'schliesst beide Rollen ausdrücklich aus. Die Verneinung bestimmt hier den Sinn.')
  erklaere(/sohn/i,/kein Sohn Gottes/i,'macht die Ablehnung dieser Zuschreibung deutlich.')
  erklaere(/messias|sohn/i,/Jesus als Messias und Sohn Gottes/i,'verbindet Jesus ausdrücklich mit beiden Bezeichnungen.')
  if(details.length)details.push('Die Stelle stammt aus dem Abschnitt „'+z.fund.a+'“.')
 }else if(id==='richter'&&z.fund.ring){
  erklaere(/entscheid|beweis|echte|nachweis|erweis|welcher|erkenn/i,/nicht erweislich|unerweislich/i,'zeigt, warum ein eindeutiges Urteil über die Echtheit scheitert.')
  erklaere(/gutes tun|helf|hilf|wohlt|handel|taten/i,/Wohltun/i,'nennt eine konkrete Handlung zugunsten anderer.')
  erklaere(/sanft|mild|fried/i,/Sanftmut/i,'beschreibt einen milden Umgang mit anderen.')
  erklaere(/verträg|fried|toler/i,/herzlicher Verträglichkeit/i,'beschreibt den Umgang der Brüder miteinander.')
  erklaere(/liebe|vorurteil/i,/von Vorurteilen freien Liebe/i,'erklärt, welche Art von Liebe der Richter meint.')
  erklaere(/ergeben|gott/i,/Ergebenheit in Gott/i,'benennt die religiöse Haltung, die Sie ansprechen.')
 }
 if(art==='teil')details.push(hinweis.split('. ')[0].replace(/[.]?$/,'.'))
 else if(!details.length)details.push(hinweis)
 return details.join(' ')
}

function religionsVergleich(dialog,id,satz,u,urteile,alt,neu,vorher,nachher,auswahlleiste,uebernehmen,nurVerlauf=false){
 const bewerten=z=>religionsBelegUrteil(id,z,satz,u)
 const [a,grundAlt]=bewerten(alt),[b,grundNeu]=bewerten(neu)
 const rang={falsch:0,teil:1,richtig:2}
 const gleich=alt.wort===neu.wort
 const titel=gleich?'Der Wortlaut ist gleich geblieben':
  a==='offen'||b==='offen'?'Die Belegkraft lässt sich noch nicht sicher vergleichen':
  rang[b]>rang[a]?'Das neue Zitat passt besser':
  rang[b]<rang[a]?'Das bisherige Zitat passte besser':
  b==='richtig'?'Beide Zitate stützen Ihre Aussage':'Das neue Zitat zeigt noch keine klare Verbesserung'
 const quelle=neu.q?.art!=='richtig'?neu.quellenhinweis:
  alt.q?.art==='richtig'?'Beide Quellenangaben stimmen.':
  !alt.q?'Die fehlende Quellenangabe ist jetzt ergänzt.':
  alt.q.art==='falsch'?'Die falsche Quellenangabe ist jetzt korrigiert.':'Die neue Fundstelle lässt sich im Original bestätigen.'
 const offen=geschichtsLuecken(id,new Set(urteile.flatMap(t=>t.abgedeckt)))
 const naechster=b!=='richtig'?(grundNeu.includes('. ')?grundNeu.slice(grundNeu.indexOf('. ')+2):grundNeu):u?.art!=='richtig'?u?.hinweis:
  offen.length?'Prüfen Sie auch diesen Aspekt Ihrer Antwort. '+offen[0]:
  'Für diese Aussage ist keine weitere Lücke erkennbar. Prüfen Sie, ob Sie die Bedeutung des Zitats in eigenen Worten erklärt haben.'
 dialog.className='religionsvergleich'
 dialog.replaceChildren()
 const kopf=element(dialog,'header','')
 element(kopf,'small','Zitatvergleich · Automatische Einschätzung')
 element(kopf,'h2',nurVerlauf?'Bisherige Zitate':titel).id='ersatztitel'
 const inhalt=element(dialog,'div','','vergleichstext')
 inhalt.tabIndex=0
 if(satz){
  element(inhalt,'b','Ihre Aussage')
  element(inhalt,'p',satz)
 }
 if(auswahlleiste){
  const quellen=element(inhalt,'div','','weiterezitate')
  element(quellen,'b','Weiteres Zitat wählen')
  for(const quelle of religionsQuellen){
   const taste=element(quellen,'button',quelle.ring?'Ringparabel':'Infobox','kontextlink')
   taste.onclick=()=>religionsKontext(inhalt,alt,neu,null,taste,auswahlleiste,quelle)
  }
 }
 if(uebernehmen)zeigeBelegverlauf(inhalt,id,satz,u,nachher,uebernehmen,auswahlleiste)
 const paare=element(inhalt,'div','','belegpaar')
 const status={richtig:'Passend',teil:'Teilweise passend',falsch:'Vermutlich unpassend',offen:'Unklar'}
 const aktuell=['Neu',neu,nachher,b,grundNeu]
 const paar=nurVerlauf?[['Aktuell',neu,nachher,b,grundNeu]]:[['Bisher',alt,vorher,a,grundAlt],aktuell]
 for(const [label,z,text,art,grund] of paar){
  const card=element(paare,'section','',art)
  element(card,'b',label+' · '+status[art])
  const zitat=element(card,'blockquote','')
  const merkmale=belegMerkmale(id,satz,z,art)
  const wortlaut=text.slice(1,z.end-z.start-1)
  const positionen=[]
  for(const m of wortlaut.matchAll(/\S+/gu)){
   if(positionen.length)positionen.push(m.index)
   for(let i=0;i<m[0].length;i++)positionen.push(m.index+i+1)
  }
  for(const t of merkmale){
   t.start=positionen[t.start]
   t.end=positionen[t.end-1]+1
  }
  markiereBeleg(zitat,text,merkmale,art)
  if(z.treffer.length){
   const name=z.mehrdeutig?'Mögliche Fundstellen':z.fund.ring?'Ringparabel':'Infobox'
   const link=element(card,'button',name+' im Kontext lesen','kontextlink')
   link.setAttribute('aria-label',label+' · '+link.textContent)
   link.onclick=()=>religionsKontext(inhalt,alt,neu,z,link,auswahlleiste,null,null,{id,satz,u})
  }else element(card,'small','Kein wörtlicher Treffer in den beiden Texten.')
  if(z.fund?.ring&&!z.mehrdeutig)belegFilmLinks(card,'3.7',z.fund.a,z.fund.b,()=>dialog.close())
  element(card,'p',religionsBegruendung(id,satz,z,art,grund))
  if(!nurVerlauf&&uebernehmen&&z===alt&&rang[a]>rang[b]){
   belegUebernahme(card,z,'Bisherigen Beleg',nachher,uebernehmen)
  }
 }
 if(!nurVerlauf)element(inhalt,'p',quelle,'quellenvergleich')
 else paare.style.gridTemplateColumns='1fr'
 element(inhalt,'b','Nächster Schritt')
 element(inhalt,'p',naechster)
 const fuss=element(dialog,'div','','vergleichsende')
 element(fuss,'button','↩ Zur Aussage zurück').onclick=()=>dialog.close()
 inhalt.focus({preventScroll:true})
}

// Beide Originaltexte bleiben unabhängig scrollbar. Die Positionen beziehen
// sich auf denselben normalisierten Wortlaut wie bei der Quellenprüfung.
function religionsKontext(inhalt,alt,neu,aktiv,link,auswahlleiste,einzel,verlauf,aufgabe){
 const scroll=inhalt.scrollTop
 const ansicht=document.createElement('div')
 ansicht.className='vergleichstext kontextansicht'
 const fuss=inhalt.nextElementSibling
 const auswahl=auswahlleiste?.()
 if(auswahl)fuss.replaceWith(auswahl.unten)
 inhalt.replaceWith(ansicht)
 const titel=ansicht.parentElement?.querySelector('#ersatztitel')
 const bisher=titel?.textContent
 if(verlauf) titel.textContent=neu?'Zitate im Zusammenhang vergleichen':'Zitat im Zusammenhang lesen'
 const zurueck=element(ansicht,'button',verlauf?'← Zurück zum Zitatverlauf':'← Zurück zur Auswertung','kontextlink')
 zurueck.onclick=()=>{
  if(auswahl)auswahl.unten.replaceWith(fuss)
  if(verlauf)titel.textContent=bisher
  ansicht.replaceWith(inhalt)
  inhalt.scrollTop=scroll
  link.focus({preventScroll:true})
 }
 if(einzel){
  element(ansicht,'b',einzel.ring?'Ringparabel · Akt III, 7. Auftritt':'Infobox · Drei Religionen im Vergleich','einzeltitel')
  const text=element(ansicht,'div','','kontextleser einzeltext')
  text.tabIndex=0
  const zeilen=religionsLeserZeilen(text,einzel)
  auswahl.registrieren(text,zeilen,einzel.ring)
  text.focus({preventScroll:true})
  const fund=[neu,alt].find(z=>z.fund?.ring===einzel.ring)?.fund
  if(fund){
   for(const block of fund.teile){
    const el=zeilen[einzel.blocks.indexOf(block)].el
    leseMarken(el,Math.max(0,fund.start-block.start),fund.end-block.start)
   }
   zentriereFundstelle(text)
  }else if(einzel.ring)zeilen.find(t=>t.nr===2043)?.el.scrollIntoView({block:'center'})
  return
 }
 if(aufgabe?.satz&&neu)element(ansicht,'p','Ihre Aussage · '+aufgabe.satz,'paarsatz')
 const wertung=aufgabe&&neu?element(ansicht,'div','','paarurteil'):null
 const werte=[]
 if(wertung)wertung.setAttribute('aria-live','polite')
 const paar=element(ansicht,'div','','belegpaar')
 const zentrieren=[]
 let fokus
 if(!neu)paar.style.gridTemplateColumns='1fr'
 for(const [label,z] of [['Bisher',alt],['Neu',neu]]){
  if(!z)continue
  const platz=label==='Bisher'?0:1
  const karte=element(paar,'section','')
  if(wertung)element(karte,'strong','Beleg '+(platz+1),'belegnummer')
  if(verlauf&&neu){
   const wahl=element(karte,'select','','verlaufwahl')
   wahl.setAttribute('aria-label',z===alt?'Erster Beleg':'Zweiter Beleg')
   for(const [i,e] of verlauf.fundstellen.entries()){
    const name=(i+1)+' · '+(e===verlauf.jetzt?'Aktuell · ':'')+e.text
    wahl.add(new Option(name,i,false,e.z===z))
   }
   const feld=element(karte,'div','')
   function wechseln(){
    const e=verlauf.fundstellen[+wahl.value]
    feld.replaceChildren()
    zeigeStelle(feld,e.z,wahl.getAttribute('aria-label'),false,platz)
   }
   wahl.onchange=wechseln
   zeigeStelle(feld,z,wahl.getAttribute('aria-label'),true,platz)
  }else zeigeStelle(karte,z,verlauf?'Fundstelle':label,true,platz)
 }
 function zeigeStelle(karte,z,label,initial,platz){
  function bewerten(beleg){
   if(!wertung)return
   const {id,satz,u}=aufgabe
   const [art,hinweis]=religionsBelegUrteil(id,beleg,satz,u)
   const grund=religionsBegruendung(id,satz,beleg,art,hinweis)
   werte[platz]={art,grund,z:beleg,merkmale:belegMerkmale(id,satz,beleg,art)}
   begruendePaar(wertung,werte,auswahl)
   if(!initial)ansicht.scrollTop=0
  }
  if(!verlauf||!neu)element(karte,'b',label)
  if(!z.treffer.length){
   bewerten(z)
   element(karte,'blockquote','«'+z.wort+'»')
   element(karte,'p','Der Wortlaut wurde in keinem der beiden Texte gefunden.')
   return
  }
  const titel=element(karte,'div','','kontextquelle')
  if(z.mehrdeutig){
   const wahl=element(karte,'select','')
   wahl.setAttribute('aria-label',label+' · Mögliche Fundstellen')
   wahl.add(new Option('Fundstelle auswählen …',''))
   wahl.options[0].disabled=true
   z.treffer.forEach((f,i)=>wahl.add(new Option((i+1)+' · '+f.quelle,i)))
   wahl.onchange=()=>anzeigen(z.treffer[+wahl.value],true)
  }
  const medien=element(karte,'div','','belegMedien')
  const text=element(karte,'div','','kontextleser')
  text.tabIndex=0
  text.setAttribute('role','region')
  if(initial&&z===aktiv)fokus=text
  const zentrum=()=>zentriereFundstelle(text)
  function anzeigen(f,gewaehlt=false){
   bewerten(z.mehrdeutig&&!gewaehlt?{...z,fund:null}:{...z,fund:f,mehrdeutig:false})
   const quelle=religionsQuellen.find(q=>q.ring===f.ring)
   titel.textContent=(z.mehrdeutig?'Möglicher Treffer · ':z.q?.art==='falsch'?'Korrigierte Fundstelle · ':'')+f.quelle.slice(1,-1)
   text.setAttribute('aria-label',label+' · '+titel.textContent)
   medien.replaceChildren()
   if(f.ring)belegFilmLinks(medien,'3.7',f.a,f.b,()=>karte.closest('dialog').close())
   zeichneFundstelle(text,quelle,f,wertung?werte[platz]:null)
   if(auswahl){
    auswahl.registrieren(text,quelle.blocks.map(({nr},i)=>({nr,el:text.children[i]})),f.ring)
    auswahl.unten.firstElementChild.textContent='Markieren Sie eine Passage in einem der Texte. Sie ersetzt das aktuelle Zitat samt Quelle.'
   }
   zentrum()
  }
  anzeigen(z.treffer[0])
  if(initial)zentrieren.push(zentrum)
 }
 for(const fn of zentrieren)fn()
 fokus.focus({preventScroll:true})
 if(wertung)ansicht.scrollTop=0
 else fokus.scrollIntoView({block:'nearest'})
}

// Nur Zitate speichern. Die Beurteilung hängt von der jeweils gewählten Aussage ab.
const religionsVerlaeufe=new Map()
function religionsVerlauf(id){
 if(!religionsVerlaeufe.has(id)){
  let liste=[]
  try{
   const daten=JSON.parse(localStorage.getItem('nathan-belege-v1-'+id))
   if(Array.isArray(daten))liste=daten.filter(t=>typeof t==='string')
  }catch{}
  religionsVerlaeufe.set(id,new Set(liste))
 }
 return religionsVerlaeufe.get(id)
}
function merkeReligionszitate(id,texte){
 const liste=religionsVerlauf(id),vorher=liste.size
 for(const text of texte)liste.add(text)
 if(liste.size!==vorher){
  try{localStorage.setItem('nathan-belege-v1-'+id,JSON.stringify([...liste]))}catch{}
 }
}
function loescheReligionsverlauf(id){
 religionsVerlaeufe.delete(id)
 try{localStorage.removeItem('nathan-belege-v1-'+id)}catch{}
}
function zeigeBelegverlauf(inhalt,id,satz,u,aktuell,uebernehmen,auswahlleiste){
 const liste=[]
 for(const text of religionsVerlauf(id)){
  const z=religionsBelege(text).zitate[0]
  if(!z)continue
  const [art,hinweis]=religionsBelegUrteil(id,z,satz,u)
  const zitat=belegMitQuelle(z)
  const grund=religionsBegruendung(id,satz,z,art,hinweis)
  liste.push({z,text,zitat,wort:z.wort,art,grund,quelle:z.q?.art==='richtig'?'':z.quellenhinweis})
 }
 const fundstellen=liste.filter(e=>e.z.treffer.length)
 const jetzt=fundstellen.find(e=>e.text===aktuell)
 function kontextlink(parent,e){
  if(!e.z.treffer.length){
   element(parent,'small','Kein wörtlicher Treffer in der Infobox oder der Ringparabel.')
   return
  }
  const name=e.z.mehrdeutig?'Mögliche Fundstellen':e.z.fund.ring?'Ringparabel':'Infobox'
  const link=element(parent,'button',name+' im Kontext lesen','kontextlink')
  link.setAttribute('aria-label',link.textContent+' · '+e.wort.slice(0,80))
  link.onclick=()=>{
   const partner=e!==jetzt&&jetzt?jetzt:fundstellen.find(t=>t!==e)
   religionsKontext(inhalt,e.z,partner?.z,e.z,link,auswahlleiste,null,{fundstellen,jetzt},{id,satz,u})
  }
 }
 const box=element(inhalt,'section','','belegverlauf')
 const geeignet=liste.filter(e=>e.art==='richtig'&&e.zitat)
 // Bei gleichem Inhalt ist die knappere vollständige Passage leichter zuzuordnen.
 const direkt=geeignet.filter(e=>!geeignet.some(k=>k.wort!==e.wort&&e.wort.includes(k.wort)))
 const beste=direkt.length?direkt:liste.filter(e=>e.art==='teil'&&e.zitat)
 const besteTexte=new Set(beste.map(e=>e.zitat))

 const titel=!beste.length?'Keine sichere Empfehlung':
  geeignet.length?(besteTexte.size>1?'Mehrere Belege passen gleich gut':'Passendster Beleg'):
  'Bisher nur teilweise belegt'
 element(box,'b',titel)
 if(!beste.length)element(box,'p',satz?'Kein bisheriges Zitat stützt diese Aussage eindeutig. Prüfen Sie die Hinweise zu den einzelnen Belegen.':'Schreiben Sie zuerst eine eigene Aussage.')
 else{
  const favorit=beste.find(e=>e.text===aktuell)||beste.find(e=>!e.quelle)||beste[0]
  element(box,'blockquote',favorit.zitat)
  kontextlink(box,favorit)
  element(box,'p',favorit.grund)
  if(geeignet.some(e=>e.wort!==favorit.wort&&e.wort.includes(favorit.wort)))element(box,'p','Der längere Beleg enthält dieselbe Passage. Schon dieser kürzere Ausschnitt zeigt den entscheidenden Zusammenhang.')
  if(besteTexte.size>1)element(box,'p','Weitere gleich bewertete Stellen sind in der Liste gekennzeichnet.')
  if(favorit.quelle)element(box,'p','Bei der Übernahme wird die Quelle anhand des Originaltexts ergänzt oder berichtigt.')
  if(favorit.zitat===aktuell)element(box,'strong','Bereits in Ihrer Antwort')
  else element(box,'button',geeignet.length?'Empfohlenes Zitat übernehmen':'Teilbeleg übernehmen','empfehlung').onclick=()=>uebernehmen(favorit.zitat)
 }
 const details=element(box,'details','')
 element(details,'summary','Alle bisherigen Zitate dieser Frage ('+liste.length+')')
 const namen={richtig:'Passend',teil:'Teilweise passend',offen:'Unklar',falsch:'Vermutlich unpassend'}
 for(const e of liste){
  const eintrag=element(details,'div','','verlaufseintrag')
  const status=e.text===aktuell?'Aktuell · ':''
  element(eintrag,'b',status+(beste.includes(e)?(geeignet.length?'Beste Bewertung':'Teilbeleg'):namen[e.art]))
  element(eintrag,'blockquote',e.text)
  kontextlink(eintrag,e)
  element(eintrag,'p',e.grund)
  if(e.quelle)element(eintrag,'p',e.quelle)
  if(e.zitat&&e.zitat!==aktuell){
   element(eintrag,'button',e.quelle?'Mit korrigierter Quelle übernehmen':'Dieses Zitat übernehmen').onclick=()=>uebernehmen(e.zitat)
  }
 }
}

// Die Markierungen verwenden Zeichenpositionen im Zitat, auch über Versgrenzen hinweg.
function belegMerkmale(id,satz,z,art){
 const regeln=[
  ['abraham',/gott|monothe|götter/i,/einem Gott/i],
  ['abraham',/abraham|stammvater|ibrahim/i,/(?:berufen sich auf )?Abraham/i],
  ['abraham',/ibrahim/i,/(?:im Islam )?Ibrahim(?: genannt)?/i],
  ['abraham',/./,/alle drei Religionen/i],
  ['jesus',/messias|sohn/i,/weder als Messias noch als Sohn Gottes|kein Sohn Gottes|Jesus als Messias und Sohn Gottes|Messias|Sohn Gottes/i],
  ['jesus',/prophet|gesandt/i,/(?:Jesus \(Isa\) als )?Prophet(?:en)?/i],
  ['richter',/beweis|nachweis|entscheid|feststell|erkenn|erweis|echte|welcher/i,/nicht erweislich|unerweislich|nicht unterscheiden|nicht erweisen/i],
  ['richter',/wohlt|gutes|helf|hilf|handel|taten/i,/Wohltun/i],
  ['richter',/sanft|mild|fried|handel|verhalten/i,/Sanftmut/i],
  ['richter',/verträg|fried|toler|handel|verhalten/i,/(?:herzlicher )?Verträglichkeit/i],
  ['richter',/liebe|vorurteil|handel/i,/(?:von Vorurteilen )?freien Liebe/i],
  ['richter',/ergeben|gott|handel/i,/Ergebenheit(?: in Gott)?/i]
 ]
 const treffer=[]
 for(const [frage,bezug,muster] of regeln){
  const m=z.wort.match(muster)
  if(m)treffer.push({start:m.index,end:m.index+m[0].length,wort:m[0],direkt:frage===id&&bezug.test(satz||'')})
 }
 let auswahl=treffer.filter(t=>t.direkt)
 if(!auswahl.length||art==='falsch')auswahl=treffer.slice(0,4)
 if(!auswahl.length){
  const m=z.wort.match(/heilige Stadt|Westmauer|Grabeskirche|Jerusalem|Jesus war Jude|um die Wette|Kraft des Steins|rechte Ring|Jesus|Gott|Messias|Tora|Koran|Tanach|Bibel|Felsendom|Tempelherr|Saladin|Nathan|Liebe|Ring/i)
  if(m)auswahl.push({start:m.index,end:m.index+m[0].length,wort:m[0]})
 }
 return auswahl.sort((a,b)=>a.start-b.start)
}
function markiereBeleg(el,text,merkmale,art,offset=0){
 el.replaceChildren()
 let pos=0
 for(const t of merkmale){
  const a=Math.max(pos,t.start-offset),b=Math.min(text.length,t.end-offset)
  if(b<=a)continue
  el.append(text.slice(pos,a))
  element(el,'strong',text.slice(a,b),'belegwort wort-'+art)
  pos=b
 }
 el.append(text.slice(pos))
}
// Immer die geprüfte Fundstelle verwenden, auch bei einer alten falschen Angabe.
function belegMitQuelle(z){
 return z.fund&&!z.mehrdeutig?'«'+z.wort+'» '+z.fund.quelle:null
}
function belegUebernahme(parent,z,name,aktuell,uebernehmen){
 const text=belegMitQuelle(z)
 if(!text)return
 if(text===aktuell){
  element(parent,'small',name+' ist bereits in Ihrer Antwort.','paaraktuell')
  return
 }
 const taste=element(parent,'button',name+' mit Quelle übernehmen','paaruebernahme')
 taste.onclick=()=>uebernehmen(text)
}
function begruendePaar(box,werte,auswahl){
 if(!werte[0]||!werte[1])return
 const [a,b]=werte
 const rang={richtig:2,teil:1,falsch:0}
 let titel,empfohlen=0
 if(a.art==='offen'||b.art==='offen')titel='Kein sicherer Vergleich möglich'
 else if(a.z.wort===b.z.wort&&a.z.fund?.quelle===b.z.fund?.quelle) titel='Beide Belege zeigen dieselbe Stelle'
 else if(a.art!==b.art){
  empfohlen=rang[a.art]>rang[b.art]?1:2
  titel='Beleg '+empfohlen+' stützt die Aussage besser'+(werte[empfohlen-1].art==='teil'?', aber nur teilweise':'')
 }else if(a.art==='richtig'){
  const kurz=a.z.wort.includes(b.z.wort)?2:b.z.wort.includes(a.z.wort)?1:0
  empfohlen=kurz
  titel=kurz?'Beleg '+kurz+' reicht aus. Die längere Passage belegt hier denselben Punkt.':'Beide Belege stützen die Aussage'
 }else titel=a.art==='teil'?'Beide Belege zeigen nur einen Teil der Aussage':'Keiner der Belege stützt die Aussage überzeugend'
 box.replaceChildren()
 element(box,'b',titel)
 for(const [i,e] of werte.entries()){
  const p=element(box,'p','')
  element(p,'strong','Beleg '+(i+1)+' · '+({richtig:'Passend',teil:'Teilweise passend',falsch:'Unpassend',offen:'Unklar'})[e.art],'belegwort wort-'+e.art)
  const wort=e.merkmale[0]?.wort
  if(wort&&!e.grund.toLowerCase().includes(wort.toLowerCase()))p.append(' «'+wort+'» ·')
  p.append(' '+e.grund)
 }
 if(!auswahl?.uebernehmen)return
 const angeboten=new Set()
 for(const [i,e] of werte.entries()){
  if(empfohlen?i+1!==empfohlen:e.art!=='richtig')continue
  const text=belegMitQuelle(e.z)
  if(!text||angeboten.has(text))continue
  angeboten.add(text)
  belegUebernahme(box,e.z,'Beleg '+(i+1),auswahl.aktuell,auswahl.uebernehmen)
 }
}
