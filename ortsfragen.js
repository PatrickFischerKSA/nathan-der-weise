const ortsfragen={
  "felsendom": {
    "title": "Felsendom",
    "q": "Welche Bedeutung hat der Felsen in der islamischen Überlieferung? Wie nutzten die Kreuzfahrer den Felsendom nach 1099?"
  },
  "tempelberg": {
    "title": "Tempelberg",
    "q": "Was stand bis 70 n. Chr. auf dem Tempelberg? Welche zwei islamischen Bauwerke stehen heute auf diesem Gelände?"
  },
  "westmauer": {
    "title": "Westmauer",
    "q": "Welche bauliche Aufgabe hat die Westmauer? Warum ist sie für Jüdinnen und Juden ein wichtiger Gebetsort?"
  }
}

const ortshinweise={
 felsendom:[
  ['Islam','Welches Ereignis verbindet die islamische Überlieferung mit dem Felsen? Nennen Sie die Person und das Ereignis.'],
  ['Christentum','Welche religiöse Funktion gaben die Kreuzfahrer dem Gebäude nach der Eroberung?']
 ],
 tempelberg:[
  ['Geschichte','Welches jüdische Heiligtum wurde im Jahr 70 n. Chr. zerstört?'],
  ['Islam','Unterscheiden Sie das Gelände von den beiden heutigen Bauwerken. Nennen Sie beide mit Namen.']
 ],
 westmauer:[
  ['Geschichte','Was stützen die Steine? Unterscheiden Sie die Plattform vom eigentlichen Tempelgebäude.'],
  ['Judentum','Warum beten Menschen gerade hier? Erklären Sie den Bezug zum früheren Tempel.']
 ]
}
function bildurteil(id,satz,v,ref,daten){
 function wert(n){
  let dot=0,norm=0
  for(let j=0;j<v.length;j++){
   const x=daten[n*v.length+j]
   dot+=x*v[j]
   norm+=x*x
  }
  return dot/Math.sqrt(norm)
 }
 const punkte=ref.gruppen.map(g=>Math.max(...g.map(wert)))
 const gegen=Math.max(...ref.falsch.map(wert)),best=Math.max(...punkte)
 const text=satz.toLowerCase()
 let thema=punkte.indexOf(best),fehler=false,klar=false
 const passt=[true,true]
 if(id==='tempelberg'){
  const dom=/felsendom|felskuppel/.test(text),moschee=/a[qk][sz]a/.test(text)
  passt[0]=/tempel(?!berg)/.test(text)&&/jüd|juden|zweite|2\./.test(text)
  passt[1]=dom&&moschee
  klar=passt[0]&&/früher|einst|stand|befand|bis 70|zerstört/.test(text)&&!/heute|nicht|kein/.test(text)
  fehler=dom&&moschee&&/ist (?:auch |der |die )*(?:felsendom|al[- ]?a[qk][sz]a)|dasselbe|identisch|ein und dasselbe|nur ein |zwei namen/.test(text)&&!/nicht|kein/.test(text)||
   /zerstör/.test(text)&&!passt[0]&&(dom||moschee)||/heute steht (hier |dort )?der (zweite |jüdische )?tempel\b/.test(text)
  if(dom||moschee)thema=1
  if(/zerstör/.test(text)&&passt[0]&&/\b(?:19|20)\d\d\b/.test(text))fehler=true
 }else if(id==='felsendom'){
  passt[0]=/m[ou]h[ae]m+[ae]d|prophet|islam|muslim/.test(text)&&/himmel|empor|aufstieg/.test(text)
  passt[1]=/kirche|gotteshaus|templum domini/.test(text)&&/kreuz|christ|1099|sie /.test(text)
  fehler=/von m[ou]h\w+ (?:gebaut|errichtet)|jesus.{0,45}himmel|kreuz\w*.{0,55}(?:als moschee|zerstör)|m[ou]h\w+.{0,20}(?:baute|errichtete)/.test(text)
 }else{
  passt[0]=/stütz|trägt|tragend|sichert|hält|befestigt/.test(text)&&/plattform|terrasse|gelände|tempelberg|bezirk|plateau/.test(text)
  passt[1]=/tempel|heiligtum/.test(text)&&/nähe|nah |erinner|gedenk|denken|nahe|unweit/.test(text)
  klar=passt[0]&&/plattform|terrasse|plateau/.test(text)&&!/nicht|kein/.test(text)
  fehler=/aussenwand|außenwand|wand des tempelgebäudes|tempel selbst|gegen feinde/.test(text)&&!/kein|nicht/.test(text)
 }
 const abgedeckt=[0,1].filter(i=>passt[i]&&(klar&&i===0||punkte[i]>=.58||punkte[i]>=.52&&passt[1-i]&&best>.73))
 let art='offen'
 if(satz.endsWith('?')||wert(ref.frage)>.94||satz.length>420)art='offen'
 else if(fehler||!klar&&gegen>.74&&gegen>best+.035)art='falsch'
 else if(/\b(?:nie|kein\w*|nicht)\b/.test(text)&&best<.94)art='teil'
 else if(abgedeckt.length)art='richtig'
 else if(best>.47)art='teil'
 if(art==='richtig')thema=abgedeckt[0]
 const hinweis=art==='richtig'?'Der Zusammenhang passt zum Abschnitt «'+ortshinweise[id][thema][0]+'».':
  satz.length>420?'Gliedern Sie die Antwort in kürzere Aussagen.':ortshinweise[id][thema][1]
 return {art,thema,hinweis,abgedeckt:art==='richtig'?abgedeckt:[]}
}

