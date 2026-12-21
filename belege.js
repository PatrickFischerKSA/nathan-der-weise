// Derselbe DOM-Aufbau wie im Lesetext berücksichtigt geteilte Verse und Sprecherwechsel.
let wortIndex
function woerter(s){
 return s.normalize('NFC').toLowerCase().replaceAll('ß','ss').replace(/[’‘']/g,'').match(/[\p{L}\p{N}]+/gu)||[]
}
function textIndex(){
 if(wortIndex)return wortIndex
 const spuren=[],verse=new Map(),fragment=document.createElement('div')
 for(const k of keys){
  verseAufbauen(fragment,k)
  const direkt=[],dialog=[]
  for(const p of fragment.querySelectorAll('p:not(.scene)')){
   const name=p.querySelector('.speaker')?.textContent.trim()
   const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT)
   while(walker.nextNode()){
    const node=walker.currentNode,el=node.parentElement
    const nr=Number(el.closest('[data-vers]')?.dataset.vers)
    const gesprochen=nr&&!el.closest('.speaker,.regie')
    for(const wort of woerter(node.textContent)){
     const token={wort,n:gesprochen?nr:0,name}
     direkt.push(token)
     if(gesprochen){
      dialog.push(token)
      if(!verse.has(nr))verse.set(nr,[])
      const liste=verse.get(nr)
      if(!liste.includes(k))liste.push(k)
     }
    }
   }
  }
  for(const tokens of [direkt,dialog]){
   const start=new Map()
   tokens.forEach(({wort},i)=>{
    if(!start.has(wort))start.set(wort,[])
    start.get(wort).push(i)
   })
   spuren.push({tokens,start,k})
  }
 }
 return wortIndex={spuren,verse}
}
function fundorte(zitat){
 const teile=zitat.split(/\[\s*(?:…|\.{3})\s*\]|\(\s*(?:…|\.{3})\s*\)/).map(woerter).filter(x=>x.length)
 const result=new Map()
 if(!teile.length)return []
 for(const {tokens,start,k} of textIndex().spuren){
  const passt=(teil,i)=>teil.every((w,j)=>tokens[i+j]?.wort===w)
  for(const i of start.get(teile[0][0])||[]){
   if(!passt(teile[0],i))continue
   let j=i+teile[0].length
   const ausgewaehlt=tokens.slice(i,j)
   for(const teil of teile.slice(1)){
    const next=(start.get(teil[0])||[]).find(n=>n>=j&&passt(teil,n))
    if(next===undefined){j=-1;break}
    j=next+teil.length
    ausgewaehlt.push(...tokens.slice(next,j))
   }
   if(j<0)continue
   const rede=ausgewaehlt.filter(x=>x.n)
   if(!rede.length)continue
   const a=rede[0].n,b=rede.at(-1).n
   result.set(k+'-'+a+'-'+b,{a,b,k,nrn:[...new Set(rede.map(x=>x.n))],sprecher:[...new Set(rede.map(x=>x.name).filter(Boolean))]})
  }
 }
 return [...result.values()]
}
// Im Drama selbst beginnt direkte Rede mit » direkt vor dem ersten Wort.
const zitatFormat=/«(?:[^»]|»(?=\p{L}))+»|„[^“]+“|“[^”]+”|»[^«]+«|"[^"]+"/gu
const stellenFormat=/(?:\(\s*)?(?:(?:Akt\s+)?([IVX]+|[1-5])\s*[,/]\s*(\d+)\.?\s*(?:Auftritt)?\s*[,·:]?\s*)?\b(?:V\.|Verse?n?\b)\s*(\d+)(?:\s*[-–—]\s*(\d+)|\s*(ff?)\.)?(?:\s*\))?/gi
function leseBelege(text){
 const zitate=[...text.matchAll(zitatFormat)].map(m=>({start:m.index,end:m.index+m[0].length,zitat:m[0].slice(1,-1)}))
 const stellen=[...text.matchAll(stellenFormat)].filter(m=>!zitate.some(z=>m.index>=z.start&&m.index<z.end)).map(m=>{
  const akt=m[1]&&(+m[1]||roman.indexOf(m[1].toUpperCase()))
  return {a:+m[3],b:m[4]?+m[4]:+m[3]+(m[5]?1:0),offen:m[5]?.length===2,k:akt?akt+'.'+Number(m[2]):null,start:m.index,end:m.index+m[0].length}
 })
 const frei=new Set(stellen)
 for(const z of zitate){
  const nach=stellen.find(s=>frei.has(s)&&s.start>=z.end&&/^[\s.,;:()\[\]–-]*$/.test(text.slice(z.end,s.start)))
  const vor=stellen.findLast(s=>frei.has(s)&&s.end<=z.start&&/^[\s.,;:()\[\]–-]*$/.test(text.slice(s.end,z.start)))
  z.stelle=nach||vor
  frei.delete(z.stelle)
 }
 return {zitate,stellen,einzeln:[...frei]}
}
function quelle({a,b,k}){
 return (k?'Akt '+roman[k[0]]+', '+k.slice(2)+'. Auftritt, ':'')+'V. '+a+(b===a?'':'–'+b)
}
function fundLink(f){
 const link=document.createElement('a')
 link.dataset.filmstelle=[f.k,f.a,f.b].join(':')
 link.href='index.html?verse='+f.a+'-'+f.b+'#'+f.k
 link.rel='noopener'
 link.target='_blank'
 link.textContent=quelle(f)+' ↗'
 return link
}
// Bei kleinen Abschreibfehlern den ersten abweichenden Ausschnitt eingrenzen.
function wortTipp(z){
 const s=z.stelle,w=woerter(z.zitat)
 if(!s||s.b-s.a>40||w.length<4||w.length>120||z.zitat.includes('[…]'))return ''
 for(const {k,tokens} of textIndex().spuren){
  if(s.k&&s.k!==k)continue
  const original=tokens.filter(t=>t.n>=s.a&&t.n<=s.b).map(t=>t.wort)
  for(let i=0;i+w.length<=original.length;i++){
   const fehler=w.map((wort,j)=>wort!==original[i+j]?j:-1).filter(j=>j>=0)
   if(fehler.length===1)return ' Prüfen Sie besonders Ihr Wort «'+w[fehler[0]]+'» an Position '+(fehler[0]+1)+'.'
  }
 }
 return ''
}
function pruefeQuelle(z){
 const s=z.stelle
 const orte=fundorte(z.zitat)
 const gleich=orte.filter(f=>s&&s.a===f.a&&s.b===f.b&&(!s.k||f.k===s.k))
 const nah=orte.filter(f=>s&&(!s.k||f.k===s.k)&&s.a<=f.b&&s.b>=f.a)
 const fund=gleich.length===1?gleich[0]:orte.length===1?orte[0]:nah.length===1?nah[0]:null
 if(!orte.length)return {art:'falsch',info:'Wortfolge nicht gefunden.'+wortTipp(z)+' Kennzeichnen Sie Auslassungen mit […] oder übernehmen Sie die Stelle erneut aus dem Lesetext.'}
 if(!fund)return {art:'offen',info:'Die Wortfolge kommt mehrfach vor. Zitieren Sie mehr vom Satz und geben Sie den genauen Fundort an.'}
 if(!s||s.offen)return {art:'teil',fund,info:s?'Nennen Sie statt „ff.“ den letzten zitierten Vers.':'Ergänzen Sie direkt am Zitat die Quellenangabe.'}
 if(!gleich.length){
  const fehler=[]
  if(s.k&&s.k!==fund.k)fehler.push('Akt oder Auftritt')
  if(s.a!==fund.a)fehler.push('Anfangsvers')
  if(s.b!==fund.b)fehler.push('Endvers')
  return {art:'falsch',fund,info:'Wortfolge gefunden. Korrigieren Sie die Angabe ('+fehler.join(', ')+').'}
 }
 return {art:'richtig',fund,info:'Wortfolge und Verse stimmen.'+(!s.k?' Ergänzen Sie noch Akt und Auftritt.':'')}
}
function zuordnung(z,teile,text){
 const a=Math.min(z.start,z.stelle?.start??z.start),b=Math.max(z.end,z.stelle?.end??z.end)
 const innen=teile.findIndex(t=>t.start<=a&&t.end>=b)
 if(innen>=0)return innen
 const vorher=teile.findLastIndex(t=>t.start<a)
 const nachher=teile.findIndex(t=>t.start>=b)
 if(vorher<0)return nachher
 if(nachher<0)return vorher
 const davor=text.slice(teile[vorher].end,a),danach=text.slice(b,teile[nachher].start)
 if(/\n/.test(davor)&&!/[.!?\n]/.test(danach))return nachher
 if(/^(?:zeigt|belegt|macht|bedeutet|verdeutlicht|heisst|ist|sagt)\b/i.test(teile[nachher].satz)&&!/[.!?\n]/.test(danach))return nachher
 return vorher
}
// Reihenfolge der Belege in feedbackVerse. 1 und 2 stehen für die beiden
// Teilfragen, 3 für eine Passage, die zu beiden beitragen kann.
const belegAspekte={}
for(const [blatt,gruppen] of Object.entries({
 I:'122 1122 11122 121 1112 12212 2112 11222 121 112 32 3 122 13 121 1122 122 1122 122 221 12 121',
 II:'122 12 12 112 1112 112 112 31 12 12 12 122 32 12 112 112 12',
 III:'23 1122 121 1221 11122',
 Ring:'221 112 1122 132 122 121',
 IV:'122 122 112 1221 1122 1122 122 122 112 11222 122 1122 232 112 112 12',
 V:'123 3 1212 12 12 1122 1222 112 1122 12 1222 21 122 12112 211 122 21 122 122'
}))gruppen.split(' ').forEach((codes,i)=>belegAspekte[blatt+'.'+(i+1)]=codes)

