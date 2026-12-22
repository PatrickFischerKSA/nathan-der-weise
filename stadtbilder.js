'use strict'
{
 const stadtbilder=[
  ['felsendom','Felsendom','Blick über die Arkaden auf den Felsendom und die Dächer Jerusalems','Jerusalem – Ewiger Kampf um die Heilige Stadt · 02:52'],
  ['tempelberg','Tempelberg','Luftaufnahme des Tempelbergs mit dem Felsendom und der Altstadt','Terra X – Welches Geheimnis verbirgt sich unter dem Tempelberg? · 00:45'],
  ['westmauer','Westmauer','Blick auf den Platz vor der Westmauer in Jerusalem','Jerusalem – Ewiger Kampf um die Heilige Stadt · 02:45']
 ]
 const galerie=document.getElementById('stadtbilder')
 const bild=galerie.querySelector('img')
 let index=stadtbilder.findIndex(([datei])=>bild.getAttribute('src')==='jerusalem/'+datei+'.jpg')
 function wechseln(schritt){
  index=(index+schritt+stadtbilder.length)%stadtbilder.length
  const [datei,titel,alt,quelle]=stadtbilder[index]
  bild.src='jerusalem/'+datei+'.jpg'
  bild.alt=alt
  galerie.querySelector('b').textContent=titel+' · '+(index+1)+' / '+stadtbilder.length
  galerie.querySelector('b + div').textContent=quelle
 }
 const [zurueck,weiter]=galerie.querySelectorAll('button')
 zurueck.onclick=()=>wechseln(-1)
 weiter.onclick=()=>wechseln(1)
}