function bildfrage(panel,id,player,dialog,orte,filmstelle,sprung,abspielen){
 const quellen=ortsquellen(orte)
 const key='nathan-geschichte-v1-bild-'+id
 function add(parent,tag,text='',klasse=''){
  const el=document.createElement(tag)
  el.className=klasse
  el.textContent=text
  parent.append(el)
  return el
 }
 const block=add(panel,'div','','bildfrage')
 add(block,'h3','Verständnisfrage')
 const label=add(block,'label',ortsfragen[id].q)
 const area=add(block,'textarea')
 label.htmlFor=area.id='antwort-bild-'+id
 area.placeholder='Schreiben Sie zu jedem Teil einen Satz.'
 area.rows=4
 try{area.value=localStorage.getItem(key)||''}catch{}
 ortszitate(dialog,panel,area,id,add)
 const sammlung=ortssammlung(key,quellen)
 const feld=markierfeld(area)
 const abschnitte=[...panel.querySelectorAll(':scope > p')]
 const videoBox=player.parentElement
 function aufraeumen(){
  for(const p of abschnitte){
   p.classList.remove('ortsfund')
   if(p.querySelector('mark'))p.textContent=p.textContent
  }
  dialog.classList.remove('ortslesemodus')
  videoBox.append(sprung)
  sprung.textContent='Zur Verständnisfrage ↓'
  sprung.onclick=()=>block.scrollIntoView({block:'start'})
 }
 function ruecksprung(ziel){
  const vorher=area.value
  return ()=>{
   schliesseTipp()
   player.pause()
   getSelection()?.removeAllRanges()
   aufraeumen()
   if(ziel&&area.value===vorher)feld.select(ziel)
   else area.focus()
   area.scrollIntoView({block:'center',behavior:'instant'})
  }
 }
 const speicher=add(block,'div',area.value?'Lokal gespeichert':'Ihre Antwort bleibt in diesem Browser.','hint')
 const vorschau=add(block,'div','','ortswechselvorschau')
 const zurueck=add(block,'button','','ortsruecknahme')
 let vorschauEvents,angezeigterWechsel,letzteUrteile=[]
 dialog.addEventListener('close',()=>vorschauEvents?.abort(),{once:true})
 function wechseltaste(button=zurueck,feld=vorschau,verknuepfen=null){
  if(feld===vorschau){
   if(angezeigterWechsel===wechsel)return
   angezeigterWechsel=wechsel
   vorschauEvents?.abort()
   if(wechsel){
    vorschauEvents=new AbortController()
    const zielwechsel=wechsel
    function ausVorschau(wort,angabe){
     if(wechsel!==zielwechsel||!gueltig(wechsel))return
     const {start,neu}=wechsel
     const z=bildbelege(area.value).find(b=>b.start===start)
     if(!z)return
     const alt={z,ausVorschau:true,original:neu,teile:bildaussagen(area.value),urteile:letzteUrteile}
     belegEinsetzen(start,neu,ortszitat(wort,angabe),false,alt)
    }
    function zurAussage(){
     if(wechsel!==zielwechsel||!gueltig(wechsel))return
     const teile=bildaussagen(area.value)
     const aussage=teile.findLast(t=>t.start<wechsel.start)||teile[0]
     ruecksprung(aussage)()
    }
    verknuepfen=ortskontext(add,player,filmstelle,ausVorschau,zurAussage,vorschauEvents.signal)
   }
  }
  button.hidden=feld.hidden=!wechsel
  if(!wechsel){
   feld.replaceChildren()
   button.removeAttribute('aria-describedby')
   return
  }
  const {original,ruecknahme}=wechsel
  feld.id=area.id+(button===zurueck?'-vorschau':'-popupvorschau')
  button.setAttribute('aria-describedby',feld.id)
  button.textContent=ruecknahme?'↷ Zitatübernahme wiederherstellen':
   button===zurueck?'↶ Letzte Zitatübernahme rückgängig machen':'↶ Übernahme rückgängig machen'
  // Die Vorschau zeigt genau den gespeicherten Text, einschliesslich einer
  // eventuell fehlerhaften Quelle, die beim Rückgängigmachen zurückkehrt.
  feld.replaceChildren()
  add(feld,'b',ruecknahme?'Vorschau · Übernommenes Zitat':'Vorschau · Ursprüngliches Zitat')
  const [beleg]=bildbelege(original)
  const daten=beleg&&ortsquelle(beleg,quellen)
  const ziel=daten?.quelle||daten?.genannt
  const ort=ziel?.id||id
  verknuepfen(feld,ortsfragen[ort].title,original,beleg,daten||{},null,
   {abschnitte:quellen.filter(q=>q.id===ort),aktuell:wechsel.neu})
  if(!ziel)add(feld,'small','Keine eindeutige Fundstelle. Wählen Sie einen neuen Beleg aus der Ortsinfo.')
  else if(!beleg.quelle)add(feld,'small','Für dieses Zitat fehlt die Quellenangabe. Der Link führt zur gefundenen Textstelle.')
  else if(!daten.quelle)add(feld,'small','Der Wortlaut ist nicht nachweisbar. Die Links zeigen den angegebenen Abschnitt und die zugehörige Filmstelle.')
  else if(daten.quelle!==daten.genannt)add(feld,'small','Die Quellenangabe weicht ab. Die Links führen zur tatsächlichen Fundstelle. Der Wechsel übernimmt die angezeigte Quelle unverändert.')
 }
 function popupwechsel(parent,aktion,verknuepfen){
  const feld=add(parent,'div','','ortswechselvorschau')
  const button=add(parent,'button','','ortszurueck')
  wechseltaste(button,feld,verknuepfen)
  button.onclick=aktion
 }
 const rueckmeldung=add(block,'div','','hint')
 rueckmeldung.setAttribute('role','status')
 const undoKey=key+'-letzter-wechsel'
 let wechsel=null,vorher=area.value,eingabeStart=null
 function gueltig(w){
  return Number.isInteger(w?.start)&&w.start>=0&&typeof w.original==='string'&&
   typeof w.neu==='string'&&w.neu.length>0&&area.value.startsWith(w.neu,w.start)
 }
 try{
  const gespeichert=JSON.parse(localStorage.getItem(undoKey))
  if(gueltig(gespeichert))wechsel=gespeichert
 }catch{}
 wechseltaste()
 area.addEventListener('beforeinput',()=>{eingabeStart=area.selectionStart})
 function nachfuehren(){
  // Nur Änderungen ausserhalb des Belegs dürfen seine Position verschieben.
  if(wechsel&&vorher!==area.value){
   const {start,neu}=wechsel
   const davor=area.value.endsWith(vorher.slice(start))
   const danach=area.value.startsWith(vorher.slice(0,start+neu.length))
   if(davor&&(!danach||eingabeStart<=start))wechsel.start+=area.value.length-vorher.length
   else if(!danach)wechsel=null
  }
  if(!gueltig(wechsel))wechsel=null
  eingabeStart=null
  vorher=area.value
  wechseltaste()
  rueckmeldung.textContent=''
  try{
   if(wechsel)localStorage.setItem(undoKey,JSON.stringify(wechsel))
   else localStorage.removeItem(undoKey)
  }catch{
   if(wechsel)rueckmeldung.textContent='Der Zitatwechsel ist nur in diesem Fenster verfügbar.'
  }
 }
 // Beide Richtungen bewahren den exakten Wortlaut einschliesslich Quelle.
 // „neu“ ist der aktuell eingesetzte Beleg, „original“ die Alternative.
 function belegEinsetzen(start,original,neu,ruecknahme,vergleich=null){
  if(!dialog.open||!area.value.startsWith(original,start)||neu===original)return
  schliesseTipp()
  area.setRangeText(neu,start,start+original.length,'select')
  wechsel={start,neu,original,ruecknahme}
  vorher=area.value
  area.dispatchEvent(new Event('input',{bubbles:true}))
  area.focus({preventScroll:true})
  area.scrollIntoView({block:'nearest'})
  if(!vergleich)rueckmeldung.textContent=ruecknahme?'Ursprünglicher Beleg wiederhergestellt.':'Zitatübernahme wiederhergestellt.'
  clearTimeout(timer)
  box.open=true
  pruefen(vergleich)
 }
 zurueck.onclick=()=>{
  if(!gueltig(wechsel))return
  const {start,neu,original,ruecknahme}=wechsel
  belegEinsetzen(start,neu,original,!ruecknahme)
 }
 const box=add(block,'details','','feedback')
 add(box,'summary','Sofortfeedback')
 const body=add(box,'div')
 body.setAttribute('aria-live','polite')
 add(box,'p','Automatische Einschätzung. Prüfen Sie die Hinweise am Text. Tippen Sie auf eine Markierung oder drücken Sie Alt + Enter.','hint')
 function sammeln(){
  if(sammlung.erfassen(area.value)===false)speicher.textContent='Der Zitatverlauf bleibt nur bis zum Schliessen des Fensters erhalten.'
 }
 sammeln()
 let revision=0,geprueft=-1,timer
 function fundstelle(q,ziel,wort='',clip=null){
  const rueck=ruecksprung(ziel)
  schliesseTipp()
  player.pause()
  aufraeumen()
  const p=abschnitte.find(p=>p.previousElementSibling.textContent===q.name)
  if(!p)return
  const pos=wort?q.text.indexOf(wort):-1
  if(pos>=0){
   p.textContent=q.text.slice(0,pos)
   add(p,'mark',wort)
   p.append(q.text.slice(pos+wort.length))
  }else p.classList.add('ortsfund')
  dialog.classList.add('ortslesemodus')
  const kopf=dialog.firstElementChild
  kopf.insertBefore(sprung,kopf.lastElementChild)
  sprung.textContent=ziel?'↩ Zur Aussage zurück':'↩ Zur Antwort zurück'
  sprung.onclick=rueck
  abspielen(clip||filmstelle(q),!!clip)
  sprung.focus({preventScroll:true})
  const ausrichten=()=>{
   if(dialog.open&&sprung.onclick===rueck){
    const text=p.querySelector('mark')||p
    text.scrollIntoView({block:'center',behavior:'instant'})
   }
  }
  ausrichten()
  requestAnimationFrame(ausrichten)
 }
 function hilfen(parent,i,ziel,beleg=null){
  const rubrik=ortshinweise[id][i][0]
  const q=beleg?.quelle?.id===id?beleg.quelle:quellen.find(q=>q.id===id&&q.name.startsWith(rubrik))
  const wort=beleg?.quelle===q?beleg.wort:''
  add(parent,'button','Zum Text · '+q.name,'ortstextlink').onclick=()=>fundstelle(q,ziel,wort)
  const clip=filmstelle(q),bild=filmstelle(q,true)
  for(const ausschnitt of clip.url===bild.url?[clip]:[clip,bild]){
   const taste=add(parent,'button','▶ '+ausschnitt.titel,'ortsfilmlink')
   taste.onclick=()=>fundstelle(q,ziel,wort,ausschnitt)
  }
 }
 async function pruefen(tausch=null){
  if(!dialog.open||revision===geprueft)return
  const nr=geprueft=revision
  sammeln()
  const belege=bildbelege(area.value)
  const teile=bildaussagen(area.value,belege)
  function ersatzwahl(parent,befund,ersetzen){
   const {thema}=befund
   const auswahl=quellen.filter(q=>q.id===id)
   const details=add(parent,'details','','popupZitat')
   add(details,'summary','Zitat mit Quelle ersetzen')
   const abschnitt=add(details,'select')
   abschnitt.setAttribute('aria-label','Abschnitt der Ortsinfo')
   const rubrik=ortshinweise[id][thema][0]
   for(const q of auswahl){
    const passt=q.name.startsWith(rubrik)
    const option=add(abschnitt,'option',q.name+(passt?' · Vorschlag':''))
    option.selected=passt
   }
   add(details,'p','Übernehmen Sie den ganzen Absatz oder markieren Sie darin einen kürzeren Beleg.')
   const original=add(details,'textarea')
   original.readOnly=true
   original.rows=5
   original.setAttribute('aria-label','Originaltext zum Markieren')
   const quelle=add(details,'div')
   const uebernehmen=add(details,'button')
   function auszug(){
    const {value,selectionStart:a,selectionEnd:b}=original
    return a===b?value:value.slice(a,b).trim()
   }
   function aktualisieren(){
    uebernehmen.textContent=original.selectionStart===original.selectionEnd?'Zitat durch Absatz ersetzen':'Zitat durch Auswahl ersetzen'
    uebernehmen.disabled=!/[\p{L}\d]/u.test(auszug())
   }
   function wechseln(){
    const q=auswahl[abschnitt.selectedIndex]
    original.value=q.text
    original.setSelectionRange(0,0)
    original.scrollTop=0
    quelle.textContent=q.angabe
    aktualisieren()
   }
   abschnitt.onchange=wechseln
   for(const event of ['select','selectionchange','pointerup','keyup'])original.addEventListener(event,aktualisieren)
   wechseln()
   uebernehmen.onclick=()=>ersetzen(auszug(),quelle.textContent)
  }
  function anzeigen(urteile){
   letzteUrteile=urteile
   if(tausch&&!tausch.befund)tausch.befund=bildnachweis(id,tausch.z,tausch.teile,urteile,quellen)
   const befund={ohneFilm:true,zitate:[],stellen:[]}
   belege.forEach((z,i)=>{
    const jetzt=bildnachweis(id,z,teile,urteile,quellen)
    const start=z.start,ende=z.quelle?.end??z.end
    const original=area.value.slice(start,ende)
    function ersetzen(wort,angabe,ausVorschau=false){
     if(/[\p{L}\d]/u.test(wort))einsetzen(ortszitat(wort,angabe),false,ausVorschau)
    }
    function einsetzen(neu,ruecknahme=false,ausVorschau=false){
     if(nr!==revision)return
     const alt={z,befund:jetzt,urteile,teile,original,ruecknahme,ausVorschau}
     belegEinsetzen(start,original,neu,ruecknahme,alt)
    }
    function umschalten(){
     if(wechsel?.start===start&&wechsel.neu===original)einsetzen(wechsel.original,!wechsel.ruecknahme)
    }
    const {index,thema,beleg,angabe}=jetzt
    const titel='Beleg '+(i+1)+(teile.length?' zu Aussage '+(index+1):'')
    add(body,'b',titel)
    function eintrag(name,stelle,[art,hinweis],liste){
     const text=name+' · '+kategorie[art]+' · '+hinweis
     const ziel=stelle||z
     const btn=add(body,'button',text,'satzwahl '+art)
     btn.onclick=()=>feld.select(ziel)
     if(!stelle)return
     liste.push({...stelle,art,inhalt(){
      const hinweisbox=document.createElement('div')
      const p=add(hinweisbox,'p')
      add(p,'b',titel)
      const verknuepfen=ortskontext(add,player,filmstelle,ersetzen,ruecksprung(teile[index]||ziel))
      const gewechselt=stelle===z&&tausch?.z.start===z.start
      if(gewechselt&&!tausch.ruecknahme){
       // Auch Schreibweise, Anführungszeichen und Quellenfehler exakt zurücksetzen.
       ortsvergleich(hinweisbox,add,id,tausch,z,jetzt,teile,urteile,verknuepfen,parent=>popupwechsel(parent,umschalten,verknuepfen))
      }else{
       if(gewechselt){
        const meldung=add(p,'b',z.quelle?'Ursprüngliches Zitat mit Quelle wiederhergestellt.':'Ursprüngliches Zitat wiederhergestellt.')
        meldung.setAttribute('role','status')
       }
       if(wechsel?.start===start&&wechsel.neu===original){
        popupwechsel(hinweisbox,umschalten,verknuepfen)
       }
       p.append(hinweis)
       if(!z.quelle)p.append(' '+angabe[1])
      }
      hilfen(add(hinweisbox,'p'),thema,teile[index]||ziel,ortsquelle(z,quellen))
      ortsrang(hinweisbox,add,sammlung.liste,id,z,teile,urteile,quellen,ersetzen,verknuepfen)
      ersatzwahl(hinweisbox,jetzt,ersetzen)
      return hinweisbox
     }})
    }
    eintrag('Zitat',z,beleg,befund.zitate)
    eintrag('Quelle',z.quelle,angabe,befund.stellen)
   })
   feld.draw(teile,urteile,befund)
   if(tausch){
    const mark=block.querySelector('.farbebene mark.zitat[data-start="'+tausch.z.start+'"]')
    if(mark)zeigeTipp(area,mark,0,true)
   }
  }
  if(!teile.length){body.textContent='Schreiben Sie Ihre Antwort in eigenen Worten. ';anzeigen([]);return}
  const status=t=>{if(nr===revision&&dialog.open)body.textContent=t}
  status(geladen?'Aussagen werden verglichen …':'Das Sprachmodell wird lokal geladen. Beim ersten Mal ca. 145 MB.')
  try{
   // Beim reinen Belegwechsel bleiben die eigenen Sätze gleich.
   const gleich=tausch?.urteile.length===teile.length&&teile.every((t,i)=>t.satz===tausch.teile[i].satz)
   const urteile=gleich?tausch.urteile.map(({art,thema,hinweis,abgedeckt})=>({art,thema,hinweis,abgedeckt})):[]
   for(let i=urteile.length;i<teile.length;i+=12){
    const gruppe=teile.slice(i,i+12)
    const [vs,[ziele,daten]]=await analysieren(gruppe.map(t=>t.satz.slice(0,420)),status,['orte.json?v=1','orte.bin?v=1'])
    if(nr!==revision||!dialog.open)return
    gruppe.forEach((t,j)=>urteile.push(bildurteil(id,t.satz,vs[j],ziele[id],daten)))
   }
   const erkannt=new Set(urteile.flatMap(u=>u.abgedeckt))
   body.replaceChildren()
   add(body,'b',erkannt.size===2?'Beide Aspekte erkannt':erkannt.size+' von 2 Aspekten erkannt')
   ortshinweise[id].forEach(([,frage],i)=>{
    if(!erkannt.has(i))hilfen(add(body,'p',frage),i)
   })
   urteile.forEach((u,i)=>{
    u.inhalt=()=>{
     const p=document.createElement('p')
     add(p,'b',kategorie[u.art])
     p.append(u.hinweis)
     hilfen(p,u.thema,teile[i])
     for(const z of belege){
      if(Math.max(0,teile.findLastIndex(t=>t.start<z.start))!==i)continue
      const {quelle,wort}=ortsquelle(z,quellen)
      if(quelle?.id===id)add(p,'button','Zum Beleg · '+quelle.name,'ortsbeleglink').onclick=()=>fundstelle(quelle,teile[i],wort,filmstelle(quelle))
     }
     return p
    }
    const btn=add(body,'button',(i+1)+' · '+kategorie[u.art]+' · '+u.hinweis,'satzwahl '+u.art)
    btn.onclick=()=>feld.select(teile[i])
   })
   anzeigen(urteile)
  }catch{
   if(nr!==revision||!dialog.open)return
   stoppen()
   body.textContent='Der Vergleich ist gerade nicht verfügbar. '
   add(body,'button','Erneut versuchen').onclick=()=>{geprueft=-1;pruefen()}
   ortshinweise[id].forEach(([,frage],i)=>hilfen(add(body,'p',frage),i))
   anzeigen([])
  }
 }
 box.ontoggle=()=>{if(box.open)pruefen()}
 area.oninput=event=>{
  if(dialog.classList.contains('ortslesemodus'))aufraeumen()
  letzteUrteile=[]
  revision++
  clearTimeout(timer)
  feld.clear()
  try{localStorage.setItem(key,area.value);speicher.textContent='Lokal gespeichert'}catch{speicher.textContent='Speichern nicht möglich'}
  nachfuehren()
  if(!event.isTrusted)sammeln()
  if(!area.value.trim()){box.open=false;return}
  body.textContent='Warte auf Schreibpause …'
  timer=setTimeout(()=>{box.open=true;pruefen()},850)
 }
 dialog.addEventListener('close',()=>{clearTimeout(timer);revision++;feld.clear()})
 return block
}

