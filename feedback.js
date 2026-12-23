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
"IV.3": ["Welche Bedingung stellt der Patriarch seinem Rat voran?", "Wie schildert der Ritter den Fall und welche Angaben lässt er weg?"],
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

// Das Sprachmodell läuft einmal pro Tab. Nur lokale Vektoren werden verglichen.
let sprachWorker,auftrag=0,geladen=false
const vergleichsdaten=new Map()
const laufend=new Map()
function stoppen(){
 sprachWorker?.terminate()
 sprachWorker=null
 vergleichsdaten.clear()
 geladen=false
 for(const job of laufend.values())job.reject(Error('Sprachmodell nicht verfügbar'))
 laufend.clear()
}
function analysieren(texts,status,dateien=['ziele.json','sinn.bin']){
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
 }
 // In derselben Ansicht können Aufgaben mit verschiedenen Referenzdaten vorkommen.
 const quelle=dateien.join('|')
 if(!vergleichsdaten.has(quelle)){
  vergleichsdaten.set(quelle,Promise.all(dateien.map(async name=>{
   const res=await fetch('sprache/'+name)
   if(!res.ok)throw Error()
   return name.split('?')[0].endsWith('json')?res.json():new Int8Array(await res.arrayBuffer())
  })))
 }
 const id=++auftrag
 const analyse=new Promise((resolve,reject)=>{
  const timeout=setTimeout(()=>{if(laufend.has(id))stoppen()},180000)
  laufend.set(id,{status,resolve:v=>{clearTimeout(timeout);resolve(v)},reject:e=>{clearTimeout(timeout);reject(e)}})
  sprachWorker.postMessage({id,texts})
 })
 return Promise.all([analyse,vergleichsdaten.get(quelle)])
}
const pruefhilfen={"I.1": ["13", "Vergleichen Sie Nathans Satzbau vor und nach Dajas zweiter Nachricht. Worauf reagiert er heftiger?"],
"I.2": ["23", "Trennen Sie den Zweck der Reise von Nathans Tätigkeiten zu Hause."],
"I.3": ["14", "Unterscheiden Sie, was Daja über sich, ihren Mann und ihre Aufgabe bei Recha sagt."],
"I.4": ["12", "Zeichnen Sie einen Pfeil von der Person, die über das Leben entscheidet, zu der Person, deren Leben auf dem Spiel steht."],
"I.5": ["24", "Ordnen Sie die Äusserungen über Gewissen und Schwärmerei den beiden Sprechenden zu."],
"I.6": ["13", "Ordnen Sie das Bild vom weissen Flügel und seine Erklärung den richtigen Personen zu."],
"I.7": ["24", "Vergleichen Sie Rechas erste Vorstellung mit ihrer Reaktion auf Nathans Gedankenexperiment."],
"I.8": ["15", "Unterscheiden Sie eine Vermutung Nathans von dem, was der Ritter später selbst bestätigt."],
"I.9": ["12", "Achten Sie auf den Unterschied zwischen Dajas Erwartung und Nathans eigenem Vorhaben."],
"I.10": ["23", "Vergleichen Sie Al-Hafis persönlichen Besitz mit dem Vermögen, über das er im Amt verfügt."],
"I.11": ["12", "Verfolgen Sie den Geldfluss. Wer soll wem in welcher Situation etwas vorstrecken?"],
"I.12": ["11", "Suchen Sie die Stelle, an der Nathan denselben Menschen mit zwei verschiedenen Bezeichnungen anspricht."],
"I.13": ["13", "Trennen Sie Al-Hafis ursprüngliche Hoffnung von seinem Urteil nach der Erfahrung im Amt."],
"I.14": ["22", "Prüfen Sie, ob Daja einen Wunsch äussert oder eine Erwartung über den Besuch begründet."],
"I.15": ["32", "Unterscheiden Sie die Warnung des Bruders von der spöttischen Gegenfrage des Ritters."],
"I.16": ["13", "Achten Sie darauf, wessen Worte der Bruder immer wieder ausdrücklich wiedergibt."],
"I.17": ["13", "Notieren Sie Absender, Empfänger und den Nutzen der Nachricht für die nächste militärische Entscheidung."],
"I.18": ["23", "Trennen Sie den Auftrag des Patriarchen von der Entscheidung des Ritters."],
"I.19": ["13", "Prüfen Sie, wer das Argument zur Dankesschuld vorbringt und wer es entkräften will."],
"I.20": ["31", "Prüfen Sie, ob der Ritter über eine eigene Begegnung spricht oder über ein ganzes Volk urteilt."],
"I.21": ["12", "Ordnen Sie die beiden Herkunftsangaben getrennt Dajas Mann und dem Ritter zu."],
"I.22": ["32", "Vergleichen Sie die tatsächliche Rettung mit der späteren Drohung. Wie ernst ist sie gemeint?"],
"II.1": ["13", "Schreiben Sie die Namen auf beiden Seiten der geplanten Ehen auf. Wer soll wen heiraten?"],
"II.2": ["12", "Prüfen Sie, ob Sittah das Verhalten beschreibt, das sie wünscht, oder das, das sie kritisiert."],
"II.3": ["11", "Achten Sie genau darauf, welche Gruppe Saladin nennt und wie er sie eingrenzt."],
"II.4": ["13", "Verfolgen Sie, aus welcher Kasse das Geld kommt und wer die Ausgaben trägt."],
"II.5": ["14", "Unterscheiden Sie Sittahs bisherige Informationen von Al-Hafis späterer Darstellung."],
"II.6": ["23", "Vergleichen Sie die verschiedenen Empfänger von Nathans Hilfe mit den möglichen Kreditnehmern."],
"II.7": ["13", "Lesen Sie Al-Hafis spätere Erklärung neben seiner Aussage am Hof. Wem nützt sein Verhalten?"],
"II.8": ["11", "Achten Sie darauf, was Nathan schon vor dem ersten Wort am Auftreten des Ritters bemerkt."],
"II.9": ["12", "Prüfen Sie, welche Motive der Ritter selbst angibt und welche Nathan ihm zuschreibt."],
"II.10": ["12", "Achten Sie auf den Grund, für den Nathan dem Ritter ausdrücklich dankt."],
"II.11": ["12", "Vergleichen Sie, für welchen Personenkreis die beiden Sprecher ihre Aussage jeweils gelten lassen."],
"II.12": ["12", "Prüfen Sie, welche Anrede und welches Angebot am Ende auf die Kritik folgen."],
"II.13": ["12", "Vergleichen Sie die frühere Ablehnung der Einladung mit der letzten Zeitangabe des Ritters."],
"II.14": ["12", "Trennen Sie Nathans frühere Einschätzung von dem, was er erst durch die Rettung erfährt."],
"II.15": ["13", "Achten Sie auf die Selbstkorrektur des Ritters und die Namen, die Nathan danach verbindet."],
"II.16": ["23", "Prüfen Sie, wie der Sultan auf einen konkreten Vorschlag zum Schachspiel reagiert."],
"II.17": ["12", "Vergleichen Sie Nathans erste Bitte mit dem Versprechen, das er beim Abschied gibt."],
"III.1": ["21", "Fragen Sie bei der Zukunftsvision, wessen Wunsch Daja ausdrückt und wie Recha darauf reagiert."],
"III.2": ["13", "Vergleichen Sie die Anrede zu Beginn mit der gegenseitigen Anrede am Ende."],
"III.3": ["32", "Unterscheiden Sie, wie Al-Hafi am Hof über Nathan spricht und wovor er ihn privat warnt."],
"III.4": ["43", "Trennen Sie Dajas Ziel für Recha von der Information, die sie dafür weitergibt."],
"III.5": ["24", "Unterscheiden Sie, was der Richter entscheiden kann, was er vertagt und was er den Brüdern rät."],
"Ring.1": ["32", "Formulieren Sie in der gewählten Rolle einen Einwand und begründen Sie ihn am Text."],
"Ring.2": ["13", "Vergleichen Sie den Rat des Richters mit einem Interessenkonflikt am Hof."],
"Ring.3": ["23", "Erklären Sie in der Ichform, welcher Teil des Urteils Sie persönlich betrifft."],
"Ring.4": ["23", "Zeigen Sie an einer Entscheidung des Sultans, wie er den Rat versteht."],
"Ring.5": ["13", "Verknüpfen Sie eine Erfahrung des Ritters mit einem Satz aus dem Richterspruch."],
"Ring.6": ["21", "Prüfen Sie Ihre Deutung an einem konkreten Konflikt der Gegenwart."],
"IV.1": ["13", "Vergleichen Sie den alten Auftrag mit dem neuen Anlass für das Gespräch."],
"IV.2": ["13", "Prüfen Sie, was der Bruder nur vermutet und was der Ritter tatsächlich beabsichtigt."],
"IV.3": ["23", "Prüfen Sie die grammatische Form der Frage. Welche Angaben macht der Ritter, welche lässt er offen?"],
"IV.4": ["12", "Lesen Sie den wiederholten Ausspruch des Patriarchen und unterscheiden Sie Forderung und Vollstreckung."],
"IV.5": ["13", "Vergleichen Sie die Einwände des Ritters mit seiner Reaktion beim Abschied."],
"IV.6": ["14", "Prüfen Sie, wovor Saladin den Ritter warnt und wem diese Warnung helfen soll."],
"IV.7": ["12", "Unterscheiden Sie Nathans tatsächliche Reaktion von der Deutung des gekränkten Ritters."],
"IV.8": ["12", "Unterscheiden Sie den Betrachter des Bildes von dem abgebildeten Mann."],
"IV.9": ["13", "Prüfen Sie, ob Nathan über den Bewerber selbst oder über den Zeitpunkt der Entscheidung spricht."],
"IV.10": ["14", "Trennen Sie die Person, die das Kind bringt, von der Person, die es ihr anvertraut."],
"IV.11": ["12", "Prüfen Sie, welche Folgen seines Auftrags der Bruder unbedingt vermeiden will."],
"IV.12": ["14", "Ordnen Sie den Verlust, die innere Auseinandersetzung und die Begegnung mit dem Kind zeitlich."],
"IV.13": ["23", "Prüfen Sie, ob der Bruder ein Verhalten würdigt oder eine religiöse Zugehörigkeit feststellt."],
"IV.14": ["13", "Vergleichen Sie den Wortlaut der beiden Komplimente. Was bewirkt die Umkehrung?"],
"IV.15": ["13", "Achten Sie auf die Bedingung, die Nathan vor einer Übergabe stellt."],
"IV.16": ["12", "Ordnen Sie die Befürchtungen den jeweiligen Sprechenden zu und prüfen Sie, wer tatsächlich einlädt."],
"V.1": ["12", "Trennen Sie biologische Abstammung und Erziehung im Gedankengang des Ritters."],
"V.2": ["11", "Prüfen Sie, wem der Ritter angesichts der Begegnung Vorwürfe macht."],
"V.3": ["12", "Unterscheiden Sie den ursprünglichen Besitzer des Buches, seinen Überbringer und die Person, der es zusteht."],
"V.4": ["12", "Trennen Sie den Verdacht des Bruders von Nathans persönlichem Urteil."],
"V.5": ["12", "Ordnen Sie den Vergleich mit einem Spürhund und die anschliessende Verteidigung den richtigen Sprechern zu."],
"V.6": ["23", "Prüfen Sie, welche Information der Ritter nach eigener Aussage weitergab und welche er verschwieg."],
"V.7": ["13", "Achten Sie darauf, an wen sich der Bewerber laut Nathan als Nächstes wenden soll."],
"V.8": ["13", "Vergleichen Sie die Befürchtung des Ritters mit dem, was er über den Bruder tatsächlich weiss."],
"V.9": ["13", "Prüfen Sie am Wechsel des Gesprächstonfalls, welche Bindung Recha bewahren möchte."],
"V.10": ["12", "Achten Sie darauf, aus welcher Quelle Recha nach eigener Aussage ihr Wissen bezieht."],
"V.11": ["14", "Untersuchen Sie, warum Recha zwei gegensätzliche Eigenschaften derselben Person nennt."],
"V.12": ["21", "Vergleichen Sie den genauen Wortlaut der Bitte mit dem, was Recha gerade erfahren hat."],
"V.13": ["13", "Prüfen Sie, welche Rolle Saladin für sich erwägt und auf wen er danach anspielt."],
"V.14": ["32", "Zeichnen Sie einen Stammbaum mit den Geburtsnamen und prüfen Sie, ob die anfänglich geplante Verbindung noch möglich ist."],
"V.15": ["21", "Ordnen Sie dem Namen des Ritters die Person zu, bei der er aufgewachsen ist. Welche Rolle hat sie in der Familie?"],
"V.16": ["13", "Unterscheiden Sie, wer das Buch geschrieben hat und wer die Schrift wiedererkennt."],
"V.17": ["21", "Prüfen Sie, wann der Name erstmals erwähnt wird und ob das Gespräch eine neue Namensgebung schildert."],
"V.18": ["12", "Gehen Sie im Stammbaum von den Kindern zuerst zum leiblichen Vater und dann von ihm zum Sultan."],
"V.19": ["12", "Vergleichen Sie Nathans Anrede vor und nach der Enthüllung. Wem bietet er welche Beziehung an?"]}
// Die Positionen bleiben auf den ursprünglichen Text im Eingabefeld bezogen.
function aussagen(text,belege=leseBelege(text)){
 const ausgespart=[...belege.zitate,...belege.stellen].map(z=>[z.start,z.end]).sort((a,b)=>a[0]-b[0])
 let own='',offset=0
 for(const [a,b] of ausgespart){
  own+=text.slice(offset,a)+' '.repeat(b-a)
  offset=b
 }
 own+=text.slice(offset)
 const result=[]
 function segment(a,b){
  const s=own.slice(a,b)
  const start=a+s.search(/\p{L}/u)
  if(start<a)return
  const end=a+s.trimEnd().length
  const satz=own.slice(start,end).replace(/\s+/g,' ').trim()
  if(!satz)return
  let cursor=start
  const ranges=[]
  for(const [links,rechts] of ausgespart){
   if(rechts<=start||links>=end)continue
   if(cursor<links)ranges.push([cursor,links])
   cursor=rechts
  }
  if(cursor<end)ranges.push([cursor,end])
  result.push({start,end,satz,ranges})
 }
 let pos=0
 const trenner=/(?<=[.!?])\s+|[;\n]+|,?\s+(?:aber|hingegen|jedoch|und|doch)\s+(?=(?:der|die|das|ein|eine|er|sie|Nathan|Recha|Daja|Saladin|Sittah|Al-Hafi|Assad|Curd|beide|sein|ihr)\b)/gi
 for(const m of own.matchAll(trenner)){
  if(m[0].trim().length>1 && ((own.slice(pos,m.index).match(/\p{L}+/gu)||[]).length<3 || (own.slice(m.index+m[0].length).split(/[.!?;\n]/)[0].match(/\p{L}+/gu)||[]).length<3))continue
  segment(pos,m.index)
  pos=m.index+m[0].length
 }
 segment(pos,own.length)
 return result
}
function sinnvergleich(id,saetze,[vectors,[ziele,werte]]){
 const {themes,wrong,q,negated}=ziele[id]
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
  const thema=gut.indexOf(top)
  const knapp=(saetze[i].match(/\p{L}+/gu)||[]).length<3
  let art='offen'
  const lang=saetze[i].length>420
  if(!frage&&!knapp&&!lang&&!saetze[i].endsWith('?')){
   if(konflikt&&gegen>=.72&&gegen-top>=.065)art='falsch'
   else if(!nah&&top>=.72&&top-gegen>=.05)art='richtig'
   else if(!nah&&top>=.53)art='teil'
  }
  return {art,thema,frage,nah,knapp,lang}
 })
 return zeilen
}