function belegWirkung(id,z,urteil,vektor,zitatvektor,satz){
 const fund=z.pruefung.fund
 const frage=leitfragen[id][urteil.thema]
 const sprecher=fund?.sprecher.length===1?' ('+fund.sprecher[0]+')':''
 if(!fund)return ['offen','Erst den Wortlaut eindeutig zuordnen. Danach lässt sich der Bezug zur Aussage prüfen.','fund']
 const behauptet=satz.match(/\b(Nathan|Daja|Saladin|Sittah|Recha|Al-Hafi|Tempelherr|Klosterbruder|Patriarch)\s+(?:sagt|fragt|spricht|ruft|äussert|antwortet|erklärt|behauptet|meint|betont|erwidert|erzählt)\b/i)
 if(behauptet&&fund.sprecher.length===1&&fund.sprecher[0]!=='Derwisch'&&behauptet[1].toLowerCase()!==fund.sprecher[0].toLowerCase()){
  return ['teil','Ihre Aussage nennt '+behauptet[1]+', die zitierte Passage spricht '+fund.sprecher[0]+'. Prüfen Sie die Sprecherangabe. Wenn Sie eine fremde Schilderung nutzen, erläutern Sie deren Perspektive.','figur']
 }
 if(urteil.art==='falsch'||urteil.nah)return ['teil','Prüfen Sie die Richtung Ihrer Aussage am Wortlaut'+sprecher+'. '+pruefhilfen[id][1],'richtung']
 if(urteil.frage||urteil.knapp||urteil.lang)return ['offen','Formulieren Sie zuerst eine überprüfbare Behauptung. '+frage,'these']
 const anzahl=woerter(z.zitat).length
 if(anzahl<3)return ['teil','Das Zitat ist sehr kurz. Nehmen Sie das Verb und die zugehörige Person oder den entscheidenden Gegensatz mit auf.','kurz']
 const gleichheit=vektor.reduce((s,x,i)=>s+x*zitatvektor[i],0)
 const anteil=thema=>fund.nrn.filter(n=>feedbackVerse[id].some(([a,b],i)=>n>=a&&n<=b&&(Number(belegAspekte[id][i])&(1<<thema)))).length/fund.nrn.length
 const passend=anteil(urteil.thema),andere=anteil(1-urteil.thema)
 if(gleichheit>.96)return ['teil','Aussage und Zitat sind fast gleich formuliert. Deuten Sie mit eigenen Worten, was die Formulierung'+sprecher+' zeigt.','gleich']
 if(anzahl>80||fund.nrn.length>10)return ['teil','Der Ausschnitt umfasst viele Gedanken. Kürzen Sie ihn auf die Wörter, die Ihre Behauptung tragen. '+frage,'lang']
 if(urteil.art==='offen')return ['offen','Der Zusammenhang ist nicht eindeutig. Benennen Sie die entscheidenden Wörter'+sprecher+' und erklären Sie deren Bedeutung für Ihre These. '+frage,'unklar']
 if(passend===0&&andere>0&&gleichheit<.52)return ['teil','Diese Stelle passt eher zur anderen Teilfrage. '+leitfragen[id][1-urteil.thema]+' Verbinden Sie sie mit der dazugehörigen Aussage oder wählen Sie für diese These einen genaueren Beleg.','andere']
 if((passend>=.45&&gleichheit>=.30||gleichheit>=.62)&&urteil.art==='richtig'&&anzahl>=5){
  return ['richtig','Der Wortlaut'+sprecher+' passt wahrscheinlich zur Aussage. Heben Sie die entscheidende Wendung hervor und erklären Sie, wie sie Ihre Deutung stützt.','passend']
 }
 if(!passend&&gleichheit<.25)return ['falsch','Der Zusammenhang ist kaum erkennbar. Welche Wörter'+sprecher+' belegen genau diese Behauptung? Begründen Sie den Bezug oder wählen Sie eine andere Passage. '+frage,'fern']
 return ['teil','Die Stelle'+sprecher+' allein lässt den Schluss noch offen. Ergänzen Sie einen Satz, der vom Wortlaut zu Ihrer Aussage führt. '+frage,'luecke']
}
function belegZeile(box,art,titel,info){
 const p=document.createElement('p'),b=document.createElement('b')
 b.className='belegStatus '+art
 b.textContent=titel
 p.append(b,info+' ')
 box.append(p)
 return p
}
function belegAnsicht(id,area,box,teile,belege,zeichnen,auswaehlen){
 const {zitate,einzeln}=belege
 box.className='belegPruefung'
 if(!zitate.length&&!einzeln.length){
  const p=document.createElement('p')
  p.append('Ergänzen Sie einen kurzen Textbeleg. Markieren Sie dazu Wörter im Lesetext. ',versLink(id,0))
  box.append(p)
  return
 }
 for(const s of einzeln){
  const scenes=textIndex().verse.get(s.a)?.filter(k=>textIndex().verse.get(s.b)?.includes(k))||[]
  const valid=s.a<=s.b&&scenes.length&&(!s.k||scenes.includes(s.k))
  s.art=valid?'offen':'falsch'
  const p=belegZeile(box,s.art,'Versangabe ohne Zitat',valid?'Die Verse existieren. Setzen Sie den genauen Wortlaut in Anführungszeichen, damit sich seine Belegkraft prüfen lässt.':'Überprüfen Sie Reihenfolge, Akt und Auftritt. Die Verse 1–3849 werden fortlaufend gezählt.')
  s.inhalt=()=>p.cloneNode(true)
  if(scenes.length&&s.a<=s.b)p.append(fundLink({...s,k:scenes[0]}))
 }
 for(const [i,z] of zitate.entries()){
  const card=document.createElement('section')
  const btn=document.createElement('button')
  btn.type='button'
  btn.className='zitatwahl'
  btn.textContent='Zitat '+(i+1)+' · «'+z.zitat.slice(0,85)+(z.zitat.length>85?'…':'')+'»'
  btn.onclick=()=>auswaehlen(z)
  card.append(btn)
  const q=z.pruefung=pruefeQuelle(z)
  // Eine falsche Verszahl verändert die Belegkraft des Wortlauts nicht.
  z.art=!q.fund&&q.art==='falsch'?'falsch':'offen'
  if(z.stelle){
   const s=z.stelle
   const moeglich=s.a<=s.b&&textIndex().verse.get(s.a)?.some(k=>
    (!s.k||s.k===k)&&textIndex().verse.get(s.b)?.includes(k))
   s.art=!moeglich?'falsch':q.fund?q.art:'offen'
  }
  const p=belegZeile(card,q.art,({richtig:'✓ Fundstelle stimmt',teil:'◐ Angabe ergänzen',falsch:'× Zitat oder Quelle prüfen',offen:'? Mehrdeutig'})[q.art],q.info)
  if(q.fund)p.append(fundLink(q.fund))
  else if(z.stelle){
   const {a,b}=z.stelle
   const k=textIndex().verse.get(a)?.find(k=>textIndex().verse.get(b)?.includes(k))
   if(k&&a<=b)p.append(fundLink({a,b,k}))
  }
  if(z.stelle)z.stelle.inhalt=()=>p.cloneNode(true)
  z.inhalt=()=>p.cloneNode(true)
  if(teile.length){
   const bind=document.createElement('select')
   bind.setAttribute('aria-label','Zugehörige Aussage zu Zitat '+(i+1))
   for(const [n,t] of teile.entries())bind.add(new Option('Aussage '+(n+1)+' · '+t.satz.slice(0,65),n))
   bind.selectedIndex=Math.max(0,zuordnung(z,teile,area.value))
   const out=document.createElement('div')
   out.textContent='Bezug wird geprüft …'
   z.inhalt=()=>{
    const tip=document.createElement('div')
    const bezug=document.createElement('b')
    bezug.textContent='Bezug zu Aussage '+(bind.selectedIndex+1)
    tip.append(bezug)
    if(!q.fund||!z.stelle)tip.append(p.cloneNode(true))
    tip.append(out.cloneNode(true))
    if(q.fund&&!tip.querySelector('a'))tip.append(fundLink(q.fund))
    else if(q.fund&&z.stelle&&!tip.querySelector('a[data-filmstelle="'+[q.fund.k,q.fund.a,q.fund.b].join(':')+'"]')){
     const original=document.createElement('div')
     original.className='tippFilmInfo'
     original.append('Ihr Zitat im Zusammenhang',fundLink(q.fund))
     tip.append(original)
    }
    return tip
   }
   z.update=daten=>{
    out.replaceChildren()
    if(!daten){out.textContent='Belegkraft derzeit nicht prüfbar.';return}
    const n=bind.selectedIndex,u=daten.tipps[n]
    const [art,info]=belegWirkung(id,z,u,daten.vektoren[n],daten.zitate[i],teile[n].satz)
    z.bezug=n
    z.grund=info
    if(q.fund)z.art=art
    const h=belegZeile(out,art,({richtig:'✓ Passender Beleg',teil:'◐ Bezug erklären',falsch:'× Beleg vermutlich unpassend',offen:'? Bezug offen'})[art],info)
    if(art!=='richtig')h.append(versLink(id,u.thema))
    bind.onchange=()=>{z.update(daten);zeichnen()}
   }
   card.append(bind,out)
  }else{
   const fehlt=belegZeile(card,'offen','? Aussage fehlt','Schreiben Sie in eigenen Worten, was das Zitat zeigen soll.')
   z.inhalt=()=>!q.fund?p.cloneNode(true):fehlt.cloneNode(true)
  }
  box.append(card)
 }
}
