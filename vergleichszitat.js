'use strict'
const lesestellen={}
function vergleichLesen(id,nr,wechsel=null,rueck=leseRueckweg($('antwort-H.4')),z=null){
 schliesseTipp()
 ton.pause()
 const dialog=$(id),zeilen=lesestellen[id]
 dialog.dispatchEvent(new CustomEvent('lesewahl',{detail:{wechsel,rueck}}))
 const kontext=z&&zitatKontext(z)
 const fund=kontext?.treffer
 const von=kontext?.von??nr??(id==='ringleser'?2033:4)
 const bis=fund?.bis??(z?Number(z.q.wert.match(/(\d+)\)$/)?.[1]):({1962:1964,2033:2047,2034:2035,2038:2040,2043:2047,2050:2053}[von]||von))
 const stellen=[]
 for(const [i,{el,nr}] of zeilen.entries()){
  if(!(nr>=von&&nr<=bis))continue
  if(fund){
   const t=kontext.zeilen[i]
   stellen.push({el,von:Math.max(0,fund.pos-t.start),bis:fund.ende-t.start})
  }else stellen.push({el})
 }
 if(!stellen.length)dialog.scrollTop=0
 leseSprung(dialog,stellen,rueck,stellen.length?kontext?.hinweis:'Fundstelle nicht gefunden. Prüfen Sie Absatz oder Versnummer.')
}
function pruefeLesestelle(z){
 const q=z.q
 z.leseart=q.wert.startsWith('(Lessing')?'ringleser':'mendelssohn'
 const zeilen=lesestellen[z.leseart]
 const bereich=q.wert.match(/(\d+)(?:–(\d+))?\)$/)
 const a=Number(bereich?.[1]),b=Number(bereich?.[2]||a)
 const auszug=zeilen.filter(t=>t.nr>=a&&t.nr<=b)
 z.zeile=auszug[0]?.el
 const wort=lesewortlaut(z.wort)
 const stimmt=wort&&auszug.some(t=>t.nr===a)&&auszug.some(t=>t.nr===b)&&
  lesereferenz(z.leseart,a,b)===q.wert&&lesewortlaut(auszug.map(t=>t.el.textContent).join(' ')).includes(wort)
 z.art='offen'
 z.info=stimmt?'Der Wortlaut stimmt. Ergänzen Sie eine eigene Aussage, damit deren Bezug zum Zitat geprüft werden kann.':'Prüfen Sie den Wortlaut im Lesetext und markieren Sie die Stelle erneut.'
 q.art=stimmt?'richtig':'teil'
 q.info=stimmt?'Der angegebene Textbereich enthält das Zitat.':'Wortlaut und Quellenangabe lassen sich so nicht zuordnen.'
}
function vergleichsQuellen(leiste,area){
 const ring=verseAufbauen($('ringverse'),'3.7')
 for(const el of ring)if(+el.dataset.vers>=2033&&+el.dataset.vers<=2047)el.classList.add('rat')
 const abs=[...$('mendelssohn').querySelectorAll('p:not(.denkfrage,.quellen)')]
 abs.forEach((el,i)=>el.dataset.abs=i+1)
 lesestellen.mendelssohn=abs.map((el,i)=>({el,nr:i+1}))
 lesestellen.ringleser=ring.map(el=>({el,nr:+el.dataset.vers}))
 for(const [id,zeilen] of Object.entries(lesestellen)){
  const dialog=$(id)
  const titel=id==='ringleser'?'Ringparabel · III, 7 · V. 2033–2047':'Mendelssohn · Handeln und Glauben'
  const auf=element(leiste,'button',titel+' · Zitieren')
  auf.setAttribute('aria-haspopup','dialog')
  auf.onclick=()=>vergleichLesen(id)
  const bar=element(dialog,'div','','quellwahl')
  const info=element(bar,'span','')
  info.setAttribute('aria-live','polite')
  const taste=element(bar,'button','In Vergleichsantwort übernehmen')
  const abbrechen=element(bar,'button','Abbrechen','leseAbbruch')
  abbrechen.onclick=()=>dialog.close()
  let zitat='',wechsel=null,rueck
  function modus(auftrag){
   wechsel=auftrag
   abbrechen.hidden=!wechsel
   taste.textContent=wechsel?'Zitat und Quelle ersetzen':'In Vergleichsantwort übernehmen'
   auswahl()
  }
  if(id==='mendelssohn')$('zumRing').onclick=()=>{
   dialog.close()
   vergleichLesen('ringleser',null,wechsel,rueck)
  }
  dialog.addEventListener('lesewahl',e=>{rueck=e.detail.rueck;modus(e.detail.wechsel)})
  dialog.addEventListener('close',()=>{if(!dialog.open){rueck=null;modus(null)}})
  function auswahl(){
   if(document.querySelector('.belegmedium[open]'))return
   zitat=''
   taste.disabled=true
   info.textContent=wechsel?'Markieren Sie einen Ersatz für «'+wechsel.kurz+'».':'Markieren Sie eine Textstelle für die Vergleichsfrage.'
   const sel=getSelection()
   if(!dialog.open||!sel.rangeCount||sel.isCollapsed)return
   const r=sel.getRangeAt(0)
   if(!dialog.contains(r.commonAncestorContainer))return
   const beleg=leseAuswahl(r,zeilen,id)
   if(!beleg)return
   info.textContent=beleg.vorschau
   if(id==='ringleser')belegFilmLinks(info,'3.7',beleg.von,beleg.bis,()=>{
    dialog.close()
    if(rueck)rueck()
    else leseRueckweg(area)()
   })
   zitat=beleg.zitat
   taste.disabled=false
  }
  modus(null)
  document.addEventListener('selectionchange',()=>{if(dialog.open)auswahl()})
  taste.onmousedown=e=>e.preventDefault()
  taste.onclick=()=>{
   if(!zitat)return
   const neu=zitat,auftrag=wechsel
   getSelection().removeAllRanges()
   dialog.close()
   if(auftrag)auftrag.ersetzen(neu)
   else einsetzen(neu)
  }
 }
 function einsetzen(zitat){
  const pos=area.selectionEnd
  const davor=pos&&!/\s$/.test(area.value.slice(0,pos))?' ':''
  const danach=/^[\p{L}\p{N}«]/u.test(area.value.slice(pos))?' ':''
  area.setRangeText(davor+zitat+danach,pos,pos,'end')
  area.dispatchEvent(new Event('input',{bubbles:true}))
  location.hash='H.4'
  area.focus({preventScroll:true})
  area.scrollIntoView({block:'center'})
 }
 if(new URLSearchParams(location.search).get('zitat')==='ring'){
  history.replaceState(null,'',location.pathname+'#H.4')
  const zitat=sessionStorage.getItem('ringzitat')
  sessionStorage.removeItem('ringzitat')
  if(zitat)einsetzen(zitat)
 }
}

