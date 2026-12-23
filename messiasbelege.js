// Die Fundstellen bleiben im Browser und sind nur an die geöffnete PDF gebunden.
const messiasIndex=new WeakMap()
function normBeleg(s){
 return s.normalize('NFC').replace(/[«»„“”"\s\u00ad]/gu,'').replace(/[’‘]/g,"'").replace(/…/g,'...')
}
async function leseMessias(buch){
 const index=[]
 for(let n=2;n<=buch.numPages;n++){
  const page=await buch.getPage(n)
  const {items}=await page.getTextContent()
  const hoehe=page.view[3]
  const text=items.filter(t=>t.str&&t.transform[5]>hoehe*.065).map(t=>t.str+(t.hasEOL?' ':'')).join('')
  const gruppen=abschnitte.filter(a=>{
   const [l,r]=a.seiten.split('-').map(Number)
   return n>=l&&n<=r
  })
  const a=gruppen[0],b=gruppen.at(-1)
  const pos=a!==b&&a.akt!=='2'?text.search(new RegExp(b.szene+'\\.?\\s*Szene','i')):-1
  function eintrag(t,teil){
   const ort=teil.akt==='2'?'Akt II · Predigt':nameVon(teil)
   index.push({n,ort,quelle:'('+ort+', S. '+n+')',wortlaut:normBeleg(t)})
  }
  if(pos<0)eintrag(text,a)
  else{eintrag(text.slice(0,pos),a);eintrag(text.slice(pos),b)}
 }
 return index
}
function erkenneBelege(text){
 const zitate=[],stellen=[]
 for(const m of text.matchAll(/«([^»]+)»|„([^“”]+)[“”]|"([^"]+)"|“([^”]+)”|»([^«]+)«/gu)){
  zitate.push({start:m.index,end:m.index+m[0].length,wort:m.slice(1).find(Boolean).trim()})
 }
 for(const m of text.matchAll(/\(\s*(?:(?:Akt\b|Szene\b|Predigt\b|Nathan Messias|S(?:eite)?\.?\s*\d|[IVX\d]+[.,])[^()\n]{0,90})\)/giu)){
  if(!zitate.some(z=>m.index>=z.start&&m.index<z.end))stellen.push({start:m.index,end:m.index+m[0].length,wert:m[0]})
 }
 for(const z of zitate){
  const q=stellen.find(s=>!s.z&&s.start>=z.end&&/^[\s.,;:]*$/.test(text.slice(z.end,s.start)))
  if(q){z.q=q;q.z=z}
 }
 return {zitate,stellen}
}
function hinweisBeleg(obj,art,info,n){
 obj.art=art
 obj.info=info
 obj.inhalt=()=>{
  const p=document.createElement('p')
  add(p,'b',kategorie[art])
  p.append(info)
  const z=obj.z||obj
  if(z.ersetzen)add(p,'button','Zitat aus der PDF ersetzen','ersatzStart').onclick=z.ersetzen
  if(n)add(p,'button',(pdf?'Im Stück ansehen':'PDF öffnen')+' · S. '+n).onclick=()=>obj.anzeigen(n)
  return p
 }
}
function angegebeneSeite(q,standard){
 const n=Number(q?.wert.match(/\bS(?:eite)?\.?\s*(\d+)\b/i)?.[1])
 return n>=2&&n<=55?n:standard
}
function pruefeFundstellen(belege,index,von){
 for(const q of belege.stellen){
  hinweisBeleg(q,'offen','Setzen Sie die Angabe direkt hinter ein wörtliches Zitat in «…». Ohne Wortlaut ist die Fundstelle nicht eindeutig prüfbar.',angegebeneSeite(q,von))
 }
 for(const z of belege.zitate){
  const w=normBeleg(z.wort),q=z.q
  const treffer=index?.filter(t=>w&&t.wortlaut.includes(w))||[]
  if(!treffer.length){
   const grund=!index?'Öffnen Sie die Klassenausgabe, um Wortlaut und Fundstelle zu prüfen.':'Diesen Wortlaut finde ich nicht zusammenhängend auf einer Seite. Prüfen Sie ausgelassene oder veränderte Wörter und Satzzeichen. Markieren Sie die Stelle erneut in der PDF.'
   hinweisBeleg(z,index?'teil':'offen',grund,angegebeneSeite(q,von))
   if(q)hinweisBeleg(q,'offen','Die Quelle ist noch nicht bestätigt. '+grund,angegebeneSeite(q,von))
   continue
  }
  let fund=treffer.length===1?treffer[0]:null
  if(q){
   const akt=q.wert.match(/\bAkt\s*([IVX]+|\d+)\b/i)?.[1]?.toUpperCase()
   const szene=q.wert.match(/\bSzene\s*(\d+)\b/i)?.[1]
   const predigt=/\bPredigt\b/i.test(q.wert)
   const seite=q.wert.match(/\bS(?:eite)?\.?\s*(\d+)(?![\d–-])/i)?.[1]
   const ort='Akt '+(rom[+akt]||akt)+' · '+(predigt&&!szene?'Predigt':'Szene '+szene)
   const passend=treffer.find(t=>t.n===+seite&&t.ort===ort)
   fund=passend||fund
   if(passend)hinweisBeleg(q,'richtig','Akt, '+(predigt?'Predigt':'Szene')+' und Seite stimmen mit dem Wortlaut überein.'+(treffer.length>1?' Die Formulierung kommt mehrfach vor. Prüfen Sie die sprechende Figur.':''),fund.n)
   else if(fund){
    const fehler=[]
    if(!fund.ort.startsWith('Akt '+(rom[+akt]||akt)+' ·'))fehler.push('Akt')
    if(fund.ort.split(' · ')[1]!==ort.split(' · ')[1])fehler.push(fund.ort.endsWith('Predigt')?'Predigt statt Szenennummer':'Szene')
    if(+seite!==fund.n)fehler.push('Seite')
    hinweisBeleg(q,akt&&(szene||predigt)&&seite?'falsch':'teil','Prüfen Sie '+new Intl.ListFormat('de').format(fehler)+'. Die Fundstelle lautet '+fund.quelle+'.',fund.n)
   }else hinweisBeleg(q,'teil','Die Angabe lässt sich so nicht bestätigen. Der Wortlaut kommt mehrfach vor, etwa '+treffer.slice(0,2).map(t=>t.quelle).join(' und ')+'. Verlängern Sie das Zitat.',treffer[0].n)
  }
  z.mehrdeutig=treffer.length>1||fund?.wortlaut.indexOf(w)!==fund?.wortlaut.lastIndexOf(w)
  z.fund=fund
  if(fund&&fund.wortlaut.indexOf(w)===fund.wortlaut.lastIndexOf(w)){
   const figuren=/BÜRGERMEISTER|REBEKKA|KARDINAL|NATHAN|MIKA’EL|JAMAL|RABBI|IMAM|SEKRETÄR/g
   const vorher=fund.wortlaut.slice(0,fund.wortlaut.indexOf(w))
   const figur=vorher.match(figuren)?.at(-1)
   if(figur&&!figuren.test(w)&&!vorher.slice(vorher.lastIndexOf(figur)).includes('(')&&!z.wort.startsWith('(')){
    z.figur=figur[0]+figur.slice(1).toLowerCase()
   }
  }
  z.seite=fund?.n||treffer[0].n
  z.quelle=q?'':fund?' Ergänzen Sie '+fund.quelle+'.':' Geben Sie Akt, Szene und Seite an. Das Zitat kommt mehrfach vor.'
  hinweisBeleg(z,'offen','Wortlaut gefunden. Die Verbindung zur Aussage ist noch offen.'+z.quelle,z.seite)
 }
}
function pruefeBezug(z,teil,urteil,v,w,f){
 if(!z.seite)return
 const t=teil?.satz||''
 const kurz=s=>s.length>70?s.slice(0,67)+'…':s
 const bezug='Zur Aussage «'+kurz(t)+'» '
 let art='teil',hinweis
 const s=v&&w?v.reduce((sum,x,i)=>sum+x*w[i],0):null
 const person=t.match(/^(?:(?:der|die) )?(Bürgermeister|Rebekka|Kardinal|Nathan|Mika[’']el|Jamal|Rabbi|Imam|Sekretär)\s+(?:sagt|behauptet|erklärt|fragt|antwortet|meint|erzählt|ruft|spricht|betont|erwidert|gesteht)\b/i)?.[1]
 const neg=satz=>/\b(?:nie|nicht|kein\p{L}*|niemals|niemand)\b/iu.test(satz)
 if(!teil){art='offen';hinweis='Formulieren Sie vor dem Zitat eine eigene Aussage und erklären Sie, was die Stelle zeigt.'}
 else if(s===null){art='offen';hinweis='Der inhaltliche Vergleich ist gerade nicht verfügbar.'}
 else if(person&&z.figur&&person.toLowerCase().replace("'",'’')!==z.figur.toLowerCase()){
  art='falsch'
  hinweis='Prüfen Sie die Sprecherangabe. Vor dieser Äusserung steht '+z.figur+'. Sie schreiben sie '+person+' zu. Unterscheiden Sie die sprechende Figur von der Figur, über die gesprochen wird.'
 }
 else if((z.wort.match(/\p{L}+/gu)||[]).length<3)hinweis=bezug+'fehlt Kontext. Zitieren Sie den vollständigen Gedanken der Figur.'
 else if(z.mehrdeutig)hinweis=bezug+'gibt es mehrere mögliche Fundstellen. Nehmen Sie die Replik davor oder danach hinzu, um den Zusammenhang zu zeigen.'
 else if(neg(t)!==neg(z.wort))hinweis=bezug+'sollten Sie die Verneinung prüfen. Erklären Sie, ob die Figur etwas bestreitet oder bestätigt.'
 else if(urteil.art==='falsch')hinweis=bezug+'besteht ein möglicher Widerspruch. Prüfen Sie, wer hier spricht und ob die Äusserung Ihre Deutung wirklich stützt. '+f.h
 else if(s<.29){art='falsch';hinweis=bezug+'ist kaum ein Bezug erkennbar. Wählen Sie eine Stelle, in der die Figur den behaupteten Gedanken äussert oder entsprechend handelt. '+f.h}
 else if(s>=.64&&z.fund&&urteil.art!=='offen'&&z.wort.length<=420&&t.length<=420&&!z.wort.includes('?')){
  art='richtig';hinweis=bezug+'passt der Wortlaut inhaltlich gut. Erklären Sie, wie die Formulierung Ihre Deutung stützt.'
 }else hinweis=bezug+(z.wort.includes('?')?'ist eine Frage allein kein Beweis für eine Überzeugung. Beziehen Sie die Reaktion ein.':'ist die Verbindung noch nicht eindeutig. Erläutern Sie, wie «'+kurz(z.wort)+'» zu Ihrer Schlussfolgerung führt. ' +f.h)
 hinweisBeleg(z,art,'Wortlaut gefunden. '+(z.figur?'Im Dialog spricht '+z.figur+'. ':'')+hinweis+z.quelle,z.seite)
}
function zeigeBelege(body,belege,teile,feld,auswahl,erneut){
 if(!belege.zitate.length&&!belege.stellen.length)return
 const block=add(body,'div','','belegPruefung')
 for(const z of [...belege.zitate,...belege.stellen.filter(q=>!q.z)]){
  const k=add(block,'section')
  if(z.wort)add(k,'strong','«'+(z.wort.length>85?z.wort.slice(0,82)+'…':z.wort)+'»')
  if(z.wort&&teile.length>1){
   const label=add(k,'label','Dieses Zitat bezieht sich auf')
   const liste=add(label,'select')
   teile.forEach((t,i)=>liste.add(new Option(t.satz,i)))
   liste.value=String(z.i)
   liste.onchange=()=>{auswahl.set(z.start,+liste.value);erneut()}
  }
  for(const obj of [z,z.q].filter(Boolean)){
   const b=add(k,'button',(obj.wort?'Zitat':'Quelle')+' · '+kategorie[obj.art],'belegStatus '+obj.art)
   b.onclick=()=>feld.select(obj)
   add(k,'p',obj.info)
  }
  if(z.seite)add(k,'button','Im Stück ansehen · S. '+z.seite).onclick=()=>z.anzeigen(z.seite)
 }
}
