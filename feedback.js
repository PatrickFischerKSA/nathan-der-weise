// Stichwortgruppen und Leitfragen zu den Kerngedanken der Musterantworten.
const leitfragen = `
I.1|ruckkehr heimkehr reise zuruck heimkomm heimgekehr wiederkomm|Woher kommt Nathan gerade?|brand verbrann feuer umkam gefahr verlust erschrick erschrock|Bei welcher Nachricht verändert sich Nathans Ton?
I.2|kaufmann handler handel geschaft schulden kaufleut|Womit verdient Nathan sein Geld?|vater tochter recha schach familie|Welche privaten Bindungen lernen wir kennen?
I.3|christ erzieh gesellsch pfleg|Welche Stellung hat Daja bei Recha?|mann gatt schweiz palastina kreuzzug friedrich|Wie kam Daja nach Jerusalem?
I.4|gefang verschont begnad gerettet schenk|Was widerfährt dem Ritter im Unterschied zu den anderen?|bruder ahnlich assad erinner|Warum macht Saladin eine Ausnahme?
I.5|gewissen recht christ jud schuld|Warum belastet Rechas Erziehung Daja?|schwarm engel wund fromm phantas|Worin unterscheiden sich ihre Urteile über Rechas Vorstellung?
I.6|engel himml gottlich|Wie deutet Daja den Retter?|mensch mantel ritter begnad tatig handel|Wie erklärt Nathan dieselbe Beobachtung und was folgt daraus?
I.7|fantas phantas engel schwarm glaub fromm wunder|Was zeigt Rechas Vorstellung vom Retter?|sorg mitgefuhl einfuhl angst furcht zittern|Wie reagiert Recha auf die mögliche Not eines anderen?
I.8|verschwind verschwand ablehn weist wies spott palmen ausbleib|Wie verhält sich der Ritter nach der Rettung?|krank fieber hilflos leid notlage|Welche Möglichkeit spielt Nathan durch und warum?
I.9|such hol bring besuch einlad begegn treff|Was plant Nathan konkret?|dank engel wahn wahrheit recha schwarm|Was soll die Begegnung bewirken?
I.10|arm besitz geld schatz bettel kasse|Warum wirkt die Wahl des Schatzmeisters paradox?|kredit geldgeber darlehen freund leih borg|Wie verändert das Amt die Erwartungen an Nathan?
I.11|vorschi vorschu leih kredit borg geld kasse|Was soll Nathan bei leerer Kasse tun?|zins ehren amt finanz|Welchen Anreiz bietet Al-Hafi und was erhofft er sich?
I.12|freund privat derwisch personlich|Wem bietet Nathan Hilfe an?|amt schatz defterdar hof kredit staat|Welche Grenze setzt Nathan dem Amtsträger?
I.13|ganges indien schach barfuss|Wohin möchte Al-Hafi zurückkehren?|bett arm belast druck hilf bedurftig grosszug|Warum schien ihm das Amt sinnvoll und woran scheitert das Ideal?
I.14|einlad besuch komm haus ablehn|Was erwartet Daja von einer Einladung?|jud vorurteil herkunft religi|Worauf gründet sie diese Erwartung?
I.15|bett aushorch absicht gesprach argwohn misstrau frag|Wie verändert sich der erste Eindruck des Ritters?|milz schwermut melanchol geblut|Wie kontert der Ritter die Warnung vor den Datteln?
I.16|erkund auftrag gewinn pruf dienst ausfrag spion|Was soll der Bruder über den Ritter herausfinden?|distanz abstand gehors gehorch wiederhol verantwort|Woran hört man seine Haltung zum Auftraggeber?
I.17|philipp konig|Wer soll die Nachricht erhalten?|feldzug waffenstill spion militar trupp krieg|Wozu braucht der Empfänger die Informationen?
I.18|ehre kampf schwert spion gefang|Welche Art zu kämpfen entspricht dem Ritter?|dank rett leben schuld begnad|Was schuldet er Saladin persönlich?
I.19|dank rett leben verpflicht|Welche persönliche Pflicht spricht gegen den Anschlag?|feind gott christ eigennutz bruder|Wie versucht der Patriarch diese Pflicht zu entkräften?
I.20|jud vorurteil abwert pauschal antisemit|Wie urteilt der Ritter über Nathan, bevor er ihn kennt?|reich weis geld dank|An welcher spöttischen Bemerkung zeigt sich das?
I.21|schweiz ertrank ertrunk friedrich gatt witwe|Was wird aus Dajas Mann?|deutsch baren herkunft abstamm|Was verrät Dajas letzte Anrede über den Ritter?
I.22|spontan dank besuch pflicht selbstverstand|Welche Anerkennung erwartet der Ritter?|brenn brand feuer nachfrag erkund droh|Wie passt seine Drohung zu seinem tatsächlichen Handeln?
II.1|richard melek doppelhoch heirat ehen|Welche zwei Paare hat Saladin im Sinn?|acca mitgift ubertritt christ konver|Welche religiösen und territorialen Hindernisse gibt es?
II.2|stolz mensch grupp zugehor|Was stellen die Christen laut Sittah an erste Stelle?|christus ubertritt bekehr schopfer wahrheit ehe|Wie zeigt sich der theologische Konflikt an der Heirat?
II.3|tempel orden ritter|Wem genau gibt Saladin die Schuld?|acca land mitgift vorteil waffenruh|Welches politische Interesse erkennt er?
II.4|schach gewinn kasse verzicht|Was geschieht mit Sittahs Gewinnen?|hof bezahl finanz ausgab mitteln aufwand|Was leistet sie zusätzlich aus eigenem Vermögen?
II.5|reich vermog weis klug|Welche beiden Eigenschaften begründen Nathans Ruf?|grosszug freigeb geb spend hilf vorurteil tugend|Was schätzt Sittah am Umgang mit seinem Reichtum?
II.6|arm spend geb mild wohltat bedurft|Wem hilft Nathan und welche Rolle spielt die Religion dabei?|leih kredit geset borg klische verweiger|Wie erklärt Al-Hafi die Ablehnung eines Darlehens?
II.7|klug edel vorurteil offen tugend kaufmann|Was bewundert Sittah an Nathan?|schutz schon bewahr furcht angst auszehr aufzehr|Warum hält sich Al-Hafi mit Lob zurück?
II.8|verleg schroff schwierig abweis angst unsicher|Welche Schwierigkeit erwartet Nathan?|gut gutig blick gang trotz gefall|Was gefällt ihm dennoch am Ritter?
II.9|pflicht orden lebensmud lastig leben|Welche zwei Beweggründe nennt der Ritter?|bescheiden bewunder grosse abscheu lob|Wie deutet Nathan die abwertende Bemerkung?
II.10|distanz zuruckhalt fernbleib meid besuch abstand|Welches Verhalten erklärt Nathan?|ruf ehre schutz schon ausnutz rucksicht|Wen könnte der Ritter dadurch geschützt haben?
II.11|orden regel pflicht ritter|Womit begründet der Ritter seine Hilfe?|mensch land uberall allgemein|Wie erweitert Nathan den Geltungsbereich?
II.12|erwahl stolz uberheb auserwahl|Was kritisiert der Ritter und wem wirft er es noch vor?|freund mensch volk|Wie verwandelt Nathan den Vorwurf in ein Angebot?
II.13|freund anerkenn vorurteil vertrau|Was hat sich im Verhältnis zu Nathan verändert?|verlang brenn liebe besuch seh treff leidenschaft|Woran lässt sich die neue Haltung zu Recha ablesen?
II.14|ruf horensag glaub bekannt bewunder|Worauf beruht Nathans erstes Urteil?|dank dienst begnad rett leben|Warum fühlt er sich dem Sultan nun verpflichtet?
II.15|stauff curd oheim onkel vater|Bei welchen Angaben stockt der Ritter?|wolf filnek verdacht erinner ahnlich|Woran erinnert sich Nathan daraufhin?
II.16|schach verschwender berat rat unbelehr hor|Was zeigt das Beispiel mit der Schachpartie?|bett borg leih wucher kredit|Warum belastet ihn die Geldbeschaffung?
II.17|freiheit frei ausred aufschub uberleg sklav|Warum hält Al-Hafi Aufschub für gefährlich?|burg rechnung wart konig bewunder|Wie reagiert Nathan zunächst und beim Abschied?
III.1|himmel gott vorsehung werkzeug gottlich|Welche höhere Aufgabe weist Daja dem Ritter zu?|europa christ heimat heirat ehe|Wohin soll er Recha führen?
III.2|vorurteil jud abweis veracht|Was steht einer Begegnung zunächst im Weg?|mensch freund anerkenn respekt|Wann sprechen die beiden einander als Einzelne an?
III.3|darlehen geld kredit borg nachfolg schatz|Was glaubt Al-Hafi über den Auftrag des Sultans?|schutz geiz verweig unwillig mild leih|Wie stellt er Nathan am Hof dar und warum?
III.4|heirat ehe europa heimat|Welche Zukunft wünscht Daja für Recha und sich selbst?|verrat verriet taufe getauft christ geheimnis herkunft|Welche Information gibt sie dafür preis?
III.5|ring kopie beweis unterscheid uberliefer vertrau|Warum lässt sich der Wahrheitsanspruch nicht entscheiden?|liebe gute tat handel vertrag sanftmut wohltun toleranz|Welche praktische Aufgabe stellt der Richter?
Ring.1|jesus wurzel jud geschicht ursprung|Welche gemeinsame Herkunft könnte der Bruder betonen?|kind liebe unterscheid trenn|Womit könnte er seine Kritik am Bild der Ringe begründen?
Ring.2|macht interesse land geld acca|Welche politischen Hindernisse kennt Sittah?|gut liebe fried wettstreit vorsatz|Was kann der Rat des Richters daran ändern?
Ring.3|vorfahr tradition uberliefer vertrau treue|Warum hält diese einzelne Stimme am eigenen Glauben fest?|falsch richter uberlegen herrsch beweis|Welcher Aussage des Richters könnte sie widersprechen?
Ring.4|urteil richter macht grenze|Was erkennt Saladin über sein eigenes Richteramt?|freund frei glaub toleranz|Wie könnte er den Rat selbst vorleben?
Ring.5|rett brand feuer recha hilfe|Welche eigene Erfahrung könnte der Ritter anführen?|tat handel vorurteil jud wort|Was lehrt ihn die Parabel über sein Verhalten?
Ring.6|fried liebe gut tat vertrag vertrau|Welches Prinzip lässt sich auf heutige Konflikte übertragen?|heute projekt gemein beispiel zusammen geflucht|Wie könnte eine konkrete Umsetzung aussehen?
IV.1|daja christ herkunft enthull pflege|Welche Nachricht hat die Lage verändert?|rat urteil partei entscheid unsicher|Warum sucht der Ritter gerade jetzt fremden Rat?
IV.2|anschlag saladin geld ehre auftrag|Was glaubt der Bruder über den Sinneswandel?|prunk pracht dick freundlich amt schlicht|Was fällt dem Ritter beim Auftritt des Patriarchen auf?
IV.3|gehorch gehors rat autoritat|Welche Bedingung stellt der Patriarch seinem Rat voran?|getauft jud christ erzieh kind|Wie formuliert der Ritter den Fall, ohne Nathan zu nennen?
IV.4|name wirklich tatsach real verfolgen|Welche Information will der Patriarch zuerst?|scheiterhauf verbrenn verbrann tod recht abfall|Welche Strafe fordert er und wie rechtfertigt er sie?
IV.5|sterb gestorb rett vernunft glaube|Mit welchen Einwänden versucht der Ritter das Kind zu verteidigen?|name problem blut grausam abschreck|Wie entzieht sich der Ritter am Schluss?
IV.6|assad ahnlich bruder erinn|Was bewegt Saladin bei der Begegnung?|freund vertrau warn versohn schutz|Wie bewährt sich die Nähe im Streit um Nathan?
IV.7|zoger krankung heirat zuruckweis ablehn werbung|Weshalb fühlt der Ritter sich persönlich verletzt?|daja christ vorurteil jud verdacht|Welche Verdächtigung macht er daraus?
IV.8|assad vaterschaft mutter ahnlich|Auf welche mögliche Verbindung deutet das Bildnis?|recht retter rett pflege gewalt zwang|Wessen Ansprüche an Recha wägt Saladin ab?
IV.9|braut kleid stoff heirat ehe|Welchen Anlass nutzt Daja für ihren Vorschlag?|geduld wart tage verwand aufschub|Was erbittet Nathan und warum?
IV.10|reitknecht einsiedler eremit flucht|Woher kennt der Bruder Nathan?|filnek mutter eltern kind vater|Welche Familiengeschichte könnte Nathan gefährden?
IV.11|reitknecht uberbring beteilig anvertraut|Welche eigene Beteiligung legt der Bruder offen?|schad unheil schlimm liebe gewissen|Welchen Grundsatz nennt er für sein Handeln?
IV.12|gath sohn familie ermord frau|Was ist Nathan kurz vor der Begegnung widerfahren?|darun kind annahm aufnahm vernunft|Wie reagiert Nathan, als ihm das Kind gebracht wird?
IV.13|christ morder ermord hass vergelt feind|Welches Unrecht hat Nathan erlebt?|liebe kind vergeb nachsten annahm aufnahm|Was ist aus Sicht des Bruders vorbildlich an seiner Antwort darauf?
IV.14|gewissen mitgefuhl schutz wurzel jesus|Was schätzt Nathan an der Haltung des Bruders?|anerkenn lob erwider ideal gegenseit|Was bedeutet die Umkehrung des Kompliments?
IV.15|angehor verwand recht familie blut|Unter welcher Bedingung würde Nathan Recha gehen lassen?|stauff brevier buch conrad|Welche Spur möchte Nathan überprüfen?
IV.16|patriarch kirche verfolg zugriff|Wen vermutet Nathan zuerst hinter der Einladung?|muslim muselmann heirat ehe ritter|Welche andere Gefahr sieht Daja?
V.1|eifer partei vorurteil verdacht christ|Welchen eigenen Vorbehalt entdeckt der Ritter?|erzieh vater eigenschaft pragung|Wem verdankt Recha, was er an ihr liebt?
V.2|patriarch verrat nachforsch gefahr verfolg|Welche Folgen seines Gesprächs fürchtet er?|leidenschaft funke feuer brenn schuld|Mit welchem Bild beurteilt er sein Verhalten?
V.3|gebet brevier erbe|Um welche Art von Buch handelt es sich?|handschrift eintrag angehor familie arabisch|Wie dient es als Nachweis der Herkunft?
V.4|verdacht gesprach auslos patriarch|Worauf stützt sich der Verdacht des Bruders?|freund edel offen verteidig|Wie beschreibt Nathan den Verdächtigen?
V.5|spion spurhund werkzeug stober naiv einfalt|Welche Funktion schreibt der Ritter dem Bruder zu?|fromm gewissen unrecht vertrau burg|Warum vertraut Nathan ihm trotzdem?
V.6|allgemein name anonym fall genannt|Welche Einschränkung macht der Ritter bei seinem Geständnis?|heirat ehe frau kloster rett|Welche Lösung schlägt er im eigenen Interesse vor?
V.7|pflege christ rechenschaft entschuldig|Was gibt Nathan zu und wem schuldet er eine Erklärung?|bruder angehor verwand spat|An wen verweist er den Bewerber?
V.8|zwang spiel gewohnheit unkraut christ|Welche Entwicklung befürchtet der Ritter bei den Verwandten?|eifersucht urteil frei bestimm einfluss drang|Inwiefern beeinflusst sein eigener Wunsch diese Sorge?
V.9|bescheiden direkt schlagfertig naturlich les|Wie antwortet Recha auf Sittahs Lob?|angst vater verlust hilfe trane wein|Wann verändert sich der Ton des Gesprächs?
V.10|gesprach mund mundlich erinner erfahr|Wie hat Recha ihr Wissen erworben?|buch sittah vater urteil|An welchem eigenen Urteil zeigt sich Nathans Einfluss?
V.11|mutter pfleg liebe fursorge|Wofür ist Recha Daja dankbar?|qual taufe getauft vater enthull herkunft|Wie wird dieselbe Fürsorge zur Belastung?
V.12|vater lassen bleib verlier trenn|Worum bittet sie für sich und Nathan?|blut abstamm daja herkunft|Was veranlasst sie zu dieser Bitte?
V.13|blut verdien vater dritt|Welche Bedeutung gibt Saladin der Abstammung?|partner heirat tempel gefahrt leben mann|Auf wen lenkt er das Gespräch danach?
V.14|geschwister schwester bruder leu blanda|Welche Verbindung besteht zwischen den jungen Leuten?|assad wolf stauff eltern onkel|Wie hängen die beiden Familien zusammen?
V.15|onkel oheim ohm mutter|Wer ist Curd für den Ritter?|erzieh erzog deutschland ziehvater adoption angenommen|Wie gelangte der Junge in dessen Obhut?
V.16|assad bruder|Unter welchem anderen Namen kennen wir Wolf?|persisch schrift buch erkenn|Woran erkennt Saladin ihn?
V.17|geburt christ taufe taufname|Welchen Status hat der Name Blanda?|buch filnek familie vater aufzeichn|Woher stammt die Zuordnung zu dieser Familie?
V.18|assad bruder|Über wen verläuft die Verwandtschaft?|neffe nichte onkel oheim|Wie lauten die genauen Verwandtschaftsbezeichnungen?
V.19|tochter recha verlier behalt bleibt|Was bleibt trotz der Enthüllung bestehen?|sohn kind freiwill will familie|Welche neue Bindung bietet Nathan unter welcher Bedingung an?
`.trim().split('\n').map(line=>line.split('|'))
const feedbackRaster=Object.fromEntries(leitfragen.map(([id,a,p,b,q])=>[id,[[a.split(' '),p],[b.split(' '),q]]]))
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