// Deutungen der tatsächlich markierten Wörter, nicht des ganzen Absatzes.
// Der zweite Wert verlinkt jeweils zum Anfang des relevanten Zusammenhangs.
const lesefragen={
 gesetz:[4,'die gesetzliche Pflicht','Welche Handlung kann der Staat verlangen? Zitieren Sie die Formulierung zur Einhaltung der Gesetze.'],
 gewissen:[4,'die Grenze religiösen Zwangs','Lesen Sie den letzten Satz von Absatz 4. Wer kann wem etwas verordnen? Übernehmen Sie auch die Verneinung.'],
 trennung:[4,'den Unterschied zwischen Handlungen und Überzeugungen','Stellen Sie in Absatz 4 die beiden letzten Sätze gegenüber. Was wird jeweils geregelt?'],
 beweis:[1962,'den fehlenden Nachweis der Echtheit','Lesen Sie V. 1962–1964. Welche Wörter beschreiben das Ergebnis der Untersuchung?'],
 rat:[2030,'den Unterschied zwischen Rat und Urteil','Vergleichen Sie in V. 2030 die Wörter „Rat“ und „Spruch“. Welche Verbindlichkeit hat die Äusserung?'],
 freiheit:[2034,'die Überzeugung jedes einzelnen Sohnes','Wer darf in V. 2034–2035 welchen Ring für echt halten? Achten Sie auf „jeder“.'],
 liebe:[2038,'die Liebe des Vaters','Wie verteilt der Vater seine Zuneigung in V. 2038–2040?'],
 taten:[2043,'die Bewährung im Handeln','Lesen Sie V. 2043–2047. Welche Verhaltensweisen machen die Kraft des Rings für andere sichtbar?'],
 aufschub:[2050,'die spätere Entscheidung','Achten Sie in V. 2050–2053 darauf, wann und durch wen entschieden werden soll.']
}
function lesetipp(el,key,rueck){
 const [nr]=lesefragen[key],id=nr===4?'mendelssohn':'ringleser'
 element(el,'button',nr===4?'Zum Porträt · Abs. 4':'Zur Ringparabel · V. '+nr,'wieder').onclick=()=>vergleichLesen(id,nr,null,rueck)
}
function lesemotive(z){
 const w=lesewortlaut(z.wort),m=new Set()
 if(z.leseart==='mendelssohn'){
  if(/Gesetze einzuhalten/.test(w))m.add('gesetz')
  if(/Weder Staat noch Religionsgemeinschaft.*verordnen.*innerlich/.test(w))m.add('gewissen')
  if(/Handlungen und Überzeugungen/.test(w)||m.size===2)m.add('trennung')
 }else{
  if(/nicht Erweislich|unerweislich/i.test(w))m.add('beweis')
  if(/Rat, statt meines Spruches|Mein Rat ist/.test(w))m.add('rat')
  if(/glaube jeder.*Ring/i.test(w))m.add('freiheit')
  if(/alle drei geliebt|gleich Geliebt|zwei nicht drücken/.test(w))m.add('liebe')
  if(/Sanftmut|Verträglichkeit|Wohltun|Vorurteilen freien Liebe|Kraft des Steins.*an Tag Zu legen/i.test(w))m.add('taten')
  if(/tausend tausend Jahre|weisrer Mann/.test(w))m.add('aufschub')
 }
 return m
}
function pruefeLesebelege(zitate,teile,urteile,verlauf=[]){
 const liste=zitate.filter(z=>z.leseart&&z.q.art==='richtig')
 const kandidaten=new Set([...liste,...verlauf.filter(z=>z.q?.art==='richtig')])
 for(const z of kandidaten)z.motive=lesemotive(z)
 for(const z of kandidaten){
  // Nur die anderen Belege der aktuellen Antwort dürfen einen Kandidaten ergänzen.
  const weitere=liste.filter(t=>t.start!==z.start&&t.i===z.i&&belegId(t)!==belegId(z))
  const s=teile[z.i].satz,u=urteile[z.i],w=lesewortlaut(z.wort)
  const [[treffer,wert]]=u.bezug
  const verneint=/\b(nicht|niemand|kein\w*|nie|weder|unmöglich)\b/i.test(s)
  const staat=/Staat|Gesetz|Kirche|Religionsgemeinschaft|Mendelssohn/i.test(s)
  const ring=/Richter|Söhne|Brüder|\bRing|Parabel/i.test(s)
  const glauben=/glaub|überzeug|gewissen|religion|innerlich/i.test(s)
  const gebot=/vorschreib|erzwing|erzwungen|zwing|gezwungen|bestimmen|verordn|aufzwing|festleg/i.test(s)
  const vergleich=/\bbeide[nrs]?\b|gemeinsam|genauso|sowohl/i.test(s)||ring&&/Mendelssohn/i.test(s)
  const zwang=!verneint&&staat&&glauben&&gebot&&!/selbst bestimmen|selber bestimmen|selbst entscheiden|zurückweist/i.test(s)&&!/frei|Grenze|gegen |ablehn|Zwang ab|verboten|untersagt|unzulässig|unmöglich|ohne/i.test(s)
  const sieger=!verneint&&ring&&/erkennt den (?:wahren|echten) Ring|zum Sieger|entscheidet sich für|zwingt.*(?:Glauben|Ring)/i.test(s)
  let ziel=treffer==='zwang'?'gewissen':treffer==='sieger'?'beweis':treffer
  if(staat&&glauben&&gebot&&!ring)ziel='gewissen'
  if(ring&&/Echtheit|beweis|nachweis|feststell/i.test(s)&&!/Handeln|Taten/i.test(s))ziel='beweis'
  if(ring&&/Sanftmut|Wohltun|Verträglichkeit|gute[nr]? (?:Taten|Werke)|Hilfsbereitschaft/i.test(s))ziel='taten'
  const pflicht=/Handlung|Verhalten|Gehorsam|Gesetze? (?:ein|befolg)|äusser|äußer/i.test(s)
  if(!ring&&pflicht&&glauben&&staat)ziel='trennung'
  const handlung=/Tat(en)?\b|Handeln|Verhalten|Wohltun|Sanftmut|Güte|Hilfsbereitschaft|bewähr/i.test(s)
  const nachweis=/beweis|erweis|nachweis|Echtheit|bestimmen|feststell/i.test(s)
  const paar=vergleich?[pflicht?'trennung':'gewissen',handlung?'taten':'freiheit']:
   ring&&handlung&&nachweis?['beweis','taten']:null
  if(paar)ziel=paar.find(k=>z.motive.has(k))||paar[vergleich&&z.leseart==='ringleser'?1:0]
  if(ziel==='trennung'&&z.motive.size===1){
   const seite=['gesetz','gewissen'].find(k=>z.motive.has(k))
   if(!paar&&seite&&weitere.some(t=>t.motive.has(seite==='gesetz'?'gewissen':'gesetz')))ziel=seite
  }
  z.belegziel=ziel
  const [,thema,frage]=lesefragen[ziel]
  const befund=(art,info,tipp=ziel)=>{
   z.art=art
   z.info=info
   if(art!=='richtig')z.tipp=tipp
  }
  const beleg=[...z.motive].map(k=>lesefragen[k][1]).join(' und ')
  const leugnetTat=ziel==='taten'&&/keinen Wert|nicht (?:helfen|tolerant|gütig)|keine guten|gegen (?:Sanftmut|Wohltun)|Gewalt anwenden/i.test(s)
  const start=lesestellen[z.leseart].map(t=>lesewortlaut(t.el.textContent)).join(' ').split(w)
  if(start.length===2&&/(?:\b(?:nicht|kein|ohne|Weder)|Weder Staat noch)\s*$/i.test(start[0])){
   z.verneinungFehlt=true
   befund('falsch','Vor dem markierten Ausschnitt fehlt eine Verneinung. Übernehmen Sie den vollständigen Satz und prüfen Sie, ob sich dadurch Ihre Deutung ändert.')
  }else if(leugnetTat&&z.motive.has('taten')){
   befund('falsch','Ihre Deutung und die im Zitat genannten Verhaltensweisen weisen in unterschiedliche Richtungen. Prüfen Sie, wozu der Richter mit „Es strebe“ auffordert.')
  }else if(zwang||sieger||u.art==='falsch'){
   const k=zwang?'gewissen':sieger?'beweis':ziel
   befund('falsch',(zwang?'Ihre Aussage schreibt einer Instanz Macht über den Glauben zu. ':sieger?'Ihre Aussage setzt eine eindeutige Entscheidung voraus. ':'Prüfen Sie, ob Ihre Deutung die Aussage der Quelle umkehrt. ')+lesefragen[k][2],k)
  }else if(hoerWoerter(w).length<3||/^(?:Mit )?(?:Sanftmut|Wohltun|Verträglichkeit),?$/i.test(w)){
   befund('teil','Dieser Ausschnitt ist zu kurz. Nehmen Sie die Handlung und die handelnde Person hinzu. '+frage)
  }else if(w.length>600||s.length>420||s.endsWith('?')||wert<.42){
   befund('offen','Der Bezug ist unklar. Formulieren Sie eine einzelne Behauptung und erläutern Sie, welche Worte dafür sprechen. Kürzen Sie längere Zitate auf den entscheidenden Satz.',null)
  }else if(!z.motive.size){
   const bio=z.leseart==='mendelssohn'&&z.zeile.dataset.abs!=='4'
   if(bio&&/Freund|Lessing|Berlin|Haskala|Tora|Phädon|Seiden/i.test(s))befund('offen','Erläutern Sie, was diese biografische Angabe für den Vergleich bedeutet. '+frage)
   else befund(bio||z.naehe<.22?'falsch':'teil',(bio?'Die Stelle beschreibt Mendelssohns Leben oder Werk. ':'Der Ausschnitt lässt den entscheidenden Zusammenhang offen. ')+'Für Ihre Aussage über '+thema+' fehlt ein klarer Beleg. '+frage)
  }else if(!z.motive.has(ziel)){
   const nah=ziel==='trennung'&&(z.motive.has('gesetz')||z.motive.has('gewissen'))||ziel==='taten'&&z.motive.has('rat')||ziel==='gewissen'&&z.motive.has('trennung')||ziel==='rat'&&z.motive.has('taten')
   befund(nah?'teil':'falsch','Das Zitat zeigt '+beleg+'. Ihre Aussage betrifft '+thema+'. '+frage)
  }else if(paar&&paar.includes(ziel)&&![z,...weitere].some(t=>t.motive.has(paar[0]===ziel?paar[1]:paar[0]))){
   const fehlt=paar[0]===ziel?paar[1]:paar[0]
   befund('teil','Die Stelle belegt '+thema+'. '+(vergleich?'Für den Vergleich fehlt die zweite Perspektive. ':'Belegen Sie auch den anderen Teil Ihres Satzes. ')+lesefragen[fehlt][2],fehlt)
  }else if(ziel==='taten'&&/um die Wette|wetteifer/i.test(s)&&!/um die Wette/i.test(w)){
   befund('teil','Sie belegen eine Verhaltensweise. Für den Gedanken des Wettbewerbs fehlt noch der Anfang der Aufforderung in V. 2043.')
  }else if(ziel==='gewissen'&&/Gesetz|Gehorsam|Handlung/i.test(s)&&/auch|aber|während|dagegen/i.test(s)&&!z.motive.has('gesetz')&&!weitere.some(t=>t.motive.has('gesetz'))){
   befund('teil','Die Stelle stützt den Gedanken zur inneren Überzeugung. Ergänzen Sie den Beleg für die zweite Behauptung über gesetzliche Pflichten.','gesetz')
  }else if(wert<.53||u.art==='offen'||(!paar&&z.naehe<.18)||/\b(?:keine?\w*|nicht|nie)\b/i.test(s)&&!paar&&!['gewissen','beweis','rat','trennung'].includes(ziel)){
   befund('teil','Das Zitat behandelt '+thema+'. Die Schlussfolgerung ist noch unsicher. '+frage)
  }else{
   befund('richtig','Der Ausschnitt stützt Ihre Aussage über '+thema+'. '+(paar?'Erklären Sie, wie die beiden Belege zusammenhängen.':'Erläutern Sie an einem Ausdruck, wie Sie zu dieser Deutung kommen.'))
  }
 }
}


