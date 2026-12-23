'use strict'
// Begründungen nur für Merkmale, die im gewählten Ausschnitt vorkommen.
function belegMerkmal(id,wort){
 const muster={
  'H.1':[
   [/über Religion öffentlich|Glaube, der keine Einwände/i,'die Frage, ob man Glaubensfragen öffentlich diskutieren darf','Erklären Sie, welche Freiheit Lessing damit verteidigt.'],
   [/biblischen Berichten|Evangelien/i,'die Zweifel an den biblischen Berichten','Verbinden Sie diese Zweifel mit der Reaktion des Pastors.'],
   [/veröffentlicht.{0,40}Fragmente/i,'die Veröffentlichung der Fragmente','Unterscheiden Sie den Verfasser des Manuskripts vom Herausgeber.'],
   [/greift Lessing öffentlich an|Axt an das Christentum/i,'den öffentlichen Angriff auf Lessing','Erklären Sie, woran der Pastor Anstoss nahm.']
  ],
  'H.2':[
   [/verliert seine Zensurfreiheit|ohne herzögliche Genehmigung/i,'die Einschränkung von Lessings Publikationsfreiheit','Beschreiben Sie, welche Texte von der Einschränkung betroffen waren.'],
   [/statt einer weiteren Kampfschrift|Theaterstück.{0,30}nicht verboten/i,'den Unterschied zwischen Streitschrift und Schauspiel','Erklären Sie, wie der Wechsel der Form die Debatte fortsetzt.'],
   [/alte[nr]? Kanzel/i,'das Bild der Kanzel','Erläutern Sie, wie Lessing sein Publikum von der Bühne aus erreicht.']
  ],
  'H.4':[
   [/Sanftmut|Verträglichkeit|Wohltun|Wettstreit/i,'das Verhalten der Söhne','Erklären Sie, weshalb der Richter gerade dieses Verhalten empfiehlt.'],
   [/Mendelssohn/i,'den Bezug zu Mendelssohn','Prüfen Sie im Porträt, was Mendelssohn über die Grenzen des Zwangs sagt.'],
   [/Richter|unerweislich|nicht zu erweisen/i,'die Entscheidung des Richters','Unterscheiden Sie einen Rat von einem verbindlichen Urteil.']
  ],
  'H.3':[
   [/keiner kann beweisen|nicht zu erweisen|unerweislich/i,'die Grenze dessen, was sich beweisen lässt','Übertragen Sie das Problem des Echtheitsbeweises auf die Religionen.'],
   [/Ringe sind die drei Religionen/i,'die Zuordnung der Ringe zu den Religionen','Erklären Sie, welche Folge diese Zuordnung für den Wahrheitsanspruch hat.'],
   [/Sanftmut|Verträglichkeit|Wohltun/i,'konkrete Formen des Handelns','Zeigen Sie an einem Alltagsbeispiel, wie eine der genannten Haltungen sichtbar wird.'],
   [/um die Wette|Wettstreit/i,'den Wettstreit der Söhne','Nennen Sie ein Verhalten, an dem andere die Kraft des Rings erkennen würden.']
  ]
 }
 return muster[id].find(([m])=>m.test(wort))
}
function hoerDifferenz(alt,neu,teil,u,f){
 const gleich=hoerWoerter(alt.wort.toLowerCase()).join(' ')===hoerWoerter(neu.wort.toLowerCase()).join(' ')
 const zeitKorrigiert=alt.q?.art!=='richtig'&&neu.q?.art==='richtig'
 const zeitInfo=zeitKorrigiert?'Die Zeitangabe stimmt jetzt mit dem Transkript überein.':neu.q?.info||'Prüfen Sie den Zeitbereich.'
 const ergebnis=(art,titel,grund,tipp)=>({art,titel,grund,tipp,zeitInfo})
 if(!teil)return ergebnis('offen','Die eigene Aussage fehlt','Ohne eine eigene Aussage lässt sich der Bezug der beiden Belege nicht vergleichen.','Formulieren Sie, was das Zitat zeigen soll.')
 if(!neu.fund||!u)return ergebnis('offen','Der Vergleich bleibt offen',neu.info,'Prüfen Sie den vollständigen Wortlaut im Transkript. '+f.teile[alt.thema??0][3])
 const thema=f.teile[u.i]
 const merkmal=belegMerkmal(f.id,neu.wort)
 const vorher=belegMerkmal(f.id,alt.wort)
 const tipp=neu.art==='richtig'?(merkmal?.[2]||thema[3]):neu.info
 if(gleich)return ergebnis('offen',zeitKorrigiert?'Zeitangabe korrigiert':'Gleicher Wortlaut','Beide Fassungen zitieren dieselben Wörter. Die Aussage wird dadurch inhaltlich gleich gut gestützt.',tipp)
 if(neu.art==='falsch')return ergebnis('falsch',alt.art==='richtig'?'Der frühere Beleg passt besser':'Der neue Beleg überzeugt noch nicht',alt.art==='richtig'?alt.info:'Auch der Austausch klärt die Verbindung zu „'+thema[2]+'“ noch nicht.',tipp)
 const gewonnen=merkmal&&merkmal[1]!==vorher?.[1]
 const altWorte=new Set(hoerWoerter(alt.wort.toLowerCase()))
 const behauptung=new Set(hoerWoerter(teil.satz.toLowerCase()))
 const neuWorte=hoerWoerter(neu.wort).filter(w=>w.length>=5&&behauptung.has(w.toLowerCase())&&!altWorte.has(w.toLowerCase())&&!/^(diese.|einen|einer|haben|wurde|seine.|durch|nicht|einem|ihren|werden|sollen|ihrem|waren|damit|welche.)$/i.test(w))
 const bezug=[...new Set(neuWorte)].slice(0,2).map(w=>'„'+w+'“').join(' und ')
 const konkret=gewonnen?'Die neue Stelle benennt '+merkmal[1]+'. ':bezug?'Die neue Stelle greift '+bezug+' aus Ihrer Aussage auf. ':''
 const altGrund=!alt.fund?'Der frühere Wortlaut war keiner eindeutigen Hörstelle zuzuordnen. ':alt.fund.gekuerzt?'Die alte Auswahl liess „'+alt.fund.gekuerzt+'“ aus. ':hoerWoerter(alt.wort).length<3?'Der erste Ausschnitt war sehr kurz. ':vorher&&gewonnen?'Die frühere Stelle behandelte '+vorher[1]+'. ':alt.art==='falsch'?'Der frühere Ausschnitt hatte kaum Bezug zu „'+thema[2]+'“. ':''
 if(neu.art==='teil'&&alt.art==='falsch'&&gewonnen&&u.art==='richtig'&&!neu.fund.gekuerzt){
  return ergebnis('teil','Der neue Beleg greift das Thema auf',altGrund+konkret+'Ob er die ganze Aussage trägt, ist noch offen.',tipp)
 }
 if(neu.art==='richtig'&&['teil','falsch'].includes(alt.art)){
  return ergebnis('richtig','Die Aussage ist jetzt besser belegt',altGrund+konkret+'Der Wortlaut stützt Ihre Aussage zu „'+thema[2]+'“ direkter.',tipp)
 }
 if(neu.art==='richtig'&&alt.art==='richtig')return ergebnis('richtig','Beide Belege passen',altGrund+konkret+'Beide Stellen stützen den Gedanken zu „'+thema[2]+'“. Ein klarer Vorteil ist nicht erkennbar.',tipp)
 if(neu.art==='richtig')return ergebnis('richtig','Der neue Beleg passt',altGrund+konkret+'Der neue Wortlaut stützt den Gedanken zu „'+thema[2]+'“.',tipp)
 if(alt.art==='richtig')return ergebnis('teil','Der frühere Bezug war klarer','Der frühere Beleg stützte „'+thema[2]+'“ direkter. '+konkret,tipp)
 return ergebnis('teil','Der Bezug bleibt offen',altGrund+konkret+'Wie die neue Stelle „'+thema[2]+'“ belegt, braucht noch eine Erklärung.',tipp)
}
function oeffneHoervergleich({altBeleg,aussage,alt,neu,rueck,erneut,nurVerlauf},frage){
 const dialog=element(document.body,'dialog','')
 dialog.id='vergleichAudio'
 dialog.setAttribute('aria-labelledby','vergleichTitel')
 element(dialog,'small','Sofortfeedback · Hörbelege')
 element(dialog,'h2',nurVerlauf?'Alle bisherigen Belege':'Zitat ersetzt').id='vergleichTitel'
 element(dialog,'b','Ihre Aussage')
 element(dialog,'p',aussage||'Noch keine Aussage zugeordnet')
 const historie=element(dialog,'div','','historieAudio')
 historie.setAttribute('aria-live','polite')
 const status=element(dialog,'div','Ihre Belege werden verglichen …','befund offen')
 status.setAttribute('aria-live','polite')
 if(!nurVerlauf)element(dialog,'p','Klicken Sie auf eine Zeile zum Anhören. Markieren Sie Text in einem der beiden Ausschnitte, um den neuen Beleg nochmals zu ersetzen.')
 const waehlen=text=>{
  dialog.close()
  dialog.remove()
  erneut(text)
 }
 if(!nurVerlauf)hoerpaar(dialog,altBeleg,alt,neu,waehlen)
 const aktionen=element(dialog,'div','','row entscheidung')
 const area=$('antwort-'+frage.id)
 const wert=area.value
 let ziel=aussagen(wert,leseHoerbelege(wert,frage.id)).findLast(t=>t.start<altBeleg.start&&t.satz===aussage)
 const weiter=element(aktionen,'button','↩ Zur Aussage zurück')
 weiter.value='weiter'
 weiter.onclick=()=>{
  const zurueck=leseRueckweg(area,area.value===wert?ziel:null)
  dialog.close()
  zurueck()
 }
 if(!nurVerlauf)element(aktionen,'button','Altes Zitat wiederherstellen').onclick=()=>{
  dialog.close()
  if(rueck.isConnected)rueck.click()
 }
 dialog.onclose=()=>dialog.remove()
 dialog.showModal()
 dialog.scrollTop=0
 return {start:altBeleg.start,sammeln:aktuell=>sammleBelege(frage.id,aussage,altBeleg,aktuell),anzeigen(z,teil,u,f,liste){
  if(!dialog.open)return
  if(!z||teil?.satz!==aussage){status.textContent='Die Aussage konnte nicht eindeutig zugeordnet werden. Prüfen Sie die Zuordnung im Sofortfeedback.';return}
  ziel=teil
  zeigeVerlauf(historie,liste,z,teil,u,f,waehlen)
  if(nurVerlauf){status.hidden=true;return}
  const r=hoerDifferenz(altBeleg,z,teil,u,f)
  status.className='befund '+r.art
  status.replaceChildren()
  element(status,'b',r.titel)
  element(status,'p',r.grund)
  element(status,'p',r.zeitInfo)
  element(status,'b','Nächster Schritt')
  element(status,'div',r.tipp)
 }}
}

