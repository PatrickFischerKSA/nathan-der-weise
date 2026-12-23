const $=id=>document.getElementById(id), keys=Object.keys(werk), roman=['','I','II','III','IV','V']
const state={}, storageKey='nathan-werkstatt-v1'
let persistent=true
try{Object.assign(state,JSON.parse(localStorage.getItem(storageKey)))}catch{persistent=false}
const label=k=>'Akt '+roman[k[0]]+' · '+k.slice(2)+'. Auftritt'
const answers=Object.values(werk).flatMap(s=>s.q)
function fields(k){
 const questions=werk[k].q
 const note='N'+k
 if(questions.length && !Object.hasOwn(state,note))return questions
 return [...questions,[note,'Welche Textstelle fällt Ihnen auf? Halten Sie Ihre Beobachtung fest.',[]]]
}
function tag(id){
 if(id.startsWith('N'))return 'Eigene Notiz'
 if(id.startsWith('Ring'))return 'Lob und Tadel · Rolle '+id.split('.')[1]
 return 'Blatt '+id.split('.')[0]+' · Frage '+id.split('.')[1]
}
function questionRef([key,first,last]){
 const numbers=versnummern[key]
 const start=numbers[first],end=numbers[last]
 return roman[key[0]]+','+key.slice(2)+' · V. '+start+(start===end?'':'–'+end)
}
function update(){
 const completed=answers.filter(([id])=>state[id]?.trim())
 const done=new Set(completed.map(([id])=>id.startsWith('Ring.')?'Ring':id)).size
 const total=answers.length-5
 $('progress').innerHTML='<progress value="'+done+'" max="'+total+'"></progress>'+done+' von '+total+' erledigt'
 $('saved').textContent=persistent?'Lokal gespeichert':'Speichern nicht möglich'
}
function render(){
 const k=Object.hasOwn(werk,location.hash.slice(1))?location.hash.slice(1):'1.1'
 const a=k[0],s=werk[k],index=keys.indexOf(k)
 document.title=s.title+' · Nathan der Weise'
 $('acts').innerHTML=roman.slice(1).map((r,i)=>'<a href="#'+(i+1)+'.1" '+(a==i+1?'aria-current="page"':'')+'>Akt '+r+'</a>').join('')
 $('scene').replaceChildren(...keys.filter(x=>x[0]===a).map(x=>new Option(x.slice(2)+'. Auftritt · '+werk[x].title,x)))
 $('scene').value=k
 showClips(k)
 for(const [id,d] of [['prev',-1],['next',1]]){
  $(id).disabled=!keys[index+d]
  $(id).onclick=()=>location.hash=keys[index+d]
 }
 $('source').href='https://projekt-gutenberg.org/authors/gotthold-ephraim-lessing/books/nathan-der-weise/chapter/'+(+a+2)
 loadText(k)
 $('tasks').textContent=s.q.length?'Aufgaben ('+s.q.length+')':'Notizen'
 const panel=$('questions')
 panel.replaceChildren()
 $('quoteTarget').replaceChildren(...fields(k).map(([id])=>new Option(tag(id),id)))
 if(k==='3.7'){
  const jump=document.createElement('button')
  jump.textContent='Zum Beginn der Parabel ↓'
  jump.onclick=scrollToParable
  panel.append(jump,document.createElement('p'))
 }
 if(!s.q.length)panel.innerHTML='<p class="hint">Für diesen Auftritt gibt es keine eigene Arbeitsblattfrage.</p>'
 for(const [id,text] of fields(k)){
  if(a==='2' && id.startsWith('III.'))panel.insertAdjacentHTML('beforeend','<h3>Vertiefung aus Blatt III</h3>')
  if(id==='Ring.1')panel.insertAdjacentHTML('beforeend','<h3>Lob und Tadel</h3><p>Wählen Sie eine der sechs Rollen. Sie zählen zusammen als eine Aufgabe. Begründen Sie Ihr Urteil mit einer Stelle aus der Parabel.</p>')
  const area=document.createElement('textarea')
  area.id=id
  area.setAttribute('aria-label',tag(id)+' – '+text)
  const targets=fragenZiele[id]
  if(targets){
   const group=document.createElement('div')
   group.className='question'
   group.id='question-'+id
   targets.forEach((target,i)=>{
    const title=target[3]
    const btn=document.createElement('button')
    btn.className=i?'related':'prompt'
    const ref=questionRef(target)
    if(i)btn.textContent=(title==='Text'?'Zum Text · '+target[4]:'▶ '+title)+' · '+ref
    else{
     const caption=document.createElement('b')
     caption.textContent=tag(id)+(title==='Text'?' · Zum Text':' · ▶ Text und Film')
     const source=document.createElement('span')
     source.className='questionRef'
     source.textContent=ref
     btn.append(caption,source,text)
    }
    btn.onclick=()=>jumpToQuestion(id,i)
    group.append(btn)
   })
   const cut={
    'II.1':'Die Heiratspläne und die Bedingungen für die Eheschliessung fehlen im Film. Der Ausschnitt zeigt den Gesprächsrahmen.',
    'II.2':'Der Film kürzt das Gespräch über die Konfession der Eheleute. Lesen Sie dazu den zweiten Beleg.',
    'II.3':'Die politischen Einzelheiten zu Acca stehen nur im Lesetext.',
    'II.13':'Die Antwort des Tempelherrn am Ende des Auftritts fehlt im Film. Lesen Sie auch den letzten markierten Vers.',
    'II.14':'Nathans Antwort zu Saladin fehlt im Film. Die beiden Ausschnitte zeigen die Einladung und das spätere Gespräch.'
   }[id]
   if(cut || targets[0][3]==='Text'){
    const info=document.createElement('div')
    info.className='hint'
    info.textContent=cut||'Diese Passage fehlt im Film. Die weiteren Links zeigen verwandte Szenen.'
    group.firstChild.after(info)
   }
   panel.append(group)
  }else{
   const l=document.createElement('label')
   l.htmlFor=id
   l.innerHTML='<b>'+tag(id)+'</b>'
   l.append(text)
   panel.append(l)
  }
  area.placeholder='Ihre Antwort …'
  area.value=state[id]||''
  area.setSelectionRange(area.value.length,area.value.length)
  area.onfocus=()=>{$('quoteTarget').value=id}
  area.oninput=()=>{
   state[id]=area.value
   try{localStorage.setItem(storageKey,JSON.stringify(state));persistent=true}catch{persistent=false}
   update()
  }
  panel.append(area)
  if(targets)attachFeedback(area,panel)
 }
 panel.scrollTop=0
 update()
 if(location.hash)window.scrollTo(0,Math.min(scrollY,document.querySelector('nav').offsetTop))
}
$('scene').onchange=e=>location.hash=e.target.value
window.onhashchange=()=>{
 if(!$('movie').hidden) closeMovie()
 render()
}
for(const [id,d] of [['minus',-2],['plus',2]])$(id).onclick=()=>{
 const size=parseFloat(getComputedStyle($('reading')).fontSize)
 $('reading').style.fontSize=Math.min(32,Math.max(16,size+d))+'px'
}
$('book').onclick=()=>{
 const list=$('entries')
 list.replaceChildren()
 const intro=document.createElement('section')
 intro.innerHTML='<h3>Einführung · Lessing hören</h3>'
 for(const f of hoerfragen){
  const link=document.createElement('a'),p=document.createElement('p')
  link.href='einfuehrung.html#'+f.id
  link.textContent=f.q
  p.textContent=hoerAntwort(f.id)||'—'
  intro.append(link,p)
 }
 list.append(intro)
 const geschichte=document.createElement('section')
 geschichte.id='geschichtsheft'
 const titel=document.createElement('h3')
 titel.textContent='Geschichte · Jerusalem im Wandel'
 geschichte.append(titel)
 for(const {id,frage} of geschichtsfragen){
  const link=document.createElement('a')
  link.href='geschichte.html#'+id
  link.textContent=frage
  const antwort=document.createElement('p')
  antwort.textContent=geschichtsAntwort(id)||'—'
  geschichte.append(link,antwort)
 }
 const ortstitel=document.createElement('h3')
 ortstitel.textContent='Jerusalem · Bildfragen'
 geschichte.append(ortstitel)
 for(const [id,f] of Object.entries(ortsfragen)){
  const link=document.createElement('a'),antwort=document.createElement('p')
  link.href='geschichte.html#bild-'+id
  link.textContent=f.title+' · '+f.q
  antwort.textContent=geschichtsAntwort('bild-'+id)||'—'
  geschichte.append(link,antwort)
 }
 list.append(geschichte)
 for(const k of keys){
  if(!werk[k].q.length&&!state['N'+k]?.trim())continue
  list.insertAdjacentHTML('beforeend','<h3><a href="#'+k+'">'+label(k)+' · '+werk[k].title+'</a></h3>')
  for(const [id,t] of fields(k)){
   const q=document.createElement('div'),p=document.createElement('p')
   if(fragenZiele[id]){
    const link=document.createElement('button')
    link.className='prompt'
    link.textContent=tag(id)+' — '+t
    link.onclick=()=>{
     $('notes').close()
     if(location.hash!=='#'+k){
      history.pushState(null,'','#'+k)
      if(!$('movie').hidden)closeMovie()
      render()
     }
     jumpToQuestion(id,0)
    }
    const sources=document.createElement('div')
    sources.className='questionRef'
    sources.textContent=fragenZiele[id].map((target,i)=>
     (i?(target[4]||target[3])+' · ':'')+questionRef(target)
    ).join('  /  ')
    q.append(link,sources)
   }else q.textContent=tag(id)+' — '+t
   p.textContent=state[id]||'—'
   list.append(q,p)
  }
 }
 $('notes').showModal()
 $('notes').scrollTop=0
}
$('entries').onclick=e=>{if(e.target.closest('a'))$('notes').close()}
$('people').onclick=()=>$('cast').showModal()
$('print').onclick=()=>{
 $('notes').close()
 $('notes').show()
 window.onafterprint=()=>{$('notes').close();$('notes').showModal()}
 window.print()
}
$('download').onclick=()=>{
 const a=document.createElement('a')
 a.download='Nathan-der-Weise.txt'
 a.href=URL.createObjectURL(new Blob(['Nathan der Weise\n\n'+$('entries').innerText],{type:'text/plain;charset=utf-8'}))
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
const video=$('player')

// Sekunden in der veröffentlichten Bühnenaufnahme. Null kennzeichnet gestrichene Szenen.
const starts={
 '1.1':116,'1.2':712,'1.3':1300,'1.4':1725,'1.5':1805,'1.6':2418,
 '2.1':2673,'2.2':3048.65,'2.3':3512,'2.4':3637,'2.5':3736,
 '2.6':4229,'2.7':4275,'2.8':4363,'2.9':4379,
 '3.1':4786,'3.2':5169.8,'3.3':5600,'3.4':5769,'3.5':5961,
 '3.6':6208,'3.7':6326,'3.8':7000,'3.9':7260,'3.10':7420,
 '4.1':7850,'4.2':8033.6,'4.3':8557,'4.4':8655,'4.5':9108,
 '4.6':9195,'4.7':9366,'4.8':10078,
 '5.1':null,'5.2':null,'5.3':10188.44,'5.4':10320.8,'5.5':10331,
 '5.6':10619,'5.7':10919,'5.8':11043
}
const clock=t=>new Date(t*1000).toISOString().slice(11,19)
// Verse am originalen Zeilenumbruch trennen. Rollen und Regie bleiben unverändert.
let displayedKey, verses=[], highlighted=null, follow=true
const filmScenes=keys.filter(k=>starts[k]!=null)
const reader=$('reading')
const quoteBar=$('quoteBar')
let quotation=null
function dismissQuote(){
 if(!quotation)return
 quotation=null
 quoteBar.hidden=true
 const sel=window.getSelection()
 if(reader.contains(sel.anchorNode))sel.removeAllRanges()
}
// Nur tatsächlich markierte Zeichen zählen, auch an den Grenzen der Auswahl.
function verseReference(range){
 const numbers=[]
 for(const line of reader.querySelectorAll('[data-vers]')){
  if(!range.intersectsNode(line))continue
  const nodes=document.createTreeWalker(line,NodeFilter.SHOW_TEXT)
  while(nodes.nextNode()){
   const node=nodes.currentNode
   if(node.parentElement.closest('.speaker,.regie') || !range.intersectsNode(node))continue
   const start=node===range.startContainer?range.startOffset:0
   const end=node===range.endContainer?range.endOffset:node.length
   if(/[a-zäöüß0-9]/i.test(node.data.slice(start,end))){
    numbers.push(line.dataset.vers)
    break
   }
  }
 }
 if(!numbers.length)return ''
 const first=numbers[0],last=numbers.at(-1)
 return ', V. '+first+(first===last?'':'–'+last)
}
function captureQuote(){
 const selection=window.getSelection()
 if(!selection.rangeCount || selection.isCollapsed || !reader.contains(selection.anchorNode) || !reader.contains(selection.focusNode))return
 const fragment=selection.getRangeAt(0).cloneContents()
 fragment.querySelectorAll('.jumpHint').forEach(node=>node.remove())
 fragment.querySelectorAll('br,p').forEach(node=>node.after('\n'))
 const text=fragment.textContent.split(/\n/).map(row=>row.trim().replace(/\s+/g,' ')).filter(Boolean).join('\n')
 if(!text)return
 quotation={text,source:'Akt '+roman[displayedKey[0]]+', '+displayedKey.slice(2)+'. Auftritt'+verseReference(selection.getRangeAt(0))}
 const ziel=$('quoteTarget')
 const vergleich=ziel.querySelector('option[value="H.4"]')
 if(displayedKey==='3.7'&&quotation.source.includes(', V. ')){
  if(!vergleich)ziel.add(new Option('Vergleichsfrage · Mendelssohn und Ringparabel','H.4'))
  if(!ziel.querySelector('[data-religion]')){
   for(const f of geschichtsfragen.filter(x=>x.info)){
    const option=new Option('Religionen · '+f.info+' · '+f.titel,'religion-'+f.id)
    option.dataset.religion=f.id
    ziel.add(option)
   }
  }
 }else{
  vergleich?.remove()
  ziel.querySelectorAll('[data-religion]').forEach(o=>o.remove())
 }
 $('quoteSource').textContent=quotation.source
 $('quotePreview').textContent='«'+text+'»'
 quoteBar.hidden=false
}
document.addEventListener('selectionchange',captureQuote)
document.addEventListener('pointerdown',e=>{
 if(!quoteBar.contains(e.target) && !reader.contains(e.target))dismissQuote()
})
reader.addEventListener('click',()=>{
 if(window.getSelection().isCollapsed)dismissQuote()
})
$('dismissQuote').onclick=dismissQuote
$('insertQuote').onclick=()=>{
 if(!quotation)return
 const religion=$('quoteTarget').selectedOptions[0]?.dataset.religion
 if(religion){
  try{
   sessionStorage.setItem('religionszitat','«'+quotation.text+'» (Lessing, Nathan der Weise, '+quotation.source+')')
   location.href='geschichte.html?zitat=ring#'+religion
  }catch{
   $('quoteSource').textContent='Öffnen Sie die Ringparabel direkt bei der Verständnisfrage.'
  }
  return
 }
 if($('quoteTarget').value==='H.4'){
  try{
   sessionStorage.setItem('ringzitat','«'+quotation.text+'» (Lessing, Nathan der Weise, '+quotation.source+')')
   location.href='einfuehrung.html?zitat=ring#H.4'
  }catch{
   $('quoteSource').textContent='Die Übergabe ist blockiert. Öffnen Sie die Ringparabel direkt bei der Vergleichsfrage.'
  }
  return
 }
 const area=$($('quoteTarget').value)
 zitatEinfuegen(area,area.selectionEnd,quotation)
}
function zitatEinfuegen(area,pos,zitat){
 const left=area.value.slice(0,pos),right=area.value.slice(pos)
 const before=left && !/[\s(\[]$/.test(left)?' ':''
 const after=right && !/^[\s.,!?;:)\]]/.test(right)?' ':''
 const citation=before+'«'+zitat.text+'» ('+zitat.source+')'+after
 zitatSchreiben(area,pos,pos,citation)
}
function zitatSchreiben(area,start,end,citation){
 dismissQuote()
 area.setRangeText(citation,start,end,'end')
 area.dispatchEvent(new Event('input',{bubbles:true}))
 area.focus({preventScroll:true})
 area.scrollIntoView({block:'nearest'})
}
function loadText(k){
 dismissQuote()
 displayedKey=k
 highlighted=null
 verses=verseAufbauen(reader,k)
 $('readLabel').textContent=k===$('scene').value?'Lesetext':roman[k[0]]+','+k.slice(2)
 const timings=zeitmarken[k]
 if(timings && timings.count===verses.length){
  for(const [start,,index] of timings.cues){
   const verse=verses[index]
   verse.dataset.start=start
   verse.setAttribute('role','button')
   verse.tabIndex=-1
   verse.title='Film ab '+clock(start/100)+' abspielen'
  }
  reader.querySelector('[data-start]').tabIndex=0
 }
 const hint=document.createElement('div')
 hint.className='jumpHint'
 hint.textContent=(timings?'Grüner Strich · Klick startet den Film. ':'')+'Markieren Sie Text, um ihn mit Quellenangabe zu zitieren.'
 reader.prepend(hint)
 reader.scrollTop=0
}
function sceneEnd(k){
 return keys.slice(keys.indexOf(k)+1).map(x=>starts[x]).find(t=>t!=null)??11596.28
}
// Filmziele der Feedback-Popups. Der Film folgt den Zeitmarken, nicht der
// Druckreihenfolge (einige Verse wurden in der Inszenierung umgestellt).
function tippSequenzen(k,a,b){
 const nummern=versnummern[k],zeiten=zeitmarken[k]?.cues
 if(!zeiten||!nummern||!(a>0&&b>=a))return []
 const indices=[]
 nummern.forEach((n,i)=>{
  const ende=k==='1.1'&&i===195?n+1:n
  if(n<=b&&ende>=a)indices.push(i)
 })
 if(!indices.length)return []
 const first=indices[0],last=indices.at(-1)
 const gruppen=[]
 let gruppe=null
 for(const cue of zeiten){
  if(cue[2]<first||cue[2]>last){
   gruppe=null
   continue
  }
  if(!gruppe){gruppe=[];gruppen.push(gruppe)}
  gruppe.push(cue)
 }
 const vorhanden=new Set(gruppen.flat().map(c=>c[2]))
 const gekuerzt=indices.some(i=>!vorhanden.has(i))
 return gruppen.map(g=>({
  key:k,first,last,anker:g[0][2],gekuerzt,
  start:Math.max(starts[k],g[0][0]/100),
  end:Math.min(sceneEnd(k),g.at(-1)[1]/100),
  ref:roman[k[0]]+','+k.slice(2)+' · V. '+a+(a===b?'':'–'+b)
 })).filter(s=>s.end>s.start)
}
// Nur im laufenden Film die Stelle merken, von der das Popup geöffnet wurde.
let rueckziel=null
function merkeStelle(area,stelle){
 const btn=$('zurAntwort')
 rueckziel=stelle?{area,...stelle,wert:area.value,scroll:area.scrollTop}:null
 btn.hidden=!rueckziel
 if(!rueckziel)return
 const name={antwort:'Zur Antwort',auswahl:'Zur markierten Stelle',aussage:'Zur Aussage',zitat:'Zum Zitat',quelle:'Zur Quellenangabe',verbesserung:'Zur Verbesserung',vergleich:'Zum Belegvergleich'}[stelle.typ]
 btn.textContent='↩ '+name+' zurück'
 btn.title=tag(area.id)+(stelle.vergleich?' · Belegvergleich erneut öffnen':stelle.mark?' · Verbesserung erneut anzeigen':' · Markierte Stelle bearbeiten')
}
function merkeAntwort(id){
 const area=$(id)
 if(!area||!$('questions').contains(area))return
 const start=area.selectionStart,end=area.selectionEnd
 merkeStelle(area,{start,end,typ:start===end?'antwort':'auswahl'})
}
function zielBereich({area,wert,start,end}){
 const neu=area.value
 if(neu===wert)return [start,end]
 // Einfügungen vor der Stelle verschieben auch den Rücksprung.
 const verschiebung=neu.length-wert.length
 if(neu.startsWith(wert.slice(0,end)))return [start,end]
 if(neu.endsWith(wert.slice(start)))return [start+verschiebung,end+verschiebung]
 const teil=wert.slice(start,end),i=neu.indexOf(teil)
 if(i>=0&&i===neu.lastIndexOf(teil))return [i,i+teil.length]
 // Nach einer Änderung der Stelle keinen fremden Text zum Überschreiben auswählen.
 return [area.selectionStart,area.selectionStart]
}
$('zurAntwort').onclick=()=>{
 const ziel=rueckziel
 if(!ziel?.area.isConnected)return
 const {area,typ,scroll}=ziel
 const [start,end]=zielBereich(ziel)
 schliesseTipp()
 dismissQuote()
 closeMovie()
 $('quoteTarget').value=area.id
 if(ziel.vergleich&&area.value===ziel.wert){
  ziel.vergleich()
  return
 }
 if(ziel.mark?.isConnected&&area.value===ziel.wert){
  ziel.mark.scrollIntoView({block:'center',behavior:'instant'})
  ziel.mark.focus({preventScroll:true})
  ziel.mark.click()
  return
 }
 area.focus({preventScroll:true})
 area.setSelectionRange(start,end)
 const layer=area.previousElementSibling
 const mark=[...layer.querySelectorAll('mark.'+typ)].find(m=>+m.dataset.start===start)
 area.scrollTop=mark?Math.max(0,mark.offsetTop-area.clientHeight/3):scroll
 layer.scrollTop=area.scrollTop
 area.scrollIntoView({block:'center',behavior:'instant'})
}
function tippAbspielen(area,seq,stelle){
 const {key:k,first,last,anker,start,end,ref}=seq
 merkeStelle(area,stelle)
 schliesseTipp()
 area.blur()
 dismissQuote()
 $('quoteTarget').value=area.id
 if(displayedKey!==k)loadText(k)
 reader.querySelectorAll('.passage').forEach(el=>el.classList.remove('passage'))
 $('questions').querySelectorAll('.chosen').forEach(el=>el.classList.remove('chosen'))
 verses.slice(first,last+1).forEach(el=>el.classList.add('passage'))
 setFollow(true)
 if(matchMedia('(max-width:959px)').matches)$('controls').open=false
 openMovie({key:k,name:tag(area.id)+' · '+ref,start,end,question:true})
 const panel=$('questions')
 panel.scrollTop+=area.getBoundingClientRect().top-panel.getBoundingClientRect().top-10
 reader.scrollBy({top:verses[anker].getBoundingClientRect().top-reader.getBoundingClientRect().top-18,behavior:'instant'})
 $('player').focus({preventScroll:true})
}
// Im Popup bleibt die Zielantwort fest mit der ursprünglichen Frage verbunden.
function zitatZiel(stelle,teile,befund,text){
 // Die ganze Aussage kann durch einen eingeschobenen Beleg in mehrere
 // farbige Bereiche geteilt sein. Alle führen zum selben Aussageende.
 const beleg=befund.zitate.find(z=>z===stelle||z.stelle===stelle)??stelle
 const direkt=teile.indexOf(stelle)
 const index=direkt>=0?direkt:beleg.bezug??zuordnung(beleg,teile,text)
 // Nur Belege derselben Aussage anbieten, einschliesslich manueller Zuordnungen.
 function kandidaten(){
  return befund.zitate.flatMap((z,i)=>{
   if(z!==beleg&&(!teile[index]||(z.bezug??zuordnung(z,teile,text))!==index))return []
   const start=Math.min(z.start,z.stelle?.start??z.start)
   const end=Math.max(z.end,z.stelle?.end??z.end)
   return [{start,end,nr:i+1,aktiv:z===beleg,alt:text.slice(start,end),z}]
  })
 }
 if(teile[index])return {pos:teile[index].end,nummer:index+1,satz:teile[index].satz,kandidaten}
 // Ohne eigene Aussage den vorhandenen Beleg samt Quelle zusammenlassen.
 return {pos:Math.max(beleg.end,beleg.stelle?.end??0),kandidaten}
}
function popupZitat(block,area,k,a,b,ziel){
 const auswahl=document.createElement('details')
 auswahl.className='popupZitat'
 const titel=document.createElement('summary')
 titel.textContent='Zitat auswählen'
 auswahl.append(titel)
 block.append(auswahl)
 auswahl.ontoggle=()=>{
  if(!auswahl.open||auswahl.childElementCount>1)return
  const szene=document.createElement('div')
  verseAufbauen(szene,k)
  const zeilen=[]
  let wortlaut=''
  for(const zeile of szene.querySelectorAll('[data-vers]')){
   const nr=Number(zeile.dataset.vers)
   if(nr<a||nr>b)continue
   zeile.querySelectorAll('.speaker,.regie').forEach(el=>{
    if(el.matches('.speaker')&&el.nextSibling?.nodeType===Node.TEXT_NODE){
     el.nextSibling.data=el.nextSibling.data.replace(/^\s*\.\s*/,'')
    }
    el.remove()
   })
   const rede=zeile.textContent.trim().replace(/\s+/g,' ')
   if(!woerter(rede).length)continue
   if(wortlaut)wortlaut+='\n'
   const start=wortlaut.length
   wortlaut+=rede
   zeilen.push({nr,start,end:wortlaut.length})
  }
  if(!zeilen.length){
   auswahl.append('Kein zitierbarer Vers gefunden.')
   return
  }
  const info=document.createElement('p')
  info.textContent='Für ein kürzeres Zitat markieren Sie den gewünschten Ausschnitt. Ohne Markierung übernehmen Sie die ganze Passage.'
  const feld=document.createElement('textarea')
  feld.readOnly=true
  feld.rows=Math.min(7,zeilen.length+1)
  feld.setAttribute('aria-label','Originaltext zum Zitieren')
  feld.value=wortlaut
  const quelleZeile=document.createElement('div')
  quelleZeile.setAttribute('aria-live','polite')
  const knopf=document.createElement('button')
  knopf.type='button'
  const kandidaten=ziel.kandidaten()
  const ersetzen=document.createElement('button')
  ersetzen.type='button'
  ersetzen.className='belegErsetzen'
  ersetzen.textContent='Zitat und Quelle ersetzen'
  let bisher=kandidaten.find(k=>k.aktiv)??(kandidaten.length===1?kandidaten[0]:null)
  function lesen(){
   const von=feld.selectionStart,bis=feld.selectionEnd
   const ganz=von===bis
   const text=ganz?wortlaut:wortlaut.slice(von,bis).trim()
   const stellen=ganz?zeilen:zeilen.filter(z=>{
    const l=Math.max(von,z.start),r=Math.min(bis,z.end)
    return l<r&&woerter(wortlaut.slice(l,r)).length
   })
   const source=stellen.length?quelle({k,a:stellen[0].nr,b:stellen.at(-1).nr}):''
   quelleZeile.textContent=source||'Markieren Sie mindestens ein Wort.'
   knopf.disabled=!source
   ersetzen.disabled=!source||!bisher
   knopf.textContent=ganz?'Passage als Zitat übernehmen':'Auswahl als Zitat übernehmen'
   return {text,source}
  }
  for(const event of ['selectionchange','select','keyup','pointerup'])feld.addEventListener(event,lesen)
  function uebernehmen(alt){
   const zitat=lesen()
   if(!zitat.source||!area.isConnected)return
   if(alt&&area.value.slice(alt.start,alt.end)!==alt.alt){
    quelleZeile.textContent='Die Antwort wurde geändert. Öffnen Sie den Hinweis erneut.'
    return
   }
   knopf.closest('dialog')?.close()
   schliesseTipp()
   if(!alt)return zitatEinfuegen(area,ziel.pos,zitat)
   const wortlautNeu='«'+zitat.text+'»',quelleNeu='('+zitat.source+')'
   const {z,start,end}=alt
   // Satzzeichen zwischen Zitat und Fundstelle gehören zum eigenen Text.
   const s=z.stelle
   let neu=wortlautNeu+' '+quelleNeu
   if(s){
    const vor=s.end<=z.start
    const zwischen=vor?area.value.slice(s.end,z.start):area.value.slice(z.end,s.start)
    if(zwischen.trim())neu=vor?quelleNeu+zwischen+wortlautNeu:wortlautNeu+zwischen+quelleNeu
   }
   zitatSchreiben(area,start,end,neu)
   zeigeBelegwechsel(area,ziel,alt,neu)
  }
  knopf.onclick=()=>uebernehmen(null)
  ersetzen.onclick=()=>{if(bisher)uebernehmen(bisher)}
  const ort=ziel.nummer?'Nach Aussage '+ziel.nummer:'Nach dem markierten Beleg'
  auswahl.append(info,feld,quelleZeile,knopf,ort+' · '+tag(area.id))
  if(kandidaten.length){
   const tausch=document.createElement('section')
   tausch.className='belegTausch'
   const vorschau=document.createElement('blockquote')
   vorschau.setAttribute('aria-live','polite')
   tausch.append('Stattdessen vorhandenen Beleg ersetzen')
   if(kandidaten.length>1){
    const liste=document.createElement('select')
    liste.setAttribute('aria-label','Zu ersetzendes Zitat')
    liste.add(new Option('Zitat auswählen …',''))
    for(const k of kandidaten)liste.add(new Option('Zitat '+k.nr+' · '+k.z.zitat.slice(0,60),k.nr))
    liste.value=bisher?.nr??''
    liste.onchange=()=>{
     bisher=kandidaten.find(k=>k.nr===Number(liste.value))
     vorschau.textContent=bisher?.alt??''
     lesen()
    }
    tausch.append(liste)
   }
   vorschau.textContent=bisher?.alt??''
   tausch.append(vorschau,ersetzen)
   auswahl.append(tausch)
  }
  lesen()
 }
}
function tippFilmLinks(text,area,stelle){
 const links=[...text.querySelectorAll('a[data-filmstelle]')]
 const gesehen=new Set()
 function knopf(seq,bezeichnung){
  const btn=document.createElement('button')
  btn.type='button'
  btn.className='tippFilm'
  btn.textContent='▶ '+bezeichnung+' · '+clock(seq.start)
  btn.setAttribute('aria-label',bezeichnung+' · '+seq.ref+' · '+clock(seq.start)+' bis '+clock(seq.end))
  btn.onclick=()=>{
   const dialog=btn.closest('dialog')
   const scroll=dialog?.scrollTop
   dialog?.close()
   const ziel=stelle.vergleich?{...stelle,vergleich:()=>stelle.vergleich(btn,scroll)}:stelle
   tippAbspielen(area,seq,ziel)
  }
  return btn
 }
 function notiz(el,s){
  const hinweis=document.createElement('div')
  hinweis.className='tippFilmInfo'
  hinweis.textContent=s
  el.append(hinweis)
 }
 for(const link of links){
  const ref=link.dataset.filmstelle
  if(gesehen.has(ref))continue
  gesehen.add(ref)
  const [k,a,b]=ref.split(':')
  const sequenzen=tippSequenzen(k,+a,+b)
  const block=document.createElement('div')
  link.after(block)
  if(stelle.ziel)popupZitat(block,area,k,+a,+b,stelle.ziel)
  if(!sequenzen.length){
   notiz(block,'Für diese Verse gibt es keine direkte Filmsequenz.')
   continue
  }
  if(sequenzen[0].gekuerzt)notiz(block,'Im Film ist nur ein Teil der Passage zu sehen.')
  sequenzen.forEach((seq,i)=>block.append(knopf(seq,'Ansehen und mitlesen'+(sequenzen.length>1?' · Teil '+(i+1):''))))
 }
 if(text.querySelector('.tippFilm'))return
 // Bei fehlenden oder nicht lokalisierbaren Zitaten nur als Kontext anbieten.
 const optionen=fragenZiele[area.id].filter(t=>t[3]!=='Text')
 const ort=links[0]?.dataset.filmstelle.split(':')[0]
 optionen.sort((a,b)=>Number(b[0]===ort)-Number(a[0]===ort))
 for(const [k,i,j,titel] of optionen){
  if(stelle.vergleich&&k!==ort)continue
  const seq=tippSequenzen(k,versnummern[k][i],versnummern[k][j])[0]
  if(!seq)continue
  notiz(text,'Verwandte Szene · '+(titel||werk[k].title)+' · '+seq.ref)
  text.append(knopf(seq,'Kontext ansehen und mitlesen'))
  break
 }
}
function jumpToQuestion(id,index){
 $('quoteTarget').value=id
 const [k,first,last,title]=fragenZiele[id][index]
 const group=$('question-'+id)
 const panel=$('questions')
 const textOnly=title==='Text'
 if(textOnly && !$('movie').hidden)closeMovie()
 if(displayedKey!==k)loadText(k)
 reader.querySelectorAll('.passage').forEach(el=>el.classList.remove('passage'))
 panel.querySelectorAll('.chosen').forEach(el=>el.classList.remove('chosen'))
 group.querySelectorAll('button')[index].classList.add('chosen')
 const lines=verses.slice(first,last+1)
 lines.forEach(el=>el.classList.add('passage'))
 let anchor=lines[0]
 if(!textOnly){
  merkeAntwort(id)
  const cues=zeitmarken[k].cues.filter(([, ,n])=>n>=first&&n<=last)
  const start=Math.max(starts[k],cues[0][0]/100)
  const end=Math.min(sceneEnd(k),cues.at(-1)[1]/100)
  anchor=verses[cues[0][2]]
  openMovie({key:k,name:tag(id)+' · '+roman[k[0]]+','+k.slice(2)+' · '+werk[k].title,start,end,question:true})
 }else{
  document.querySelector('.columns').scrollIntoView({block:'start'})
 }
 reader.scrollBy({top:anchor.getBoundingClientRect().top-reader.getBoundingClientRect().top-18,behavior:'instant'})
 panel.scrollTop+=group.getBoundingClientRect().top-panel.getBoundingClientRect().top-12
}
function playVerse(verse){
 const k=displayedKey
 openMovie({key:k,name:label(k)+' · '+werk[k].title,start:Number(verse.dataset.start)/100,end:sceneEnd(k)})
}
reader.addEventListener('click',event=>{
 const verse=event.target.closest('.verse[data-start]')
 if(!verse || event.target.closest('.regie') || !window.getSelection().isCollapsed)return
 playVerse(verse)
})
reader.addEventListener('keydown',event=>{
 const verse=event.target.closest('.verse[data-start]')
 if(!verse || event.shiftKey || event.ctrlKey || event.altKey || event.metaKey)return
 if(event.key==='Enter'||event.key===' '){
  event.preventDefault()
  if(!event.repeat)playVerse(verse)
 }else if(event.key==='ArrowUp'||event.key==='ArrowDown'){
  event.preventDefault()
  const choices=[...reader.querySelectorAll('[data-start]')]
  const next=choices[choices.indexOf(verse)+(event.key==='ArrowUp'?-1:1)]
  if(next)next.focus()
 }
})
reader.addEventListener('focusin',event=>{
 if(!event.target.matches('.verse[data-start]'))return
 const old=reader.querySelector('.verse[tabindex="0"]')
 if(old)old.tabIndex=-1
 event.target.tabIndex=0
})
function markLine(line,instant=false){
 if(line===highlighted&&!instant)return
 highlighted?.classList.remove('spoken')
 highlighted=line
 if(!line)return
 line.classList.add('spoken')
 if(!follow||quotation)return
 const box=reader.getBoundingClientRect(),r=line.getBoundingClientRect()
 if(r.top<box.top+6||r.bottom>box.bottom-Math.min(90,box.height*.19)){
  const gap=Math.max(6,(box.height-r.height)*.32)
  reader.scrollBy({top:r.top-box.top-gap,behavior:instant||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
}
function syncText(instant=false){
 if($('movie').hidden||pending!==null||video.readyState===0)return
 const t=video.currentTime
 if(clip && t>=clip.end){markLine(null);return}
 const k=filmScenes.findLast(key=>starts[key]<=t)
 if(!k||t>=11596.28){markLine(null);return}
 if(k!==displayedKey){
  if(!follow||quotation){markLine(null);return}
  loadText(k)
 }
 const cues=zeitmarken[k]?.cues
 if(!cues){markLine(null);return}
 const now=t*100
 let low=0,high=cues.length
 while(low<high){
  const mid=(low+high)>>1
  if(cues[mid][0]<=now)low=mid+1
  else high=mid
 }
 const cue=cues[low-1]
 markLine(cue&&now<cue[1]?verses[cue[2]]:null,instant)
}
function setFollow(enabled){
 follow=enabled
 $('follow').setAttribute('aria-pressed',String(follow))
 $('follow').textContent=follow?'Mitlaufen ✓':'Mitlaufen'
}
$('follow').onclick=()=>{
 setFollow(!follow)
 if(follow)syncText(true)
 else reader.scrollTo({top:reader.scrollTop,behavior:'instant'})
}
let ticker
video.addEventListener('playing',()=>{
 clearInterval(ticker)
 ticker=setInterval(()=>syncText(),80)
})
video.addEventListener('pause',()=>{clearInterval(ticker);syncText()})
video.addEventListener('seeked',()=>syncText(true))
function scrollToParable(){
 if(displayedKey!=='3.7')loadText('3.7')
 const el=[...$('reading').children].find(p=>p.textContent.includes('Vor grauen Jahren'))
 if(el) $('reading').scrollTop+=el.getBoundingClientRect().top-$('reading').getBoundingClientRect().top-15
}
function showClips(k){
 const box=$('clips')
 box.replaceChildren()
 function add(title,name,start,end,ziel=k){
  const btn=document.createElement('button')
  btn.textContent='▶  '+title+' · '+clock(start)
  btn.onclick=()=>{
   if(displayedKey!==ziel)loadText(ziel)
   openMovie({name,start,end,key:ziel})
   if(k==='3.7' && start===6398) scrollToParable()
   else if(start===starts[k]) $('reading').scrollTop=0
  }
  box.append(btn)
 }
 function note(message){
  const hint=document.createElement('span')
  hint.textContent=message
  box.append(hint)
 }
 if(starts[k]===null){
  note('Dieser Auftritt entfällt in der Inszenierung. Akt V beginnt im Film mit dem dritten Auftritt.')
  add('Zu V,3',label('5.3')+' · '+werk['5.3'].title,starts['5.3'],starts['5.4'],'5.3')
  return
 }
 const end=sceneEnd(k)
 if(k==='5.4') note('Nur Nathans Auftritt ist zu sehen. Das Gespräch mit dem Klosterbruder entfällt.')
 add(k==='5.4'?'Nathans Auftritt':'Auftritt ansehen',label(k)+' · '+(k==='5.4'?'Nathans Auftritt':werk[k].title),starts[k],end)
 if(k==='3.7') add('Zur Erzählung','III,7 · Die Ringparabel ab „Vor grauen Jahren“',6398,end)
 if(k==='5.4') add('Brevier in IV,7','IV,7 · Der Klosterbruder erwähnt das Brevier',10016,starts['4.8'],'4.7')
}
let clip=null,pending=null,stoppAufheben
function setClip(selection){
 stoppAufheben?.()
 stoppAufheben=null
 $('clipStatus').hidden=true
 clip=selection
 if(clip){
  const back=$('zurAntwort')
  stoppAufheben=sequenzStopp(video,{start:clip.start,ende:clip.end},$('clipStatus'),back,
   ()=>pending===null&&video.readyState>=1)
 }
 $('movieTitle').textContent=clip?clip.name:'Film zur Lektüre'
 $('movieInfo').textContent=clip?clock(clip.start)+' – '+clock(clip.end)+(clip.question?' · Pause am Ende der Textstelle':' · Automatische Pause am Ende der Szene'):'3 Std. 15 Min. 37 Sek. · 15 Filmkapitel'
 $('replay').hidden=!clip
}
function seekMovie(){
 if(pending!==null && video.readyState>=1){
  if(Math.abs(video.currentTime-pending)>.001)video.currentTime=pending
  pending=null
 }
}
function openMovie(selection){
 if(selection&&!rueckziel)merkeAntwort($('quoteTarget').value)
 if(selection)video.pause()
 setClip(selection)
 if($('movie').hidden){
  $('controls').open=matchMedia('(min-width: 960px)').matches
  $('movie').hidden=false
  document.querySelector('main').classList.add('watching')
 }
 document.querySelector('.columns').scrollIntoView({block:'start'})
 markLine(null)
 pending=clip?.start??null
 playMovie()
}
function playMovie(){
 $('clipStatus').hidden=true
 $('filmError').hidden=true
 if(!video.src || video.error){
  $('chapters').disabled=true
  nathanFilm.laden(video,pending??video.currentTime)
 }
 seekMovie()
 video.play().catch(error=>{
  if(error.name==='NotAllowedError'&&!$('movie').hidden){
   $('clipStatus').textContent='Zum Starten im Film auf ▶ tippen.'
   $('clipStatus').hidden=false
  }
  if(video.error&&error.name!=='NotAllowedError' && error.name!=='AbortError') $('filmError').hidden=false
 })
}
video.addEventListener('loadstart',()=>{
 $('filmquelle').textContent=video.dataset.filmquelle==='mp4'?'Zur Streamingfassung wechseln':'Zur Originalfassung wechseln'
})
$('filmquelle').onclick=()=>{
 pending=pending??video.currentTime
 nathanFilm.laden(video,pending,video.dataset.filmquelle!=='mp4')
 playMovie()
}
$('film').onclick=()=>openMovie(null)
$('retry').onclick=()=>openMovie(clip)
$('again').onclick=()=>openMovie(clip)
$('continueMovie').onclick=()=>openMovie(null)
video.addEventListener('playing',()=>{$('clipStatus').hidden=true})
video.onerror=()=>{$('filmError').hidden=false}
function closeMovie(){
 setClip(null)
 merkeStelle(null,null)
 video.pause()
 pending=null
 markLine(null)
 if(displayedKey!==$('scene').value)loadText($('scene').value)
 $('movie').hidden=true
 document.querySelector('main').classList.remove('watching')
}
$('hideFilm').onclick=closeMovie
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && quotation){dismissQuote();return}
 if(e.key==='Escape' && !$('movie').hidden && !document.querySelector('dialog[open]') && !document.fullscreenElement) closeMovie()
})
const times=[0,115.2,1803.84,2671.68,3635.52,4784.64,5767.2,6997.88,7849.88,8556.44,9194.36,10188.44,10618.04,11596.28,11726.84]
times.forEach((t,i)=>$('chapters').add(new Option('Kapitel '+(i+1)+' · '+new Date(t*1000).toISOString().slice(11,19),t)))
video.onloadedmetadata=()=>{
 seekMovie()
 $('chapters').disabled=Math.abs(video.duration-11736.88)>2
 $('pip').hidden=!document.pictureInPictureEnabled
}
$('chapters').onchange=e=>{
 setClip(null)
 pending=null
 video.currentTime=+e.target.value
 playMovie()
}
video.ontimeupdate=()=>{
 syncText()
 $('chapters').selectedIndex=times.findLastIndex(t=>t<=video.currentTime)
}
$('pip').onclick=async()=>{if(document.pictureInPictureElement) await document.exitPictureInPicture();else await video.requestPictureInPicture()}
render()

// Direktlink aus dem Lehrpersonenbereich, auch bei geteilten Versen.
if(new URLSearchParams(location.search).get('heft')==='geschichte'){
 $('book').click()
 history.replaceState(null,'',location.pathname+location.hash)
}
const beleg=new URLSearchParams(location.search).get('verse')?.match(/^(\d+)-(\d+)$/)
if(beleg){
 const hits=[...reader.querySelectorAll('[data-vers]')].filter(e=>+e.dataset.vers>=+beleg[1]&&+e.dataset.vers<=+beleg[2])
 hits.forEach(e=>e.closest(".verse").classList.add('passage'))
 hits[0]?.scrollIntoView({block:'center'})
}