function lesetauschAnbieten(p,z,area,wert,wahl,satz,rueckweg){
 const start=z.start,ende=z.q?.end??z.end
 const alt=wert.slice(start,ende)
 const zeichen=z.q?wert.slice(z.end,z.q.start).trim():''
 const wechsel={
  kurz:z.wort.length>58?z.wort.slice(0,55)+'…':z.wort,
  ersetzen(zitat,nurListe=false){
   if(area.value!==wert||!area.isConnected)return
   const bezuege=[...wahl],sammlung=new Map()
   function schreiben(text,bis){
    area.setRangeText(text,start,bis,'select')
    area.dispatchEvent(new Event('input',{bubbles:true}))
    // Der Eingabehandler verwirft alte Positionen. Nachfolgende Belege verschieben sich.
    for(const [pos,i] of bezuege)wahl.set(pos>=ende?pos+text.length-alt.length:pos,i)
    area.focus({preventScroll:true})
    area.scrollIntoView({block:'center'})
   }
   // Jeder weitere Versuch ersetzt nur die aktuelle Fassung. Die ursprüngliche
   // Auswahl und die Positionen der übrigen Belege bleiben der Bezugspunkt.
   function anwenden(auswahl,bis,dialog,ansehen=false){
    const neu=ansehen?alt:auswahl+zeichen
    if(!ansehen)schreiben(neu,bis)
    const stand=area.value
    let rueck=null
    if(!ansehen){
     rueck=document.createElement('button')
     rueck.className='tauschRueck'
     rueck.textContent='Ersetzung rückgängig machen'
     area.closest('.antwortfeld').after(rueck)
     area.addEventListener('input',()=>rueck.remove(),{once:true})
     rueck.onclick=()=>{
      if(area.value===stand)schreiben(alt,start+neu.length)
     }
    }
    const erneut=(text,fenster)=>{
     if(area.isConnected&&area.value===stand)anwenden(text,start+neu.length,fenster)
    }
    area.dispatchEvent(new CustomEvent('lesevergleich',{detail:{area,start,vorher:z,alt,neu,rueck,erneut,dialog,sammlung,ansehen}}))
   }
   anwenden(zitat,ende,undefined,nurListe)
  }
 }
 if(z.leseart&&satz&&leseVerlauf(leseSpeicher,leseSchluessel(satz)).length>1){
  element(p,'button','Alle bisherigen Textbelege vergleichen','tauschStart').onclick=()=>{
   schliesseTipp()
   wechsel.ersetzen(null,true)
  }
 }
 const nr=lesefragen[z.tipp]?.[0]
 for(const [id,titel] of [['mendelssohn','Aus dem Porträt ersetzen'],['ringleser','Aus der Ringparabel ersetzen']]){
  const taste=element(p,'button',titel,'tauschStart')
  taste.setAttribute('aria-haspopup','dialog')
  taste.onclick=()=>{
   if(area.value!==wert)return
   const ziel=lesestellen[id].find(t=>t.nr===nr)?.nr
   vergleichLesen(id,ziel,wechsel,rueckweg)
  }
 }
}

