const hoerfragen=[
 {
  "id": "H.1",
  "q": "Was löste den Streit mit dem Hamburger Pastor Goeze aus? Welche Freiheit verteidigte Lessing dabei?",
  "title": "Der Fragmentenstreit",
  "teile": [
   [
    371,
    452,
    "Anlass",
    "Wer schrieb die Fragmente und wer machte sie öffentlich? Was wurde darin hinterfragt?"
   ],
   [
    451,
    483,
    "Kern des Streits",
    "Welche Art von Diskussion wollte Lessing auch in Glaubensfragen ermöglichen?"
   ]
  ]
 },
 {
  "id": "H.2",
  "q": "Was änderte sich 1778 für Lessing? Erklären Sie, warum er das Theater seine „alte Kanzel“ nennt.",
  "title": "Von der Streitschrift zur Bühne",
  "teile": [
   [
    482,
    511,
    "Eingriff des Herzogs",
    "Was durfte Lessing nur noch mit Genehmigung drucken lassen?"
   ],
   [
    510,
    568,
    "Die alte Kanzel",
    "Wer spricht im Drama anstelle des Verfassers einer Streitschrift? Welche Debatte kann so weitergehen?"
   ]
  ]
 },
 {
  "id": "H.3",
  "q": "Wofür stehen die drei Ringe? Wie sollen die Söhne nach dem Rat des Richters zeigen, was ihr Ring wert ist?",
  "title": "Die Ringparabel",
  "teile": [
   [
    917,
    966,
    "Die drei Ringe",
    "Was lässt sich weder bei den Ringen noch bei den Religionen eindeutig beweisen?"
   ],
   [
    1060,
    1116,
    "Der Rat des Richters",
    "Woran können andere die Kraft des Rings im Alltag erkennen? Nennen Sie ein Beispiel."
   ]
  ]
 }
]
function hoerAntwort(id){try{return localStorage.getItem("lessing-hoeren-"+id)||""}catch{return ""}}
