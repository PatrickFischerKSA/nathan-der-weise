// Beide Belege werden zur selben Aussage geprüft, unabhängig vom gespeicherten Entwurf.
// Textbeispiele illustrieren die semantische Prüfung. Einzelne Namen
// entscheiden nicht darüber, wie gut ein Beleg zur Aussage passt.
function figurenImBeleg(satz,zitat){
 const namen=zitat.match(/\b(?:Nathan|Daja|Saladin|Sittah|Recha|Al-Hafi|Tempelherr|Klosterbruder|Patriarch|Assad|Curd|Wolf|Blanda)\b/g)||[]
 return [...new Set(namen)].filter(name=>woerter(name).every(w=>woerter(satz).includes(w)))
}
function wechselUrteil(id,urteil,alt,neu,vor,nach,satz){
 const [blatt,nr]=id.split('.')
 const ziel=lernziele[blatt][nr-1][urteil.thema]
 const frage=leitfragen[id][urteil.thema]
 const gleich=woerter(alt.zitat).join(' ')===woerter(neu.zitat).join(' ')
 const begruendung={
  figur:'Beim früheren Beleg stimmte die sprechende Figur nicht mit Ihrer Aussage überein.',
  kurz:'Der alte Ausschnitt war zu knapp, um den Zusammenhang zu zeigen.',
  lang:'Im längeren Ausschnitt gingen die entscheidenden Wörter zwischen mehreren Gedanken unter.',
  gleich:'Das alte Zitat wiederholte Ihre Aussage fast wörtlich.',
  andere:'Der alte Beleg passte eher zur anderen Teilfrage „'+leitfragen[id][1-urteil.thema]+'“',
  fern:'Der frühere Wortlaut hatte wenig Bezug zu Ihrer Aussage.',
  luecke:'Beim alten Zitat blieb der Schluss auf Ihre Aussage offen.'
 }
 const klang=neu.pruefung.fund?.sprecher
 const wer=klang?.length===1?' von '+klang[0]:''
 const passt='Die neue Passage'+wer+' macht nachvollziehbar, '+ziel+'.'
 const vorher=figurenImBeleg(satz,alt.zitat),jetzt=figurenImBeleg(satz,neu.zitat)
 const hinzu=jetzt.find(n=>!vorher.includes(n))
 const fehlt=vorher.find(n=>!jetzt.includes(n))
 let weiter=nach[0]==='richtig'
  ?'Welche Wörter tragen Ihre Deutung? Verbinden Sie diese in einem eigenen Satz mit Ihrer Aussage.'
  :nach[1]
 let titel,grund,farbe='offen'
 if(gleich){
  titel='Gleicher Wortlaut'
  grund='Die zitierten Wörter sind gleich geblieben. Die Belegkraft hat sich dadurch nicht verändert.'
  if(!alt.pruefung.fund||!neu.pruefung.fund||alt.pruefung.fund.k!==neu.pruefung.fund.k||alt.pruefung.fund.a!==neu.pruefung.fund.a)grund='Der Wortlaut ist gleich. Prüfen Sie, ob er an der gewählten Fundstelle denselben Sinn hat.'
 }else if(vor[0]==='offen'||nach[0]==='offen'){
  titel='Belegkraft noch unklar'
  grund=alt.pruefung.fund?'Der Bezug zur Aussage lässt sich nicht bei beiden Zitaten sicher beurteilen.':'Der frühere Wortlaut liess sich nicht eindeutig im Drama finden. Ein sicherer Vergleich ist deshalb nicht möglich.'
  if(nach[0]==='richtig')grund+=' '+passt
 }else if(vor[0]==='richtig'&&nach[0]!=='richtig'){
  titel='Der frühere Beleg passt wahrscheinlich besser'
  grund='Der frühere Ausschnitt zeigte deutlicher, '+ziel+'. Beim neuen Beleg bleibt dieser Zusammenhang offen.'
 }else if(nach[0]==='richtig'&&vor[0]!=='richtig'){
  titel='Der neue Beleg passt besser'
  farbe='besser'
  grund=(begruendung[vor[2]]||'Der frühere Beleg liess Fragen offen.')+' '+passt
 }else if(nach[0]==='richtig'){
  titel='Beide Belege passen'
  grund='Beide Passagen stützen Ihre Aussage. Entscheidend ist, an welcher Sie genauer erklären können, '+ziel+'.'
 }else if(vor[0]==='falsch'&&nach[0]==='teil'&&nach[2]==='luecke'){
  titel='Der Bezug ist etwas deutlicher'
  grund='Die neue Stelle liegt näher an Ihrer Aussage. Noch fehlt der Schritt vom Wortlaut zur Deutung.'
 }else{
  titel='Keine klare Verbesserung erkennbar'
  grund=urteil.art==='richtig'?'Prüfen Sie beide Belege mit dieser Frage. '+frage:'Prüfen Sie zuerst Ihre Aussage. '+frage
 }
 if(nach[0]==='richtig'){
  if(hinzu)grund+=' Anders als im alten Ausschnitt wird «'+hinzu+'» hier ausdrücklich genannt.'
  if(jetzt.length)weiter='Welche Handlung oder Eigenschaft verbinden Sie mit «'+(hinzu||jetzt[0])+'»? Erklären Sie anhand der genauen Formulierung, wie Sie zu Ihrer Deutung kommen.'
  else if(woerter(neu.zitat).length<=12)weiter='Erklären Sie in eigenen Worten, wie Sie von «'+neu.zitat.replace(/\s+/g,' ')+'» auf Ihre Aussage schliessen.'
 }else if(fehlt&&vor[0]==='richtig'&&['kurz','luecke','fern'].includes(nach[2])){
  weiter='Im neuen Ausschnitt fehlt «'+fehlt+'». Prüfen Sie, ob noch klar ist, von wem die Rede ist. Erweitern Sie bei Bedarf die Auswahl um die zugehörigen Wörter.'
 }
 return {titel,grund,weiter,farbe}
}