// Die vier Absätze der Ortsinfo sind die zitierbare Quelle. Bei einer
// Auswahl über Überschriften hinweg erhält jeder Auszug seinen eigenen Beleg.
function ortszitat(wort,quelle){
 const text=/[«»]/.test(wort)?'„'+wort+'“':'«'+wort+'»'
 return text+' '+quelle
}

function ortszitate(dialog,panel,area,id,add){
 const absaetze=[...panel.querySelectorAll(':scope > p')]
 const hilfe=add(panel,'div','Markieren Sie Text in der Ortsinfo, um ihn mit Quelle in Ihre Antwort einzufügen.','ortszitathilfe')
 panel.prepend(hilfe)
 const bar=document.createElement('div')
 bar.className='ortszitatwahl'
 bar.setAttribute('role','group')
 bar.setAttribute('aria-label','Auswahl für die Bildfrage')
 const vorschau=add(bar,'div','','ortszitatvorschau')
 vorschau.setAttribute('aria-live','polite')
 const aktionen=add(bar,'div','','ortszitattasten')
 const ok=add(aktionen,'button','Als Zitat übernehmen')
 const weg=add(aktionen,'button','Verwerfen')
 let position=area.value.length
 function merken(){position=area.selectionEnd}
 for(const event of ['input','keyup','pointerup','select','blur'])area.addEventListener(event,merken)
 area.addEventListener('selectionchange',()=>{
  if(document.activeElement===area&&getSelection().isCollapsed)merken()
 })
 let zitat=''
 function leeren(){
  zitat=''
  bar.remove()
 }
 function markieren(){
  const sel=getSelection()
  if(!dialog.open||!sel.rangeCount||sel.isCollapsed){
   if(!bar.contains(document.activeElement))leeren()
   return
  }
  const r=sel.getRangeAt(0)
  if(!absaetze.some(p=>p.contains(r.startContainer))||!absaetze.some(p=>p.contains(r.endContainer)))return leeren()
  const teile=[]
  for(const p of absaetze){
   if(!r.intersectsNode(p))continue
   const teil=r.cloneRange()
   if(!p.contains(r.startContainer))teil.setStart(p,0)
   if(!p.contains(r.endContainer))teil.setEnd(p,p.childNodes.length)
   const wort=teil.toString().trim()
   if(!/[\p{L}\d]/u.test(wort))continue
   const quelle='(Ortsinfo „'+ortsfragen[id].title+'“, '+p.previousElementSibling.textContent+')'
   teile.push(ortszitat(wort,quelle))
  }
  if(!teile.length)return leeren()
  zitat=teile.join(' ')
  vorschau.textContent=zitat
  if(!bar.isConnected)dialog.append(bar)
 }
 bar.onmousedown=e=>e.preventDefault()
 weg.onclick=()=>{leeren();getSelection().removeAllRanges()}
 ok.onclick=()=>{
  if(!zitat)return
  const pos=Math.min(position,area.value.length),links=area.value.slice(0,pos),rechts=area.value.slice(pos)
  const davor=links&&!/[\s([]$/.test(links)?' ':''
  const danach=rechts&&!/^[\s.,!?:;)\]]/.test(rechts)?' ':''
  const text=davor+zitat+danach
  leeren()
  getSelection().removeAllRanges()
  area.setRangeText(text,pos,pos,'end')
  area.dispatchEvent(new Event('input',{bubbles:true}))
  area.focus({preventScroll:true})
  area.scrollIntoView({block:'center'})
 }
 document.addEventListener('selectionchange',markieren)
 dialog.addEventListener('close',()=>{
  document.removeEventListener('selectionchange',markieren)
  leeren()
 },{once:true})
}

