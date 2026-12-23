function verseAufbauen(reader,k){
 const verses=[]
 reader.innerHTML=werk[k].html
 for(const p of reader.querySelectorAll('p:not(.scene)')){
  let group=[]
  function wrap(){
   const words=group.filter(n=>!n.matches?.('.speaker,.regie'))
   if(words.some(n=>/[a-zäöüß]/i.test(n.textContent))){
    const verse=document.createElement('span')
    verse.className='verse'
    group[0].before(verse)
    verse.append(...group)
    verses.push(verse)
   }
   group=[]
  }
  for(const n of [...p.childNodes]){
   if(n.nodeName==='BR') wrap()
   else group.push(n)
  }
  wrap()
 }
 // Die Gutenberg-Zeile mit „Ihn her.“ enthält zwei Druckverse.
 // Beide behalten den gemeinsamen Film- und Fragenindex.
 verses.forEach((line,i)=>{
  const number=versnummern[k][i]
  if(k==='1.1' && i===195){
   const parts=line.textContent.split('Ihn her.')
   const a=document.createElement('span'),b=document.createElement('span')
   a.dataset.vers=number
   b.dataset.vers=number+1
   a.textContent=parts[0].trimEnd()
   b.textContent='Ihn her.'+parts[1]
   line.replaceChildren(a,document.createElement('br'),b)
  }else line.dataset.vers=number
 })
 return verses
}

function lesereferenz(id,a,b){
 const titel=id==='ringleser'?'Lessing, Nathan der Weise, Akt III, 7. Auftritt, V. ':'Porträt Moses Mendelssohn, Abs. '
 return '('+titel+a+(a===b?'':'–'+b)+')'
}
function lesewortlaut(text){
 return text.replace(/\s+/g,' ').trim()
}
function infoboxReferenz(teile){
 return '(Infobox „Drei Religionen im Vergleich“, '+[...new Set(teile.map(t=>t.nr))].join(', ')+')'
}
function leseAuswahl(r,zeilen,id){
 const teile=[]
 for(const {el,nr} of zeilen){
  if(!r.intersectsNode(el))continue
  const teil=r.cloneRange()
  if(!el.contains(r.startContainer))teil.setStart(el,0)
  if(!el.contains(r.endContainer))teil.setEnd(el,el.childNodes.length)
  const wort=lesewortlaut(teil.toString())
  if(wort)teile.push({wort,nr})
 }
 if(!teile.length)return
 const quelle=id==='infobox'
  ?infoboxReferenz(teile)
  :lesereferenz(id,teile[0].nr,teile.at(-1).nr)
 const text=teile.map(t=>t.wort).join(' ')
 if(!/\p{L}/u.test(text))return
 return {von:teile[0].nr,bis:teile.at(-1).nr,zitat:'«'+text+'» '+quelle,vorschau:'«'+(text.length>64?text.slice(0,61)+'…':text)+'» '+quelle}
}