const kategorie={richtig:'✓ Richtig',teil:'◐ Teilweise richtig',falsch:'× Wahrscheinlich falsch',offen:'? Nicht sicher beurteilbar'}
function versLink(id,thema){
 const [a,b]=feedbackVerse[id][Number(pruefhilfen[id][0][thema])-1]
 const k=keys.find(key=>versnummern[key].includes(a)&&versnummern[key].includes(b))
 const link=document.createElement('a')
 link.dataset.filmstelle=[k,a,b].join(':')
 link.href='index.html?verse='+a+'-'+b+'#'+k
 link.target='_blank'
 link.rel='noopener'
 link.textContent=roman[k[0]]+','+k.slice(2)+' · V. '+a+(a===b?'':'–'+b)+' ↗'
 return link
}
function hinweisText(id,z){
 const frage=leitfragen[id][z.thema]
 if(z.art==='falsch')return pruefhilfen[id][1]
 if(z.art==='teil')return 'Präzisieren Sie diesen Gedanken. '+frage
 if(z.art==='richtig')return 'Vertiefen Sie Ihren Gedanken mit einem kurzen Textbeleg zu dieser Frage. '+frage
 if(z.frage)return 'Formulieren Sie eine eigene Antwort auf die Frage. '+frage
 if(z.lang)return 'Trennen Sie die lange Passage in einzelne Aussagen. '+frage
 if(z.knapp)return 'Formulieren Sie einen vollständigen Satz und benennen Sie die handelnde Person.'
 if(z.nah)return 'Prüfen Sie die Formulierung und mögliche Verneinungen. '+pruefhilfen[id][1]
 return 'Der Bezug zur Aufgabe ist noch unklar. '+frage
}
// Das Textfeld bleibt editierbar. Nur die tatsächlichen Zeilenstücke der
// Hintergrundmarkierungen öffnen beim Antippen den zugehörigen Hinweis.
let aktiverTipp=null
function schliesseTipp(fokus=false){
 const t=aktiverTipp
 if(!t)return
 aktiverTipp=null
 t.events.abort()
 t.box.remove()
 t.area.removeAttribute('aria-controls')
 if(fokus&&t.area.isConnected)t.area.focus({preventScroll:true})
}
function zeigeTipp(area,mark,zeile,tastatur=false){
 schliesseTipp()
 const {typ,art='offen',inhalt,start,end}=mark.info
 const box=document.createElement('div'),events=new AbortController()
 aktiverTipp={area,box,events,start,typ,zeile}
 box.className='direkttipp '+art
 box.id='direkttipp'
 box.setAttribute('role','dialog')
 box.setAttribute('aria-labelledby','tippTitel')
 box.setAttribute('aria-describedby','tippText')
 area.setAttribute('aria-controls',box.id)
 const kopf=document.createElement('div'),titel=document.createElement('b'),zu=document.createElement('button')
 titel.id='tippTitel'
 titel.textContent={aussage:'Aussage',zitat:'Zitat',quelle:'Quellenangabe'}[typ]
 zu.type='button'
 zu.className='tippZu'
 zu.setAttribute('aria-label','Hinweis schliessen')
 zu.textContent='×'
 zu.onclick=()=>schliesseTipp(true)
 kopf.append(titel,zu)
 const text=document.createElement('div')
 text.id='tippText'
 text.setAttribute('aria-live','polite')
 text.append(inhalt())
 if(mark.info.ziel)tippFilmLinks(text,area,{start,end,typ,ziel:mark.info.ziel})
 const bearbeiten=document.createElement('button')
 bearbeiten.type='button'
 bearbeiten.textContent='Stelle markieren'
 bearbeiten.onclick=()=>{
  schliesseTipp(true)
  area.setSelectionRange(start,end)
 }
 box.append(kopf,text,bearbeiten)
 const container=area.closest("dialog.stadtfilm")||document.body
 container.append(box)
 function position(){
  if(!mark.isConnected)return schliesseTipp()
  const view=window.visualViewport
  const x=view?.offsetLeft||0,y=view?.offsetTop||0
  const w=view?.width||innerWidth,h=view?.height||innerHeight
  const r=mark.getClientRects()[zeile]||mark.getBoundingClientRect()
  const rand=10
  box.style.width=Math.min(348,w-2*rand)+'px'
  const feld=area.getBoundingClientRect()
  box.style.maxHeight=(h-2*rand)+'px'
  // Wenn Platz ist, bleibt der gesamte Antworttext neben dem Hinweis sichtbar.
  const platz=Math.max(y+h-feld.bottom,feld.top-y)-2*rand
  const anker=platz>=box.offsetHeight?feld:r
  const unten=y+h-anker.bottom-2*rand,oben=anker.top-y-2*rand
  box.style.maxHeight=Math.min(h-2*rand,Math.max(158,unten,oben))+'px'
  const links=Math.max(x+rand,Math.min(x+w-box.offsetWidth-rand,(r.left+r.right-box.offsetWidth)/2))
  const top=unten>=box.offsetHeight||unten>=oben?anker.bottom+rand:anker.top-box.offsetHeight-rand
  box.style.left=links+'px'
  box.style.top=Math.max(y+rand,Math.min(y+h-box.offsetHeight-rand,top))+'px'
 }
 position()
 const opt={capture:true,signal:events.signal}
 document.addEventListener('pointerdown',e=>{if(!box.contains(e.target))schliesseTipp()},opt)
 document.addEventListener('focusin',e=>{
  // Beim Antippen einer Taste im Dialog fokussiert WebKit kurz den Dialog selbst.
  if(e.target===container&&container.matches('dialog.stadtfilm'))return
  if(e.target!==area&&!box.contains(e.target))schliesseTipp()
 },opt)
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
   e.preventDefault()
   e.stopPropagation()
   schliesseTipp(true)
  }else if(e.target===area&&e.key==='Tab'&&!e.shiftKey){
   e.preventDefault()
   zu.focus({preventScroll:true})
  }else if(e.target===area&&!e.altKey)schliesseTipp()
 },opt)
 document.addEventListener('scroll',e=>{
  // Nach dem Tastatursprung können Textfeld und Markierung noch nachscrollen.
  if(tastatur&&(e.target===area||e.target===mark.parentElement))return position()
  // Das Einfügen der Vorschau verschiebt den Text im offenen Ortsdialog.
  if(container.matches('dialog.stadtfilm')&&e.target.contains(area))return position()
  // Das synchronisierte Transkript scrollt unabhängig vom Antwortfeld.
  if(e.target!==document&&!e.target.contains(area)&&!e.target.contains(mark))return
  if(!box.contains(e.target)&&e.target!==document)schliesseTipp()
  else if(e.target===document)position()
 },opt)
 window.addEventListener('resize',position,opt)
 window.visualViewport?.addEventListener('resize',position,opt)
 window.visualViewport?.addEventListener('scroll',position,opt)
 window.addEventListener('hashchange',()=>schliesseTipp(),opt)
 if(tastatur)zu.focus({preventScroll:true})
}
// Eine Hintergrundebene lässt die native Textauswahl, Tastatur und Zitatfunktion intakt.
function markierfeld(area){
 const frame=document.createElement('div'),layer=document.createElement('div')
 frame.className='antwortfeld'
 layer.className='farbebene'
 layer.setAttribute('aria-hidden','true')
 area.before(frame)
 frame.append(layer,area)
 function sync(){
  // Prozentbreiten behalten Bruchteile von Pixeln. Nur die Scrollleiste abziehen.
  layer.style.right=1+Math.max(0,area.offsetWidth-area.clientWidth-2)+'px'
  layer.scrollTop=area.scrollTop
  layer.scrollLeft=area.scrollLeft
 }
 const resize=new ResizeObserver(sync)
 resize.observe(area)
 area.addEventListener('scroll',sync)
 area.setAttribute('aria-keyshortcuts','Alt+Enter')
 area.addEventListener('click',e=>{
  if(e.detail>1||area.selectionStart!==area.selectionEnd)return
  sync()
  for(const mark of layer.querySelectorAll('mark')){
   const line=[...mark.getClientRects()].findIndex(r=>
    e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)
   if(line>=0)return zeigeTipp(area,mark,line)
  }
 })
 area.addEventListener('keydown',e=>{
  if(e.altKey&&e.key==='Enter'){
   e.preventDefault()
   const pos=area.selectionStart
   const marks=[...layer.querySelectorAll('mark')]
   const mark=marks.find(m=>m.info.start<=pos&&pos<m.info.end)||marks.find(m=>m.info.end===pos)
   if(mark){
    const r=area.getBoundingClientRect()
    const line=[...mark.getClientRects()].findIndex(l=>l.bottom>=r.top&&l.top<r.bottom)
    zeigeTipp(area,mark,Math.max(0,line),true)
   }
  }
 })
 return {
  clear(){
   if(aktiverTipp?.area===area)schliesseTipp()
   layer.replaceChildren()
  },
  draw(teile,urteile,befund){
   // Alle Bereiche verwenden dieselben Zeichenpositionen im unveränderten Eingabewert.
   const bereiche=[]
   const zielFuer=stelle=>befund.ohneFilm?null:zitatZiel(stelle,teile,befund,area.value)
   for(const [i,z] of urteile.entries()){
    const ziel=z.inhalt?null:zielFuer(teile[i])
    for(const [start,end] of teile[i].ranges){
     bereiche.push({start,end,ziel,art:z.art,typ:'aussage',inhalt:z.inhalt||(()=>{
      const p=document.createElement('p'),b=document.createElement('b')
      b.textContent=kategorie[z.art]
      p.append(b,hinweisText(area.id,z),' ',versLink(area.id,z.thema))
      return p
     })})
    }
   }
   for(const z of befund.zitate)bereiche.push({...z,ziel:zielFuer(z),typ:'zitat'})
   for(const s of befund.stellen)bereiche.push({...s,ziel:zielFuer(s),typ:'quelle'})
   let cursor=0
   const fragment=document.createDocumentFragment()
   for(const info of bereiche.sort((a,b)=>a.start-b.start)){
    const {start,end,art,typ}=info
    const mark=document.createElement('mark')
    mark.info=info
    mark.dataset.start=start
    mark.className=typ+' '+(art||'offen')
    mark.textContent=area.value.slice(start,end)
    fragment.append(area.value.slice(cursor,start),mark)
    cursor=end
   }
   fragment.append(area.value.slice(cursor)+'\u200b')
   layer.replaceChildren(fragment)
   sync()
   if(aktiverTipp?.area===area){
    const t=aktiverTipp
    const hit=[...layer.querySelectorAll('mark')].find(m=>m.info.start===t.start&&m.info.typ===t.typ)
    if(hit)zeigeTipp(area,hit,t.zeile,t.box.contains(document.activeElement))
    else schliesseTipp()
   }
  },
  select(teil){
   const first=[...layer.querySelectorAll('mark')].find(m=>+m.dataset.start===teil.start)
   area.focus({preventScroll:true})
   area.setSelectionRange(teil.start,teil.end)
   if(first)area.scrollTop=Math.max(0,first.offsetTop-area.clientHeight/3)
   area.scrollIntoView({block:'nearest'})
   sync()
  }
 }
}
function attachFeedback(area,panel){
 const feld=markierfeld(area)
 const details=document.createElement('details'),summary=document.createElement('summary')
 const body=document.createElement('div'),belege=document.createElement('div')
 details.className='feedback'
 summary.textContent='Sofortfeedback'
 summary.setAttribute('aria-label','Sofortfeedback · '+tag(area.id))
 body.setAttribute('aria-live','polite')
 const note=document.createElement('div')
 note.className='hint'
 note.textContent='Der Bedeutungsvergleich läuft auf diesem Gerät. Er kann Rollen, Verneinungen und eigene Deutungen missverstehen. Die Belegkraft ist eine Einschätzung. Der Wortvergleich ignoriert Grossschreibung, Satzzeichen und den Unterschied zwischen ß und ss. Die Farben sind keine Note.'
 const legende=document.createElement('div')
 legende.className='farbschluessel'
 legende.hidden=true
 legende.innerHTML='<div><span class="zitat">«Zitat»</span> Belegkraft · <span class="quelle">V. …</span> Fundstelle</div><span class="richtig">✓ passt</span> <span class="teil">◐ ergänzen</span> <span class="falsch">× prüfen</span> <span class="offen">? offen</span>'
 details.append(summary,legende,body,belege,note)
 panel.append(details)
 const vergleich=vergleichFuer(area,details)
 let timer,manual=false,revision=0,geprueft=null
 function hinweis(titel,text){
  const p=document.createElement('p'),b=document.createElement('b')
  b.textContent=titel
  p.append(b,text)
  body.append(p)
 }
 async function refresh(){
  if(geprueft===area.value)return
  const nr=++revision,id=area.id,text=area.value
  const aktuell=()=>nr===revision&&area.isConnected
  body.replaceChildren()
  belege.replaceChildren()
  if(!text.trim()){
   body.textContent='Formulieren Sie zunächst Ihre Antwort in eigenen Worten.'
   return
  }
  const befund=leseBelege(text)
  const teile=aussagen(text,befund)
  vergleich.merken(text,teile)
  legende.hidden=!befund.zitate.length&&!befund.stellen.length
  let tipps=[]
  const zeichnen=()=>{if(aktuell())feld.draw(teile,tipps,befund)}
  belegAnsicht(id,area,belege,teile,befund,()=>{zeichnen();vergleich.aktualisieren()},t=>feld.select(t))
  zeichnen()
  const saetze=teile.map(t=>t.satz)
  if(!saetze.length){
   await vergleich.auswerten({text,teile,befund,tipps},aktuell,status)
   if(!aktuell())return
   hinweis('Eigene Erklärung ergänzen','Schreiben Sie mindestens einen eigenen Satz. Übernommene Zitate werden getrennt betrachtet.')
   return
  }
  function status(t){if(aktuell())body.textContent=t}
  try{
   status(geladen?'Aussagen werden verglichen …':'Lokales Sprachmodell wird geladen. Beim ersten Mal ca. 145 MB …')
   const eingaben=saetze.concat(befund.zitate.map(z=>z.zitat))
   let daten
   for(let i=0;i<eingaben.length;i+=12){
    const batch=await analysieren(eingaben.slice(i,i+12).map(s=>s.slice(0,420)),status)
    if(!aktuell())return
    if(!daten)daten=batch
    else daten[0].push(...batch[0])
    if(eingaben.length>12)status('Aussagen und Zitate verglichen · '+daten[0].length+' von '+eingaben.length)
   }
   if(!aktuell())return
   const zitate=daten[0].splice(saetze.length)
   tipps=sinnvergleich(id,saetze,daten)
   for(const z of befund.zitate)z.update({tipps,vektoren:daten[0],zitate})
   const namen=daten[1][0][id].themes.map(t=>t[0])
   await vergleich.auswerten({text,teile,befund,tipps,namen},aktuell,status)
   if(!aktuell())return
   body.replaceChildren()
   zeichnen()
   geprueft=text
   const intro=document.createElement('div')
   intro.textContent='Farbige Stelle im Antwortfeld antippen oder am Cursor Alt + Enter drücken, um den Hinweis zu öffnen.'
   body.append(intro)
   for(const [i,z] of tipps.entries()){
    const p=document.createElement('p'),btn=document.createElement('button'),excerpt=document.createElement('span')
    btn.type='button'
    btn.className='satzwahl '+z.art
    btn.textContent=(i+1)+' · '+kategorie[z.art]
    const t=teile[i]
    excerpt.textContent=t.satz.length>76?t.satz.slice(0,73)+'…':t.satz
    btn.append(excerpt)
    btn.onclick=()=>feld.select(t)
    p.append(btn,hinweisText(id,z),' ',versLink(id,z.thema))
    body.append(p)
   }
   const offen=[0,1].filter(i=>!tipps.some(t=>t.thema===i&&['richtig','teil'].includes(t.art)))
   if(offen.length===1&&tipps.some(t=>t.art==='richtig')&&!tipps.some(t=>t.thema===offen[0])){
    hinweis('Noch zu prüfen',leitfragen[id][offen[0]]+' ')
    body.lastChild.append(versLink(id,offen[0]))
   }
  }catch{
   if(!aktuell())return
   for(const z of befund.zitate)z.update(null)
   tipps=[]
   zeichnen()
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
  geprueft=null
  feld.clear()
  vergleich.clear()
  legende.hidden=true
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
