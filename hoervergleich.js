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
function oeffneHoervergleich({altBeleg,aussage,alt,neu,rueck}){
 const dialog=element(document.body,'dialog','')
 dialog.id='vergleichAudio'
 dialog.setAttribute('aria-labelledby','vergleichTitel')
 element(dialog,'small','Sofortfeedback · Hörbelege')
 element(dialog,'h2','Zitat ersetzt').id='vergleichTitel'
 element(dialog,'b','Ihre Aussage')
 element(dialog,'p',aussage||'Noch keine Aussage zugeordnet')
 const status=element(dialog,'div','Beide Belege werden verglichen …','befund offen')
 status.setAttribute('aria-live','polite')
 for(const [titel,text] of [['Bisher',alt],['Neu',neu]]){
  element(dialog,'b',titel)
  element(dialog,'blockquote',text)
 }
 const aktionen=element(dialog,'div','','row')
 const weiter=element(aktionen,'button','Zur Antwort')
 weiter.value='weiter'
 weiter.onclick=()=>dialog.close()
 element(aktionen,'button','Altes Zitat wiederherstellen').onclick=()=>{
  dialog.close()
  if(rueck.isConnected)rueck.click()
 }
 dialog.onclose=()=>dialog.remove()
 dialog.showModal()
 dialog.scrollTop=0
 return {start:altBeleg.start,anzeigen(z,teil,u,f){
  if(!dialog.open)return
  if(!z||teil?.satz!==aussage){status.textContent='Die Aussage konnte nicht eindeutig zugeordnet werden. Prüfen Sie die Zuordnung im Sofortfeedback.';return}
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
