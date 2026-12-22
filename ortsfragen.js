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

function bildfrage(panel,id,player,start,dialog){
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
 const feld=markierfeld(area)
 const speicher=add(block,'div',area.value?'Lokal gespeichert':'Ihre Antwort bleibt in diesem Browser.','hint')
 const box=add(block,'details','','feedback')
 add(box,'summary','Sofortfeedback')
 const body=add(box,'div')
 body.setAttribute('aria-live','polite')
 add(box,'p','Automatische Einschätzung. Prüfen Sie die Hinweise am Text. Tippen Sie auf eine Markierung oder drücken Sie Alt + Enter.','hint')
 let revision=0,geprueft=-1,timer
 function hilfen(parent,i){
  const rubrik=ortshinweise[id][i][0]
  const titel=rubrik==='Geschichte'?panel.querySelector('h3'):[...panel.querySelectorAll('h4')].find(el=>el.textContent===rubrik)
  add(parent,'button','Zum Text · '+rubrik).onclick=()=>{
   schliesseTipp()
   titel.scrollIntoView({block:'start'})
   titel.nextElementSibling.animate([{backgroundColor:'#ffdf95'},{backgroundColor:'transparent'}],3000)
  }
  add(parent,'button','▶ Filmstelle wiederholen').onclick=()=>{
   schliesseTipp()
   player.currentTime=start
   player.play().catch(()=>{})
   player.scrollIntoView({block:'nearest'})
  }
 }
 async function pruefen(){
  if(!dialog.open||revision===geprueft)return
  const nr=geprueft=revision
  const teile=[]
  const text=area.value.replace(/\b(?:n|v)\.\s*Chr\.|\b\d+\.(?=\s*[a-zäöü])/gi,wort=>wort.replaceAll('.','·'))
  for(const m of text.matchAll(/[^\n;.!?]+[.!?]*/gu)){
   const satz=area.value.slice(m.index,m.index+m[0].length).trim()
   if(!/\p{L}/u.test(satz))continue
   const start=m.index+m[0].length-m[0].trimStart().length,end=start+satz.length
   teile.push({satz,start,end,ranges:[[start,end]]})
  }
  if(!teile.length){body.textContent='Schreiben Sie Ihre Antwort in eigenen Worten.';return}
  const status=t=>{if(nr===revision&&dialog.open)body.textContent=t}
  status(geladen?'Aussagen werden verglichen …':'Das Sprachmodell wird lokal geladen. Beim ersten Mal ca. 145 MB.')
  try{
   const urteile=[]
   for(let i=0;i<teile.length;i+=12){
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
     hilfen(p,u.thema)
     return p
    }
    const btn=add(body,'button',(i+1)+' · '+kategorie[u.art]+' · '+u.hinweis,'satzwahl '+u.art)
    btn.onclick=()=>feld.select(teile[i])
   })
   feld.draw(teile,urteile,{ohneFilm:true,zitate:[],stellen:[]})
  }catch{
   if(nr!==revision||!dialog.open)return
   stoppen()
   body.textContent='Der Vergleich ist gerade nicht verfügbar. '
   add(body,'button','Erneut versuchen').onclick=()=>{geprueft=-1;pruefen()}
   ortshinweise[id].forEach(([,frage],i)=>hilfen(add(body,'p',frage),i))
  }
 }
 box.ontoggle=()=>{if(box.open)pruefen()}
 area.oninput=()=>{
  revision++
  clearTimeout(timer)
  feld.clear()
  try{localStorage.setItem(key,area.value);speicher.textContent='Lokal gespeichert'}catch{speicher.textContent='Speichern nicht möglich'}
  if(!area.value.trim()){box.open=false;return}
  body.textContent='Warte auf Schreibpause …'
  timer=setTimeout(()=>{box.open=true;pruefen()},850)
 }
 dialog.addEventListener('close',()=>{clearTimeout(timer);revision++;feld.clear()})
 return block
}
