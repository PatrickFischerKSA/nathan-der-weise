// Leitfragen zu den beiden Vergleichsaspekten je Aufgabe.
const leitfragen={"I.1": ["Woher kommt Nathan gerade?", "Bei welcher Nachricht verändert sich Nathans Ton?"],
"I.2": ["Womit verdient Nathan sein Geld?", "Welche privaten Bindungen lernen wir kennen?"],
"I.3": ["Welche Stellung hat Daja bei Recha?", "Wie kam Daja nach Jerusalem?"],
"I.4": ["Was widerfährt dem Ritter im Unterschied zu den anderen?", "Warum macht Saladin eine Ausnahme?"],
"I.5": ["Warum belastet Rechas Erziehung Daja?", "Worin unterscheiden sich ihre Urteile über Rechas Vorstellung?"],
"I.6": ["Wie deutet Daja den Retter?", "Wie erklärt Nathan dieselbe Beobachtung und was folgt daraus?"],
"I.7": ["Was zeigt Rechas Vorstellung vom Retter?", "Wie reagiert Recha auf die mögliche Not eines anderen?"],
"I.8": ["Wie verhält sich der Ritter nach der Rettung?", "Welche Möglichkeit spielt Nathan durch und warum?"],
"I.9": ["Was plant Nathan konkret?", "Was soll die Begegnung bewirken?"],
"I.10": ["Warum wirkt die Wahl des Schatzmeisters paradox?", "Wie verändert das Amt die Erwartungen an Nathan?"],
"I.11": ["Was soll Nathan bei leerer Kasse tun?", "Welchen Anreiz bietet Al-Hafi und was erhofft er sich?"],
"I.12": ["Wem bietet Nathan Hilfe an?", "Welche Grenze setzt Nathan dem Amtsträger?"],
"I.13": ["Wohin möchte Al-Hafi zurückkehren?", "Warum schien ihm das Amt sinnvoll und woran scheitert das Ideal?"],
"I.14": ["Was erwartet Daja von einer Einladung?", "Worauf gründet sie diese Erwartung?"],
"I.15": ["Wie verändert sich der erste Eindruck des Ritters?", "Wie kontert der Ritter die Warnung vor den Datteln?"],
"I.16": ["Was soll der Bruder über den Ritter herausfinden?", "Woran hört man seine Haltung zum Auftraggeber?"],
"I.17": ["Wer soll die Nachricht erhalten?", "Wozu braucht der Empfänger die Informationen?"],
"I.18": ["Welche Art zu kämpfen entspricht dem Ritter?", "Was schuldet er Saladin persönlich?"],
"I.19": ["Welche persönliche Pflicht spricht gegen den Anschlag?", "Wie versucht der Patriarch diese Pflicht zu entkräften?"],
"I.20": ["Wie urteilt der Ritter über Nathan, bevor er ihn kennt?", "An welcher spöttischen Bemerkung zeigt sich das?"],
"I.21": ["Was wird aus Dajas Mann?", "Was verrät Dajas letzte Anrede über den Ritter?"],
"I.22": ["Welche Anerkennung erwartet der Ritter?", "Wie passt seine Drohung zu seinem tatsächlichen Handeln?"],
"II.1": ["Welche zwei Paare hat Saladin im Sinn?", "Welche religiösen und territorialen Hindernisse gibt es?"],
"II.2": ["Was stellen die Christen laut Sittah an erste Stelle?", "Wie zeigt sich der theologische Konflikt an der Heirat?"],
"II.3": ["Wem genau gibt Saladin die Schuld?", "Welches politische Interesse erkennt er?"],
"II.4": ["Was geschieht mit Sittahs Gewinnen?", "Was leistet sie zusätzlich aus eigenem Vermögen?"],
"II.5": ["Welche beiden Eigenschaften begründen Nathans Ruf?", "Was schätzt Sittah am Umgang mit seinem Reichtum?"],
"II.6": ["Wem hilft Nathan und welche Rolle spielt die Religion dabei?", "Wie erklärt Al-Hafi die Ablehnung eines Darlehens?"],
"II.7": ["Was bewundert Sittah an Nathan?", "Warum hält sich Al-Hafi mit Lob zurück?"],
"II.8": ["Welche Schwierigkeit erwartet Nathan?", "Was gefällt ihm dennoch am Ritter?"],
"II.9": ["Welche zwei Beweggründe nennt der Ritter?", "Wie deutet Nathan die abwertende Bemerkung?"],
"II.10": ["Welches Verhalten erklärt Nathan?", "Wen könnte der Ritter dadurch geschützt haben?"],
"II.11": ["Womit begründet der Ritter seine Hilfe?", "Wie erweitert Nathan den Geltungsbereich?"],
"II.12": ["Was kritisiert der Ritter und wem wirft er es noch vor?", "Wie verwandelt Nathan den Vorwurf in ein Angebot?"],
"II.13": ["Was hat sich im Verhältnis zu Nathan verändert?", "Woran lässt sich die neue Haltung zu Recha ablesen?"],
"II.14": ["Worauf beruht Nathans erstes Urteil?", "Warum fühlt er sich dem Sultan nun verpflichtet?"],
"II.15": ["Bei welchen Angaben stockt der Ritter?", "Woran erinnert sich Nathan daraufhin?"],
"II.16": ["Was zeigt das Beispiel mit der Schachpartie?", "Warum belastet ihn die Geldbeschaffung?"],
"II.17": ["Warum hält Al-Hafi Aufschub für gefährlich?", "Wie reagiert Nathan zunächst und beim Abschied?"],
"III.1": ["Welche höhere Aufgabe weist Daja dem Ritter zu?", "Wohin soll er Recha führen?"],
"III.2": ["Was steht einer Begegnung zunächst im Weg?", "Wann sprechen die beiden einander als Einzelne an?"],
"III.3": ["Was glaubt Al-Hafi über den Auftrag des Sultans?", "Wie stellt er Nathan am Hof dar und warum?"],
"III.4": ["Welche Zukunft wünscht Daja für Recha und sich selbst?", "Welche Information gibt sie dafür preis?"],
"III.5": ["Warum lässt sich der Wahrheitsanspruch nicht entscheiden?", "Welche praktische Aufgabe stellt der Richter?"],
"Ring.1": ["Welche gemeinsame Herkunft könnte der Bruder betonen?", "Womit könnte er seine Kritik am Bild der Ringe begründen?"],
"Ring.2": ["Welche politischen Hindernisse kennt Sittah?", "Was kann der Rat des Richters daran ändern?"],
"Ring.3": ["Warum hält diese einzelne Stimme am eigenen Glauben fest?", "Welcher Aussage des Richters könnte sie widersprechen?"],
"Ring.4": ["Was erkennt Saladin über sein eigenes Richteramt?", "Wie könnte er den Rat selbst vorleben?"],
"Ring.5": ["Welche eigene Erfahrung könnte der Ritter anführen?", "Was lehrt ihn die Parabel über sein Verhalten?"],
"Ring.6": ["Welches Prinzip lässt sich auf heutige Konflikte übertragen?", "Wie könnte eine konkrete Umsetzung aussehen?"],
"IV.1": ["Welche Nachricht hat die Lage verändert?", "Warum sucht der Ritter gerade jetzt fremden Rat?"],
"IV.2": ["Was glaubt der Bruder über den Sinneswandel?", "Was fällt dem Ritter beim Auftritt des Patriarchen auf?"],
"IV.3": ["Welche Bedingung stellt der Patriarch seinem Rat voran?", "Wie formuliert der Ritter den Fall, ohne Nathan zu nennen?"],
"IV.4": ["Welche Information will der Patriarch zuerst?", "Welche Strafe fordert er und wie rechtfertigt er sie?"],
"IV.5": ["Mit welchen Einwänden versucht der Ritter das Kind zu verteidigen?", "Wie entzieht sich der Ritter am Schluss?"],
"IV.6": ["Was bewegt Saladin bei der Begegnung?", "Wie bewährt sich die Nähe im Streit um Nathan?"],
"IV.7": ["Weshalb fühlt der Ritter sich persönlich verletzt?", "Welche Verdächtigung macht er daraus?"],
"IV.8": ["Auf welche mögliche Verbindung deutet das Bildnis?", "Wessen Ansprüche an Recha wägt Saladin ab?"],
"IV.9": ["Welchen Anlass nutzt Daja für ihren Vorschlag?", "Was erbittet Nathan und warum?"],
"IV.10": ["Woher kennt der Bruder Nathan?", "Welche Familiengeschichte könnte Nathan gefährden?"],
"IV.11": ["Welche eigene Beteiligung legt der Bruder offen?", "Welchen Grundsatz nennt er für sein Handeln?"],
"IV.12": ["Was ist Nathan kurz vor der Begegnung widerfahren?", "Wie reagiert Nathan, als ihm das Kind gebracht wird?"],
"IV.13": ["Welches Unrecht hat Nathan erlebt?", "Was ist aus Sicht des Bruders vorbildlich an seiner Antwort darauf?"],
"IV.14": ["Was schätzt Nathan an der Haltung des Bruders?", "Was bedeutet die Umkehrung des Kompliments?"],
"IV.15": ["Unter welcher Bedingung würde Nathan Recha gehen lassen?", "Welche Spur möchte Nathan überprüfen?"],
"IV.16": ["Wen vermutet Nathan zuerst hinter der Einladung?", "Welche andere Gefahr sieht Daja?"],
"V.1": ["Welchen eigenen Vorbehalt entdeckt der Ritter?", "Wem verdankt Recha, was er an ihr liebt?"],
"V.2": ["Welche Folgen seines Gesprächs fürchtet er?", "Mit welchem Bild beurteilt er sein Verhalten?"],
"V.3": ["Um welche Art von Buch handelt es sich?", "Wie dient es als Nachweis der Herkunft?"],
"V.4": ["Worauf stützt sich der Verdacht des Bruders?", "Wie beschreibt Nathan den Verdächtigen?"],
"V.5": ["Welche Funktion schreibt der Ritter dem Bruder zu?", "Warum vertraut Nathan ihm trotzdem?"],
"V.6": ["Welche Einschränkung macht der Ritter bei seinem Geständnis?", "Welche Lösung schlägt er im eigenen Interesse vor?"],
"V.7": ["Was gibt Nathan zu und wem schuldet er eine Erklärung?", "An wen verweist er den Bewerber?"],
"V.8": ["Welche Entwicklung befürchtet der Ritter bei den Verwandten?", "Inwiefern beeinflusst sein eigener Wunsch diese Sorge?"],
"V.9": ["Wie antwortet Recha auf Sittahs Lob?", "Wann verändert sich der Ton des Gesprächs?"],
"V.10": ["Wie hat Recha ihr Wissen erworben?", "An welchem eigenen Urteil zeigt sich Nathans Einfluss?"],
"V.11": ["Wofür ist Recha Daja dankbar?", "Wie wird dieselbe Fürsorge zur Belastung?"],
"V.12": ["Worum bittet sie für sich und Nathan?", "Was veranlasst sie zu dieser Bitte?"],
"V.13": ["Welche Bedeutung gibt Saladin der Abstammung?", "Auf wen lenkt er das Gespräch danach?"],
"V.14": ["Welche Verbindung besteht zwischen den jungen Leuten?", "Wie hängen die beiden Familien zusammen?"],
"V.15": ["Wer ist Curd für den Ritter?", "Wie gelangte der Junge in dessen Obhut?"],
"V.16": ["Unter welchem anderen Namen kennen wir Wolf?", "Woran erkennt Saladin ihn?"],
"V.17": ["Welchen Status hat der Name Blanda?", "Woher stammt die Zuordnung zu dieser Familie?"],
"V.18": ["Über wen verläuft die Verwandtschaft?", "Wie lauten die genauen Verwandtschaftsbezeichnungen?"],
"V.19": ["Was bleibt trotz der Enthüllung bestehen?", "Welche neue Bindung bietet Nathan unter welcher Bedingung an?"]}
const feedbackVerse={"I.1": [[13, 13], [17, 18], [19, 20]],
"I.2": [[5, 6], [9, 10], [20, 22], [371, 371]],
"I.3": [[19, 20], [66, 69], [84, 87], [752, 756], [757, 761]],
"I.4": [[87, 88], [248, 250], [577, 578]],
"I.5": [[32, 34], [40, 43], [56, 60], [140, 141]],
"I.6": [[143, 146], [192, 194], [228, 230], [289, 293], [360, 361]],
"I.7": [[180, 183], [196, 198], [208, 209], [331, 333]],
"I.8": [[109, 111], [117, 118], [330, 330], [356, 357], [724, 724]],
"I.9": [[156, 161], [163, 166], [526, 529]],
"I.10": [[389, 394], [401, 406], [431, 433]],
"I.11": [[426, 430], [434, 436]],
"I.12": [[438, 443]],
"I.13": [[450, 452], [459, 463], [481, 483]],
"I.14": [[512, 513], [526, 528]],
"I.15": [[535, 538], [548, 552], [568, 569]],
"I.16": [[568, 569], [579, 582], [612, 617], [686, 687]],
"I.17": [[632, 632], [639, 643], [645, 649]],
"I.18": [[650, 651], [654, 658], [688, 688], [704, 708]],
"I.19": [[670, 674], [686, 692], [695, 701]],
"I.20": [[741, 744], [747, 749], [775, 777]],
"I.21": [[754, 761], [786, 786]],
"I.22": [[594, 596], [769, 774], [775, 777]],
"II.1": [[855, 861], [882, 883], [892, 895]],
"II.2": [[867, 872], [882, 886]],
"II.3": [[889, 895], [898, 901]],
"II.4": [[967, 970], [975, 977], [979, 984]],
"II.5": [[1033, 1041], [1048, 1053], [1100, 1102], [1119, 1125]],
"II.6": [[1061, 1067], [1069, 1071], [1075, 1084]],
"II.7": [[1119, 1125], [1127, 1132], [1443, 1449]],
"II.8": [[1193, 1196], [1200, 1204]],
"II.9": [[1213, 1220], [1221, 1226]],
"II.10": [[1253, 1259], [1263, 1269]],
"II.11": [[1213, 1215], [1270, 1274]],
"II.12": [[1287, 1295], [1306, 1313], [1318, 1319]],
"II.13": [[1318, 1323], [1371, 1373]],
"II.14": [[1341, 1346], [1348, 1356]],
"II.15": [[1374, 1379], [1382, 1385], [1393, 1399]],
"II.16": [[1453, 1459], [1469, 1472], [1484, 1491]],
"II.17": [[1501, 1508], [1510, 1516]],
"III.1": [[1538, 1543], [1548, 1555]],
"III.2": [[777, 777], [1258, 1260], [1308, 1313], [1318, 1319]],
"III.3": [[438, 442], [1075, 1084], [1431, 1445]],
"III.4": [[2312, 2317], [2329, 2329], [2343, 2350], [2377, 2378]],
"III.5": [[1915, 1917], [1950, 1955], [1975, 1978], [2041, 2047], [2058, 2060]],
"Ring.1": [[2033, 2035], [3013, 3016], [3020, 3024]],
"Ring.2": [[889, 895], [1135, 1138], [2041, 2046]],
"Ring.3": [[1290, 1295], [1981, 1986], [2024, 2026], [2033, 2035]],
"Ring.4": [[1962, 1964], [2058, 2060], [2683, 2688]],
"Ring.5": [[1213, 1215], [1310, 1313], [2043, 2047]],
"Ring.6": [[2019, 2023], [2041, 2047], [2049, 2053]],
"IV.1": [[2343, 2350], [2419, 2422], [2432, 2438]],
"IV.2": [[2405, 2410], [2444, 2447], [2454, 2459]],
"IV.3": [[2461, 2468], [2475, 2478], [2494, 2509]],
"IV.4": [[2510, 2514], [2531, 2537], [2539, 2542], [2568, 2570]],
"IV.5": [[2543, 2547], [2556, 2559], [2595, 2598], [2803, 2805]],
"IV.6": [[2664, 2666], [2683, 2688], [2693, 2695], [2796, 2803]],
"IV.7": [[2738, 2747], [2768, 2776], [2783, 2789]],
"IV.8": [[2824, 2834], [2838, 2847], [2848, 2856]],
"IV.9": [[2862, 2867], [2887, 2895], [2898, 2902]],
"IV.10": [[2935, 2940], [2946, 2949], [2956, 2960], [2971, 2982], [2986, 2986]],
"IV.11": [[2971, 2976], [2995, 3002], [3012, 3016]],
"IV.12": [[3037, 3045], [3048, 3051], [3053, 3058], [3064, 3066]],
"IV.13": [[3013, 3016], [3058, 3066], [3067, 3068]],
"IV.14": [[2997, 3002], [3020, 3024], [3067, 3070]],
"IV.15": [[3081, 3091], [3098, 3100], [3110, 3117]],
"IV.16": [[3126, 3133], [3139, 3147]],
"V.1": [[3237, 3242], [3249, 3255], [3273, 3275]],
"V.2": [[3278, 3285]],
"V.3": [[3106, 3106], [3110, 3117], [3292, 3295], [3831, 3832]],
"V.4": [[3304, 3309], [3310, 3317]],
"V.5": [[3345, 3350], [3351, 3354]],
"V.6": [[3386, 3397], [3405, 3409], [3424, 3429], [3444, 3447]],
"V.7": [[3436, 3440], [3447, 3456], [3462, 3469], [3514, 3516]],
"V.8": [[3472, 3477], [3485, 3491], [3507, 3513]],
"V.9": [[3527, 3532], [3543, 3549], [3551, 3556], [3567, 3569]],
"V.10": [[3533, 3542], [3546, 3549]],
"V.11": [[3572, 3582], [3586, 3586], [3615, 3615], [3635, 3637]],
"V.12": [[3635, 3637], [3649, 3654]],
"V.13": [[3662, 3669], [3671, 3676], [3680, 3682]],
"V.14": [[3764, 3765], [3771, 3776], [3791, 3793], [3806, 3809], [3838, 3839]],
"V.15": [[3763, 3765], [3771, 3777], [3780, 3781]],
"V.16": [[3786, 3790], [3823, 3829], [3831, 3832]],
"V.17": [[3109, 3112], [3806, 3809]],
"V.18": [[3829, 3832], [3835, 3839], [3844, 3844]],
"V.19": [[3703, 3708], [3812, 3814], [3833, 3834]]}