// Nur Beobachtungen zum tatsächlich ausgewählten Wortlaut anzeigen.
function leseArgument(z){
 const w=lesewortlaut(z.wort)
 const motive=z.motive||new Set()
 const key=motive.has(z.belegziel)?z.belegziel:[...motive][0]
 if(z.verneinungFehlt)return 'Im Ausschnitt fehlt die Verneinung, die den Sinn des Satzes bestimmt.'
 if(z.q?.art!=='richtig')return 'Die Fundstelle lässt sich mit dieser Quellenangabe nicht bestätigen.'
 switch(key){
  case 'gesetz':return '„Gesetze einzuhalten“ benennt eine überprüfbare Pflicht im äusseren Verhalten.'
  case 'gewissen':return '„Weder Staat noch Religionsgemeinschaft“ schliesst beide Instanzen aus. Das Wort „innerlich“ macht deutlich, dass es um die persönliche Überzeugung geht.'
  case 'trennung':return /Handlungen und Überzeugungen/.test(w)?'„Handlungen und Überzeugungen“ benennt beide Seiten der Unterscheidung.':'Die beiden Sätze stellen die Pflicht zur Gesetzestreue der Grenze des Zwangs gegenüber.'
  case 'beweis':return 'Die Formulierung „'+w.match(/nicht Erweislich|unerweislich/i)[0]+'“ zeigt, dass die Echtheit ungeklärt bleibt.'
  case 'rat':return w.includes('statt meines Spruches')?'„Statt“ trennt den angebotenen Rat ausdrücklich vom Urteil des Richters.':'Der Richter nennt seine Äusserung ausdrücklich einen „Rat“.'
  case 'freiheit':return '„Jeder“ bezieht den Glauben auf den einzelnen Sohn und dessen eigenen Ring.'
  case 'liebe':return 'Die Stelle beschreibt die Beziehung des Vaters zu seinen drei Söhnen.'
  case 'aufschub':return 'Der Blick in die Zukunft zeigt, dass die Entscheidung aufgeschoben wird.'
  case 'taten':{
   const begriffe=w.match(/Sanftmut|Verträglichkeit|Wohltun|Vorurteilen freien Liebe/gi)
   const kern=begriffe?'An '+begriffe.slice(0,2).map(x=>'„'+x+'“').join(' und ')+' wird konkret, wie die Brüder miteinander umgehen sollen.':'Die Kraft des Rings soll erkennbar werden.'
   return kern+(w.includes('um die Wette')?' „Um die Wette“ macht den Ansporn zum Handeln deutlich.':'')
  }
 }
 if(z.leseart==='mendelssohn'&&z.zeile?.dataset.abs!=='4')return 'Der Ausschnitt liefert biografischen Hintergrund zu Mendelssohn.'
 if(hoerWoerter(w).length<3)return 'Bei diesem kurzen Ausschnitt fehlt der Satzzusammenhang.'
 return z.info
}
function leseVertiefung(z,satz){
 if(/\bbeide\b|gemeinsam/i.test(satz))return 'Erklären Sie, wie die beiden Textstellen zusammenhängen. Wo unterscheiden sich die beiden Perspektiven?'
 const tipps={
  gewissen:'Erklären Sie an einem Beispiel, weshalb jemand ein Gesetz befolgen und innerlich trotzdem anderer Meinung sein kann.',
  gesetz:'Benennen Sie eine Handlung, die ein Gesetz verlangen kann. Erklären Sie dann, was das für die persönliche Überzeugung offenlässt.',
  trennung:'Zeigen Sie an einem Beispiel, wie sich äusseres Handeln und innere Überzeugung unterscheiden lassen.',
  beweis:'Erklären Sie, warum die Frage nach dem richtigen Handeln trotz der ungeklärten Echtheit sinnvoll bleibt.',
  rat:'Welche Wahl bleibt den Söhnen nach diesem Rat? Verbinden Sie Ihre Deutung mit Mendelssohns Auffassung von Zwang.',
  freiheit:'Erklären Sie, warum das Wort „jeder“ für die Frage nach der Glaubensfreiheit entscheidend ist.',
  liebe:'Erklären Sie, wie die Haltung des Vaters den Rat an alle drei Söhne verständlich macht.',
  taten:'Beschreiben Sie eine konkrete Handlung, an der andere die genannte Haltung erkennen könnten. Was würde sie über den Ring zeigen?',
  aufschub:'Erklären Sie, was die Söhne in der Zeit bis zum späteren Urteil selbst tun können.'
 }
 return tipps[z.belegziel]
}
function leseBilanz(alt,neu,teil,urteil){
 const ergebnis=(art,titel,grund,tipp)=>({art,titel,grund,tipp})
 if(!teil)return ergebnis('offen','Die eigene Aussage fehlt','Ohne eine eigene Aussage lässt sich die Belegkraft nicht vergleichen.','Schreiben Sie vor das Zitat, was Sie mit der Stelle zeigen möchten.')
 if(!urteil||!neu?.belegziel)return ergebnis('offen','Der Vergleich bleibt offen','Die Belegkraft konnte nicht sicher geprüft werden.',neu?.q?.art!=='richtig'?'Prüfen Sie den Wortlaut und die Fundstelle.':'Versuchen Sie die Prüfung im Sofortfeedback erneut.')
 const gleich=lesewortlaut(alt.wort)===lesewortlaut(neu.wort)
 const thema=lesefragen[neu.belegziel][1]
 const tipp=neu.art==='richtig'?leseVertiefung(neu,teil.satz):neu.info
 const vorher=leseArgument(alt),jetzt=leseArgument(neu)
 const grund=vorher===jetzt?'Beide Stellen setzen denselben Schwerpunkt. '+jetzt:'Bisher · '+vorher+'\nJetzt · '+jetzt
 if(gleich)return ergebnis('offen',alt.q?.art==='richtig'?'Der Wortlaut ist gleich geblieben':'Die Quellenangabe stimmt jetzt','Die zitierten Wörter sind unverändert. Der Austausch allein verstärkt Ihre Begründung nicht.',tipp)
 if(neu.art==='offen')return ergebnis('offen','Der Bezug bleibt unsicher',grund,tipp)
 if(alt.art==='richtig'&&neu.art!=='richtig')return ergebnis('teil','Der frühere Beleg passt besser',grund,tipp)
 if(neu.art==='richtig'){
  if(alt.art==='richtig')return ergebnis('richtig','Beide Belege passen',grund+' Ein eindeutiger Vorteil ist nicht erkennbar.',tipp)
  const besser=['teil','falsch'].includes(alt.art)
  return ergebnis('richtig',besser?'Ihre Aussage ist jetzt besser belegt':'Der neue Beleg passt zur Aussage',grund+' Damit stützen Sie Ihre Aussage über '+thema+'.',tipp)
 }
 if(neu.art==='teil'&&alt.art==='falsch'&&neu.motive.has(neu.belegziel))return ergebnis('teil','Ein Teil Ihrer Aussage ist jetzt belegt',grund,tipp)
 return ergebnis(neu.art,'Der neue Beleg reicht noch nicht aus',grund,tipp)
}
// Die Ausschnitte stammen aus demselben Lesetext wie die Zitierfunktion.
// Bei mehrfach vorkommendem Wortlaut entscheidet die angegebene Fundstelle.
function zitatKontext(z){
 if(!z)return null
 const ring=z.leseart==='ringleser',audio=!z.leseart&&z.fund
 if(!z.leseart&&!audio)return null
 const zeilen=audio?hoertext.map(([t,text],i)=>({nr:i,label:zeit(Math.floor(t)),text:lesewortlaut(text)})):
  lesestellen[z.leseart].map(({nr,el})=>({nr,label:ring?String(nr):'Abs. '+nr,text:lesewortlaut(el.textContent)}))
 let text=''
 for(const zeile of zeilen){
  if(text)text+=' '
  zeile.start=text.length
  text+=zeile.text
  zeile.ende=text.length
 }
 const ort=z.q?.wert.match(/(\d+)(?:–(\d+))?\)$/)
 const a=audio?audio.a:Number(ort?.[1]),b=audio?audio.b:Number(ort?.[2]||a)
 const wort=lesewortlaut(z.wort)
 const funde=[]
 if(wort){
  for(let pos=text.indexOf(wort);pos!==-1;pos=text.indexOf(wort,pos+1)){
   const ende=pos+wort.length
   const von=zeilen.find(t=>t.ende>pos).nr,bis=zeilen.find(t=>t.ende>=ende).nr
   funde.push({pos,ende,von,bis})
  }
 }
 const passend=funde.filter(t=>t.von>=a&&t.bis<=b)
 const treffer=passend.length===1?passend[0]:funde.length===1?funde[0]:null
 const titel=audio?'Hörtext':ring?'Ringparabel · III, 7':'Porträt Moses Mendelssohn'
 const von=treffer?.von??a,bis=treffer?.bis??b
 const ortText=audio?audio.label:!Number.isFinite(von)?'Fundstelle prüfen':(ring?'V. ':'Abs. ')+von+(bis===von?'':'–'+bis)
 let hinweis=''
 if(wort&&!treffer)hinweis='Der Wortlaut ist hier nicht eindeutig auffindbar. Prüfen Sie die angegebene Stelle.'
 else if(wort&&!passend.length)hinweis='Der Wortlaut steht an einer anderen Stelle als angegeben. Die Markierung zeigt die gefundene Passage.'
 return {zeilen,treffer,titel,ortText,hinweis,von,ring}
}
function kontextEinblenden(container,z,name){
 const quelle=zitatKontext(z)
 if(!quelle)return null
 const {zeilen,treffer,titel,ortText,hinweis,von,ring}=quelle
 const knopf=element(container,'button',titel+' · '+ortText,'fundlink')
 const zurueck=()=>container.closest('dialog').querySelector('.row button').click()
 if(ring&&(treffer||!z.wort)&&Number.isFinite(von))belegFilmLinks(container,'3.7',von,treffer?.bis??von,zurueck)
 if(z.leseart==='mendelssohn'){
  const {von,bis}=$('mendelssohn').querySelector('[data-von]').dataset
  const a=hoertext.findLastIndex(([t])=>t<=+von),b=hoertext.findLastIndex(([t])=>t<+bis)
  const fund={...hoerZeit(a,b),a,b,start:+von,end:+bis}
  belegTaste(container,'▶ Hörkontext zu Mendelssohn',()=>belegTon(fund,zurueck,true))
 }
 if(z.fund)belegTaste(container,'▶ Hörstelle und Transkript',()=>belegTon(z.fund,zurueck))
 const feld=element(container,'div','','fundtext')
 feld.id='lesestelle-'+name.replaceAll(' ','-')
 feld.hidden=true
 feld.tabIndex=0
 feld.setAttribute('role','region')
 feld.setAttribute('aria-label',name+' · '+knopf.textContent)
 knopf.setAttribute('aria-controls',feld.id)
 knopf.setAttribute('aria-expanded','false')
 knopf.setAttribute('aria-label',name+' · '+knopf.textContent+' im Zusammenhang lesen')
 const warnung=hinweis?element(container,'p',hinweis,'fundwarnung'):null
 const auswahlzeilen=[]
 let ziel
 function aufbauen(){
  for(const t of zeilen){
   const p=element(feld,'p','',ring?'druckvers':'absatz')
   element(p,'span',t.label,'fundnummer')
   const inhalt=element(p,'span','','fundwort')
   if(z.leseart)auswahlzeilen.push({el:inhalt,nr:t.nr})
   if(!ziel&&t.nr===von)ziel=p
   if(treffer&&t.ende>treffer.pos&&t.start<treffer.ende){
    const i=Math.max(0,treffer.pos-t.start),j=Math.min(t.text.length,treffer.ende-t.start)
    inhalt.append(t.text.slice(0,i))
    element(inhalt,'mark',t.text.slice(i,j))
    inhalt.append(t.text.slice(j))
   }else inhalt.append(t.text)
  }
  ziel=feld.querySelector('mark')||ziel
 }
 function zeige(offen){
  if(offen&&!feld.childElementCount)aufbauen()
  feld.hidden=!offen
  if(warnung)warnung.hidden=!offen
  knopf.setAttribute('aria-expanded',String(offen))
  if(offen&&ziel){
   const position=()=>{
    if(!feld.hidden&&feld.isConnected)feld.scrollTop+=ziel.getBoundingClientRect().top-feld.getBoundingClientRect().top-feld.clientHeight*.27
   }
   position()
   requestAnimationFrame(position)
  }
 }
 zeige(false)
 return {knopf,feld,zeige,auswahlzeilen,id:z.leseart}
}
function lesevergleichOeffnen({area,start,vorher,alt,neu,rueck,erneut,sammlung,ansehen,dialog=element(document.body,'dialog','')}){
 dialog.replaceChildren()
 dialog.scrollTop=0
 dialog.id='lesevergleich'
 dialog.setAttribute('aria-labelledby','lesetitel')
 element(dialog,'small','Sofortfeedback · Vergleichsfrage')
 const bilanz=element(dialog,'div','','bilanz offen')
 bilanz.setAttribute('aria-live','polite')
 const titel=element(bilanz,'h2','Belege werden verglichen …')
 titel.id='lesetitel'
 const grund=element(bilanz,'div','','begruendung')
 const details=element(dialog,'div','')
 const historie=element(dialog,'div','','historieAudio leseHistorie')
 const beide=element(dialog,'button','Beide Belege im Zusammenhang lesen','beideLesen')
 beide.hidden=true
 element(dialog,'p','Markieren Sie im geöffneten Text eine andere Stelle, um das neue Zitat samt Quelle zu ersetzen.','lesehilfe')
 const paar=element(dialog,'div','','beideZitate')
 const weitereQuelle=element(dialog,'div','','weitereQuelle')
 function karte(name,text){
  const spalte=element(paar,'div','','belegSpalte')
  const karte=element(spalte,'blockquote','')
  element(karte,'b',name)
  karte.append(text)
  return karte
 }
 const erste=karte('Bisher',alt),zweite=karte(ansehen?'Aktuell':'Neu',neu)
 if(ansehen)erste.parentElement.hidden=true
 const auswahl=element(dialog,'div','','leseVorschau')
 auswahl.hidden=true
 const info=element(auswahl,'div','')
 info.setAttribute('aria-live','polite')
 const uebernehmen=element(auswahl,'button','Auswahl als Zitat übernehmen')
 const abbrechen=element(auswahl,'button','Auswahl verwerfen')
 const aktionen=element(dialog,'div','','row')
 let zurAussage=leseRueckweg(area)
 element(aktionen,'button','↩ Zur Aussage zurück').onclick=()=>{
  dialog.close()
  zurAussage()
 }
 if(!ansehen)element(aktionen,'button','Neues Zitat behalten').onclick=()=>dialog.close()
 if(!ansehen)element(aktionen,'button','Ursprüngliches Zitat wiederherstellen').onclick=()=>{
  dialog.close()
  if(rueck.isConnected)rueck.click()
 }
 const events=new AbortController()
 dialog.onclose=()=>{
  events.abort()
  dialog.remove()
  area.focus({preventScroll:true})
 }
 if(!dialog.open)dialog.showModal()
 return {start,leseverlauf:true,sammeln(aktuell,teile){
  const ziel=aktuell.find(z=>z.start===start)
  if(!ziel)return []
  const alle=[vorher,...aktuell.filter(z=>z.i===ziel.i),ziel].filter(z=>z.leseart)
  return lesebelegeMerken(teile[ziel.i]?.satz,alle,sammlung,ziel)
 },anzeigen(z,teil,u,f,verlauf){
  if(!dialog.open)return
  zurAussage=leseRueckweg(area,teil)
  const ergebnis=ansehen?{art:'offen',titel:'Ihre bisherigen Textbelege',grund:'Vergleichen Sie die Belege für diese Aussage.',tipp:z?.info}:leseBilanz(vorher,z,teil,u)
  bilanz.className='bilanz '+ergebnis.art
  titel.textContent=ergebnis.titel
  grund.textContent=ergebnis.grund
  if(teil){
   element(details,'b','Ihre Aussage')
   element(details,'p',teil.satz)
  }
  element(details,'b','So können Sie weiterarbeiten')
  element(details,'p',ergebnis.tipp)
  function einsetzen(text){
   if(rueck&&!rueck.isConnected)return
   events.abort()
   getSelection().removeAllRanges()
   erneut(text,dialog)
  }
  const archiv=zeigeLesebelege(historie,verlauf,z,teil,u,einsetzen)
  erste.className=vorher.art
  zweite.className=z?.art||'offen'
  const ansichten=[!ansehen&&kontextEinblenden(erste.parentElement,vorher,'Bisher'),kontextEinblenden(zweite.parentElement,z,'Neu')].filter(Boolean)
  const quellen=[...ansichten]
  for(const id of ['mendelssohn','ringleser']){
   if(quellen.some(a=>a.id===id))continue
   const nr=id==='ringleser'?2043:4
   const extra=kontextEinblenden(weitereQuelle,{leseart:id,wort:'',q:{wert:lesereferenz(id,nr,nr)}},'Alternative-'+id)
   extra.knopf.textContent=id==='ringleser'?'Weitere Stelle aus der Ringparabel wählen':'Weitere Stelle aus dem Porträt wählen'
   extra.knopf.setAttribute('aria-label',extra.knopf.textContent)
   quellen.push(extra)
  }
  quellen.push(...archiv.felder)
  const beobachter=new ResizeObserver(eintraege=>{
   for(const {target} of eintraege){
    const feld=quellen.find(a=>a.feld===target)
    if(feld&&!target.hidden)feld.zeige(true)
   }
  })
  for(const a of quellen)beobachter.observe(a.feld)
  events.signal.addEventListener('abort',()=>beobachter.disconnect(),{once:true})
  let beleg
  function vorschau(neu){
   beleg=neu
   auswahl.hidden=!beleg
   aktionen.hidden=!!beleg
   info.textContent=beleg?.vorschau||''
   if(beleg){
    const quelle=leseHoerbelege(beleg.zitat,'H.4').zitate[0]
    if(quelle?.leseart==='ringleser'){
     const fund=zitatKontext(quelle).treffer
     if(fund)belegFilmLinks(info,'3.7',fund.von,fund.bis,()=>aktionen.querySelector('button').click())
    }
   }
  }
  document.addEventListener('selectionchange',()=>{
   if(!dialog.open||document.querySelector('.belegmedium[open]'))return
   const sel=getSelection()
   if(!sel.rangeCount||sel.isCollapsed){
    if(!auswahl.contains(document.activeElement))vorschau(null)
    return
   }
   const r=sel.getRangeAt(0)
   const quelle=quellen.find(a=>a.id&&!a.feld.hidden&&a.feld.contains(r.commonAncestorContainer))
   vorschau(quelle&&leseAuswahl(r,quelle.auswahlzeilen,quelle.id))
  },{signal:events.signal})
  auswahl.onmousedown=e=>e.preventDefault()
  abbrechen.onclick=()=>{
   getSelection().removeAllRanges()
   vorschau(null)
  }
  uebernehmen.onclick=()=>{if(beleg)einsetzen(beleg.zitat)}
  function gruppe(taste,felder,lesen,schliessen){
   if(felder.length<2)return ()=>{}
   taste.hidden=false
   taste.setAttribute('aria-controls',felder.map(a=>a.feld.id).join(' '))
   function stand(){
    const offen=felder.every(a=>!a.feld.hidden)
    taste.textContent=offen?schliessen:lesen
    taste.setAttribute('aria-expanded',String(offen))
   }
   taste.onclick=()=>{
    vorschau(null)
    const zeigen=felder.some(a=>a.feld.hidden)
    for(const a of felder)a.zeige(zeigen)
    stand()
    taste.scrollIntoView({block:'start'})
   }
   stand()
   return stand
  }
  const paarStand=gruppe(beide,ansichten,'Beide Belege im Zusammenhang lesen','Beide Textstellen ausblenden')
  const archivStand=gruppe(archiv.taste,archiv.felder,'Alle Fundstellen öffnen','Alle Fundstellen schliessen')
  for(const a of quellen)a.knopf.onclick=()=>{
   vorschau(null)
   a.zeige(a.feld.hidden)
   paarStand()
   archivStand()
   if(!a.feld.hidden){
    a.feld.focus({preventScroll:true})
    a.feld.scrollIntoView({block:'nearest'})
   }
  }
 }}
}