// Ein gemeinsamer Player für beide Belege lässt die Position der Hauptaufnahme unverändert.
function hoerpaar(dialog,altBeleg,alt,neu,ersetzen){
 const paar=element(dialog,'div','','paarAudio')
 const player=element(dialog,'audio','')
 player.hidden=true
 player.preload='none'
 let lauf=null
 const steuerung=hoerPlayer(player,text=>{if(lauf)lauf.status.textContent=text},bis=>{
  const status=lauf?.status
  stop()
  if(status)status.textContent='Hörstelle beendet · '+zeit(bis)
  const back=dialog.querySelector('button[value="weiter"]')
  if(dialog.open&&back){
   back.focus({preventScroll:true})
   back.scrollIntoView({block:'nearest'})
  }
 },fehler)
 function stop(){
  steuerung.stoppen()
  if(!lauf)return
  lauf.knopf.setAttribute('aria-pressed','false')
  lauf.stopp.hidden=true
  if(!lauf.knopf.dataset.zeile)lauf.knopf.textContent=lauf.name
  lauf.karte.querySelectorAll('[aria-current]').forEach(e=>e.removeAttribute('aria-current'))
  lauf.status.textContent=''
  lauf=null
 }
 function fehler(){
  const status=lauf?.status
  stop()
  if(status)status.textContent='Audio konnte nicht geladen werden. Prüfen Sie die Verbindung.'
 }
 player.ontimeupdate=()=>{
  if(!lauf||player.seeking||player.readyState<1)return
  const t=player.currentTime
  if(t>=lauf.ende)return
  const i=hoertext.findLastIndex(([start])=>start<=t)
  if(lauf.index===i)return
  lauf.index=i
  lauf.karte.querySelectorAll('[aria-current]').forEach(e=>e.removeAttribute('aria-current'))
  const zeile=lauf.karte.querySelector('[data-zeile="'+i+'"]')
  if(!zeile)return
  zeile.setAttribute('aria-current','true')
  const liste=zeile.parentElement
  if(zeile.offsetTop<liste.scrollTop||zeile.offsetTop+zeile.offsetHeight>liste.scrollTop+liste.clientHeight){
   liste.scrollTop=zeile.offsetTop
  }
 }
 let auswahl=null
 function leeren(){
  if(auswahl)auswahl.leiste.hidden=true
  auswahl=null
 }
 const events=new AbortController()
 document.addEventListener('selectionchange',()=>{
  const sel=getSelection()
  if(!dialog.open||!sel.rangeCount||sel.isCollapsed)return
  const r=sel.getRangeAt(0)
  const wurzel=r.commonAncestorContainer
  const liste=(wurzel.nodeType===1?wurzel:wurzel.parentElement)?.closest('.ausschnitt')
  if(!liste||!paar.contains(liste)){leeren();return}
  const teile=[]
  let von,bis
  for(const zeile of liste.querySelectorAll('[data-zeile]')){
   if(!r.intersectsNode(zeile))continue
   const inhalt=zeile.querySelector('.wortlaut')
   const walker=document.createTreeWalker(inhalt,NodeFilter.SHOW_TEXT)
   let text=''
   while(walker.nextNode()){
    const node=walker.currentNode
    if(r.intersectsNode(node))text+=node.data.slice(node===r.startContainer?r.startOffset:0,node===r.endContainer?r.endOffset:undefined)
   }
   if(!text.trim())continue
   von??=+zeile.dataset.zeile
   bis=+zeile.dataset.zeile
   teile.push(text.trim())
  }
  if(!teile.length){leeren();return}
  if(lauf)stop()
  const leiste=liste.nextElementSibling
  if(auswahl?.leiste!==leiste)leeren()
  const text='«'+teile.join(' ')+'» (Hörbeitrag, '+hoerZeit(von,bis).label+')'
  auswahl={leiste,text}
  leiste.querySelector('p').textContent=text
  leiste.hidden=false
 },{signal:events.signal})
 function karte(titel,text,z){
  const feld=element(paar,'section','')
  feld.setAttribute('aria-label',titel)
  element(feld,'b',titel)
  element(feld,'blockquote',text)
  const fund=z?.fund||z?.zeitHinweis
  if(!fund){
   element(feld,'p','Keine eindeutige Fundstelle. Prüfen Sie den Wortlaut und ergänzen Sie die Zeit im Transkript.')
   return
  }
  if(!z.fund)element(feld,'p','Wortlaut nicht bestätigt. Angezeigt wird die angegebene Zeit.','standAudio')
  else if(z.q?.art!=='richtig')element(feld,'p','Fundstelle im Transkript · '+fund.label,'standAudio')
  const aktionen=element(feld,'div','','werkzeug')
  const stopp=element(aktionen,'button','■ Stopp')
  stopp.hidden=true
  stopp.onclick=stop
  const status=element(feld,'div','','standAudio')
  status.setAttribute('role','status')
  const liste=element(feld,'div','','ausschnitt')
  const leiste=element(feld,'div','','auswahlAudio')
  leiste.hidden=true
  element(leiste,'p','')
  const einsetzen=element(leiste,'button','Als neuen Beleg übernehmen')
  einsetzen.onmousedown=e=>e.preventDefault()
  einsetzen.onclick=()=>{
   if(auswahl?.leiste!==leiste)return
   const text=auswahl.text
   stop()
   getSelection().removeAllRanges()
   ersetzen(text)
  }
  element(leiste,'button','Abbrechen').onclick=()=>{leeren();getSelection().removeAllRanges()}
  const a=Math.max(0,fund.a-1),b=Math.min(hoertext.length-1,fund.b+1)
  const kontext=hoerZeit(a,b)
  function spielen(knopf,von,bis){
   if(lauf?.knopf===knopf){stop();return}
   stop()
   ton.pause()
   lauf={knopf,karte:feld,ende:bis,status,stopp,name:knopf.textContent}
   stopp.hidden=!knopf.dataset.zeile
   knopf.setAttribute('aria-pressed','true')
   if(!knopf.dataset.zeile)knopf.textContent='■ Stopp'
   status.textContent='Hörstelle wird geladen …'
   player.playbackRate=ton.playbackRate
   player.volume=ton.volume
   player.muted=ton.muted
   steuerung.starten(von,bis)
  }
  function taste(name,von,bis){
   const knopf=element(aktionen,'button',name)
   knopf.setAttribute('aria-pressed','false')
   knopf.onclick=()=>spielen(knopf,von,bis)
  }
  taste('▶ '+(z.fund?'Zitat ':'Zeit ')+fund.label,fund.start,fund.end)
  taste('▶ Mit Kontext',kontext.start,kontext.end)
  function zeigeText(von,bis){
   liste.replaceChildren()
   for(let i=von;i<=bis;i++){
    const [start,satz]=hoertext[i]
    const zeile=element(liste,'div','')
    zeile.setAttribute('role','button')
    zeile.tabIndex=0
    zeile.dataset.zeile=i
    element(zeile,'time',zeit(Math.floor(start)))
    const inhalt=element(zeile,'span','','wortlaut')
    if(z.fund&&i>=fund.a&&i<=fund.b){
     const links=i===fund.a?fund.von:0,rechts=i===fund.b?fund.bis:satz.length
     inhalt.append(satz.slice(0,links))
     element(inhalt,'mark',satz.slice(links,rechts))
     inhalt.append(satz.slice(rechts))
    }else inhalt.append(satz)
    zeile.onclick=()=>{
     if(!getSelection().isCollapsed)return
     leeren()
     spielen(zeile,start,hoerZeit(i,i).end)
    }
    zeile.onkeydown=e=>{
     if(e.key==='Enter'||e.key===' '){e.preventDefault();zeile.click()}
    }
   }
  }
  zeigeText(a,b)
  const position=()=>{
   if(!dialog.open)return
   const ziel=liste.querySelector('mark')||liste.querySelector('[data-zeile="'+fund.a+'"]')
   if(ziel)liste.scrollTop+=ziel.getBoundingClientRect().top-liste.getBoundingClientRect().top-liste.clientHeight*.25
  }
  const observer=new ResizeObserver(position)
  observer.observe(liste)
  dialog.addEventListener('close',()=>observer.disconnect(),{once:true})
  const zeige=element(aktionen,'button','Zur Textstelle')
  const alle=element(aktionen,'button','Ganzes Transkript')
  alle.setAttribute('aria-expanded','false')
  alle.onclick=()=>{
   stop()
   leeren()
   const ganz=alle.getAttribute('aria-expanded')==='false'
   alle.setAttribute('aria-expanded',String(ganz))
   alle.textContent=ganz?'Nur Kontext':'Ganzes Transkript'
   zeigeText(ganz?0:a,ganz?hoertext.length-1:b)
   position()
  }
  aktionen.append(stopp)
  zeige.onclick=()=>{
   const zeile=liste.querySelector('[data-zeile="'+fund.a+'"]')
   zeile.focus({preventScroll:true})
   position()
   liste.scrollIntoView({block:'center'})
  }
 }
 karte('Bisher',alt,altBeleg)
 karte('Neu',neu,leseHoerbelege(neu).zitate[0])
 dialog.addEventListener('close',()=>{
  events.abort()
  stop()
  player.removeAttribute('src')
  player.load()
 },{once:true})
}

