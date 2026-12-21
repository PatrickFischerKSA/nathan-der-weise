const geschichtsfragen=[
 {id:'stadt',titel:'Herrschaft und Zugang',frage:'Erklären Sie am Beispiel zweier heiliger Stätten, warum Jerusalem für mehrere Religionen bedeutsam ist. Was regelte der Vertrag von 1192 für die Herrschaft über die Stadt und den Zugang zu ihr?',
 check:'Haben Sie zwei Orte mit ihrer religiösen Bedeutung verbunden? Wird klar, wer nach 1192 über Jerusalem herrschte und wer die Stadt als Pilger besuchen durfte?'},
 {id:'staaten',titel:'Plan und Wirklichkeit',frage:'Vergleichen Sie den Plan für Jerusalem von 1947 mit der Lage nach 1948/49 und 1967. Erklären Sie daran, warum ein Streit um religiöse Stätten allein den Konflikt nicht erklärt.',
 check:'Unterscheiden Sie die vorgeschlagene internationale Verwaltung, die geteilte Stadt und die Besetzung Ostjerusalems? Nennen Sie ein politisches Anliegen, etwa Selbstbestimmung oder Kontrolle über Land.'},
 {id:'gewalt',titel:'Verantwortung und Vorurteil',frage:'Vergleichen Sie München 1972 und den 7. Oktober 2023. Nennen Sie Täter und Betroffene und arbeiten Sie einen Unterschied heraus. Wie hilft der Rat des Richters, pauschale Schuldzuweisungen zu vermeiden?',
 check:'Benennen Sie die beteiligten Organisationen genau? Zeigen Sie einen Unterschied bei Ort, Ziel oder Ausmass der Angriffe? Beziehen Sie eine Formulierung aus der Ringparabel auf die Frage der persönlichen Verantwortung.'}
]
function geschichtsAntwort(id){
 try{return localStorage.getItem('nathan-geschichte-v1-'+id)||''}catch{return ''}
}