function belegHinweise(id,text){
 const messages=[],refs=feedbackVerse[id]
 const citations=[...text.matchAll(/\b(?:V\.|Vers(?:e|en)?)\s*(\d+)(?:\s*[-–—]\s*(\d+))?/gi)]
 const invalid=[],other=[],matches=[]
 for(const [,a,b=a] of citations){
  const range=a===b?a:a+'–'+b
  if(+a<1||+b<+a||+b>3849)invalid.push(range)
  else if(refs.some(([start,end])=>+a<=end&&+b>=start)&&b-a<40)matches.push(range)
  else other.push(range)
 }
 if(invalid.length)messages.push('Prüfen Sie die Verszählung (1–3849) bei V. '+invalid.join(', ')+'.')
 if(matches.length)messages.push('V. '+matches.join(', ')+' überschneidet sich mit einem Musterbeleg. Erläutern Sie die Verbindung zu Ihrer Aussage.')
 if(other.length)messages.push('V. '+other.join(', ')+' liegt ausserhalb der Musterbelege oder ist sehr weit gefasst. Auch andere Stellen sind möglich. Begründen Sie Ihre Wahl.')
 if(!matches.length){
  const [a,b]=refs[0]
  messages.push('Zum Nachlesen und Belegen eignen sich z. B. V. '+a+(a===b?'':'–'+b)+'.')
 }
 return messages
}
// Das Sprachmodell läuft einmal pro Tab. Nur lokale Vektoren werden verglichen.
let sprachWorker,vergleichsdaten,auftrag=0,geladen=false
const laufend=new Map()
function stoppen(){
 sprachWorker?.terminate()
 sprachWorker=vergleichsdaten=null
 geladen=false
 for(const job of laufend.values())job.reject(Error('Sprachmodell nicht verfügbar'))
 laufend.clear()
}
function analysieren(texts,status){
 if(!sprachWorker){
  sprachWorker=new Worker('sprache/vergleich.js',{type:'module'})
  sprachWorker.onerror=stoppen
  sprachWorker.onmessage=({data})=>{
   if(data.error)return stoppen()
   if(data.progress){
    for(const j of laufend.values())j.status('Sprachmodell wird vorbereitet · Teil '+data.progress+' von 3')
    return
   }
   geladen=true
   laufend.get(data.id)?.resolve(data.vectors)
   laufend.delete(data.id)
  }
  vergleichsdaten=Promise.all(['ziele.json','sinn.bin'].map(async name=>{
   const res=await fetch('sprache/'+name)
   if(!res.ok)throw Error()
   return name.endsWith('json')?res.json():new Int8Array(await res.arrayBuffer())
  }))
 }
 const id=++auftrag
 const analyse=new Promise((resolve,reject)=>{
  const timeout=setTimeout(()=>{if(laufend.has(id))stoppen()},180000)
  laufend.set(id,{status,resolve:v=>{clearTimeout(timeout);resolve(v)},reject:e=>{clearTimeout(timeout);reject(e)}})
  sprachWorker.postMessage({id,texts})
 })
 return Promise.all([analyse,vergleichsdaten])
}
function eigeneSaetze(text){
 const own=text.replace(/«[^»]*»|„[^“]*“|"[^"]*"|»[^«]*«|“[^”]*”/g,' ')
  .replace(/\(Akt [IVX]+,[^)]*\)/gi,' ').replace(/\b(?:V\.|Vers(?:e|en)?)\s*\d+(?:\s*[-–—]\s*\d+)?/gi,' ')
  .replace(/\(\s*\)/g,' ')
 return own.split(/(?<=[.!?])\s+|[;\n]+/).flatMap(s=>s.match(/.{1,350}(?:\s+|$)|.{350}/g)||[])
  .map(s=>s.trim()).filter(s=>(s.match(/\p{L}+/gu)||[]).length>=3)
}
function sinnvergleich(id,saetze,[vectors,[ziele,werte]]){
 const {themes,wrong,q,negated}=ziele[id]
 const kurz=s=>'«'+(s.length>145?s.slice(0,142)+'…':s)+'»'
 const zeilen=vectors.map((v,i)=>{
  function score(index){
   let dot=0,norm=0
   for(let n=0;n<384;n++){
    const a=werte[index*384+n]
    dot+=a*v[n]
    norm+=a*a
   }
   return dot/Math.sqrt(norm)
  }
  const max=indices=>Math.max(-1,...indices.map(score))
  const gut=themes.map(([,indices])=>max(indices))
  const top=Math.max(...gut),gegen=max(wrong)
  const frage=score(q)>.85&&score(q)>top+.04
  const konflikt=!frage&&gegen>.55&&gegen>top+.035
  // Hohe Ähnlichkeit kann auch bei umgekehrter Aussage entstehen.
  const verneint=/\b(?:nicht|nie|niemals|niemand|kein(?:e|er|em|en|es)?|ohne|weder)\b/i.test(saetze[i])
  const gleich=themes.flatMap(([,ix])=>ix).filter(n=>negated.includes(n)===verneint)
  const unsicher=top>.6&&top<.97&&max(gleich)<top-.08
  const nah=!frage&&((gegen>.55&&gegen>=top-.035)||unsicher)
  return {satz:saetze[i],gut,top,frage,konflikt,nah}
 })
 const ergebnis=[]
 const zweifel=zeilen.find(z=>z.konflikt)||zeilen.find(z=>z.nah)
 if(zweifel)ergebnis.push([zweifel.konflikt?'Möglicher Widerspruch':'Genauer prüfen',kurz(zweifel.satz)+' '+(zweifel.konflikt?'Diese Aussage ähnelt einer Gegenposition stärker als der Musterdeutung.':'Eine mögliche Verneinung oder Rollenverwechslung erschwert den Vergleich.')+' Prüfen Sie am Text, wer was tut und ob die Aussage bejaht oder verneint wird.'])
 if(zeilen.some(z=>z.frage))ergebnis.push(['Eigene Aussage ergänzen','Ein Teil Ihrer Antwort wiederholt die Frage. Formulieren Sie dazu eine These.'])
 const belegt=new Set()
 for(const [i,[titel]] of themes.entries()){
  const best=zeilen.filter(z=>!z.frage&&!z.nah&&z.gut[i]>=.54&&z.gut[i]>=z.top-.13)
    .sort((a,b)=>b.gut[i]-a.gut[i])[0]
  if(!best){
   ergebnis.push(['Noch offen · '+titel,leitfragen[id][i]])
   continue
  }
  const stark=best.gut[i]>=.67
  const begruendung=belegt.has(best)?'Derselbe Satz berührt auch diesen Aspekt. Erläutern Sie den Zusammenhang.':kurz(best.satz)
  belegt.add(best)
  ergebnis.push([(stark?'Inhaltliche Nähe':'Möglicher Ansatz')+' · '+titel,begruendung+(stark?'':' '+leitfragen[id][i])])
 }
 if(ergebnis.length===2&&ergebnis.every(([h])=>h.startsWith('Inhaltliche Nähe'))){
  ergebnis.push(['Weiterdenken',id.startsWith('Ring.')?'Welche andere Figur würde Ihrem Urteil widersprechen? Begründen Sie Ihre Position mit der Ringparabel.':'Verbinden Sie beide Beobachtungen. An welcher Formulierung im Drama lässt sich Ihre Deutung zeigen?'])
 }
 if(saetze.length>vectors.length)ergebnis.push(['Lange Antwort','Für diesen Vergleich wurden die ersten '+vectors.length+' Abschnitte berücksichtigt.'])
 return ergebnis
}
function attachFeedback(area,panel){
 const details=document.createElement('details'),summary=document.createElement('summary')
 const body=document.createElement('div'),belege=document.createElement('div')
 details.className='feedback'
 summary.textContent='Sofortfeedback'
 summary.setAttribute('aria-label','Sofortfeedback · '+tag(area.id))
 body.setAttribute('aria-live','polite')
 const note=document.createElement('div')
 note.className='hint'
 note.textContent='Der Bedeutungsvergleich läuft auf diesem Gerät. Er kann Rollen, Verneinungen und eigene Deutungen missverstehen. Die Hinweise sind keine Note.'
 details.append(summary,body,belege,note)
 panel.append(details)
 let timer,manual=false,revision=0
 function hinweis(titel,text){
  const p=document.createElement('p'),b=document.createElement('b')
  b.textContent=titel
  p.append(b,text)
  body.append(p)
 }
 async function refresh(){
  const nr=++revision,id=area.id,text=area.value
  const aktuell=()=>nr===revision&&area.isConnected
  body.replaceChildren()
  belege.replaceChildren()
  if(!text.trim()){
   body.textContent='Formulieren Sie zunächst Ihre Antwort in eigenen Worten.'
   return
  }
  for(const msg of belegHinweise(id,text)){
   const p=document.createElement('p')
   p.textContent=msg
   if(msg.startsWith('Zum Nachlesen')){
    const [a,b]=feedbackVerse[id][0],k=keys.find(key=>versnummern[key].includes(a)&&versnummern[key].includes(b))
    if(k){
     const link=document.createElement('a')
     link.href='index.html?verse='+a+'-'+b+'#'+k
     link.target='_blank'
     link.rel='noopener'
     link.textContent=roman[k[0]]+','+k.slice(2)+' · V. '+a+(a===b?'':'–'+b)+' ↗'
     p.replaceChildren('Zum Nachlesen und Belegen · ',link)
    }
   }
   belege.append(p)
  }
  const saetze=eigeneSaetze(text)
  if(!saetze.length){
   hinweis('Eigene Erklärung ergänzen','Schreiben Sie mindestens einen eigenen Satz. Übernommene Zitate werden getrennt betrachtet.')
   return
  }
  function status(t){if(aktuell())body.textContent=t}
  try{
   status(geladen?'Aussagen werden verglichen …':'Lokales Sprachmodell wird geladen. Beim ersten Mal ca. 145 MB …')
   const daten=await analysieren(saetze.slice(0,20),status)
   if(!aktuell())return
   const tipps=sinnvergleich(id,saetze,daten)
   body.replaceChildren()
   for(const t of tipps)hinweis(...t)
  }catch{
   if(!aktuell())return
   stoppen()
   body.replaceChildren()
   hinweis('Inhaltsvergleich nicht verfügbar','Öffnen Sie die Lernumgebung über GitHub Pages und prüfen Sie die Verbindung. Bis dahin helfen diese Leitfragen zur Selbstkontrolle.')
   for(const frage of leitfragen[id])hinweis('',frage)
   const retry=document.createElement('button')
   retry.textContent='Erneut versuchen'
   retry.onclick=refresh
   body.append(retry)
  }
 }
 details.addEventListener('toggle',()=>{if(details.open)refresh()})
 summary.addEventListener('click',()=>{manual=true})
 area.addEventListener('input',()=>{
  clearTimeout(timer)
  revision++
  if(details.open){
   body.textContent='Warte auf Schreibpause …'
   belege.replaceChildren()
  }
  timer=setTimeout(()=>{
   if(!area.isConnected)return
   if(!manual&&!area.value.trim())details.open=false
   else if(details.open)refresh()
   else if(!manual)details.open=true
  },850)
 })
}
