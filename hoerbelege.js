'use strict'
// Wortpositionen verweisen auf dieselben Abschnitte wie die Markierung im Player.
const hoerWoerter=s=>s.normalize('NFC').match(/[\p{L}\p{N}]+/gu)||[]
const hoerIndex=new Map(),wortfolge=[]
hoertext.forEach(([,text],i)=>{
 for(const m of text.matchAll(/[\p{L}\p{N}]+/gu)){
  const key=m[0].toLowerCase()
  if(!hoerIndex.has(key))hoerIndex.set(key,[])
  hoerIndex.get(key).push(wortfolge.length)
  wortfolge.push({key,i,von:m.index,bis:m.index+m[0].length})
 }
})
function hoerZeit(a,b){
 const start=hoertext[a][0],end=hoertext[b+1]?.[0]??1825
 return {start,end,label:zeit(Math.floor(start))+'–'+zeit(Math.floor(end))}
}
function zeitwert(m,s){
 return +s<60?60*Number(m)+Number(s):NaN
}
function findeZitat(z){
 const w=hoerWoerter(z.wort.toLowerCase())
 const fundorte=new Map()
 for(const p of hoerIndex.get(w[0])||[]){
  if(!w.every((wort,j)=>wortfolge[p+j]?.key===wort))continue
  const a=wortfolge[p].i,b=wortfolge[p+w.length-1].i
  const t=hoerZeit(a,b)
  // Ein direkt vor dem Zitat abgeschnittenes „nicht“ kann den Sinn umkehren.
  const davor=wortfolge[p-1]
  const gekuerzt=davor?.i===a&&/^(nicht|ohne|nie|kein(e|en|er|es|em)?)$/.test(davor.key)
  fundorte.set(t.label,{...t,a,b,von:wortfolge[p].von,bis:wortfolge[p+w.length-1].bis,gekuerzt:gekuerzt?davor.key:null})
 }
 const q=z.q
 const m=q?.wert.match(/^\(\s*(?:Hörbeitrag\s*,?\s*)?(\d{1,2}):(\d{2})\s*[-–—]\s*(\d{1,2}):(\d{2})\s*\)$/i)
 const start=m&&zeitwert(m[1],m[2]),end=m&&zeitwert(m[3],m[4])
 const alle=[...fundorte.values()]
 if(m&&Number.isFinite(start)&&end>start&&end<=1831){
  z.zeitHinweis={start,end,label:zeit(start)+'–'+zeit(end),
   a:hoertext.findLastIndex(([t])=>Math.floor(t)<=start),
   b:hoertext.findLastIndex(([t])=>Math.floor(t)<end)}
 }
 const exakt=alle.find(t=>Math.floor(t.start)===start&&Math.floor(t.end)===end)
 z.fund=exakt||(alle.length===1?alle[0]:null)
 z.art='offen'
 if(!alle.length){
  z.info='Die Wortfolge steht so nicht im Transkript. Vergleichen Sie besonders Auslassungen und Verneinungen. Markieren Sie den Wortlaut erneut oder formulieren Sie Ihre Zusammenfassung ohne Anführungszeichen.'
  if(q)Object.assign(q,{art:'offen',info:'Die Zeit lässt sich erst prüfen, wenn der Wortlaut gefunden wurde.'})
  return
 }
 if(!z.fund){
  z.info='Dieser Wortlaut kommt mehrfach vor. Nehmen Sie den Satz davor oder danach hinzu, um die Stelle eindeutig zu machen.'
  if(q)Object.assign(q,{art:'teil',info:'Kein passender Zeitbereich. Mögliche Stellen sind '+alle.slice(0,3).map(t=>t.label).join(', ')+'.'})
  return
 }
 z.info='Wortlaut im Transkript gefunden. Der inhaltliche Bezug ist noch offen.'
 if(!q){z.fehlt=' Ergänzen Sie (Hörbeitrag, '+z.fund.label+').';return}
 q.fund=z.fund
 if(exakt){
  q.art='richtig'
  q.info='Anfang und Ende stimmen mit den zitierten Transkriptabschnitten überein.'
 }else{
  const a=Math.floor(z.fund.start),b=Math.floor(z.fund.end)
  const ungueltig=!m||!(end>start)||end>1831
  q.art=ungueltig||end<=a||start>=b?'falsch':'teil'
  const was=ungueltig?'Geben Sie Anfang und Ende in Minuten und Sekunden an.':start===a?'Korrigieren Sie die Endzeit.':end===b?'Korrigieren Sie die Startzeit.':'Korrigieren Sie beide Zeitmarken.'
  q.info=was+' Zum Wortlaut gehört (Hörbeitrag, '+z.fund.label+').'
 }
}
function leseHoerbelege(text,id){
 const zitate=[],stellen=[]
 for(const m of text.matchAll(/«([^»]+)»|„([^“”]+)[“”]|"([^"]+)"|“([^”]+)”|»([^«]+)«/gu)){
  zitate.push({start:m.index,end:m.index+m[0].length,wort:m.slice(1).find(Boolean).trim()})
 }
 for(const m of text.matchAll(/\(\s*(?:Porträt Moses Mendelssohn|Lessing, Nathan der Weise|Hörbeitrag\b|\d{1,2}:\d)[^()\n]{0,65}\)/giu)){
  if(zitate.some(z=>m.index>=z.start&&m.index<z.end))continue
  const q={start:m.index,end:m.index+m[0].length,wert:m[0],art:'offen',info:'Setzen Sie die Zeit direkt hinter den zitierten Wortlaut in «…».'}
  const z=zitate.findLast(t=>t.end<=m.index)
  if(z&&!z.q&&/^[\s.,;:]*$/.test(text.slice(z.end,m.index)))z.q=q
  stellen.push(q)
 }
 for(const z of zitate){
  if(id==='H.4'&&z.q&&/^\((Porträt Moses Mendelssohn|Lessing, Nathan der Weise)/.test(z.q.wert))pruefeLesestelle(z)
  else findeZitat(z)
 }
 return {zitate,stellen,ohneFilm:true}
}
function hoerBezug(f,z,teil,u,v,w){
 if(!z.fund)return
 if(!teil){z.info='Ergänzen Sie eine eigene Aussage und erläutern Sie, was das Zitat dafür zeigt.';return}
 const t=teil.satz
 const s=v.reduce((sum,x,k)=>sum+x*w[k],0)
 z.naehe=s
 const punkt=f.teile[u.i],hinweis=punkt[3]
 const thema=f.teile.findIndex(([a,b])=>z.fund.start<b&&z.fund.end>a)
 const fremd=thema<0&&hoerfragen.some(g=>g!==f&&g.teile.some(([a,b])=>z.fund.start<b&&z.fund.end>a))
 const verneint=satz=>/\b(nicht|nie|kein\w*|niemals|ohne)\b/i.test(satz)
 const zahl=satz=>satz.match(/\b1[7-9]\d\d\b/g)||[]
 z.art='teil'
 if(z.fund.gekuerzt){
  z.art='falsch'
  z.info='Unmittelbar vor Ihrer Auswahl steht „'+z.fund.gekuerzt+'“. Ohne dieses Wort kann sich der Sinn umkehren. Zitieren Sie den vollständigen Satz und prüfen Sie die Aussage erneut.'
 }else if(hoerWoerter(z.wort).length<3)z.info='Die Stelle ist zu kurz. Zitieren Sie auch die Handlung oder die Begründung, die Ihre Aussage stützen soll.'
 else if(u.art==='falsch')z.info='Der Wortlaut ist belegt, aber Ihre Deutung könnte ihm widersprechen. '+hinweis
 else if(zahl(t).length===1&&zahl(z.wort).length===1&&zahl(t)[0]!==zahl(z.wort)[0]){
  z.art='falsch'
  z.info='Sie nennen '+zahl(t)[0]+', die Stelle nennt '+zahl(z.wort)[0]+'. Prüfen Sie, welches Ereignis Sie datieren.'
 }else if(s<.29||(fremd&&s<.43)){
  z.art='falsch'
  z.info='Das Zitat passt kaum zum Gedanken „'+punkt[2]+'“. Suchen Sie einen Beleg für Ihre konkrete Aussage. '+hinweis
 }else if(thema>=0&&thema!==u.i&&s<.63){
  z.info='Die Stelle behandelt „'+f.teile[thema][2]+'“. Erklären Sie die Verbindung zu „'+punkt[2]+'“ oder wechseln Sie den Beleg. '+hinweis
 }else if(z.fund.a===z.fund.b&&hoertext[z.fund.a][1].startsWith('Die drei Ringe sind die drei Religionen')&&/beweis|nachweis|wahrheit|einzig wahr/i.test(t)&&!/beweis/i.test(z.wort)){
  z.info='Ihr Ausschnitt benennt die Bedeutung der Ringe. Für Ihre Aussage zum Wahrheitsanspruch brauchen Sie auch den zweiten Teil des Satzes.'
 }else if(verneint(t)!==verneint(z.wort)){
  z.info='Prüfen Sie die Verneinung. Erklären Sie, wie die Formulierung im Hörtext zu Ihrer Aussage passt.'
 }else if(z.wort.includes('?')){
  z.info='Die Passage stellt eine Frage. Ergänzen Sie die Antwort aus dem Hörbeitrag oder erläutern Sie, warum schon die Fragestellung Ihre Aussage stützt.'
 }else if(s>=.64&&u.art==='richtig'&&t.length<=420&&z.wort.length<=420){
  z.art='richtig'
  z.info='Die Stelle passt inhaltlich zu Ihrer Aussage über „'+punkt[2]+'“. Begründen Sie die Verbindung am Wortlaut.'
 }else z.info='Der Zusammenhang ist noch nicht eindeutig. Welche Formulierung stützt Ihre Schlussfolgerung? '+hinweis
}
function zeigeHoerbelege(body,f,befund,teile,feld,area,wahl,neu){
 const wert=area.value
 if(!befund.zitate.length&&!befund.stellen.length)return
 const box=element(body,'div','','belegPruefung')
 for(const z of [...befund.zitate,...befund.stellen.filter(q=>!befund.zitate.some(z=>z.q===q))]){
  const k=element(box,'section','')
  if(z.wort){
   element(k,'p','«'+(z.wort.length>100?z.wort.slice(0,97)+'…':z.wort)+'»')
   if(z.leseart&&teile.length===1)element(k,'p','Zugeordnete Aussage · '+teile[0].satz)
   if(teile.length>1){
    const label=element(k,'label','Zugeordnete Aussage')
    const liste=element(label,'select','')
    teile.forEach((t,i)=>liste.add(new Option(t.satz,i)))
    liste.value=String(z.i)
    liste.onchange=()=>{wahl.set(z.start,+liste.value);neu()}
   }
  }
  const zurAussage=leseRueckweg(area,teile[z.i]||z)
  for(const obj of [z,z.q].filter(Boolean)){
   const titel=(obj.wort?'Zitat':z.leseart?'Quellenangabe':'Zeitangabe')+' · '+kategorie[obj.art]
   const hinweis=obj.info+(obj.fehlt||'')
   const rueck=()=>area.value===wert?feld.select(obj):area.focus()
   function links(p){
    if(z.leseart){
     element(p,'button','Im Text nachlesen','wieder').onclick=()=>vergleichLesen(z.leseart,null,null,zurAussage,z)
     if(obj.wort&&z.tipp)lesetipp(p,z.tipp,zurAussage)
     return
    }
    if(obj.fund){
     const t=obj.fund
     element(p,'button','▶ Original · '+t.label,'wieder').onclick=()=>abspielen(t.start,t.end,'Zitat · '+t.label,rueck)
    }
    if(obj.wort&&obj.art!=='richtig')hoerstelle(p,f,z.thema??0,rueck)
   }
   obj.inhalt=()=>{
    const p=document.createElement('p')
    element(p,'b',titel)
    p.append(hinweis)
    if(f.id==='H.4'&&z.wort)lesetauschAnbieten(p,z,area,wert,wahl,teile[z.i]?.satz,zurAussage)
    if(z.wort&&!z.leseart){
     const start=element(p,'button','Zitat im Transkript ersetzen','tauschStart')
     function wechsel(nurVerlauf){
      if(area.value!==wert)return
      schliesseTipp()
      const von=f.teile[z.thema??0][0]
      const detail={area,wahl,wert,von,nurVerlauf,altBeleg:z,aussage:teile[z.i]?.satz,start:z.start,ende:z.q?.end??z.end,
       zwischen:z.q?wert.slice(z.end,z.q.start).trim():''}
      area.dispatchEvent(new CustomEvent('hoertausch',{bubbles:true,detail}))
     }
     start.onclick=()=>wechsel(false)
     if(leseVerlauf(f.id,teile[z.i]?.satz).length>1){
      element(p,'button','Alle Belege vergleichen','verlaufStart').onclick=()=>wechsel(true)
     }
    }
    links(p)
    return p
   }
   element(k,'button',titel,'belegStatus '+obj.art).onclick=()=>feld.select(obj)
   element(k,'p',hinweis)
  }
  if(z.leseart)element(k,'button','Im Text nachlesen','wieder').onclick=()=>vergleichLesen(z.leseart,null,null,zurAussage,z)
  if(z.tipp)lesetipp(k,z.tipp,zurAussage)
  if(z.fund)element(k,'button','▶ Original · '+z.fund.label,'wieder').onclick=()=>abspielen(z.fund.start,z.fund.end,'Zitat · '+z.fund.label,()=>area.value===wert?feld.select(z):area.focus())
 }
}
