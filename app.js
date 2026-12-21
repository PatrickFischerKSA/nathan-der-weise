const $=id=>document.getElementById(id), keys=Object.keys(werk), roman=['','I','II','III','IV','V']
const state={}, storageKey='nathan-werkstatt-v1'
let persistent=true
try{Object.assign(state,JSON.parse(localStorage.getItem(storageKey)))}catch{persistent=false}
const label=k=>'Akt '+roman[k[0]]+' · '+k.slice(2)+'. Auftritt'
const answers=Object.values(werk).flatMap(s=>s.q)
function fields(k){
 return werk[k].q.length?werk[k].q:[['N'+k,'Welche Textstelle fällt Ihnen auf? Halten Sie Ihre Beobachtung fest.',[]]]
}
function tag(id){
 if(id.startsWith('N'))return 'Eigene Notiz'
 if(id.startsWith('Ring'))return 'Lob und Tadel · Rolle '+id.split('.')[1]
 return 'Blatt '+id.split('.')[0]+' · Frage '+id.split('.')[1]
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
 for(const [id,d] of [['prev',-1],['next',1]]){
  $(id).disabled=!keys[index+d]
  $(id).onclick=()=>location.hash=keys[index+d]
 }
 $('source').href='https://projekt-gutenberg.org/authors/gotthold-ephraim-lessing/books/nathan-der-weise/chapter/'+(+a+2)
 $('reading').innerHTML=s.html
 $('reading').scrollTop=0
 $('tasks').textContent=s.q.length?'Aufgaben ('+s.q.length+')':'Notizen'
 const panel=$('questions')
 panel.replaceChildren()
 if(k==='3.7'){
  const jump=document.createElement('button')
  jump.textContent='Zum Beginn der Parabel ↓'
  jump.onclick=()=>{
   const el=[...$('reading').children].find(p=>p.textContent.includes('Vor grauen Jahren'))
   $('reading').scrollTop+=el.getBoundingClientRect().top-$('reading').getBoundingClientRect().top-15
  }
  panel.append(jump,document.createElement('p'))
 }
 if(!s.q.length)panel.innerHTML='<p class="hint">Für diesen Auftritt gibt es keine eigene Arbeitsblattfrage.</p>'
 for(const [id,text,refs] of fields(k)){
  if(id==='Ring.1')panel.insertAdjacentHTML('beforeend','<h3>Lob und Tadel</h3><p>Wählen Sie eine der sechs Rollen. Sie zählen zusammen als eine Aufgabe. Begründen Sie Ihr Urteil mit einer Stelle aus der Parabel.</p>')
  const l=document.createElement('label'),area=document.createElement('textarea')
  l.htmlFor=area.id=id
  l.innerHTML='<b>'+tag(id)+'</b>'
  l.append(text)
  panel.append(l)
  if(refs.length)panel.insertAdjacentHTML('beforeend','<div class="hint">Dazu auch '+refs.map(x=>'<a href="#'+x+'">'+label(x)+'</a>').join(', ')+'</div>')
  area.placeholder='Ihre Antwort …'
  area.value=state[id]||''
  area.oninput=()=>{
   state[id]=area.value
   try{localStorage.setItem(storageKey,JSON.stringify(state));persistent=true}catch{persistent=false}
   update()
  }
  panel.append(area)
 }
 panel.scrollTop=0
 update()
 if(location.hash)window.scrollTo(0,Math.min(scrollY,document.querySelector('nav').offsetTop))
}
$('scene').onchange=e=>location.hash=e.target.value
window.onhashchange=render
for(const [id,d] of [['minus',-2],['plus',2]])$(id).onclick=()=>{
 const size=parseFloat(getComputedStyle($('reading')).fontSize)
 $('reading').style.fontSize=Math.min(32,Math.max(16,size+d))+'px'
}
$('book').onclick=()=>{
 const list=$('entries')
 list.replaceChildren()
 for(const k of keys){
  if(!werk[k].q.length&&!state['N'+k]?.trim())continue
  list.insertAdjacentHTML('beforeend','<h3><a href="#'+k+'">'+label(k)+' · '+werk[k].title+'</a></h3>')
  for(const [id,t] of fields(k)){
   const q=document.createElement('div'),p=document.createElement('p')
   q.textContent=tag(id)+' — '+t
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
const movieUrl='https://github.com/PatrickFischerKSA/nathan-der-weise/releases/download/film-v1/Nathan.mp4'
function playMovie(){
 $('filmError').hidden=true
 if(!video.src || video.error){
  $('chapters').disabled=true
  video.src=movieUrl
 }
 video.play().catch(error=>{
  if(error.name!=='NotAllowedError' && error.name!=='AbortError') $('filmError').hidden=false
 })
}
$('film').onclick=()=>{
 $('movie').showModal()
 playMovie()
}
$('retry').onclick=playMovie
video.onerror=()=>{$('filmError').hidden=false}
$('movie').onclose=()=>{if(!document.pictureInPictureElement)video.pause()}
const times=[0,115.2,1803.84,2671.68,3635.52,4784.64,5767.2,6997.88,7849.88,8556.44,9194.36,10188.44,10618.04,11596.28,11726.84]
times.forEach((t,i)=>$('chapters').add(new Option('Kapitel '+(i+1)+' · '+new Date(t*1000).toISOString().slice(11,19),t)))
video.onloadedmetadata=()=>{
 $('chapters').disabled=Math.abs(video.duration-11736.88)>2
 $('pip').hidden=!document.pictureInPictureEnabled
}
$('chapters').onchange=e=>video.currentTime=+e.target.value
video.ontimeupdate=()=>$('chapters').selectedIndex=times.findLastIndex(t=>t<=video.currentTime)
$('pip').onclick=async()=>{await video.requestPictureInPicture();$('movie').close()}
render()