function feedbackWords(text){
 return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ß','ss').match(/[a-z]+/g)||[]
}
function feedbackFor(id,text){
 const refs=feedbackVerse[id]
 const own=text.replace(/«[^»]*»|„[^“]*“|"[^"]*"|»[^«]*«/g,' ')
 const words=feedbackWords(own.replace(/\(Akt [IVX]+,[^)]*\)/gi,'').replace(/\b(?:V\.|Verse?n?)\s*\d+(?:\s*[-–—]\s*\d+)?/gi,''))
 const messages=[]
 if(!text.trim())return ['Formulieren Sie zunächst Ihre Antwort in eigenen Worten.']
 const found=[],missing=[]
 for(const [terms,hint] of feedbackRaster[id]){
  const word=words.find(w=>terms.some(t=>w.startsWith(t)))
  if(word)found.push(word)
  else missing.push(hint)
 }
 if(words.length<5)messages.push('Erklären Sie Ihren Gedanken in einem eigenen Satz. Ein Zitat allein genügt nicht.')
 if(words.length>=5&&found.length){
  const original=own.match(/\p{L}+/gu)||[]
  const hits=Array.from(new Set(found.map(w=>original.find(x=>feedbackWords(x)[0]===w)||w)))
  messages.push('Diese Wörter greifen Themen der Aufgabe auf – '+hits.map(w=>'«'+w+'»').join(', ')+'.')
 }
 if(missing.length)messages.push(...missing)
 else messages.push(id.startsWith('Ring.')?'Prüfen Sie, ob Ihr Urteil aus der gewählten Rolle heraus verständlich ist.':'Zeigen Sie, wie Ihre Beobachtungen zusammenhängen. Welcher Ausdruck im Text stützt Ihre Deutung?')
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
function attachFeedback(area,panel){
 const details=document.createElement('details'),summary=document.createElement('summary'),body=document.createElement('div')
 details.className='feedback'
 summary.textContent='Sofortfeedback'
 summary.setAttribute('aria-label','Sofortfeedback · '+tag(area.id))
 body.setAttribute('aria-live','polite')
 const note=document.createElement('div')
 note.className='hint'
 note.textContent='Lokale Stichwort- und Versprüfung anhand der Musterantwort. Sie bewertet weder die Richtigkeit noch den Wortlaut von Zitaten.'
 details.append(summary,body,note)
 panel.append(details)
 let timer,manual=false
 function refresh(){
  body.replaceChildren(...feedbackFor(area.id,area.value).map(text=>{
   const p=document.createElement('p')
   p.textContent=text
   if(text.startsWith('Zum Nachlesen')){
    const [first,last]=feedbackVerse[area.id][0]
    const k=keys.find(key=>versnummern[key].includes(first)&&versnummern[key].includes(last))
    if(k){
     const link=document.createElement('a')
     link.href='index.html?verse='+first+'-'+last+'#'+k
     link.target='_blank'
     link.rel='noopener'
     link.textContent=roman[k[0]]+','+k.slice(2)+' · V. '+first+(first===last?'':'–'+last)+' ↗'
     p.replaceChildren('Zum Nachlesen und Belegen · ',link)
    }
   }
   return p
  }))
 }
 summary.addEventListener('click',()=>{manual=true;refresh()})
 area.addEventListener('input',()=>{
  clearTimeout(timer)
  timer=setTimeout(()=>{
   if(!area.isConnected)return
   refresh()
   if(!manual)details.open=!!area.value.trim()
  },700)
 })
 refresh()
}
