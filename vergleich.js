// Nur die Ausgangsfassung bleibt lokal gespeichert. Bei Bedarf wird sie
// mit demselben Verfahren wie der aktuelle Entwurf erneut geprüft.
const ausgangsTexte=new Map()
function vergleichFuer(area,details){
 const id=area.id,key='nathan-ausgang-v1-'+id
 let speicherbar=true,alt,vorher,letzte,cache
 try{alt=localStorage.getItem(key)}catch{speicherbar=false}
 alt=ausgangsTexte.get(id)??alt??area.value
 const box=document.createElement('section')
 box.className='vergleich'
 box.hidden=true
 box.setAttribute('aria-label','Überarbeitung · '+tag(id))
 const summary=details.querySelector('summary')
 summary.textContent=alt&&alt!==area.value?'Sofortfeedback und Vergleich':'Sofortfeedback'
 summary.after(box)
 function sichern(text){
  alt=text
  ausgangsTexte.set(id,text)
  try{localStorage.setItem(key,text);speicherbar=true}catch{speicherbar=false}
 }
 if(alt.trim()&&!ausgangsTexte.has(id))sichern(alt)
 function merken(text,teile){
  if(!alt.trim()&&teile.some(t=>woerter(t.satz).length>=3))sichern(text)
 }
 function element(parent,typ,text,klasse){
  const e=document.createElement(typ)
  if(klasse)e.className=klasse
  e.textContent=text
  parent.append(e)
  return e
 }
 function taste(parent,text,aktion){
  const b=element(parent,'button',text)
  b.type='button'
  b.onclick=aktion
 }
 function pruefen(start){
  const mark=area.previousElementSibling.querySelector('mark[data-start="'+start+'"]')
  if(!mark)return
  area.focus({preventScroll:true})
  area.setSelectionRange(start,start)
  area.scrollTop=Math.max(0,mark.offsetTop-area.clientHeight/3)
  area.previousElementSibling.scrollTop=area.scrollTop
  area.scrollIntoView({block:'center',behavior:'instant'})
  requestAnimationFrame(()=>{if(mark.isConnected)zeigeTipp(area,mark,0,true)})
 }
 const farben={ursprung:'Später verbessert',verbessert:'Verbessert',pruefen:'Noch prüfen'}
 function erklaeren(parent,{titel,vorher,nachher,grund,links,ziel},mark,start,end){
  schliesseTipp()
  const dialog=element(parent,'dialog','','fortschritt')
  dialog.setAttribute('aria-label',titel)
  element(dialog,'h3',titel)
  element(dialog,'b','Vorher')
  element(dialog,'p',vorher,'zuvor')
  element(dialog,'b','Jetzt')
  element(dialog,'p',nachher,'danach')
  element(dialog,'b','Warum ist das besser?')
  element(dialog,'p',grund)
  const original=element(dialog,'section','','originalbezug')
  element(original,'b','Im Original nachlesen')
  for(const link of links){
   const zeile=element(original,'div','','versbezug')
   zeile.append(link)
  }
  const rueck=vergleichZurueck(area,ziel.teil||{start,end},dialog)
  tippFilmLinks(original,area,{typ:'verbesserung',mark,start,end,ziel,rueck})
  taste(dialog,'↩ Zur Aussage zurück',rueck)
  taste(dialog,'Schliessen',()=>dialog.close())
  dialog.onclose=()=>dialog.remove()
  dialog.showModal()
 }
 function wortlaut(parent,inhalt,farbenMap,erklaerungen){
  const feld=element(parent,'div','','wortlaut')
  const bereiche=[]
  for(const [stelle,farbe] of farbenMap){
   for(const [start,end] of stelle.ranges??[[stelle.start,stelle.end]])bereiche.push({start,end,farbe,stelle})
  }
  let cursor=0
  for(const {start,end,farbe,stelle} of bereiche.sort((a,b)=>a.start-b.start)){
   if(start<cursor||end<=start)continue
   feld.append(inhalt.slice(cursor,start))
   const m=element(feld,'mark',inhalt.slice(start,end),farbe)
   m.title=farben[farbe]
   if(erklaerungen){
    m.tabIndex=0
    m.setAttribute('role','button')
    const info=erklaerungen.get(stelle)
    const gruen=farbe==='verbessert'
    m.title=gruen?'Verbesserung erklären':'Hinweis öffnen'
    m.setAttribute('aria-label',m.title+' für '+m.textContent)
    if(gruen)m.setAttribute('aria-haspopup','dialog')
    m.onclick=()=>gruen?erklaeren(parent,info,m,start,end):pruefen(start)
    m.onkeydown=e=>{
     if(e.key==='Enter'||e.key===' '){e.preventDefault();m.click()}
    }
   }
   cursor=end
  }
  feld.append(inhalt.slice(cursor))
 }
 let ausgeklappt=false
 function anzeigen(stand){
  letzte=stand
  const {text,teile,befund,tipps,namen}=stand
  if(!alt.trim()||text!==area.value)return
  box.replaceChildren()
  box.hidden=false
  const anders=alt.trim()!==text.trim()
  summary.textContent=anders?'Sofortfeedback und Vergleich':'Sofortfeedback'
  if(!anders){
   ausgeklappt=false
   if(text===alt)cache=stand
   element(box,'div','Ausgangsfassung festgehalten. Nach der nächsten Änderung sehen Sie hier Ihren Fortschritt.','basisinfo')
  }else{
   const [blatt,nummer]=id.split('.')
   const ziele=lernziele[blatt][nummer-1]
   const plus=[],offen=[]
   const vorherFarben=new Map(),jetztFarben=new Map()
   const erklaerungen=new Map()
   function verbessert(neu,alt,titel,vorher,nachher,grund){
    if(!neu)return
    jetztFarben.set(neu,'verbessert')
    // Für Zitate und Quellen zählt der geprüfte Fundort. Bei einer
    // Aussage zuerst ihre passenden Belege, sonst die Leitverse verwenden.
    const index=teile.indexOf(neu)
    const links=[]
    for(const z of befund.zitate){
     const fund=z.pruefung.fund
     if(!fund)continue
     if(index>=0?z.bezug!==index||z.art!=='richtig':z!==neu&&z.stelle!==neu)continue
     const link=fundLink(fund)
     if(!links.some(l=>l.dataset.filmstelle===link.dataset.filmstelle))links.push(link)
    }
    if(!links.length&&index>=0)links.push(versLink(id,tipps[index].thema))
    erklaerungen.set(neu,{titel,vorher,nachher,grund,links,ziel:zitatZiel(neu,teile,befund,text)})
    if(alt)vorherFarben.set(alt,'ursprung')
   }
   const kurz=t=>'«'+(t.length>85?t.slice(0,82)+'…':t)+'»'
   const altTeile=cache.teile,altTipps=cache.tipps
   const passend=(liste,i)=>liste.filter(t=>t.thema===i)
   if(!teile.length)offen.push(['Formulieren Sie Ihre eigene Aussage. Ein Zitat allein erklärt den Zusammenhang noch nicht.'])
   if(teile.length&&!tipps.length)offen.push(['Der Inhaltsvergleich ist derzeit nicht verfügbar. Prüfen Sie die beiden Fassungen unten.'])
   if(tipps.length&&(!altTeile.length||altTipps.length)){
    for(const i of [0,1]){
     const davor=passend(altTipps,i),jetzt=passend(tipps,i)
     const gut=jetzt.find(t=>t.art==='richtig')
     const bisher=davor.some(t=>t.art==='richtig')
     const fehler=jetzt.some(t=>t.art==='falsch')
     const name=namen[i]
     if(gut&&!fehler&&!bisher){
      const t=teile[tipps.indexOf(gut)]
      if(!altTeile.some(x=>woerter(x.satz).join(' ')===woerter(t.satz).join(' '))){
       const grund=davor.some(t=>t.art==='falsch')?'Den möglichen Widerspruch haben Sie geklärt':davor.length?'Ihre Erklärung ist jetzt präziser':'Diesen Aspekt haben Sie ergänzt'
       const frueher=davor.length===1?'Vorher '+kurz(altTeile[altTipps.indexOf(davor[0])].satz)+' → jetzt ':''
       const ziel=ziele[i]
       const bisherige=davor.map(u=>altTeile[altTipps.indexOf(u)])
       const wechsel=davor.some(u=>u.art==='falsch')?'Die frühere Aussage schien dem Text zu widersprechen.':
        davor.some(u=>u.art==='teil')?'Sie haben einen bisher nur teilweise erklärten Gedanken präzisiert.':
        davor.length?'Der Bezug zur Frage ist jetzt deutlicher.':'Sie haben einen weiteren Teil der Frage beantwortet.'
       verbessert(t,bisherige.length===1?bisherige[0]:null,name+' – '+(davor.some(u=>u.art==='falsch')?'Widerspruch geklärt':davor.length?'Aussage präzisiert':'Aspekt ergänzt'),
        bisherige.map(u=>u.satz).join('\n')||'Zu diesem Aspekt wurde keine eigene Aussage erkannt.',t.satz,
        wechsel+' Die Formulierung macht deutlicher, '+ziel+'.')
       plus.push(name+' – '+grund+'. '+frueher+kurz(t.satz))
      }
     }
     if(!gut&&!fehler&&davor.length&&davor.every(t=>t.art==='falsch')&&jetzt.some(t=>t.art==='teil'&&!altTeile.some(x=>x.satz===teile[tipps.indexOf(t)].satz))){
      plus.push(name+' – Ihre Erklärung passt jetzt teilweise. Prüfen Sie noch die Details.')
     }
     if(!gut&&!jetzt.length){
      for(const t of davor)if(t.art==='richtig')vorherFarben.set(altTeile[altTipps.indexOf(t)],'pruefen')
      offen.push([(bisher?'In der Ausgangsfassung war dieser Punkt deutlicher. ':'')+leitfragen[id][i],null,i])
     }
    }
    tipps.forEach((t,i)=>{
     if(t.art==='richtig')return
     const zuvor=altTeile.findIndex(x=>x.satz===teile[i].satz)
     if(zuvor>=0)vorherFarben.set(altTeile[zuvor],'pruefen')
     const status=zuvor>=0&&altTipps[zuvor]?.art===t.art?'Weiterhin prüfen':'Prüfen'
     offen.push([status+' – '+hinweisText(id,t),teile[i],t.thema])
    })
   }
   const rest=new Set(cache.befund.zitate)
   // Erst identische Zitate abgleichen, dann den Fundort. So bleibt
   // die Zuordnung auch beim Umstellen mehrerer Belege erhalten.
   const paare=new Map()
   for(const gleich of [
    (a,b)=>a.zitat===b.zitat&&a.stelle?.a===b.stelle?.a&&a.stelle?.b===b.stelle?.b,
    (a,b)=>a.zitat===b.zitat,
    (a,b)=>a.stelle&&b.stelle&&a.stelle.a===b.stelle.a&&a.stelle.b===b.stelle.b
   ]){
    for(const z of befund.zitate){
     if(paare.has(z))continue
     const partner=[...rest].find(x=>gleich(x,z))
     if(partner){paare.set(z,partner);rest.delete(partner)}
    }
   }
   befund.zitate.forEach((z,i)=>{
    const x=paare.get(z),q=z.pruefung,nr='Zitat '+(i+1)
    if(q.art==='richtig'){
     const ort=quelle(q.fund)
     const ziel=z.art==='richtig'&&tipps[z.bezug]?ziele[tipps[z.bezug].thema]:null
     if(!x||x.pruefung.art!=='richtig'||(!x.stelle?.k&&z.stelle.k)){
      const neu=text.slice(z.stelle.start,z.stelle.end)
      const altOrt=x?.stelle?cache.text.slice(x.stelle.start,x.stelle.end):null
      const teileOrt=[]
      if(!x?.stelle?.k||x.stelle.k!==z.stelle.k)teileOrt.push('Akt und Auftritt')
      if(!x?.stelle||x.stelle.a!==z.stelle.a||x.stelle.b!==z.stelle.b)teileOrt.push('die Versangabe')
      verbessert(z.stelle,x?.stelle,nr+' – '+(altOrt?'Fundstelle überprüft':'Quelle ergänzt'),
       altOrt||'Für diesen Wortlaut war keine Fundstelle zugeordnet.',neu,
       (teileOrt.length?(teileOrt.length===1&&teileOrt[0]==='die Versangabe'?'Jetzt passt ':'Jetzt passen ')+(teileOrt.length===2?'Akt, Auftritt und Versangabe':teileOrt[0])+' zum Wortlaut. ':'Der korrigierte Wortlaut passt jetzt zur angegebenen Quelle. ')+
       'So lässt sich «'+z.zitat+'» direkt im Drama nachlesen und im Zusammenhang prüfen.')
     }
     if(!x||!x.pruefung.fund)verbessert(z,x,nr+' – '+(x?'Wortlaut korrigiert':'Textbeleg ergänzt'),
      x?'«'+x.zitat+'»':'Dieser Beleg war bisher nicht zugeordnet.','«'+z.zitat+'»',
      'Der Wortlaut lässt sich jetzt im Drama finden ('+ort+'). '+(ziel?'Mit dem Beleg zeigen Sie, '+ziel+'.':'So können andere Ihre Deutung am Text überprüfen.'))
     if(!x)plus.push(nr+' ist neu und korrekt nachgewiesen ('+ort+').')
     else if(!x.pruefung.fund&&x.zitat!==z.zitat)plus.push(nr+' – der Wortlaut ist jetzt im Drama auffindbar ('+ort+').')
     else if(x.pruefung.art!=='richtig'&&x.zitat===z.zitat){
      plus.push(nr+' – '+(x.stelle?'Quelle korrigiert von '+cache.text.slice(x.stelle.start,x.stelle.end)+' auf '+ort:'Quelle ergänzt – '+ort)+'.')
     }else if(!x.stelle?.k&&z.stelle.k)plus.push(nr+' – Akt und Auftritt sind jetzt angegeben.')
     if(!z.stelle.k)offen.push([nr+' – ergänzen Sie Akt und Auftritt zur Versangabe.',z.stelle])
    }else{
     offen.push([nr+' – '+q.info+(q.fund?' '+quelle(q.fund):''),z.stelle&&q.fund?z.stelle:z])
    }
    if(z.art==='richtig'&&x&&x.art!=='richtig'&&x.art!==undefined&&altTeile.length){
     const gleich=z.zitat===x.zitat
     const bezug=z.bezug??zuordnung(z,teile,text)
     const zuvor=x.bezug??zuordnung(x,altTeile,cache.text)
     const paar=(satz,beleg)=>(satz?satz.satz+'\n':'')+'«'+beleg.zitat+'»'
     verbessert(z,x,nr+' – Aussage und Beleg passen besser zusammen',
      paar(altTeile[zuvor],x),paar(teile[bezug],z),
      (gleich?'Das Zitat ist gleich geblieben. Es stützt jetzt die zugeordnete Aussage besser. ':'Der neue Wortlaut passt besser zur zugeordneten Aussage. ')+
      'So lässt sich am Text nachvollziehen, '+ziele[tipps[bezug].thema]+'.')
     plus.push(nr+' stützt die zugeordnete Aussage jetzt deutlicher.')
    }
    if(!teile.length&&q.fund)offen.push([nr+' – erklären Sie den Bezug zur Frage.',z])
    if(q.fund&&z.art!=='richtig'&&z.grund)offen.push([nr+' – '+z.grund,z])
   })
   if(!befund.zitate.length){
    offen.push([cache.befund.zitate.length?'Der bisherige Textbeleg fehlt. Ergänzen Sie eine passende Passage mit Quellenangabe.':'Belegen Sie Ihre Deutung mit einem kurzen Zitat und genauer Versangabe.',null,tipps[0]?.thema??0])
   }else if([...rest].some(z=>z.art==='richtig')&&befund.zitate.filter(z=>z.art==='richtig').length<cache.befund.zitate.filter(z=>z.art==='richtig').length){
    offen.push(['Ein zuvor passender Beleg ist entfallen. Prüfen Sie, ob die zugehörige Aussage noch ausreichend gestützt ist.'])
   }
   for(const s of befund.einzeln)offen.push(['Prüfen Sie die einzelne Versangabe und ordnen Sie ihr einen Wortlaut zu.',s])
   // Ein noch offener Hinweis hat Vorrang vor einem Teilerfolg.
   for(const [,stelle] of offen)if(stelle)jetztFarben.set(stelle,'pruefen')
   for(const [z,x] of paare){
    if(jetztFarben.get(z)==='pruefen'&&(x.zitat===z.zitat||vorherFarben.has(x)))vorherFarben.set(x,'pruefen')
    if(jetztFarben.get(z.stelle)==='pruefen'&&x.stelle&&(x.pruefung.art!=='richtig'||!x.stelle.k))vorherFarben.set(x.stelle,'pruefen')
   }
   for(const x of rest)if(x.art==='richtig'&&!befund.zitate.length)vorherFarben.set(x,'pruefen')
   element(box,'h3','Ihre Überarbeitung')
   element(box,'b','Was sich verbessert hat','gewinn')
   if(!plus.length)element(box,'p','Eine konkrete Verbesserung ist noch nicht sicher erkennbar.')
   else for(const text of plus)element(box,'p',text,'pluspunkt')
   element(box,'b','Was noch offen ist','bedarf')
   if(!offen.length)element(box,'p','Keine weiteren Auffälligkeiten erkannt. Prüfen Sie zum Schluss, ob Sie die Wirkung des Zitats in eigenen Worten erklären.')
   for(const [text,stelle,thema] of offen){
    const p=element(box,'p',text,'arbeitspunkt')
    if(stelle){
     const start=stelle.ranges?.[0]?.[0]??stelle.start
     taste(p,'Stelle prüfen',()=>pruefen(start))
    }else if(thema!=null)p.append(' ',versLink(id,thema))
   }
   const beide=element(box,'details','','fassungen')
   element(beide,'summary','Beide Fassungen vergleichen')
   beide.open=ausgeklappt
   beide.ontoggle=()=>{if(beide.isConnected)ausgeklappt=beide.open}
   const legende=element(beide,'div','','farbschluessel')
   for(const [klasse,label] of Object.entries(farben))element(legende,'span',label,klasse)
   if([...jetztFarben.values()].includes('verbessert'))element(beide,'p','Tippen Sie auf eine grüne Stelle, um zu erfahren, was sich verbessert hat und warum.')
   if([...jetztFarben.values()].includes('pruefen'))element(beide,'p','Tippen Sie in der aktuellen Antwort auf eine orange Stelle, um den Hinweis zu öffnen.')
   element(beide,'b','Ausgangsfassung')
   wortlaut(beide,alt,vorherFarben,false)
   element(beide,'b','Aktuelle Antwort')
   wortlaut(beide,text,jetztFarben,erklaerungen)
   if(text.trim())taste(beide,'Aktuelle Antwort als Ausgangsfassung setzen',()=>{
    vorher=cache
    sichern(text)
    anzeigen(stand)
   })
  }
  if(vorher) taste(box,'Vorige Ausgangsfassung wiederherstellen',()=>{
   cache=vorher
   vorher=null
   sichern(cache.text)
   anzeigen(letzte)
  })
  if(!speicherbar)element(box,'p','Ausgangsfassung nur in diesem Tab verfügbar.')
 }
 async function auswerten(stand,aktuell,status){
  if(!alt.trim()||!aktuell())return
  if(stand.text.trim()!==alt.trim()&&(cache?.text!==alt||stand.tipps.length&&cache.teile.length&&!cache.tipps.length)){
   const befund=leseBelege(alt),teile=aussagen(alt,befund)
   for(const z of befund.zitate)z.pruefung=pruefeQuelle(z)
   const start={text:alt,befund,teile,tipps:[]}
   if(teile.length&&stand.tipps.length){
    status('Ausgangsfassung wird verglichen …')
    const eingaben=[...teile.map(t=>t.satz),...befund.zitate.map(z=>z.zitat)]
    let daten
    for(let i=0;i<eingaben.length;i+=12){
     const batch=await analysieren(eingaben.slice(i,i+12).map(s=>s.slice(0,420)),status)
     if(!aktuell())return
     if(!daten)daten=batch
     else daten[0].push(...batch[0])
    }
    const v=daten[0].splice(teile.length)
    start.tipps=sinnvergleich(id,teile.map(t=>t.satz),daten)
    befund.zitate.forEach((z,i)=>{
     const n=z.bezug=zuordnung(z,teile,alt)
     if(n>=0)z.art=belegWirkung(id,z,start.tipps[n],daten[0][n],v[i],teile[n].satz)[0]
    })
   }
   cache=start
  }
  anzeigen(stand)
 }
 return {merken,auswerten,clear(){
  const beide=box.querySelector('.fassungen')
  if(beide)ausgeklappt=beide.open
  box.hidden=true
  box.replaceChildren()
 },aktualisieren(){if(letzte&&letzte.text===area.value)anzeigen(letzte)}}
}