function bildaussagen(antwort,belege=bildbelege(antwort)){
 const zitate=belege.map(z=>({start:z.start,end:z.quelle?.end??z.end}))
 let ohne='',cursor=0
 for(const {start,end} of zitate){
  ohne+=antwort.slice(cursor,start)+' '.repeat(end-start)
  cursor=end
 }
 ohne+=antwort.slice(cursor)
 const teile=[]
 const text=ohne.replace(/\b(?:n|v)\.\s*Chr\.|\b\d+\.(?=\s*[a-zäöü])/gi,wort=>wort.replaceAll('.','·'))
 for(const m of text.matchAll(/[^\n;.!?]+[.!?]*/gu)){
  const roh=ohne.slice(m.index,m.index+m[0].length)
  const satz=roh.trim().replace(/\s+/g,' ').replace(/ +([,.!?])/g,'$1')
  if(!/\p{L}/u.test(satz))continue
  const start=m.index+roh.length-roh.trimStart().length,end=m.index+roh.trimEnd().length
  const ranges=[]
  let pos=start
  for(const z of zitate){
   if(z.start<start||z.start>=end)continue
   ranges.push([pos,z.start])
   pos=z.end
  }
  if(pos<end)ranges.push([pos,end])
  teile.push({satz,start,end,ranges})
 }
 return teile
}

function bildbelege(antwort){
 const belege=[]
 // Auch ohne Klammer oder bei falscher Quelle bleibt der Auszug fremder Text.
 const muster=/(«(?:[^«»\n]|«[^»\n]*»)+»|„[^“\n]+“|"[^"\n]+"|“[^”\n]+”)(?:[ \t]*(\([^()\n]*\)|\(Ortsinfo\s+„[^“\n]+“,\s*(?:Geschichte des Ortes|Judentum|Christentum|Islam)(?=\s|[.!?,;:]|$)))?/giu
 for(const m of antwort.matchAll(muster)){
  const start=m.index,end=start+m[1].length
  // Freie Anmerkungen in Klammern gehören zur Antwort.
  const istQuelle=m[2]&&/^\(\s*(?:(?:ortsinfo|quelle)\b|[„«"]?(?:felsendom|tempelberg|westmauer|geschichte des ortes|judentum|christentum|islam)[“»"]?\s*[,·)])/i.test(m[2])
  const quelle=istQuelle?{start:start+m[0].length-m[2].length,end:start+m[0].length,text:m[2]}:null
  belege.push({start,end,text:m[1].slice(1,-1),quelle})
 }
 return belege
}

function ortsquellen(orte){
 return Object.entries(orte).flatMap(([id,ort])=>
  Object.entries(ort).filter(([,text])=>typeof text==='string').map(([key,text])=>{
   const name=key==='geschichte'?'Geschichte des Ortes':key
   return {id,name,text,angabe:'(Ortsinfo „'+ortsfragen[id].title+'“, '+name+')'}
  }))
}

// Ein Abschnitt kann mehrere Sachverhalte nennen. Entscheidend ist, was
// im ausgewählten Ausschnitt selbst steht.
const bildargumente={
 felsendom:[
  [/m[ou]h[ae]m+[ae]d|prophet|himmel|empor|aufstieg/i,/Muhammad|Prophet/,/stieg.*Himmel auf|Himmelsreise/,'Nehmen Sie die Person und die beschriebene Bewegung vom Felsen in den Ausschnitt auf.','Der Auszug nennt die Person und beschreibt ihren Aufstieg.'],
  [/kreuzfahrer|kirche|templum|1099|christlich/i,/Kreuzfahrer/,/als Kirche/,'Zeigen Sie, wer das Gebäude wie nutzte. Ein Name allein erklärt die Nutzung noch nicht.','Der Auszug verbindet die Kreuzfahrer mit der Nutzung als Kirche.']
 ],
 tempelberg:[
  [/tempel(?!berg)|zerstör|früher|einst|\b70\b/i,/Zweiten Tempel/,/zerstörten|der hier stand/,'Erweitern Sie die Auswahl um die Bezeichnung des Tempels und die Angabe zu seinem Standort oder seiner Zerstörung.','Der Auszug benennt das frühere Heiligtum und ordnet es historisch oder räumlich ein.'],
  [/felsendom|felskuppel|a[qk][sz]a|bauwerk|moschee/i,/Felsendom/,/Al-Aqsa-Moschee/,'Markieren Sie die Aufzählung mit beiden Bauwerken. Der Name des Geländes allein reicht nicht.','Der Auszug nennt beide Bauwerke getrennt.']
 ],
 westmauer:[
  [/stütz|trägt|hält|sichert|plattform|terrasse|plateau|einfassung/i,/stützt/,/Plattform/,'Markieren Sie das Verb zur baulichen Funktion und den Teil des Geländes, auf den es sich bezieht.','Der Auszug erklärt, was die Mauer stützt.'],
  [/beten|gebet|gedenk|erinner|nähe|nahe|heiligtum/i,/Tempel/,/Nähe.*Gebetsort|gedenken/,'Zeigen Sie im Zitat, warum Menschen hier beten oder woran sie hier denken.','Der Auszug verknüpft den Ort mit der Erinnerung an den Tempel oder seiner Nähe.']
 ]
}