// Wortlaut und Quelle bleiben lokal. Die Belegkraft hängt von der aktuellen Aussage ab.
const leseSpeicher='H.4.lesen'
let leseVerlaufLokal=true
const leseSchluessel=satz=>lesewortlaut(satz).replace(/\s+([.,!?])/g,'$1').replace(/[.,:]+$/,'')
const lesebelegText=z=>'«'+z.wort+'» '+z.q.wert
function lesebelegeMerken(satz,belege,sammlung=new Map(),ziel){
 const key=satz&&leseSchluessel(satz)
 const gespeichert=key?leseVerlauf(leseSpeicher,key):[]
 for(const text of gespeichert)sammlung.set(text,true)
 for(const z of belege)sammlung.set(lesebelegText(z),true)
 const texte=[...sammlung.keys()]
 if(key&&texte.length!==gespeichert.length){
  const daten=verlaufDaten(leseSpeicher)
  daten.set(key,texte)
  try{
   localStorage.setItem('lessing-belege-v1-'+leseSpeicher,JSON.stringify([...daten]))
   leseVerlaufLokal=true
  }catch{leseVerlaufLokal=false}
 }
 if(!ziel)return
 const liste=[]
 for(const text of texte){
  const z=ziel.leseart&&text===lesebelegText(ziel)?ziel:leseHoerbelege(text,'H.4').zitate[0]
  if(!z?.leseart)continue
  z.i=ziel.i
  z.start=ziel.start
  liste.push(z)
 }
 liste.fluechtig=!key||!leseVerlaufLokal
 return liste
}
// Formulierungen im unveränderten Zitat suchen. Die Farbe richtet sich
// nach dem geprüften Bezug zur Aussage, nicht nach einzelnen Treffern.
const lesesignale={
 mendelssohn:{
  gesetz:/Menschen verpflichten|Gesetze einzuhalten/gu,
  gewissen:/Weder Staat noch Religionsgemeinschaft|verordnen|innerlich für wahr hält|innerlich/gu,
  trennung:/Handlungen und Überzeugungen/gu,
  biografie:/lebenslang befreundet|gleichaltrigen Lessing|Seidenunternehmen|Phädon|unsterblich|jüdischen Aufklärung|Übersetzung der Tora|Haskala|zum Christentum überzutreten|jüdischen Glauben treu/gu
 },
 ringleser:{
  beweis:/nicht\s+Erweislich|unerweislich/giu,
  rat:/Rat,\s+statt meines Spruches|Mein Rat ist/gu,
  freiheit:/glaube jeder|seinen Ring\s+Den echten/giu,
  liebe:/alle drei geliebt|gleich\s+Geliebt|zwei nicht drücken|einen zu begünstigen/giu,
  taten:/Sanftmut|(?:herzlicher )?Verträglichkeit|Wohltun|(?:Von )?Vorurteilen freien Liebe|um die Wette|Kraft des Steins|an Tag\s+Zu legen/giu,
  aufschub:/tausend tausend Jahre|weisrer Mann/gu
 }
}
function markiereBeleg(q,z){
 const funde=[]
 const muster=lesesignale[z.leseart]
 if(!muster||z.q.art!=='richtig'||!z.belegziel)return
 const ziel=z.belegziel
 for(const [motiv,re] of Object.entries(muster)){
  const passend=motiv===ziel||ziel==='trennung'&&['gesetz','gewissen'].includes(motiv)
  const direkt=passend&&z.motive.has(motiv)
  if(!passend&&z.motive.has(ziel))continue
  if(!passend&&z.motive.size&&!z.motive.has(motiv))continue
  for(const m of z.wort.matchAll(re)){
   const art=z.art==='richtig'&&!direkt?'offen':z.art
   funde.push({start:m.index,wort:m[0],art})
  }
 }
 if(!funde.length&&z.verneinungFehlt){
  const m=z.wort.match(/^\S+(?:\s+\S+){0,3}/u)
  if(m)funde.push({start:0,wort:m[0],art:'falsch'})
 }
 if(!funde.length)return
 const fragment=document.createDocumentFragment()
 let pos=0
 for(const {start,wort,art} of funde.sort((a,b)=>a.start-b.start)){
  if(start<pos)continue
  fragment.append(z.wort.slice(pos,start))
  const mark=element(fragment,'mark',wort,art)
  mark.title=z.art==='richtig'?leseArgument(z):z.info
  pos=start+wort.length
 }
 fragment.append(z.wort.slice(pos))
 q.replaceChildren(fragment)
}
function zeigeFarbhinweise(box,karten){
 const farben={richtig:'Stützt die Aussage',teil:'Teilbeleg',falsch:'Stützt die Aussage nicht',offen:'Bezug unklar'}
 const legende=element(box,'div','','wortLegende')
 for(const [art,hinweis] of Object.entries(farben)){
  if(karten.querySelector('q mark.'+art))element(legende,'span',hinweis,art)
 }
 if(!legende.childElementCount)legende.remove()
}