async function zeigeBelegwechsel(area,ziel,alt,wortlaut){
 const dialog=document.createElement('dialog')
 dialog.className='fortschritt belegwechsel'
 dialog.setAttribute('aria-label','Zitat ersetzt')
 function zeile(el,typ,text,klasse=''){
  const kind=document.createElement(typ)
  kind.className=klasse
  kind.textContent=text
  el.append(kind)
  return kind
 }
 const kopf=zeile(dialog,'div','','wechselKopf')
 zeile(kopf,'h3','Zitat ersetzt')
 const zu=zeile(kopf,'button','Schliessen')
 zu.onclick=()=>dialog.close()
 const ausgabe=zeile(dialog,'div','Beide Belege werden verglichen …','wechselErgebnis')
 ausgabe.setAttribute('aria-live','polite')
 if(ziel.satz){
  zeile(dialog,'b','Ihre Aussage '+ziel.nummer)
  zeile(dialog,'p',ziel.satz)
 }
 zeile(dialog,'b','Bisheriger Beleg')
 zeile(dialog,'p',alt.alt,'zuvor')
 zeile(dialog,'b','Neuer Beleg')
 zeile(dialog,'p',wortlaut,'neuerBeleg')
 const quelleInfo=zeile(dialog,'p','','wechselQuelle')
 const bearbeiten=zeile(dialog,'button','Antwort überarbeiten')
 bearbeiten.onclick=()=>{
  dialog.close()
  area.focus({preventScroll:true})
  area.setSelectionRange(alt.start+wortlaut.length,alt.start+wortlaut.length)
  area.scrollIntoView({block:'center'})
 }
 const verlassen=()=>dialog.close()
 window.addEventListener('hashchange',verlassen)
 dialog.onclose=()=>{
  window.removeEventListener('hashchange',verlassen)
  dialog.remove()
 }
 document.body.append(dialog)
 dialog.showModal()
 const neu=leseBelege(wortlaut).zitate[0]
 if(!neu){
  ausgabe.textContent='Prüfen Sie die Anführungszeichen und die Versangabe. Das neue Zitat konnte nicht eindeutig gelesen werden.'
  return
 }
 neu.pruefung=pruefeQuelle(neu)
 const original=alt.z
 const korrekt=z=>z.pruefung.art==='richtig'&&z.stelle?.k
 quelleInfo.textContent=korrekt(neu)
  ?(korrekt(original)?'Die neue Quellenangabe stimmt mit dem Wortlaut überein.':'Die Fundstelle ist jetzt vollständig und stimmt mit dem Wortlaut überein.')
  :'Prüfen Sie die Quelle. '+neu.pruefung.info
 if(!ziel.satz){
  ausgabe.textContent='Noch fehlt eine eigene Aussage. Formulieren Sie zuerst, was das Zitat zeigen soll.'
  return
 }
 try{
  const eingaben=[ziel.satz,original.zitat,neu.zitat].map(s=>s.slice(0,420))
  const [vektoren,daten]=await analysieren(eingaben,t=>{ausgabe.textContent=t})
  if(!dialog.open)return
  const [urteil]=sinnvergleich(area.id,[ziel.satz],[[vektoren[0]],daten])
  const pruefen=(z,i)=>belegWirkung(area.id,z,urteil,vektoren[0],vektoren[i],ziel.satz)
  const ergebnis=wechselUrteil(area.id,urteil,original,neu,pruefen(original,1),pruefen(neu,2),ziel.satz)
  ausgabe.replaceChildren()
  ausgabe.classList.add(ergebnis.farbe)
  zeile(ausgabe,'b',ergebnis.titel)
  zeile(ausgabe,'p',ergebnis.grund)
  zeile(ausgabe,'b','Was Sie noch prüfen können')
  zeile(ausgabe,'p',ergebnis.weiter)
 }catch{
  ausgabe.textContent='Der automatische Vergleich ist derzeit nicht verfügbar. Welche Wörter der neuen Passage stützen Ihre Aussage genauer?'
 }
}