// Nur die Zitate speichern. Die Bewertung wird bei jedem Vergleich neu berechnet.
const verlaufCache=new Map()
function verlaufDaten(id){
 if(!verlaufCache.has(id)){
  let daten=[]
  try{daten=JSON.parse(localStorage.getItem('lessing-belege-v1-'+id)||'[]')}catch{}
  verlaufCache.set(id,new Map(Array.isArray(daten)?daten.filter(Array.isArray):[]))
 }
 return verlaufCache.get(id)
}
function leseVerlauf(id,satz){
 const liste=verlaufDaten(id).get(satz)
 return Array.isArray(liste)?liste.filter(t=>typeof t==='string'):[]
}
function belegId(z){
 return JSON.stringify([z.wort,z.fund?.label||z.q?.wert||''])
}
function sammleBelege(id,satz,alt,aktuell){
 const ziel=aktuell.find(z=>z.start===alt.start)
 if(!ziel)return []
 const eintraege=new Map()
 const merken=z=>{
  if(z?.wort)eintraege.set(belegId(z),z)
 }
 if(satz)for(const text of leseVerlauf(id,satz)){
  const z=leseHoerbelege(text).zitate[0]
  if(z){z.i=ziel.i;merken(z)}
 }
 merken(alt)
 for(const z of aktuell)if(z.i===ziel.i)merken(z)
 merken(ziel)
 const liste=[...eintraege.values()]
 if(satz){
  const daten=verlaufDaten(id)
  const texte=liste.map(z=>'«'+z.wort+'»'+(z.q?' '+z.q.wert:''))
  if(JSON.stringify(daten.get(satz))===JSON.stringify(texte))return liste
  daten.set(satz,texte)
  try{localStorage.setItem('lessing-belege-v1-'+id,JSON.stringify([...daten]))}catch{liste.fluechtig=true}
 }
 return liste
}
function zeigeVerlauf(box,liste,aktuell,teil,u,f,waehlen){
 const nummer=z=>liste.indexOf(z)+1
 const beste=liste.filter(z=>z.fund&&z.art==='richtig'&&Number.isFinite(z.naehe)).sort((a,b)=>b.naehe-a.naehe)
 const spitze=beste.filter(z=>beste[0].naehe-z.naehe<=.045)
 const empfohlen=spitze[0]
 const thema=u?f.teile[u.i]:null
 element(box,'h3','Ihre Belege im Vergleich · '+liste.length)
 if(!teil||!u)element(box,'p',teil?'Die inhaltliche Bewertung ist momentan nicht verfügbar.':'Ordnen Sie den Zitaten eine eigene Aussage zu, um sie vergleichen zu können.')
 else if(!empfohlen)element(box,'p','Noch kein eindeutig passender Beleg. '+thema[3])
 else{
  const titel=spitze.length===1?'Empfehlung · Beleg '+nummer(empfohlen):'Ähnlich gut geeignet · '+spitze.map(z=>'Beleg '+nummer(z)).join(', ')
  element(box,'b',titel)
  const merkmal=belegMerkmal(f.id,empfohlen.wort)
  const anzahl=liste.filter(z=>z.art==='falsch'||!z.fund).length
  let grund=spitze.length>1?'Die markierten Stellen stützen denselben Gedanken ähnlich direkt. Wählen Sie die Stelle, an der Sie Ihre Deutung am genauesten erklären können.':
   merkmal?'Beleg '+nummer(empfohlen)+' benennt '+merkmal[1]+'. Damit wird der Bezug zu „'+thema[2]+'“ besonders deutlich.':
   'Der Wortlaut von Beleg '+nummer(empfohlen)+' kommt dem Sinn Ihrer Aussage zu „'+thema[2]+'“ am nächsten.'
  const alternative=beste.find(z=>!spitze.includes(z))
  if(alternative&&spitze.length===1){
   const andere=belegMerkmal(f.id,alternative.wort)
   if(andere&&andere[1]!==merkmal?.[1])grund+=' Beleg '+nummer(alternative)+' legt den Schwerpunkt dagegen auf '+andere[1]+'.'
   else if(hoerWoerter(alternative.wort).length>hoerWoerter(empfohlen.wort).length)grund+=' Beleg '+nummer(alternative)+' ist ebenfalls geeignet. Die empfohlene Stelle fasst den Gedanken knapper.'
  }
  if(anzahl)grund+=' '+(anzahl===1?'Ein anderer Beleg ist':'Mehrere andere Belege sind')+' inhaltlich unpassend oder im Transkript nicht eindeutig nachweisbar.'
  element(box,'p',grund)
 }
 const karten=element(box,'div','','auswahlListe')
 for(const z of [...spitze,...liste.filter(z=>!spitze.includes(z))]){
  const empfohlen=spitze.includes(z),aktuellHier=z===aktuell
  const k=element(karten,'section','',empfohlen?'empfohlen':'')
  element(k,'b','Beleg '+nummer(z)+(empfohlen?' · '+(spitze.length===1?'Empfohlen':'Gut geeignet'):'')+(aktuellHier?' · Aktuell':''))
  element(k,'q',z.wort)
  element(k,'div',z.fund?'Hörbeitrag, '+z.fund.label:z.q?.wert||'Keine bestätigte Zeitangabe','hinweis')
  if(z.fund&&z.q?.art!=='richtig')element(k,'div','Bei Übernahme wird die Zeitangabe berichtigt.','hinweis')
  const m=belegMerkmal(f.id,z.wort)
  element(k,'p',z.art==='richtig'&&m?'Diese Stelle zeigt '+m[1]+'. '+m[2]:z.info)
  if(!z.fund)continue
  belegTaste(k,'▶ Hörstelle und Transkript · '+z.fund.label,()=>belegTon(z.fund,()=>box.closest('dialog').querySelector('button[value="weiter"]').click()))
  const bleibt=aktuellHier&&z.q?.art==='richtig'
  const btn=element(k,'button',bleibt?'Bereits eingesetzt':empfohlen?'Empfehlung übernehmen':'Diesen Beleg übernehmen','nehmen')
  btn.disabled=bleibt
  btn.onclick=()=>waehlen('«'+z.wort+'» (Hörbeitrag, '+z.fund.label+')')
 }
 element(box,'p',liste.fluechtig?'Der Verlauf ist nur in diesem Tab verfügbar.':'Automatische Einschätzung für diese Aussage. Prüfen Sie die Begründung am Hörtext.','hinweis')
}