// Nur die ausgewählten Alternativen vergleichen. Die anderen Einträge
// im Verlauf liefern weder fehlende Argumente noch zusätzliche Belege.
function paarUrteil(a,b,nummer,teil,u,geeignet){
 const name=z=>'Beleg '+nummer(z)
 const thema=z=>lesefragen[z.belegziel]?.[1]
 const direkt=z=>z.motive?.has(z.belegziel)
 const antwort=(titel,grund,sieger)=>({titel,grund,sieger})
 if(!teil||!u)return antwort('Die Zuordnung fehlt','Ergänzen Sie eine eigene Aussage und prüfen Sie die Zuordnung der beiden Belege.')
 if(a.q.art!=='richtig'||b.q.art!=='richtig'){
  const fehlt=[a,b].filter(z=>z.q.art!=='richtig').map(name).join(' und ')
  return antwort('Zuerst die Quelle prüfen','Bei '+fehlt+' passen Wortlaut und Fundstelle nicht eindeutig zusammen. Öffnen Sie die Quelle und markieren Sie die Stelle erneut.')
 }
 if(a.art==='offen'||b.art==='offen')return antwort('Keine sichere Entscheidung','Der Bezug zur Aussage bleibt bei '+[a,b].filter(z=>z.art==='offen').map(name).join(' und ')+' unklar. Formulieren Sie den zu belegenden Gedanken in einem kurzen Satz.')
 const passend=[a,b].filter(z=>geeignet.includes(z))
 if(passend.length===2){
  if(a.belegziel!==b.belegziel)return antwort('Die Belege ergänzen sich',name(a)+' zeigt '+thema(a)+', '+name(b)+' zeigt '+thema(b)+'. Erklären Sie, wie diese beiden Aspekte zusammenhängen.')
  if(Math.abs(a.naehe-b.naehe)<=.045)return antwort('Beide Belege passen ähnlich gut','Beide Stellen zeigen '+thema(a)+'. Wählen Sie den Ausschnitt, an dessen Wortlaut Sie Ihre Deutung genauer erklären können.')
  const besser=a.naehe>b.naehe?a:b
  return antwort(name(besser)+' passt etwas besser','Beide Stellen stützen Ihre Aussage über '+thema(besser)+'. '+name(besser)+' kommt Ihrer Formulierung inhaltlich näher. '+leseArgument(besser),besser)
 }
 if(passend.length===1){
  const besser=passend[0],andere=besser===a?b:a
  const kontrast=andere.motive?.size&&!direkt(andere)&&!andere.verneinungFehlt
   ?name(andere)+' behandelt dagegen '+lesefragen[[...andere.motive][0]][1]+'.'
   :name(andere)+' · '+andere.info
  return antwort(name(besser)+' stützt Ihre Aussage besser',leseArgument(besser)+' Das stützt Ihre Aussage über '+thema(besser)+'. '+kontrast,besser)
 }
 if(a.art==='teil'&&b.art==='teil'&&direkt(a)&&direkt(b)&&a.belegziel!==b.belegziel){
  return antwort('Die Belege ergänzen sich',name(a)+' zeigt '+thema(a)+', '+name(b)+' zeigt '+thema(b)+'. Jede Stelle belegt nur einen Teil. Verbinden Sie beide Gedanken in Ihrer Begründung.')
 }
 const teilweise=[a,b].filter(z=>z.art==='teil')
 if(teilweise.length===2&&a.belegziel==='trennung'&&b.belegziel==='trennung'){
  const gesetz=teilweise.find(z=>z.motive.has('gesetz')),glaube=teilweise.find(z=>z.motive.has('gewissen'))
  if(gesetz&&glaube&&gesetz!==glaube)return antwort('Die Belege ergänzen sich',name(gesetz)+' zeigt, welche Pflichten sich gesetzlich regeln lassen. '+name(glaube)+' zeigt, wo die Macht über die innere Überzeugung endet. Für den Unterschied brauchen Sie beide Seiten.')
 }
 if(teilweise.length===1){
  const z=teilweise[0],andere=z===a?b:a
  return antwort(name(z)+' passt eher, reicht aber noch nicht aus',name(z)+' · '+z.info+' '+name(andere)+' · '+andere.info,z)
 }
 const grund=a.info===b.info?a.info:name(a)+' · '+a.info+' '+name(b)+' · '+b.info
 return antwort('Keiner der Belege reicht allein aus',grund)
}
function zeigeLesebelege(box,liste,aktuell,teil,u,einsetzen){
 const felder=[]
 if(!liste.length)return {felder}
 const nummer=z=>liste.indexOf(z)+1
 const geeignet=liste.filter(z=>z.art==='richtig'&&z.q.art==='richtig'&&z.motive?.has(z.belegziel)&&Number.isFinite(z.naehe))
 // Die semantische Nähe entscheidet erst nach der inhaltlichen Prüfung.
 // Kleine Abstände reichen für eine Rangfolge nicht aus.
 const spitze=Math.max(...geeignet.map(z=>z.naehe))
 const beste=geeignet.filter(z=>spitze-z.naehe<=.045).sort((a,b)=>a.wort.length-b.wort.length)
 const favorit=beste[0]
 element(box,'h3','Alle Textbelege zu Ihrer Aussage · '+liste.length)
 const gesamt=element(box,'div','')
 if(!teil||!u){
  element(gesamt,'p',teil?'Die Bewertung ist vorübergehend nicht verfügbar.':'Ergänzen Sie eine eigene Aussage, damit sich die Belege vergleichen lassen.')
 }else if(favorit){
  const nr=nummer(favorit)
  element(gesamt,'b',beste.length===1?'Empfehlung · Beleg '+nr:'Ähnlich gut geeignet · '+beste.map(z=>'Beleg '+nummer(z)).join(', '))
  let grund=leseArgument(favorit)+' Damit belegt die Stelle '+lesefragen[favorit.belegziel][1]+'.'
  const anders=liste.find(z=>z!==favorit&&z.motive?.size&&!z.motive.has(favorit.belegziel)&&z.art!=='richtig')
  if(beste.length>1)grund='Beleg '+nr+' ist eine passende Wahl. '+grund+' Die anderen markierten Belege stützen die Aussage ähnlich gut.'
  else if(anders)grund+=' Beleg '+nummer(anders)+' behandelt dagegen '+lesefragen[[...anders.motive][0]][1]+'.'
  else if(geeignet.length>1)grund+=' Der Wortlaut von Beleg '+nr+' liegt Ihrer Formulierung inhaltlich am nächsten.'
  else if(liste.length>1)grund+=' Bei den übrigen Stellen ist dieser Bezug weniger klar.'
  element(gesamt,'p',grund)
 }else{
  const teilweise=liste.find(z=>z.art==='teil'&&z.motive?.has(z.belegziel))
  element(gesamt,'b','Noch kein eindeutig passender Beleg')
  element(gesamt,'p',teilweise?'Beleg '+nummer(teilweise)+' deckt einen Teil ab. '+teilweise.info:'Prüfen Sie die Hinweise zu den einzelnen Stellen. Für welche Wörter Ihrer Aussage fehlt noch ein Beleg?')
 }
 element(gesamt,'p','Öffnen Sie die Quellenangaben, um mehrere Stellen gleichzeitig zu lesen. Die zitierten Wörter sind gelb markiert.','hinweis')
 const hinweis=element(box,'p','Wählen Sie zwei Belege aus, um sie direkt zu vergleichen.','paarHinweis')
 hinweis.hidden=liste.length<2
 hinweis.setAttribute('aria-live','polite')
 const vergleich=element(box,'div','','paarErgebnis')
 vergleich.hidden=true
 vergleich.tabIndex=-1
 vergleich.setAttribute('role','region')
 vergleich.setAttribute('aria-label','Direktvergleich')
 const eintraege=[]
 const taste=element(box,'button','Alle Fundstellen öffnen','alleFundstellen')
 taste.hidden=true
 const karten=element(box,'div','','auswahlListe')
 for(const z of [...beste,...liste.filter(k=>!beste.includes(k))]){
  const empfohlen=beste.includes(z)
  const k=element(karten,'section','',empfohlen?'empfohlen':'')
  const status=empfohlen?(beste.length===1?'Empfohlen':'Gut geeignet'):kategorie[z.art]
  const kopf=element(k,'b','Beleg '+nummer(z)+' · '+status+(z===aktuell?' · Aktuell':''))
  const label=element(k,'label','','paarWahl')
  label.hidden=liste.length<2
  const wahl=element(label,'input','')
  wahl.type='checkbox'
  wahl.setAttribute('aria-label','Beleg '+nummer(z)+' vergleichen')
  label.append('Vergleichen')
  wahl.onchange=aktualisieren
  const zitat=element(k,'q',z.wort)
  eintraege.push({z,k,wahl,kopf,original:kopf.textContent,empfohlen,zitat})
  if(z.q.art!=='richtig')element(k,'div',z.q.wert,'hinweis')
  const fund=kontextEinblenden(k,z,'Beleg '+nummer(z))
  if(fund)felder.push(fund)
  element(k,'p',z.art==='richtig'?leseArgument(z):z.info)
  if(z.q.art!=='richtig'){
   element(k,'p','Bitte markieren Sie die Stelle erneut, um die Quelle zu prüfen.','hinweis')
   continue
  }
  const btn=element(k,'button',z===aktuell?'Bereits eingesetzt':empfohlen?'Empfehlung übernehmen':'Diesen Beleg übernehmen','nehmen')
  btn.disabled=z===aktuell
  btn.onclick=()=>einsetzen(lesebelegText(z))
 }
 element(box,'p',liste.fluechtig?'Dieser Verlauf ist nur vorübergehend verfügbar.':'Automatische Einschätzung · Der Verlauf bleibt für diese Aussage in diesem Browser gespeichert.','hinweis')
 function aktualisieren(){
  const auswahl=eintraege.filter(e=>e.wahl.checked)
  const paar=auswahl.length===2
  const urteil=paar?paarUrteil(auswahl[0].z,auswahl[1].z,nummer,teil,u,geeignet):null
  karten.classList.toggle('direktvergleich',paar)
  gesamt.hidden=paar
  hinweis.hidden=paar
  taste.hidden=paar
  hinweis.textContent=auswahl.length?'Beleg '+nummer(auswahl[0].z)+' ist ausgewählt. Wählen Sie einen zweiten Beleg.':'Wählen Sie zwei Belege aus, um sie direkt zu vergleichen.'
  vergleich.hidden=!paar
  vergleich.replaceChildren()
  for(const e of eintraege){
   e.k.hidden=paar&&!e.wahl.checked
   if(e.zitat.childElementCount)e.zitat.textContent=e.z.wort
   if(paar&&e.wahl.checked)markiereBeleg(e.zitat,e.z)
   e.k.classList.toggle('ausgewaehlt',e.wahl.checked)
   e.k.classList.toggle('empfohlen',paar?urteil.sieger===e.z&&e.z.art==='richtig':e.empfohlen)
   e.k.classList.toggle('teilvorteil',paar&&urteil.sieger===e.z&&e.z.art==='teil')
   e.kopf.textContent=paar?'Beleg '+nummer(e.z)+(e.z===aktuell?' · Aktuell':''):e.original
   const btn=e.k.querySelector('.nehmen')
   if(btn&&!btn.disabled)btn.textContent=!paar&&e.empfohlen?'Empfehlung übernehmen':'Diesen Beleg übernehmen'
  }
  if(!paar)return
  element(vergleich,'b',urteil.titel)
  if(teil)element(vergleich,'p','Ihre Aussage · '+teil.satz,'paarSatz')
  element(vergleich,'p',urteil.grund)
  zeigeFarbhinweise(vergleich,karten)
  element(vergleich,'button','Alle Belege anzeigen').onclick=()=>{
   for(const e of auswahl)e.wahl.checked=false
   aktualisieren()
   auswahl[0].wahl.focus({preventScroll:true})
   hinweis.scrollIntoView({block:'start'})
  }
  for(const {zitat} of auswahl){
   const mark=zitat.querySelector('mark')
   if(mark)zitat.scrollTop+=mark.getBoundingClientRect().top-zitat.getBoundingClientRect().top-zitat.clientHeight*.25
  }
  vergleich.focus({preventScroll:true})
  vergleich.scrollIntoView({block:'start'})
 }
 return {felder,taste}
}
