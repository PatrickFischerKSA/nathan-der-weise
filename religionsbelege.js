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
   fundorte.push({ring,a,b,quelle,teile,vor:text.slice(teile[0].start,i)})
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
   if(!quelle&&u&&art!=='richtig')verweis(p,u.thema)
   if(quelle&&z.fund){
    const btn=element(p,'button','Fundstelle anzeigen')
    btn.onclick=()=>{
     schliesseTipp()
     area.focus({preventScroll:true})
     if(z.fund.ring)document.getElementById('religionsring').showModal()
     z.fund.teile[0].el.scrollIntoView({block:'center'})
     for(const {el} of z.fund.teile)el.animate([{backgroundColor:'#ffdb91'},{backgroundColor:'transparent'}],2800)
    }
   }
   return p
  }
  zeige(block,false)
  zeige(block,true)
  function popup(nurQuelle){
   const div=document.createElement('div')
   if(!nurQuelle)zeige(div,false)
   zeige(div,true)
   const aktionen=element(div,'div','','popupZitat')
   element(aktionen,'b','Zitat ersetzen')
   for(const quelle of religionsQuellen){
    element(aktionen,'button',quelle.ring?'Aus der Ringparabel wählen':'Aus der Infobox wählen').onclick=()=>{
     religionsErsatz(area,z,quelle,teile[i]?.satz,u?.thema,id,wahl)
    }
   }
   return div
  }
  z.inhalt=()=>popup(false)
  if(z.q)z.q.inhalt=()=>popup(true)
 }
}

// Die Auswahl bleibt bis zur Bestätigung unabhängig vom Antwortfeld.
function religionsErsatz(area,z,quelle,satz,thema,id,wahl){
 schliesseTipp()
 const vorher=area.value,end=z.q?.end??z.end
 const dialog=element(document.body,'dialog','','religionsersatz')
 dialog.setAttribute('aria-labelledby','ersatztitel')
 const kopf=element(dialog,'div','')
 element(kopf,'b','Zitat ersetzen · '+(quelle.ring?'Ringparabel':'Infobox'),'').id='ersatztitel'
 if(satz)element(kopf,'p',satz,'ersatzsatz')
 element(kopf,'small','Markieren Sie die neue Textstelle. Die Quellenangabe wird mit ersetzt.')
 const leser=element(dialog,'div','','ersatztext')
 leser.tabIndex=0
 const zeilen=quelle.blocks.map(({nr,el:original})=>{
  const el=element(leser,'div',original.textContent,quelle.ring?'ersatzvers':original.tagName==='H4'?'ersatztitel':'')
  if(quelle.ring)el.dataset.vers=nr
  return {el,nr}
 })
 const unten=element(dialog,'div','','religionswahl')
 const vorschau=element(unten,'div','Bisher · «'+(z.wort.length>65?z.wort.slice(0,62)+'…':z.wort)+'»','belegvorschau')
 vorschau.setAttribute('aria-live','polite')
 const tasten=element(unten,'div','','belegziele')
 const ok=element(tasten,'button','Zitat ersetzen','ziel')
 ok.disabled=true
 element(tasten,'button','Abbrechen').onclick=()=>dialog.close()
 let auswahl
 function markieren(){
  const sel=getSelection()
  if(!sel.rangeCount||sel.isCollapsed)return
  const r=sel.getRangeAt(0)
  auswahl=leser.contains(r.commonAncestorContainer)&&leseAuswahl(r,zeilen,quelle.ring?'ringleser':'infobox')
  ok.disabled=!auswahl
  vorschau.textContent=auswahl?auswahl.vorschau:'Markieren Sie eine Passage innerhalb des Lesetextes.'
 }
 document.addEventListener('selectionchange',markieren)
 ok.onmousedown=e=>e.preventDefault()
 ok.onclick=()=>{
  if(!auswahl)return
  if(area.value!==vorher){
   ok.disabled=true
   vorschau.textContent='Die Antwort wurde inzwischen geändert. Öffnen Sie den Hinweis erneut.'
   return
  }
  const zuordnung=[...wahl],delta=auswahl.zitat.length-(end-z.start)
  area.setRangeText(auswahl.zitat,z.start,end,'select')
  area.dispatchEvent(new Event('input',{bubbles:true}))
  // Bei der erneuten Prüfung gelten die manuell zugewiesenen Aussagen weiter.
  for(const [start,i] of zuordnung)wahl.set(start>=end?start+delta:start,i)
  dialog.close()
 }
 dialog.onclose=()=>{
  document.removeEventListener('selectionchange',markieren)
  dialog.remove()
  area.focus({preventScroll:true})
  area.scrollIntoView({block:'center'})
 }
 dialog.showModal()
 const ziel=quelle.ring?(id==='richter'&&thema===0?1962:2043):id==='jesus'?geschichtsKriterien.jesus[thema]?.[0]:null
 zeilen.find(t=>t.nr===ziel)?.el.scrollIntoView({block:'center'})
}
