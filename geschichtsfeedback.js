// Die Reihenfolge der Kriterien entspricht den Gruppen in sprache/geschichte.json.
// Die vollständigen Antworttexte werden im Schülerbereich nicht geladen.
const geschichtsKriterien={
 abraham:[["Gottesverständnis", "Wie viele Götter verehren die drei Religionen jeweils?"], ["Gemeinsame Überlieferung", "Auf welche Gestalt berufen sich alle drei? Wie wird sie im Islam genannt?"]],
 jesus:[["Judentum", "Welche Glaubensaussage über Jesus teilt das Judentum mit dem Christentum gerade nicht?"], ["Christentum", "Welche beiden Bezeichnungen für Jesus stehen in der mittleren Spalte?"], ["Islam", "Welche Aufgabe hat Isa im Islam? Unterscheiden Sie diese Rolle von der christlichen Vorstellung."]],
 richter:[["Grenzen des Beweises", "Welche Frage zur Echtheit kann der Richter nicht entscheiden?"], ["Bewährung im Handeln", "Woran könnten andere die Kraft eines Rings erkennen? Erläutern Sie eine Haltung aus V. 2043–2047."]],

 stadt:[
  ['Jüdischer Gebetsort','Welche Verbindung besteht zwischen Westmauer, Tempel und jüdischem Gebet?'],
  ['Islamische Überlieferung','Was verbinden Muslime mit dem Tempelberg?'],
  ['Christliche Überlieferung','An welche Ereignisse erinnert die Grabeskirche?'],
  ['Herrschaft','Wer behielt nach dem Vertrag von 1192 die Kontrolle über Jerusalem?'],
  ['Pilgerzugang','Welche Gruppe durfte die Stadt nach dem Vertrag besuchen und zu welchem Zweck?']
 ],
 staaten:[
  ['Plan von 1947','Welche Sonderregelung sah die UNO für Jerusalem vor?'],
  ['Lage 1948/49','Wer kontrollierte den Westteil und wer den Ostteil mit der Altstadt?'],
  ['Veränderung 1967','Wer übernahm 1967 die Kontrolle über welchen Stadtteil?'],
  ['Politische Interessen','Welches politische Ziel lässt sich aus dem Wechsel der Kontrolle ableiten?'],
  ['Selbstbestimmung','Welche politischen Ansprüche bestehen neben der religiösen Bedeutung?']
 ],
 gewalt:[
  ['München 1972','Wer verübte den Anschlag in München und gegen wen richtete er sich?'],
  ['7. Oktober 2023','Welche Organisation führte den Angriff an und wer war betroffen?'],
  ['Vergleich','Stellen Sie die beiden Ereignisse in einem Satz gegenüber. Was unterscheidet etwa die Ziele oder das Ausmass?'],
  ['Rat des Richters','Welche Haltung fordert der Richter von den Brüdern? Verweisen Sie auf eine Wendung aus der Ringparabel.'],
  ['Verantwortung','Wie lässt sich dieser Rat auf die Unterscheidung zwischen konkreten Tätern und ganzen Bevölkerungsgruppen anwenden?']
 ]
}
function geschichtsTeile(text,mitZitaten=false){
 // Zitat und Quelle belegen eine Aussage. Nur eigene Worte werden bewertet.
 const zitate=mitZitaten===true?religionsBelege(text).zitate:mitZitaten||[]
 for(const z of zitate){
  const end=z.q?.end??z.end
  text=text.slice(0,z.start)+' '.repeat(end-z.start)+text.slice(end)
 }
 const teile=[]
 // Daten und Abkürzungen wie „7. Oktober“ oder „V. 2041“ zusammenlassen.
 const trennung=/(?<=[.!?])\s+|[;\n]+/gu
 let start=0
 function teil(bis){
  const roh=text.slice(start,bis),satz=roh.trim()
  const von=start+roh.length-roh.trimStart().length
  if(!satz||!/[\p{L}\d]/u.test(satz))return
  const end=von+satz.length,ranges=[]
  let pos=von
  for(const m of zitate){
   if(m.start<von||m.start>=end)continue
   ranges.push([pos,m.start])
   pos=m.q?.end??m.end
  }
  if(pos<end)ranges.push([pos,end])
  teile.push({start:von,end,satz:satz.replace(/\s+/g,' ').replace(/ +([,.!?])/g,'$1'),ranges})
 }
 for(const m of text.matchAll(trennung)){
  if(/(?:\b\d{1,2}|\bV)\.$/.test(text.slice(0,m.index))&&/^\s/.test(m[0]))continue
  teil(m.index)
  start=m.index+m[0].length
 }
 teil(text.length)
 return teile
}
function geschichtsUrteil(id,satz,v,ref,werte){
 const punkte=n=>{
  let dot=0,norm=0
  for(let j=0;j<v.length;j++){
   const x=werte[n*v.length+j]
   dot+=x*v[j]
   norm+=x*x
  }
  return dot/Math.sqrt(norm)
 }
 const nah=liste=>Math.max(...liste.map(punkte))
 const gut=ref.gruppen.map(nah),best=Math.max(...gut)
 let thema=gut.indexOf(best)
 const gegen=nah(ref.falsch)
 const frage=satz.endsWith('?')||punkte(ref.frage)>.87&&punkte(ref.frage)>best
 const kurz=(satz.match(/[\p{L}\d]+/gu)||[]).length<3
 const vorsicht=/\b(nicht|nie|kein(?:e|en|er|es|em)?|weder|verboten|ausschliesslich|ausschließlich)\b/i.test(satz)
 const widerspruch=gegen>.74&&gegen>best+.035
 let art='offen',abgedeckt=[]
 if(!frage&&!kurz&&satz.length<=420){
  if(widerspruch)art='falsch'
  else if(best>=.52){
   art=best>=.71&&best-gegen>.04&&(!vorsicht||best>.91||id==='gewalt'&&thema===4&&/nicht all|kein\w* ganz|nicht an|keine pauschal/i.test(satz))?'richtig':'teil'
   if(art==='richtig')abgedeckt=gut.flatMap((wert,i)=>wert>=.69&&wert>=best-.14?[i]:[])
  }
 }
 // Ein ausdrücklich formulierter Gegensatz ergänzt den semantischen Treffer.
 if(id==='gewalt'&&art==='teil'&&gut[2]>.56&&gut[2]>gegen+.04&&!vorsicht&&
  /münchen|olympia|1972/i.test(satz)&&/israel|2023/i.test(satz)&&
  /ein(?:e|em|en)? (?:sport|team|mannschaft|delegation)/i.test(satz)&&/viel|mehrer|zahlreich|grösser|größer/i.test(satz)){
  art='richtig'
  abgedeckt=[2]
 }
 // Ein hoher Ähnlichkeitswert kann eine vertauschte Jahreszahl verdecken.
 const jahre=satz.match(/\b(?:1[0-9]{3}|20[0-9]{2})\b/g)||[]
 const ereignis=id==='staaten'
  ?[/teilungsplan|international\w* verwaltung|uno.{0,25}schlug/i,/jordanien|jordanisch/i,/israel.{0,20}(besetz|erober|nahm)|(?:besetz|erober)\w* israel/i]
  :id==='gewalt'?[/münchen|olympia/i,/7\.\s*oktober|hamas/i]:[]
 const termine=id==='staaten'?[[1947],[1948,1949],[1967]]:[[1972],[2023]]
 const zeitfehler=jahre.length===1&&ereignis[thema]?.test(satz)&&!termine[thema].includes(+jahre[0])
 const verdreht=id==='staaten'&&/(?:israel\w* (?:kontrollierte |beherrschte |verwaltete )?(?:den )?ost\w*.{0,30}jordan\w* (?:den )?west|jordan\w* (?:kontrollierte |beherrschte |verwaltete )?(?:den )?west\w*.{0,30}israel\w* (?:den )?ost)/i.test(satz)
 const taeter=id==='gewalt'&&jahre.length===1&&((jahre[0]==='1972'&&/hamas/i.test(satz))||(jahre[0]==='2023'&&/schwarze\w* september/i.test(satz)))
 if(!frage&&(zeitfehler||verdreht||taeter)){
  art=vorsicht?'offen':'falsch'
  abgedeckt=[]
 }
 // Bei ähnlichen Aussagen zu Jesus zählt nur die ausdrücklich genannte Tradition.
 let zuordnung=''
 if(id==='jesus'&&!frage&&!kurz&&satz.length<=420){
  const genannt=[/\b(?:juden|jude\b|judentum|jüd)/i,/\bchrist/i,/\b(?:islam|muslim|moslem)/i].flatMap((re,i)=>re.test(satz)?[i]:[])
  abgedeckt=[]
  if(genannt.length===1){
   thema=genannt[0]
   const sohn=/sohn gottes|gottes\s*sohn/i.test(satz)
   const messias=/messias/i.test(satz)
   const prophet=/prophet|gesandt/i.test(satz)
   const bestritten=/\b(?:kein\w*|nicht|weder|nie)\s+(?:der\s+|als\s+|den\s+)?(?:gottes\s*sohn|sohn gottes)|weder.{0,32}noch (?:als )?(?:gottes\s*sohn|sohn gottes)/i.test(satz)
   const verwechselt=sohn&&(thema===1?bestritten:!vorsicht)&&!/ablehn|lehnen|vernein|verwerf|bestreit/i.test(satz)
   if(verwechselt||thema===0&&messias&&!vorsicht&&/gilt|sehen|ist|glauben|halten/i.test(satz)){
    art='falsch'
   }else if(art==='richtig'){
    if(gut[thema]<.65||!(thema===0?vorsicht&&(messias||sohn):thema===1?messias||sohn:prophet))art='teil'
    else abgedeckt=[thema]
   }
  }else{
   if(art==='richtig')art='teil'
   if(art!=='falsch')zuordnung=genannt.length?'Trennen Sie die Sichtweisen. Schreiben Sie pro Religion einen Satz.':'Nennen Sie die Religion, zu der Sie diese Aussage über Jesus machen.'
  }
 }
 const [titel,leitfrage]=geschichtsKriterien[id][abgedeckt.length===1?abgedeckt[0]:thema]
 let hinweis=art==='richtig'?'Ihr Satz passt zum Aspekt „'+titel+'“.':art==='falsch'?'Hier könnte eine Verwechslung vorliegen. '+leitfrage:
  art==='teil'?'Präzisieren Sie den Zusammenhang. '+leitfrage:'Der Bezug zur Aufgabe ist noch unklar. Formulieren Sie eine konkrete historische Aussage.'
 if(zeitfehler)hinweis='Überprüfen Sie, ob das Jahr '+jahre[0]+' zu diesem Ereignis gehört. '+leitfrage
 if(verdreht)hinweis='Prüfen Sie die Zuordnung von Ost und West zu den beiden Staaten anhand des Textes.'
 if(taeter)hinweis='Prüfen Sie, welche Gruppe für den Angriff im Jahr '+jahre[0]+' verantwortlich war.'
 if(art==='offen'&&['jesus','abraham','richter'].includes(id))hinweis='Der Bezug ist noch unklar. '+leitfrage
 if(zuordnung)hinweis=zuordnung
 if(frage)hinweis='Beantworten Sie die Frage in eigenen Worten.'
 if(satz.length>420)hinweis='Teilen Sie den langen Abschnitt in einzelne Aussagen auf.'
 return {art,abgedeckt,hinweis,thema,zuordnung}
}
function geschichtsLuecken(id,treffer){
 const fragen=geschichtsKriterien[id]
 if(id==='stadt'){
  const offen=[3,4].filter(i=>!treffer.has(i)).map(i=>fragen[i][1])
  if([0,1,2].filter(i=>treffer.has(i)).length<2)offen.unshift('Verbinden Sie zwei verschiedene heilige Stätten mit ihrer jeweiligen religiösen Bedeutung.')
  return offen
 }
 return fragen.flatMap(([,frage],i)=>treffer.has(i)||id==='staaten'&&(i===4||i===3&&treffer.has(4))?[]:[frage])
}
function geschichtsFeedback(area,id,aufgabe){
 const feld=markierfeld(area)
 const box=element(aufgabe,'details','','feedback')
 element(box,'summary','Sofortfeedback')
 const body=element(box,'div','')
 body.setAttribute('aria-live','polite')
 element(box,'p','Automatischer Inhaltsvergleich auf diesem Gerät. Jahreszahlen, Rollen und Verneinungen können falsch eingeordnet werden. Prüfen Sie die Hinweise am Text.','hint')
 let timer,revision=0,gestartet=-1
 function verweis(parent,thema,teil){
  const abschnitt=document.getElementById(id)
  if(abschnitt.closest('#religionen')){
   const ziel=id==='jesus'?document.querySelector('#religionen .glauben section:nth-child('+(thema+1)+')'):document.getElementById('religionen')
   const link=element(parent,'a','Zur Infobox ↑')
   link.href='#religionen'
   link.onclick=e=>{
    e.preventDefault()
    schliesseTipp()
    ziel.scrollIntoView({block:id==='jesus'?'center':'start'})
   }
   if(id==='richter'){
    const belege=element(parent,'a',thema?'Ringparabel · V. 2041–2047 ↗':'Ringparabel · V. 1962–1964 ↗')
    belege.href='index.html?verse='+(thema?'2041-2047':'1962-1964')+'#3.7'
    belege.onclick=e=>{
     if(e.ctrlKey||e.metaKey||e.shiftKey)return
     e.preventDefault()
     schliesseTipp()
     const dialog=document.getElementById('religionsring')
     const stellen=[...dialog.querySelectorAll('[data-vers]')].filter(el=>{
      const n=+el.dataset.vers
      return thema?n>=2041&&n<=2047:n>=1962&&n<=1964
     }).map(el=>({el}))
     leseSprung(dialog,stellen,leseRueckweg(area,teil))
    }
    link.after(' · ',belege)
   }
   return
  }
  const text=abschnitt.querySelector('.paar section')
  const link=element(parent,'a','Zur Einführung ↑')
  link.href='#'+id
  link.onclick=e=>{
   e.preventDefault()
   schliesseTipp()
   text.scrollIntoView({block:'start'})
  }
  if(id==='gewalt'&&thema>=3)parent.append(' · ',abschnitt.querySelector('.bruecke a').cloneNode(true))
 }
 const wahl=new Map()
 if(aufgabe.closest('#religionen'))belegwechselEinrichten(area,id,wahl)
 async function pruefen(){
  if(gestartet===revision)return
  const nr=gestartet=revision,text=area.value
  const befund=aufgabe.closest('#religionen')?religionsBelege(text):{zitate:[],stellen:[],ohneFilm:true}
  const teile=geschichtsTeile(text,befund.zitate)
  function zeichne(urteile=[]){
   zeigeReligionsbelege(body,area,id,befund,teile,urteile,wahl,(start,i)=>{
    wahl.set(start,i)
    revision++
    pruefen()
   },verweis)
   feld.draw(teile,urteile,befund)
  }
  if(!teile.length){body.textContent='Schreiben Sie eine Antwort in eigenen Worten.';zeichne();return}
  const status=t=>{if(nr===revision)body.textContent=t}
  status(geladen?'Aussagen werden verglichen …':'Sprachmodell wird lokal geladen. Beim ersten Mal ca. 145 MB …')
  try{
   const urteile=[]
   for(let i=0;i<teile.length;i+=12){
    const gruppe=teile.slice(i,i+12)
    const [vektoren,[ziele,werte]]=await analysieren(gruppe.map(t=>t.satz.slice(0,420)),status,['geschichte.json?v=2','geschichte.bin?v=2'])
    if(nr!==revision)return
    gruppe.forEach((t,j)=>urteile.push(geschichtsUrteil(id,t.satz,vektoren[j],ziele[id],werte)))
   }
   const treffer=new Set(urteile.flatMap(u=>u.abgedeckt))
   const luecken=geschichtsLuecken(id,treffer)
   if(id==='gewalt'){
    if(treffer.has(0)&&!(/schwarze\w* september/i.test(text)&&/sport|team|mannschaft|athlet|delegation/i.test(text)))luecken.push(geschichtsKriterien.gewalt[0][1])
    if(treffer.has(1)&&!(/hamas/i.test(text)&&/zivil|menschen|geisel|familie|bevölkerung|festival|bewohner|israelis/i.test(text)))luecken.push(geschichtsKriterien.gewalt[1][1])
   }
   if(id==='staaten'&&treffer.has(1)&&!(/ost/i.test(text)&&/west/i.test(text)))luecken.push(geschichtsKriterien.staaten[1][1])
   if(!luecken.length&&urteile.some(u=>u.art!=='richtig'))luecken.push('Die zentralen Aspekte sind angesprochen. Prüfen Sie noch die markierten Aussagen.')
   body.replaceChildren()
   element(body,'b',luecken.length?'Noch zu prüfen':'Alle zentralen Aspekte erkannt')
   for(const frage of luecken){
    const p=element(body,'p',frage)
    const thema=geschichtsKriterien[id].findIndex(x=>x[1]===frage)
    if(thema>=0&&aufgabe.closest('#religionen')){p.append(' ');verweis(p,thema)}
    if(thema>=0||frage.startsWith('Verbinden Sie zwei'))filmHinweis(p,id,thema>=0?[thema]:[0,1,2],()=>area.focus())
   }
   element(body,'p','Tippen Sie auf eine farbige Aussage für den Hinweis. Mit Alt + Enter öffnen Sie ihn am Cursor.','hint')
   urteile.forEach((u,i)=>{
    u.inhalt=()=>{
     const p=document.createElement('p')
     element(p,'b',kategorie[u.art])
     p.append(u.hinweis,' ')
     verweis(p,u.thema,teile[i])
     const themen=[...new Set([u.thema,...u.abgedeckt])]
     if(id==='gewalt'&&/1972/.test(teile[i].satz)&&/2023/.test(teile[i].satz))themen.push(2)
     filmHinweis(p,id,themen,()=>{if(area.value===text)feld.select(teile[i]);else area.focus()})
     return p
    }
    const p=element(body,'p','')
    const btn=element(p,'button',(i+1)+' · '+kategorie[u.art],'satzwahl '+u.art)
    element(btn,'span',teile[i].satz)
    btn.onclick=()=>feld.select(teile[i])
    p.append(u.hinweis)
   })
   verweis(body,id==='gewalt'?3:0)
   zeichne(urteile)
  }catch{
   if(nr!==revision)return
   stoppen()
   body.textContent='Der Vergleich ist zurzeit nicht verfügbar. Nutzen Sie die Selbstkontrolle oder prüfen Sie die Verbindung. '
   zeichne()
   element(body,'button','Erneut versuchen').onclick=()=>{gestartet=-1;pruefen()}
  }
 }
 box.ontoggle=()=>{if(box.open)pruefen()}
 area.addEventListener('input',()=>{
  wahl.clear()
  clearTimeout(timer)
  revision++
  feld.clear()
  body.textContent='Warte auf Schreibpause …'
  if(!area.value.trim()){box.open=false;return}
  timer=setTimeout(()=>{box.open=true;pruefen()},850)
 })
}