function ortsquelle(z,quellen){
 const norm=t=>t.trim().replace(/\s+/g,' ')
 const ref=t=>norm(t).replace(/[„“”"«»]/g,'').replace(/\s*,\s*/g,', ').toLowerCase()
 const wort=norm(z.text)
 const fund=quellen.filter(q=>wort&&norm(q.text).includes(wort))
 const genannt=quellen.find(q=>z.quelle&&ref(q.angabe)===ref(z.quelle.text))
 const quelle=fund.includes(genannt)?genannt:fund.length===1?fund[0]:null
 return {wort,fund,genannt,quelle}
}

function bildnachweis(id,z,teile,urteile,quellen){
 const {wort,fund,genannt,quelle}=ortsquelle(z,quellen)
 const index=Math.max(0,teile.findLastIndex(t=>t.start<z.start))
 const satz=teile[index]?.satz||'',u=urteile[index]
 const regeln=bildargumente[id]
 const erkannt=regeln.flatMap(([test],i)=>test.test(satz)?[i]:[])
 const themen=erkannt.length?erkannt:u?.abgedeckt||[]
 const thema=themen.find(i=>ortshinweise[id][i][0]===quelle?.name.split(' ')[0])??themen[0]??u?.thema??0
 const [,a,b,tipp,grund]=regeln[thema]
 const zahlen=satz.match(/\b\d{2,4}\b/g)||[]
 let beleg,angabe
 if(!fund.length)beleg=['falsch','Dieser Wortlaut steht so in keiner Ortsinfo. Markieren Sie den Originaltext erneut und übernehmen Sie ihn unverändert.']
 else if(!satz)beleg=['offen','Ergänzen Sie vor dem Zitat eine eigene Aussage, damit der Bezug geprüft werden kann.']
 else if(!quelle)beleg=['offen','Mehrere Abschnitte enthalten diese Wörter. Wählen Sie einen längeren, eindeutigen Satzteil.']
 else if(!themen.length||satz.endsWith('?'))beleg=['offen','Formulieren Sie direkt vor dem Beleg einen klaren Aussagesatz zu einem Teil der Frage.']
 else if(quelle.id!==id||!quelle.name.startsWith(ortshinweise[id][thema][0]))
  beleg=['falsch','Der Auszug stammt aus «'+ortsfragen[quelle.id].title+' · '+quelle.name+'». Für diese Aussage fehlt der Bezug. '+tipp]
 else if(u?.art==='falsch')beleg=['falsch','Der Auszug bestätigt Ihre Aussage so nicht. '+ortshinweise[id][thema][1]]
 else if(/\b(?:nie|nicht|kein\w*)\b/i.test(satz))beleg=['offen','Prüfen Sie die Verneinung. Sagt der Auszug wirklich, dass etwas nicht zutrifft? '+tipp]
 else if(zahlen.some(jahr=>!quelle.text.includes(jahr)))beleg=['falsch','Die Jahresangabe Ihrer Aussage steht so nicht im Abschnitt. Vergleichen Sie die Datierung mit dem Original.']
 else if(id==='westmauer'&&thema===1&&/nähe|nahe|unweit/i.test(satz)&&!/Nähe/.test(wort))beleg=['teil','Das Gedenken allein belegt die räumliche Nähe nicht. Markieren Sie auch die Stelle zum Abstand zwischen Mauer und Tempel.']
 else if(id==='westmauer'&&thema===1&&/gedenk|erinner/i.test(satz)&&!/gedenken/.test(wort))beleg=['teil','Für Ihre Aussage zur Erinnerung fehlt die Stelle, die den Anlass des Gedenkens nennt.']
 else if(id==='tempelberg'&&thema===0&&/zerstör/i.test(satz)&&!/zerstörten/.test(wort))beleg=['teil','Der Standort allein belegt die Zerstörung nicht. Beziehen Sie die Handlung der römischen Truppen ein.']
 else if(id==='felsendom'&&thema===0&&/fels/i.test(satz)&&!/Felsen/.test(wort))beleg=['teil','Nehmen Sie den Ausgangspunkt der Himmelsreise in die Markierung auf.']
 else if(!a.test(wort)||!b.test(wort)||id==='felsendom'&&thema===0&&/m[ou]h[ae]m+[ae]d/i.test(satz)&&!/Muhammad/.test(wort))beleg=['teil',tipp]
 else if(themen.length>1)beleg=['teil',grund+' Trennen Sie die beiden Aspekte und belegen Sie jeden für sich.']
 else if(zahlen.some(jahr=>!wort.includes(jahr)))beleg=['teil','Nehmen Sie auch die Jahreszahl aus dem Original in die Markierung auf.']
 else if(!u?.abgedeckt.includes(thema))beleg=['offen','Die Passage ist thematisch relevant. Prüfen Sie noch, ob Ihre Formulierung dieselbe Beziehung ausdrückt. '+tipp]
 else beleg=['richtig',grund]
 if(!quelle&&!z.quelle)angabe=['teil','Die Quellenangabe fehlt. Markieren Sie die Stelle in der Ortsinfo und übernehmen Sie sie mit Ort und Abschnitt.']
 else if(!quelle&&!genannt)angabe=['falsch','Diese Quellenangabe passt zu keiner Ortsinfo. Übernehmen Sie Ort und Abschnitt aus der Vorschau.']
 else if(!quelle)angabe=['offen',fund.length?'Für diesen kurzen Ausschnitt ist die Fundstelle nicht eindeutig.':'Ohne übereinstimmenden Wortlaut lässt sich die Fundstelle nicht bestätigen. Übernehmen Sie Text und Quelle zusammen.']
 else if(!z.quelle)angabe=['teil','Ergänzen Sie direkt hinter dem Zitat '+quelle.angabe+'.']
 else if(genannt!==quelle)angabe=['falsch','Korrigieren Sie die Fundstelle zu '+quelle.angabe+'.']
 else angabe=['richtig','Ort und Abschnitt stimmen mit der Fundstelle überein.']
 return {index,thema,beleg,angabe,quelle,genannt}
}

function ortsvergleich(parent,add,id,alt,z,jetzt,teile,urteile,verknuepfen,wechselAnzeigen){
 const {index,thema,beleg,angabe}=jetzt
 const [vorher]=alt.befund.beleg
 const [art,tipp]=beleg
 const satz=teile[index]?.satz
 const gleich=alt.z.text.trim()===z.text.trim()
 const korrigiert=alt.befund.angabe[0]!=='richtig'&&angabe[0]==='richtig'
 const unsicher=art==='offen'||vorher==='offen'
 const rang={richtig:2,teil:1,falsch:0}
 const diff=rang[art]-rang[vorher]
 const rubrik=ortshinweise[id][thema][0]
 const block=add(parent,'section','','ortsvergleich')
 // Beide Zitate werden auf dieselbe Aussage bezogen, auch wenn die
 // Auswahl aus der Vorschau einer älteren Fassung stammt.
 const vorherKontext=vorher==='richtig'?ortsbezug(id,alt.befund.thema,alt.z.text):''
 const jetztKontext=art==='richtig'?ortsbezug(id,thema,z.text):''
 function merkmale(original,daten){
  const q=daten.quelle
  if(!q||q.id!==id||!q.name.startsWith(rubrik))return []
  return original.text.match(ortsformulierungen[id][q.name])||[]
 }
 const bisher=merkmale(alt.z,alt.befund),aktuell=merkmale(z,jetzt)
 const hinzu=aktuell.filter(w=>!alt.z.text.includes(w))
 const weg=bisher.filter(w=>!z.text.includes(w))
 const beideRichtig=art==='richtig'&&vorher==='richtig'
 const genauer=beideRichtig&&!!jetztKontext&&!vorherKontext
 const wenigerGenau=beideRichtig&&!!vorherKontext&&!jetztKontext
 let titel='Beide Belege brauchen noch Arbeit'
 if(gleich) titel=korrigiert?'Quellenangabe korrigiert':'Wortlaut unverändert'
 else if(genauer)titel='Das neue Zitat belegt Ihre Aussage genauer'
 else if(wenigerGenau)titel='Der frühere Beleg war genauer'
 else if(beideRichtig)titel='Beide Zitate stützen die Aussage'
 else if(unsicher)titel='Bezug zur Aussage prüfen'
 else if(diff>0)titel=art==='richtig'?'Das neue Zitat passt besser':'Der neue Beleg ist ein erster Schritt'
 else if(diff<0)titel='Das frühere Zitat passte besser'
 const feedback=add(block,'div','','ortsvergleichstipp')
 feedback.setAttribute('role','status')
 add(feedback,'strong',titel)
 if(satz)add(feedback,'p','Ihre Aussage „'+satz+'“')
 function unterschied(label,woerter,art){
  if(!woerter.length)return
  const p=add(feedback,'p')
  add(p,'b',label)
  for(const wort of new Set(woerter)){
   add(p,'mark',wort,'ortston '+art)
  }
 }
 if(!gleich&&!unsicher){
  if(art==='richtig'||art==='teil')unterschied('Neu im Beleg',hinzu,art==='richtig'?'direkt':'teil')
  if((vorher==='richtig'&&art!=='richtig')||wenigerGenau)unterschied('Jetzt fehlt',weg,'fehlt')
 }
 const grund=add(feedback,'p')
 if(gleich){
  grund.append('Der Wortlaut ist gleich geblieben. ')
 }else if(vorher==='falsch'&&alt.befund.quelle&&alt.befund.quelle!==jetzt.quelle){
  grund.append('Der frühere Auszug aus «'+alt.befund.quelle.name+'» belegt diese Aussage nicht. ')
 }else if(vorher==='falsch'&&!alt.befund.quelle){
  grund.append('Der bisherige Wortlaut liess sich nicht eindeutig zuordnen. ')
 }else if(vorher==='teil'&&art==='richtig'){
  grund.append('Der bisherige Ausschnitt belegte nur einen Teil Ihrer Aussage. ')
 }
 if(genauer)grund.append(jetztKontext)
 else if(wenigerGenau)grund.append('Im früheren Beleg war der Zusammenhang deutlicher. '+vorherKontext)
 else if(art==='richtig')grund.append(ortsgrund(id,thema,z,satz))
 else if(vorher==='richtig')grund.append('Im früheren Beleg war der Zusammenhang erkennbar. '+ortsgrund(id,alt.befund.thema,alt.z,satz))
 else if(art==='teil')grund.append('Der Abschnitt «'+rubrik+'» passt zum Thema, aber der Ausschnitt reicht noch nicht aus.')
 else if(art==='falsch')grund.append('Das neue Zitat stützt die Aussage so nicht.')
 else grund.append('Die Belegwirkung lässt sich noch nicht sicher beurteilen.')
 if(korrigiert)add(feedback,'p','Ort und Abschnitt sind jetzt korrekt angegeben.')
 else if(angabe[0]!=='richtig')add(feedback,'p',angabe[1])
 const weiter=add(feedback,'p','','ortsweiter')
 const fehlt=ortshinweise[id].findIndex((_,i)=>!urteile.some(u=>u.abgedeckt.includes(i)))
 if(art!=='richtig'){
  add(weiter,'b','Nächster Schritt')
  weiter.append(tipp)
 }else if(wenigerGenau){
  add(weiter,'b','Nächster Schritt')
  weiter.append('Nehmen Sie die fehlende Formulierung wieder auf oder stellen Sie den früheren Beleg wieder her.')
 }else if(fehlt>=0){
  add(weiter,'b','Noch offen · '+ortshinweise[id][fehlt][0])
  weiter.append(ortshinweise[id][fehlt][1])
 }else{
  add(weiter,'b','Zum Abschluss')
  const praeziser={
   felsendom:['Benennen Sie die Überlieferung, auf die sich die Aussage stützt.','Nehmen Sie den Namen des Gebäudes in das Zitat auf.'],
   tempelberg:['Beziehen Sie die Jahreszahl in den Beleg ein.','Nehmen Sie die Formulierung auf, die beide Gebäude ausdrücklich unterscheidet.'],
   westmauer:['Nehmen Sie den Namen der Mauer in den Ausschnitt auf.','Zeigen Sie auch, wie der Text die Mauer mit dem Gebet verbindet.']
  }
  weiter.append(jetztKontext?'Beide Aspekte sind erkennbar. Prüfen Sie, ob Sie den Beleg kürzen können, ohne den Zusammenhang zu verlieren.':'Der Bezug wird noch klarer, wenn das Zitat für sich verständlich ist. '+praeziser[id][thema])
 }
 if(!alt.ausVorschau)wechselAnzeigen(block)
 const auswahl=add(block,'details','','ortsbelege')
 if(alt.ausVorschau){
  auswahl.classList.add('ortsdirekt')
  auswahl.open=true
 }
 add(auswahl,'summary','Beide Zitate im Text und Film vergleichen')
 add(auswahl,'p',alt.ausVorschau
  ?'Die Markierungen zeigen beide Zitate im Original. Wählen Sie eine Filmstelle, um den jeweiligen Ort zu sehen.'
  :'Öffnen Sie einen Absatz und markieren Sie darin einen neuen Beleg. Die Auswahl ersetzt das Zitat unter «Jetzt».')
 const spalten=add(auswahl,'div','','ortsspalten')
 auswahl.ontoggle=()=>{
  if(auswahl.open){
   if(!alt.ausVorschau)auswahl.scrollIntoView({block:'nearest'})
  }
  else{
   auswahl.querySelector('video')?.pause()
   auswahl.querySelector('.ortskino')?.remove()
  }
 }
 for(const [name,text,beleg,daten] of [['Bisher',alt.original,alt.z,alt.befund],['Jetzt',ortszitat(z.text,z.quelle.text),z,jetzt]]){
  const karte=add(spalten,'article')
  add(karte,'b',name==='Jetzt'&&alt.ausVorschau?'Jetzt · aus der Vorschau':name)
  if(daten.quelle&&daten.quelle!==daten.genannt){
   add(karte,'p','Die Quellenangabe fehlt oder weicht ab. Angezeigt wird die gefundene Textstelle.','ortswarnung')
  }else if(!daten.quelle&&daten.genannt){
   add(karte,'p','Der Wortlaut ist hier nicht nachweisbar. Prüfen Sie den angegebenen Abschnitt.','ortswarnung')
  }
  verknuepfen(karte,name,text,beleg,daten,auswahl)
 }
 if(alt.ausVorschau)wechselAnzeigen(block)
}

// Das Vergleichspaar und alle Einträge im Verlauf teilen sich einen Player.
function ortskontext(add,player,filmstelle,ersetzen,zurAussage,signal=aktiverTipp.events.signal){
 const kino=document.createElement('div')
 kino.className='ortskino'
 signal.addEventListener('abort',stoppen,{once:true})
 player.addEventListener('play',stoppen,{signal})
 let abbauen
 function stoppen(){
  abbauen?.()
  kino.querySelector('video')?.pause()
  kino.replaceChildren()
  kino.remove()
 }
 function abspielen(ziel,name,clip,original){
  stoppen()
  player.closest('dialog').querySelectorAll('video').forEach(v=>v.pause())
  ziel.append(kino)
  const {titel,url,start,ende}=clip
  const zeile=add(kino,'div',name+' · '+titel)
  if(ziel.classList.contains('ortsdirekt')){
   const links=[...ziel.querySelectorAll('.ortsspalten article')].map(karte=>karte.querySelector('.ortsclip')).filter(Boolean)
   if(links.length===2&&links.every(link=>link.dataset.film===url)){
    add(kino,'p','Beide Belege beziehen sich auf dieselbe Filmstelle.','hint')
   }
   const navigation=add(kino,'div','','ortsfilmwahl')
   for(const sprung of links){
    const karte=sprung.closest('article')
    const label=karte.querySelector('b').textContent.split(' · ')[0]
    const taste=add(navigation,'button','▶ '+label)
    taste.setAttribute('aria-pressed',String(name.startsWith(label+' · ')))
    taste.title=sprung.textContent
    taste.onclick=()=>sprung.click()
   }
  }
  const auszug=original.cloneNode(true)
  auszug.className='ortsFilmtext'
  auszug.removeAttribute('tabindex')
  kino.append(auszug)
  const video=add(kino,'video')
  video.controls=true
  video.playsInline=true
  video.setAttribute('aria-label',zeile.textContent)
  const status=add(kino,'p','Film wird geladen …')
  status.setAttribute('role','status')
  const link=add(kino,'a','Film direkt öffnen ↗')
  link.href=url
  link.target='_blank'
  link.rel='noopener'
  link.onclick=()=>video.pause()
  const back=add(kino,'button','↩ Zur Aussage zurück','zurAussage')
  back.onclick=()=>{stoppen();zurAussage()}
  const stopp=sequenzStopp(video,clip,status,back)
  const beenden=geschichtsfilm(video,url,status)
  abbauen=()=>{stopp();beenden()}
  kino.scrollIntoView({block:'nearest'})
 }
 return function(karte,name,text,beleg,daten,auswahl=null,preview=null){
  const fundstelle=daten.quelle||daten.genannt||preview?.abschnitte[0]
  let quelle=fundstelle
  if(!quelle){
   add(karte,'p',text)
   add(karte,'p','Die Fundstelle ist nicht eindeutig. Prüfen Sie Wortlaut und Quelle.')
   return
  }
  const suche=preview&&!daten.quelle&&!daten.genannt
  if(suche)add(karte,'blockquote',text)
  const taste=suche?add(karte,'button','Neuen Beleg in der Ortsinfo suchen','ortssuche')
   :add(auswahl?karte:add(karte,'blockquote'),'button',text,'ortswort')
  taste.setAttribute('aria-expanded','false')
  const kontext=add(karte,'div','','ortsabsatz')
  kontext.hidden=true
  const titel=add(kontext,'b')
  let wahl
  if(preview){
   add(kontext,'p','Markieren Sie hier oder in einem anderen Abschnitt einen neuen Beleg. Er ersetzt das Zitat in Ihrer Antwort.')
   wahl=add(kontext,'select')
   wahl.setAttribute('aria-label','Abschnitt der Ortsinfo auswählen')
   for(const q of preview.abschnitte){
    add(wahl,'option',q.name+(q===daten.quelle?' · Fundstelle':'')).selected=q===fundstelle
   }
   wahl.onchange=()=>{
    leeren()
    if(karte.contains(kino))stoppen()
    quelle=preview.abschnitte[wahl.selectedIndex]
    anzeigen()
   }
  }
  const absatz=add(kontext,'p')
  const wort=(beleg?.text||'').trim().replace(/\s+/g,' ')
  function anzeigen(){
   titel.textContent=ortsfragen[quelle.id].title+' · '+quelle.name
   const pos=quelle.text.indexOf(wort)
   if(quelle===daten.quelle&&pos>=0){
    absatz.textContent=quelle.text.slice(0,pos)
    add(absatz,'mark',wort)
    absatz.append(quelle.text.slice(pos+wort.length))
   }else absatz.textContent=quelle.text
   filme()
  }
  absatz.className='ortsoriginal'
  // Beim Ziehen darf der Fokus nicht auf den äusseren Filmdialog wechseln.
  absatz.tabIndex=0
  const zurueck=add(kontext,'button','↩ Zur Aussage zurück','zurAussage')
  zurueck.onclick=()=>{stoppen();zurAussage()}
  const vorschau=add(kontext,'div','','ortsauswahl')
  const zitat=add(vorschau,'p')
  zitat.setAttribute('aria-live','polite')
  const ok=add(vorschau,'button','Auswahl mit Quelle übernehmen')
  let markiert=''
  function leeren(){
   markiert=''
   vorschau.hidden=true
  }
  function lesen(){
   const sel=getSelection()
   if((auswahl&&!auswahl.open)||kontext.hidden)return leeren()
   if(!sel.rangeCount||sel.isCollapsed){
    if(document.activeElement!==ok)leeren()
    return
   }
   const r=sel.getRangeAt(0)
   if(!absatz.contains(r.startContainer)||!absatz.contains(r.endContainer))return leeren()
   const teil=r.toString().trim()
   if(!/[\p{L}\d]/u.test(teil)||!quelle.text.includes(teil))return leeren()
   markiert=teil
   zitat.textContent=ortszitat(teil,quelle.angabe)
   ok.disabled=preview?.aktuell===zitat.textContent
   ok.textContent=ok.disabled?'Bereits in der Antwort':'Auswahl mit Quelle übernehmen'
   vorschau.hidden=false
  }

  ok.onmousedown=e=>e.preventDefault()
  ok.onclick=()=>{
   if(!markiert||(auswahl&&!auswahl.open)||kontext.hidden)return
   const teil=markiert
   getSelection().removeAllRanges()
   ersetzen(teil,quelle.angabe,!!preview)
  }
  auswahl?.addEventListener('toggle',leeren)
  function zeigen(offen){
   leeren()
   if(offen&&kontext.hidden)document.addEventListener('selectionchange',lesen,{signal})
   if(!offen){
    document.removeEventListener('selectionchange',lesen)
    if(karte.contains(kino))stoppen()
    if(wahl&&quelle!==fundstelle){
     quelle=fundstelle
     wahl.selectedIndex=preview.abschnitte.indexOf(quelle)
     anzeigen()
    }
   }
   kontext.hidden=!offen
   if(suche){
    taste.textContent=offen?'Ortsinfo schliessen':'Neuen Beleg in der Ortsinfo suchen'
    filme()
   }
   taste.setAttribute('aria-expanded',String(offen))
   taste.title=offen?'Absatz ausblenden':'Im Originalabsatz lesen'
  }
  zeigen(!!auswahl?.classList.contains('ortsdirekt'))
  taste.onclick=()=>{
   zeigen(kontext.hidden)
   if(!kontext.hidden)(absatz.querySelector('mark')||absatz).scrollIntoView({block:'center'})
  }
  function filme(){
   karte.querySelectorAll(':scope > .ortsclip').forEach(el=>el.remove())
   if(suche&&kontext.hidden)return
   const clip=filmstelle(quelle)
   const bild=filmstelle(quelle,true)
   const ziele=clip.url===bild.url?[clip]:[clip,bild]
   for(const ziel of ziele){
    const film=add(karte,'button','▶ '+ziel.titel,'ortsclip')
    film.dataset.film=ziel.url
    film.onclick=()=>{
     zeigen(true)
     const beschriftung=auswahl?name+' · '+titel.textContent:preview?titel.textContent:name
     abspielen(auswahl||karte,beschriftung,ziel,absatz)
    }
   }
  }
  anzeigen()
 }
}

function ortsgrund(id,thema,z,satz){
  const gruende={
   felsendom:[
    'Die Formulierung «stieg … in den Himmel auf» verbindet den Propheten mit dem Ereignis, das Sie beschreiben.',
    '«Kreuzfahrer» nennt die handelnde Gruppe. «als Kirche» erklärt, wie sie den Felsendom nutzte.'
   ],
   tempelberg:[
    z.text.includes('zerstörten')?'«Zweiten Tempel» benennt das Heiligtum. Das Verb «zerstörten» erklärt, weshalb es dort heute nicht mehr steht.':'Die Wendung «der hier stand» verortet den Zweiten Tempel auf dem beschriebenen Gelände.',
    'Die Aufzählung nennt den Felsendom und die Al-Aqsa-Moschee getrennt. Dadurch lassen sich beide Bauwerke in Ihrer Aussage überprüfen.'
   ],
   westmauer:[
    'Das Verb «stützt» erklärt die Funktion der Mauer. «Plattform» benennt genau, was sie trägt.',
    z.text.includes('gedenken')&&(!z.text.includes('Nähe')||/gedenk|erinner/i.test(satz))?'Das Verb «gedenken» erklärt, weshalb Menschen an diesem Ort an den zerstörten Tempel erinnern.':'Die Verbindung von «Nähe» und «Gebetsort» erklärt, weshalb gerade dieser Ort für Betende wichtig ist.'
   ]
  }
  return gruende[id][thema]
}

// Pro Bildfrage nur nachprüfbare Auszüge speichern. Ihre Belegwirkung
// hängt von der jeweils angeklickten Aussage ab und wird neu bestimmt.
function ortssammlung(key,quellen){
 const speicher=key+'-zitate'
 const liste=new Map()
 function merken(wort,angabe){
  const q=quellen.find(q=>q.angabe===angabe)
  if(!q||typeof wort!=='string'||!/\p{L}|\d/u.test(wort)||!q.text.includes(wort))return
  const text=ortszitat(wort,angabe)
  liste.set(text,{wort,angabe,text})
 }
 try{
  for(const [wort,angabe] of JSON.parse(localStorage.getItem(speicher)||'[]'))merken(wort,angabe)
 }catch{}
 function erfassen(antwort){
  const anzahl=liste.size
  for(const z of bildbelege(antwort)){
   const wort=z.text.trim().replace(/\s+/g,' ')
   const q=ortsquelle(z,quellen).quelle
   if(q)merken(wort,q.angabe)
  }
  if(liste.size===anzahl)return
  try{localStorage.setItem(speicher,JSON.stringify([...liste.values()].map(e=>[e.wort,e.angabe])))}
  catch{return false}
 }
 return {liste,erfassen}
}

// Unter passenden Belegen unterscheiden, ob der Bezug auch ohne
// die davorstehende Aussage im Zitat selbst erkennbar ist.
function ortsbezug(id,thema,wort){
 const kriterien={
  felsendom:[
   [/islamischer Überlieferung/,'Die Wendung «islamischer Überlieferung» macht deutlich, aus welcher Tradition die Erzählung stammt.'],
   [/Felsendom/,'Das Gebäude wird ausdrücklich als Felsendom bezeichnet.']
  ],
  tempelberg:[
   [/70 n\. Chr\./,'Die Zeitangabe ordnet die Zerstörung des Tempels genau ein.'],
   [/zwei verschiedene Bauwerke/,'«Zwei verschiedene Bauwerke» schliesst eine Verwechslung der beiden Namen aus.']
  ],
  westmauer:[
   [/Westmauer/,'Mit «Westmauer» nennt der Beleg auch das Bauwerk, das die Plattform stützt.'],
   [/Mauer.*Gebetsort/,'«Mauer» und «Gebetsort» verbinden den konkreten Ort mit seiner religiösen Bedeutung.']
  ]
 }
 const [test,grund]=kriterien[id][thema]
 return test.test(wort)?grund:''
}

// Die Formulierungen gehören zum tatsächlichen Quellabschnitt. Ob sie
// die aktuelle Aussage tragen, entscheidet derselbe Befund wie im Vergleich.
const ortsformulierungen={
 felsendom:{
  'Geschichte des Ortes':/goldenen Kuppel|freiliegender Fels|Kalif Abd al-Malik|islamisches Heiligtum|691\/692/g,
  Judentum:/Tempelberg|jüdische Tempel|religiöse Bedeutung|vor den Kuppelbau/g,
  Christentum:/Eroberung Jerusalems|1099|nutzten|Kreuzfahrer|Felsendom|als Kirche|Kirche|Templum Domini|Tempel des Herrn/g,
  Islam:/islamischer Überlieferung|stieg|Prophet Muhammad|Muhammad|Prophet|von diesem Felsen aus|Felsen|in den Himmel auf|Himmel/g
 },
 tempelberg:{
  'Geschichte des Ortes':/70 n\. Chr\.|zerstörten|römische Truppen|Zweiten Tempel|der hier stand/g,
  Judentum:/Zentrum des jüdischen Gottesdienstes|Gebet an der Westmauer|verlorene Heiligtum/g,
  Christentum:/Lukasevangelium|Jesus|Tempelgelände|lehrte|Händler vertrieb|Ort des Gebets/g,
  Islam:/zwei verschiedene Bauwerke|Felsendom|Al-Aqsa-Moschee/g
 },
 westmauer:{
  'Geschichte des Ortes':/Westmauer|stützt|Plattform|Tempelbergs/g,
  Judentum:/Nähe zum einstigen Tempel|Nähe|Mauer|wichtigen Gebetsort|Gebetsort|zerstörten Tempels|gedenken/g,
  Christentum:/Tempelbezirk|oberhalb der Mauer|lehrte Jesus|Lukasevangelium|jüdische Welt/g,
  Islam:/Al-Buraq-Mauer|islamischer Überlieferung|Muhammad|Himmelsreise|Reittier Buraq/g
 }
}

function ortsfarben(paar,info,add){
 const bedeutung={
  direkt:'Stützt die Aussage',
  gemeinsam:'In beiden belegt',
  teil:'Teilbeleg',
  fehlt:'Belegt diese Aussage nicht',
  offen:'Bezug prüfen'
 }
 const arten=new Set()
 for(const f of paar){
  const e=f.e,andere=paar.find(p=>p!==f).e
  const {id,name}=e.daten.quelle
  const taste=f.karte.querySelector('.ortswort')
  let muster=ortsformulierungen[id][name]
  // Innerhalb desselben Absatzes kann die Aussage nur eine der
  // beiden Begründungen für den Gebetsort betreffen.
  if(id==='westmauer'&&name==='Judentum'&&e.art==='richtig'){
   const naehe=/nähe|nahe|unweit/i.test(e.satz)
   const gedenken=/gedenk|erinner/i.test(e.satz)
   if(naehe&&!gedenken)muster=/Nähe zum einstigen Tempel|Nähe|Mauer|wichtigen Gebetsort|Gebetsort/g
   if(gedenken&&!naehe)muster=/zerstörten Tempels|gedenken/g
  }
  if(id==='felsendom'&&name==='Christentum'&&e.art==='richtig'&&!/templum|namen|nannten/i.test(e.satz)){
   muster=/Eroberung Jerusalems|1099|nutzten|Kreuzfahrer|Felsendom|als Kirche/g
  }
  let treffer=[...e.wort.matchAll(muster)]
  // Bei kurzen Ausschnitten ohne Schlüsselstelle nur das sichtbare
  // Thema hervorheben, niemals Wörter aus dem Rest des Absatzes ergänzen.
  if(!treffer.length)treffer=[...e.wort.matchAll(/Haram asch-Scharif|edle Heiligtum|grosse Plattform|Tempelberg|Altstadt|Steinquader|Einfassung|Tempelbezirks|Tempelgebäude|Tempel|Überlieferung|Bauwerke|Westmauer|Gebet|Fels|1099|70/gu)]
  if(!treffer.length)treffer=[...e.wort.matchAll(/.+/gu)]
  taste.replaceChildren()
  // Das erste Zeichen ist das öffnende Anführungszeichen. Die Quelle
  // liegt hinter dem Wortlaut und bleibt bei allen Markierungen unverändert.
  let pos=0
  for(const m of treffer){
   const start=1+m.index
   let art={richtig:'direkt',teil:'teil',falsch:'fehlt',offen:'offen'}[e.art]
   if(e.art==='richtig'&&andere.art==='richtig'&&andere.wort.includes(m[0]))art='gemeinsam'
   taste.append(e.text.slice(pos,start))
   const mark=add(taste,'mark',m[0],'ortston '+art)
   mark.title=bedeutung[art]
   arten.add(art)
   pos=start+m[0].length
  }
  taste.append(e.text.slice(pos))
 }
 const legende=add(info,'div','','ortslegende')
 for(const [art,text] of Object.entries(bedeutung)){
  if(arten.has(art))add(legende,'span',text,'ortston '+art)
 }
}

function ortsrang(parent,add,liste,id,z,teile,urteile,quellen,ersetzen,verknuepfen){
 if(!liste.size)return
 const eintraege=[...liste.values()].map(e=>{
  const kandidat={start:z.start,text:e.wort,quelle:{text:e.angabe}}
  const daten=bildnachweis(id,kandidat,teile,urteile,quellen)
  const {index,thema,beleg}=daten
  const satz=teile[index]?.satz
  const [art,hinweis]=beleg
  const grund=art==='richtig'?ortsgrund(id,thema,kandidat,satz):hinweis
  const bezug=art==='richtig'?ortsbezug(id,thema,e.wort):''
  return {...e,art,grund,satz,bezug,daten,kandidat}
 })
 const rang={richtig:3,teil:2,offen:1,falsch:0}
 const wert=e=>rang[e.art]*2+Number(!!e.bezug)
 eintraege.sort((a,b)=>wert(b)-wert(a))
 const top=eintraege[0]
 const gleich=eintraege.filter(e=>wert(e)===wert(top)).length
 const sicher=top.art==='richtig'
 const gruppe=add(parent,'section','','ortsverlauf')
 add(gruppe,'b','Bisherige Zitate zu diesem Bild ('+liste.size+')')
 if(top.satz)add(gruppe,'p','Für die Aussage „'+top.satz+'“')
 const urteil=sicher
  ?gleich===1?'Dieser Beleg passt am besten.':gleich+' Belege stützen Ihre Aussage gleich gut.'
  :top.art==='teil'?'Bisher stützt kein Beleg die ganze Aussage.':'Kein Beleg lässt sich sicher empfehlen.'
 const rangtext=add(gruppe,'p',urteil,'ortsrang')
 const status={richtig:'Passend',teil:'Teilweise passend',offen:'Bezug unklar',falsch:'Nicht passend'}
 const auswahl=add(gruppe,'div','','ortspaarwahl')
 const info=add(auswahl,'div')
 info.setAttribute('aria-live','polite')
 const reset=add(auswahl,'button','Neue Auswahl')
 const karten=add(gruppe,'div','','ortskarten')
 const felder=[]
 function vergleichen(){
  const paar=felder.filter(f=>f.haken.checked)
  const fertig=paar.length===2
  gruppe.classList.toggle('ortspaar',fertig)
  rangtext.hidden=fertig
  reset.hidden=!paar.length
  for(const f of felder){
   f.karte.hidden=fertig&&!f.haken.checked
   if(f.karte.hidden)f.karte.querySelector('video')?.pause()
   f.karte.classList.toggle('paarwahl',f.haken.checked)
   f.karte.classList.remove('paarsieger')
   f.kopf.textContent=f.titel
   const markiert=f.karte.querySelector('.ortswort mark')
   if(markiert)markiert.parentElement.textContent=f.e.text
  }
  info.replaceChildren()
  if(!fertig){
   info.textContent=paar.length?'Beleg '+paar[0].nr+' ist ausgewählt. Wählen Sie einen zweiten Beleg.':'Wählen Sie zwei Belege für den direkten Vergleich.'
   return
  }
  // Die Karten sind bereits für dieselbe Aussage nach Belegwirkung sortiert.
  const [a,b]=paar
  const unterschiedlich=wert(a.e)!==wert(b.e)
  const besser=a.e.art==='richtig'&&unterschiedlich
  const teilweise=a.e.art==='teil'&&b.e.art==='falsch'
  let titel,grund
  if(besser){
   titel='Beleg '+a.nr+' stützt Ihre Aussage besser.'
   if(b.e.art==='richtig'){
    grund='Beide enthalten die Kernaussage. Beleg '+a.nr+' macht den Zusammenhang zusätzlich deutlich. '+a.e.bezug
   }else if(b.e.daten.quelle!==a.e.daten.quelle){
    grund=a.e.grund+' Beleg '+b.nr+' aus «'+b.e.daten.quelle.name+'» zeigt diesen Zusammenhang nicht eindeutig.'
   }else{
    grund=a.e.grund+' Bei Beleg '+b.nr+' fehlt ein Teil des Nachweises. '+b.e.grund
   }
   a.karte.classList.add('paarsieger')
  }else if(a.e.art==='richtig'){
   titel='Beide Belege passen gleich gut.'
   grund=a.e.grund+(a.e.grund===b.e.grund?'':' '+b.e.grund)+' Wählen Sie die Stelle, die den Zusammenhang am knappsten zeigt.'
  }else if(teilweise){
   titel='Beleg '+a.nr+' passt eher, reicht aber noch nicht aus.'
   grund='Der Abschnitt «'+a.e.daten.quelle.name+'» greift das Thema auf. '+a.e.grund
  }else if(paar.some(f=>f.e.art==='offen')){
   titel='Kein eindeutiger Vergleich möglich.'
   grund='Prüfen Sie, welche Behauptung Sie mit den beiden Stellen belegen möchten. '+paar.find(f=>f.e.art==='offen').e.grund
  }else{
   titel='Keiner der beiden Belege stützt die Aussage vollständig.'
   grund=a.e.art==='teil'?'Beide Ausschnitte zeigen nur einen Teil des Zusammenhangs.':'Prüfen Sie die Fundstellen und Ihre Aussage anhand der beiden Hinweise.'
  }
  add(info,'b',titel)
  add(info,'p',grund)
  ortsfarben(paar,info,add)
  for(const f of paar){
   f.kopf.textContent='Beleg '+f.nr+' · '+status[f.e.art]+(f.aktiv?' · In Ihrer Antwort':'')
  }
  // Die Empfehlung bezieht sich ausschliesslich auf das ausgewählte Paar.
  let aktion
  if(besser||teilweise){
   if(a.aktiv){
    add(info,'p','Beleg '+a.nr+' steht bereits mit der richtigen Quelle an dieser Stelle.')
   }else{
    const label=(teilweise?'Teilbeleg ':'Beleg ')+a.nr+' mit Quelle übernehmen'
    aktion=add(info,'button',label,'ortspaaruebernahme')
    aktion.onclick=()=>ersetzen(a.e.wort,a.e.daten.quelle.angabe)
   }
  }
  const fokus=aktion||reset
  fokus.focus({preventScroll:true})
  gruppe.scrollIntoView({block:'start'})
 }
 reset.onclick=()=>{
  for(const f of felder)f.haken.checked=false
  vergleichen()
  felder[0].haken.focus({preventScroll:true})
  gruppe.scrollIntoView({block:'start'})
 }
 auswahl.hidden=eintraege.length<2
 for(const [i,e] of eintraege.entries()){
  const empfohlen=sicher&&wert(e)===wert(top)
  const aktiv=z.text===e.wort&&z.quelle?.text===e.angabe
  const karte=add(karten,'div','','ortsbeleg'+(empfohlen?' empfohlen':''))
  const label=empfohlen?(gleich===1?'Beste Wahl':'Gleich gut geeignet'):status[e.art]
  const titel=(i+1)+' · '+label+(aktiv?' · In Ihrer Antwort':'')
  const kopf=add(karte,'b',titel)
  if(eintraege.length>1){
   const wahl=add(karte,'label','','ortshaken')
   const haken=add(wahl,'input')
   haken.type='checkbox'
   haken.setAttribute('aria-label','Beleg '+(i+1)+' vergleichen')
   wahl.append('Vergleichen')
   haken.onchange=vergleichen
   felder.push({e,karte,kopf,titel,haken,nr:i+1,aktiv})
  }
  verknuepfen(karte,'Beleg '+(i+1)+' · '+e.daten.quelle.name,e.text,e.kandidat,e.daten)
  add(karte,'p',[e.grund,e.bezug].filter(Boolean).join(' '))
  if(!aktiv){
   const button=add(karte,'button',empfohlen&&gleich===1?'Besten Beleg übernehmen':'Diesen Beleg übernehmen')
   button.onclick=()=>ersetzen(e.wort,e.angabe)
  }
 }
 if(felder.length)vergleichen()
}
