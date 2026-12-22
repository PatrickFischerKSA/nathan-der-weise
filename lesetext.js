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
