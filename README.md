# Nathan der Weise – Lesewerkstatt

Die Datei `index.html` direkt öffnen. Lesetexte und Aufgaben funktionieren auch offline. Für den Film ist eine Internetverbindung erforderlich.

## GitHub Pages

1. ZIP entpacken und den Inhalt ins Hauptverzeichnis eines GitHub-Repositories legen. Die Datei `index.html` muss auf der obersten Ebene liegen.
2. Unter **Settings → Pages → Deploy from a branch** den Branch **main** und **/ (root)** auswählen und speichern.
3. Die unter Pages angezeigte Adresse öffnen. Einzelne Auftritte lassen sich über die Adresszeile teilen, etwa mit `#3.7` für die Ringparabel.

## Unterricht

Die 79 Fragen und sechs Rollen stammen aus den drei PDFs und dem Word-Dokument. Doppelte Fragen aus Akt IV und V sind zusammengeführt, offensichtliche Schreibfehler korrigiert. Die Blattnummern bleiben erhalten. Blatt III, Fragen 2 und 3 stehen bei II,5 und II,9 mit Verweisen auf weitere Gespräche. Die sechs Rollen bilden eine Wahlaufgabe. Der Fortschritt zählt daher 80 Aufgaben. Jede Eingabe zählt, ohne inhaltliche Bewertung.

Antworten und freie Notizen liegen im lokalen Browserspeicher. Beim Wechsel des Geräts oder der Website werden sie nicht übertragen. Vor dem Löschen von Browserdaten über «Mein Heft» als Text oder PDF sichern. Es gibt keine automatische Abgabe.

Über «Film» startet der Player direkt in der Lesewerkstatt. Die öffentliche MP4-Datei liegt im GitHub Release `film-v1` und wird erst beim Öffnen des Players über das Internet geladen. Die 15 Kapitelmarken der Filmdatei entsprechen nicht zwingend den Auftritten. Beim Schliessen pausiert der Film, ausser bei aktivem Bild-im-Bild-Modus.

## Text und Dateien

Gotthold Ephraim Lessing, [Nathan der Weise](https://projekt-gutenberg.org/authors/gotthold-ephraim-lessing/books/nathan-der-weise/), Personen und Aufzüge I–V nach Projekt Gutenberg. Szenenkurztitel und Querverweise wurden für die Lernumgebung ergänzt. Text und Fragen stehen in `werk.js`, Funktionen in `app.js`, Layout in `stil.css`. Die Titelbilder auf der Startseite, in der Einführung, im Geschichtsblock und bei «Nathan Messias» sind Standbilder aus den Dokumentarfilmen des Geschichtsblocks. Die Bildergalerie zeigt jeweils Filmtitel und Zeitangabe.

## Film zum Auftritt

«Auftritt ansehen» springt zum Beginn der zugeordneten Sequenz und pausiert am Ende. Beim Stopp bleibt der Rücksprung zur Antwort sichtbar. Aus dem Sofortfeedback führt er zur markierten Stelle. Bei einem Start über eine Frage wird die dortige Textauswahl oder die Cursorposition gespeichert. «Noch einmal» wiederholt den Ausschnitt. «Film fortsetzen» hebt die Begrenzung auf. «Film» im Kopfbereich öffnet die fortlaufende Wiedergabe. Die Zeitmarken in `app.js` beziehen sich auf diese Inszenierung und enthalten teilweise den Bühneneintritt vor dem ersten gesprochenen Satz. Einzelne Verse sind gekürzt.

- III,7 bietet einen zweiten Einstieg direkt bei Nathans Erzählung.
- V,1 und V,2 entfallen. Der Link führt zum ersten gespielten Auftritt V,3.
- V,4 zeigt nur den Übergang mit Nathan. Das Gespräch fehlt. Ein zweiter Link führt zur Erklärung des Breviers in IV,7.

## Gleichzeitig schauen, lesen und schreiben

„Auftritt ansehen“ öffnet den Film direkt neben dem Text und den Aufgaben. Auf schmalen Bildschirmen steht der Film über beiden Bereichen. Text und Fragen lassen sich unabhängig scrollen. „Zur Erzählung“ in III,7 springt im Film und im Text zum Beginn der Ringparabel. Der Lesetext folgt der Filmzeit. „Mitlaufen“ schaltet das automatische Scrollen aus und wieder ein. Die gelbe Markierung bleibt beim freien Lesen im selben Auftritt aktiv. Das × im Filmbereich pausiert den Film und vergrössert den Arbeitsbereich.

## Synchronisierung

Die Datei `zeitmarken.js` enthält Zeitintervalle der veröffentlichten Aufnahme und die zugehörigen Versindizes. Die Zuordnung beruht auf dem automatischen Abgleich der Tonspur mit dem Dramentext und einzelnen manuellen Korrekturen. Bei schnellen Wechseln oder abweichendem Wortlaut kann ein Vers kurz versetzt aufleuchten oder ohne Markierung bleiben. In V,1, V,2 und V,4 fehlt der gesprochene Dialog. Bei Änderungen am Text, an den Zeilenumbrüchen oder am Filmschnitt müssen die Zuordnungen überprüft werden.

Im fortlaufenden Film wechselt nur die Lesespalte zur gespielten Szene. Die Aufgaben bleiben beim gewählten Auftritt, damit begonnene Eingaben nicht unterbrochen werden. Die Sprachverarbeitung ist abgeschlossen. Im Browser werden nur die fertigen Zeitmarken verwendet.

## Vom Vers zum Film

Ein Klick oder Fingertipp auf eine Zeile mit grünem Strich startet die Wiedergabe an ihrer Zeitmarke. Der Film pausiert am Ende des Auftritts. Zeilen ohne zugeordnete Filmstelle bleiben normaler Lesetext. Mit Tab erreichen Sie den ersten verknüpften Vers, mit ↑ und ↓ wechseln Sie die Zeile. Enter oder die Leertaste startet den Film. Zum Kopieren können Sie den Text wie gewohnt markieren.

## Von der Frage zur passenden Stelle

Eine Frage in der Aufgabenspalte oder in «Mein Heft» öffnet die passende Textstelle und startet den zugehörigen Filmausschnitt. Grün markiert die Passage, Gelb den gerade gesprochenen Vers. Am Ende des Ausschnitts pausiert der Film. Zusätzliche Schaltflächen führen zu weiteren Belegen. Die ursprüngliche Frage und das Antwortfeld bleiben dabei geöffnet.

Bei II.1, II.14, V.3, V.4, V.10 und V.17 führt die Frage direkt zum Lesetext. Die entsprechende Passage ist in dieser Inszenierung ausgelassen. Die gesonderten Filmverweise zeigen verwandte Szenen. Die Zuordnungen in `fragen.js` verwenden dieselben Versindizes wie `zeitmarken.js`.

## Zitate einfügen

Markieren Sie im Lesetext ein Wort, einen Satz oder mehrere Verse. Auf dem Smartphone drücken Sie länger auf ein Wort und ziehen die Auswahlgriffe. Wählen Sie in der eingeblendeten Leiste die gewünschte Antwort und dann «Zitat einfügen». Die zuletzt gewählte Frage oder das zuletzt bearbeitete Feld ist vorausgewählt. Bei Auftritten ohne Fragen steht die eigene Notiz zur Verfügung.

Das Zitat wird an der letzten Schreibposition eingefügt. Der vorhandene Text bleibt erhalten. Die Quellenangabe nennt Akt, Auftritt und Versnummer oder Versbereich des angezeigten Lesetextes, auch bei einem Querverweis. Versumbrüche bleiben erhalten. Während der Auswahl ruht das automatische Mitscrollen. Mit × oder Escape verwerfen Sie die Auswahl.

## Verszählung

Die Lesewerkstatt zählt die Verse über alle fünf Akte fortlaufend von 1 bis 3849. Die Zuordnung in `verse.js` orientiert sich an der [nummerierten Ausgabe auf Wikimedia Commons](https://upload.wikimedia.org/wikipedia/commons/3/3c/Lessing_Nathan.pdf). Wortlaut und Schreibweise folgen weiterhin der Gutenberg-Ausgabe. Zwischen den Randzahlen 2010 und 2030 ist die gedruckte Marke 2020 um eine Zeile verschoben. Hier wurde lückenlos weitergezählt.

Bei einem Sprecherwechsel innerhalb eines Verses erscheint dieselbe Nummer an beiden Teilen. Ein Umbruch auf dem Bildschirm erzeugt keinen neuen Vers. Rein szenische Angaben sind unnummeriert. Ein neues Zitat enthält beispielsweise den Nachweis (Akt III, 7. Auftritt, V. 1911–1913). Bereits gespeicherte Antworten bleiben unverändert.

Die Versangaben bei jeder Frage und jedem Zusatzverweis beziehen sich auf die markierte Textpassage. „III,7 · V. 1911–1913“ bezeichnet beispielsweise den dritten Akt, siebten Auftritt, Verse 1911 bis 1913. Die Angaben erscheinen auch in „Mein Heft“, im Ausdruck und im Textexport.

## Zweiter Akt

Die 17 Fragen aus NathanZweiterAkt.pdf behalten ihre Blattnummern. Fragen 1–3 stehen bei II,1, Fragen 4–6 bei II,2, Frage 7 bei II,3, Fragen 8–13 bei II,5, Fragen 14–15 bei II,7 und Fragen 16–17 bei II,9. Ergänzende Belege führen auch zu anderen Auftritten. Die Vertiefungsfragen aus Blatt III und vorhandene Notizen bleiben erhalten. Hinweise zu Kürzungen unterscheiden die Textbelege von den Filmstellen.

## Lehrpersonen

Der Link im Fussbereich öffnet `lehrpersonen.html`. Die Musterantworten und Belege liegen verschlüsselt in `loesungen.dat`. Das gemeinsame Passwort wird ausserhalb des Repositorys aufbewahrt und separat weitergegeben. Die Seite entschlüsselt die Inhalte im Browser. Über «Sperren» lässt sich die Ansicht wieder schliessen. Gedruckte oder exportierte Kopien sind ungeschützt.

Die Sortierung nach Auftritt folgt dem Lesetext. Bei der Sortierung nach Arbeitsblatt stehen die beiden Vertiefungen aus Akt II bei Blatt III. Die Druckansicht umfasst alle Treffer der aktuellen Auswahl und öffnet deren Belege.

## Sofortfeedback

Nach einer kurzen Schreibpause vergleicht ein mehrsprachiges Satzmodell die eigenen Aussagen mit Sätzen aus der Musterantwort und sinngleichen Formulierungen. Die Rückmeldung zeigt für zwei Aspekte der jeweiligen Frage, welche eigenen Sätze ihnen nahekommen und wo eine weitere Erklärung helfen könnte. Bei den Sachfragen dienen auch Gegenbeispiele als Vergleich. Die Rollenreden lassen abweichende Standpunkte zu. Die Prüfung von Versbereichen läuft separat. Markierte Zitate gelten dabei nicht als eigene Begründung.

Das Modell läuft in einem Web Worker auf dem Gerät. Die Seite sendet keine Antworten an einen KI-Dienst. Über GitHub Pages werden beim ersten Vergleich rund 145 MB an Sprachdaten geladen. Der Browser speichert grosse Dateien nach Möglichkeit zwischen. Bei direktem Öffnen als lokale Datei oder einem Ladefehler stehen nur die Leitfragen und Vershinweise zur Verfügung. Längere Antworten werden in Gruppen von zwölf Aussagen verarbeitet. Einzelne Abschnitte über 420 Zeichen bleiben zur Überarbeitung grau.

Die öffentlichen Vergleichsdaten unter `sprache/` enthalten numerische Satzvektoren, Themen und Zuordnungen. Die ausformulierten Lösungen werden für den Vergleich nicht geladen. Änderungen an den Musterantworten erfordern eine erneute Erzeugung der Vektoren und der Zuordnungen. Details zum Modell und zu den Lizenzen stehen in [sprache/README.md](sprache/README.md).

Die Ähnlichkeit von Aussagen ist kein Wahrheitsbeweis. Insbesondere bei verneinten Sätzen, vertauschten Figuren, Ironie oder abweichenden Lesarten kann die Rückmeldung irren. Sie dient der Überarbeitung und ist keine Benotung.

### Markierungen im Antwortfeld

Die farbige Hintergrundebene verändert weder die gespeicherte Antwort noch den Export. Ein Klick auf den nummerierten Hinweis markiert die Aussage im Eingabefeld zur Überarbeitung. Die Verslinks öffnen die zugehörige Passage.

- Grün kennzeichnet eine hohe inhaltliche Übereinstimmung.
- Gelb kennzeichnet eine teilweise Übereinstimmung und nennt eine Frage zur Präzisierung.
- Rot weist auf einen wahrscheinlichen Widerspruch zum Text hin. Die Prüfung vergleicht die Aussage dafür auch mit typischen Fehlannahmen.
- Grau lässt unsichere Fälle offen. Dazu gehören zum Beispiel sehr kurze Aussagen und mehrdeutige Verneinungen.

Die Markierungen sind automatische Einschätzungen. Eine grüne Aussage bedeutet nicht, dass die gesamte Aufgabe gelöst ist. Die Rollenreden haben keine fest hinterlegten falschen Positionen. Die Rückmeldung gibt keine Lösungssätze aus.

### Zitate und Belegkraft

Die Zitatprüfung verwendet den vollständigen Lesetext und dieselbe Verszählung wie die Lektüre. Sie erkennt «…», „…“, “…” sowie gerade doppelte Anführungszeichen und »…«. Die Quellenangabe steht am besten direkt hinter dem Zitat, etwa in der Form (Akt I, 1. Auftritt, V. 87–88). Markieren Sie Auslassungen mit […]. Grossschreibung, Satzzeichen sowie ß und ss werden beim Wortvergleich gleich behandelt. Bei mehreren Fundorten hilft eine längere Wortfolge. Bei einer blossen Versangabe wird nur die Gültigkeit des Bereichs geprüft.

Das Auswahlfeld unter jedem Zitat zeigt die automatisch zugeordnete Aussage. Ändern Sie die Zuordnung bei Bedarf für die aktuelle Prüfung. Bei einer Textänderung wird sie neu bestimmt. Die Belegkraft wird anhand der Aussage, des tatsächlichen Zitattexts, der zugehörigen Teilfrage und der markierten Verse eingeschätzt. Auch andere Textstellen als die hinterlegten können passen. Ein passender Wortlaut garantiert keinen gültigen Schluss. Die inhaltliche Rückmeldung kann insbesondere bei indirekter Rede und Ironie irren.

Im Antwortfeld kennzeichnet die durchgezogene Linie das Zitat und die gepunktete Linie seine Quellenangabe. Die Farbe des Zitats bewertet den Bezug zur gewählten Aussage. Ist der Wortlaut im Drama nicht auffindbar, erscheint das Zitat rot. Die Farbe der Quellenangabe zeigt getrennt davon die Übereinstimmung mit dem Fundort. Ohne eindeutige Zuordnung bleiben plausible Angaben grau. Schon während das Sprachmodell lädt, wird die Fundstelle geprüft. Beim Wechsel der zugehörigen Aussage wird die Belegfarbe aktualisiert.

### Quellen im Vergleich und in der Vorschau

Die Vorschau und der Vergleich verwenden für jeden Beleg dessen eigene Fundstelle. Film und Lesetext nutzen dieselben Verszeiten. Bei gestrichenen Versen bleibt der Text sichtbar. Der Hörverlauf öffnet die belegte Transkriptstelle. Der Hörkontext zu Mendelssohn gibt Hintergrundinformationen zum Porträt. „Zur Aussage zurück“ wählt die zugehörige Stelle im unveränderten Antwortfeld wieder aus. „Zurück zur Ansicht“ lässt den Vergleich offen.

### Hinweise direkt im Antwortfeld

Klicken oder tippen Sie auf eine farbige Aussage, ein Zitat oder eine Quellenangabe. Das Popup zeigt den Hinweis zur gewählten Stelle und verlinkt, sofern vorhanden, die passende Textpassage. Mit «Stelle markieren» wählen Sie den Abschnitt im Antwortfeld zur Überarbeitung aus. Die Eingabe bleibt unverändert. Mit der Tastatur öffnet Alt + Enter den Hinweis an der Cursorposition. Escape, ein Klick ausserhalb oder das Weiterschreiben schliesst ihn.

**Film aus dem Hinweis starten** – «Ansehen und mitlesen» spielt die verlinkten Verse in der Filmspalte ab, aktiviert die Textnachführung und pausiert am Ende des Ausschnitts. Bei einer abweichenden Versangabe zählt der ermittelte Fundort des Zitats. Liegen der empfohlene Beleg und das gewählte Zitat auseinander, können beide Stellen verglichen werden. Wenn die Zeitmarken nur einen Teil der Verse abdecken, weist das Popup darauf hin. Bei fehlender direkter Zuordnung ist der Filmausschnitt als Kontext gekennzeichnet. Die Aufgabe und die eingegebene Antwort bleiben beim Wechsel in einen anderen Auftritt erhalten.

Nach dem Start aus einem Feedback-Popup erscheint direkt unter dem Film «Zur Aussage zurück», «Zum Zitat zurück» oder «Zur Quellenangabe zurück». Ein Klick pausiert und schliesst den Film, bringt das Antwortfeld in den sichtbaren Bereich und wählt die ursprüngliche Stelle zum Bearbeiten aus. Die Schaltfläche bleibt auch nach «Noch einmal» verfügbar. Falls die Stelle währenddessen geändert wurde und nicht mehr eindeutig auffindbar ist, bleibt der Cursor ohne Textauswahl im Feld.

### Überarbeitung vergleichen

Das Sofortfeedback vergleicht die aktuelle Antwort pro Frage mit einer festen Ausgangsfassung. Bei vorhandenen Antworten ist das der beim ersten Öffnen gespeicherte Text. Frühere Zwischenstände lassen sich nicht rekonstruieren. Bei neuen Antworten dient die erste zur Prüfung eingelesene Fassung mit mindestens drei eigenen Wörtern in einem Satz als Grundlage. Beide Texte bleiben im jeweiligen Browserprofil. Auch beim Leeren des Eingabefelds bleibt die Ausgangsfassung für eine Neufassung erhalten.

„Was sich verbessert hat“ zeigt inhaltliche Fortschritte und Korrekturen an Zitaten und Fundstellen. „Was noch offen ist“ führt zu einzelnen Textstellen oder passenden Versen. Die automatische Einordnung kann sich irren und ist keine Note. Unter „Beide Fassungen vergleichen“ lässt sich eine neue Ausgangsfassung wählen. Die letzte Umstellung kann bis zum Verlassen der Ansicht rückgängig gemacht werden.

Im direkten Vergleich kennzeichnet Blau die frühere Formulierung einer verbesserten Stelle, Grün den erkannten Fortschritt und Orange die noch zu prüfenden Stellen. Orange Markierungen in der aktuellen Antwort öffnen per Klick, Eingabetaste oder Leertaste den zugehörigen Hinweis. Aussagen, Zitate und Versangaben werden getrennt markiert. Fehlende Inhalte ohne Textstelle stehen unter „Was noch offen ist“.

Grüne Stellen öffnen im Vergleich ein Popup mit der früheren und der aktuellen Passage. Die Erklärung verbindet das Ergebnis der automatischen Prüfung mit dem Lernziel der Teilfrage oder erläutert die Änderung am Beleg und seiner Fundstelle. Bei einem unveränderten Zitat werden die jeweils zugeordneten Aussagen mit angezeigt. Die 170 Lernziele stehen in `fortschritt.js` in der Reihenfolge der Leitfragen.

„Im Original nachlesen“ öffnet die markierten Verse in einem neuen Tab. Bei verbesserten Aussagen haben zugeordnete passende Zitate Vorrang vor den Leitversen. Für Zitate und Quellenangaben gilt die geprüfte Fundstelle. „Ansehen und mitlesen“ spielt die zugehörige Sequenz mit synchronem Lesetext ab. Kürzungen und verwandte Szenen sind ausdrücklich gekennzeichnet. „Zur Verbesserung zurück“ öffnet wieder dieselbe Erklärung, solange die Antwort unverändert ist.

### Direkt im Popup zitieren

„Zitat auswählen“ öffnet unter der verlinkten Fundstelle den gesprochenen Text ohne Rollen- und Regieangaben. Markieren Sie einen Ausschnitt oder übernehmen Sie die ganze Passage. Die Vorschau berechnet Akt, Auftritt und Versbereich aus der Auswahl. Das Zitat folgt direkt auf die zugehörige Aussage. Bei Zitaten und Quellenangaben gilt die im Feedback gewählte Zuordnung. Die Vorschau nennt die Nummer der Aussage. Fehlt noch eine eigene Aussage, folgt das Zitat dem markierten Beleg samt Quelle. Dies funktioniert auch über Auftrittsgrenzen hinweg und bei Versen ohne Filmsequenz. Die Antwort wird wie beim Schreiben gespeichert und erneut geprüft.

Mit „Zitat und Quelle ersetzen“ tauschen Sie einen bestehenden Beleg an seiner bisherigen Position aus. Die Vorschau zeigt das alte Zitat mit der erkannten Quellenangabe. Beim Öffnen über ein Zitat oder seine Quelle ist der betreffende Beleg vorausgewählt. Gehören mehrere Zitate zur angeklickten Aussage, wählen Sie eines davon aus. Die separate Schaltfläche zum Einfügen lässt vorhandene Belege stehen.

Nach dem Ersetzen erscheint „Zitat ersetzt“ mit der zugeordneten Aussage und beiden Belegen. Das Popup vergleicht den unmittelbar vorherigen und den neuen Beleg mit derselben Aussage. Es erklärt die erkannte Veränderung, schlägt einen nächsten Prüfschritt vor und bewertet die Fundstelle separat. Die automatische Einschätzung kann Deutungen missverstehen. Fehlt eine eigene Aussage oder ist der Vergleich unsicher, wird darauf hingewiesen. „Neues Zitat beibehalten“ und „Ursprüngliches Zitat samt Quelle wiederherstellen“ führen direkt hinter den gewählten Beleg. Beim Wiederherstellen wird nur der zuletzt ersetzte Ausschnitt exakt zurückgesetzt und das Feedback aktualisiert. Schliessen oder Escape lässt den bereits eingefügten neuen Beleg stehen.

Im Popup „Zitat ersetzt“ haben der bisherige und der neue Beleg jeweils einen eigenen Link zum Original. „Verse im Zusammenhang lesen“ zeigt die zugehörigen Verse mit Sprecherwechseln und bis zu zwei Versen davor und danach. „Ansehen und mitlesen“ spielt die jeweilige Sequenz mit synchronem Text ab. „Zum Belegvergleich zurück“ stellt bei unveränderter Antwort den Vergleich samt den geöffneten Textstellen wieder her. Die Zuordnung verwendet den geprüften Fundort. Bei nicht eindeutig gefundenem Wortlaut erscheint ein Hinweis. Kürzungen und etwaige Kontextsequenzen sind gekennzeichnet.

### Geschichte · Jerusalem im Wandel

Die Seite `geschichte.html` verknüpft drei historische Einführungen mit sechs externen Filmen, je einer Sicherungsaufgabe und einer aufklappbaren Selbstkontrolle. Die Infobox ergänzt drei Verständnisfragen zu Abraham, Jesus und der Ringparabel. Die Musterantworten sind über den Filter „Religionen“ erreichbar. Bei den drei Verständnisfragen lässt sich Text aus der Infobox oder aus III, 7 markieren. Die Auswahlleiste fügt das Zitat mit Abschnitt oder Versbereich an der Schreibposition der gewählten Antwort ein. Die Auswertung trennt automatisch eingefügte Zitate von eigenen Aussagen. Alle sechs Antworten werden pro Browserprofil lokal gespeichert und in „Mein Heft“ einschliesslich Text- und Druckexport angezeigt. Alle Aufgaben lassen sich auch ohne Film bearbeiten. Die Quellen stehen bei den jeweiligen Abschnitten.

Bei den drei Verständnisfragen öffnen die Leselinks die passende Passage der Infobox oder der Ringparabel. „Fundstelle anzeigen“ markiert den gefundenen Wortlaut. „Zur Aussage zurück“ führt auch aus der Vorschau und dem Zitatvergleich zur zugeordneten Aussage.

Bei Felsendom, Tempelberg und Westmauer öffnet „Zum Text“ den markierten Absatz mit bereitstehendem Film. Die Filmtaste startet den zugehörigen Ausschnitt und zeigt den Text dazu. Bei einer Ortsansicht veranschaulicht das Bild den Ort. Die historischen Erläuterungen stehen im Text. „Zur Aussage zurück“ führt auch aus dem Zitatvergleich und der Vorschau zur Antwort.

Die sechs Dropbox-Freigaben sind auf der öffentlichen Seite sichtbar. Die Filme bleiben bei Dropbox. Die zwölf Filmstellen der Aufgaben und die drei Ortsansichten haben feste Start- und Endzeiten. Die Wiedergabe stoppt anhand der Filmzeit. „Zur Aussage zurück“ wählt den Ausgangssatz erneut aus, solange die Antwort unverändert ist. Bei allgemeinen Hinweisen ohne markierten Satz führt die Schaltfläche zurück zum Antwortfeld. Der Player verbindet sich erst beim Auswählen eines Films mit dem jeweiligen Dienst. Wenn eine Freigabe ausläuft oder ein Netzwerk die Einbettung sperrt, bleiben die historischen Texte nutzbar.

Die drei Geschichtsaufgaben haben im geschützten Lehrpersonenbereich einen eigenen Filter „Geschichte“. Die lokale Auswertung vergleicht Aussagen mit Bedeutungsvektoren der Musterantworten, alternativen Formulierungen und typischen Verwechslungen. Die Dateien `sprache/geschichte.json` und `sprache/geschichte.bin` enthalten dafür die Zuordnungen und Vektoren. Das Modell ist dasselbe wie bei der Lektüre. Die farbigen Hinweise sind Lernhilfen und keine Benotung. Bei fehlendem Modell bleibt die Selbstkontrolle verfügbar.

Die Popups der Geschichtsaufgaben führen zu zeitlich begrenzten Filmausschnitten. „Zur Aussage zurück“ führt zur vorherigen Markierung im Antwortfeld. Die Zeitmarken in `geschichte.js` beziehen sich auf die verlinkten Filmfassungen.

### Nathan Messias · Zaimoglu und Senkel

`messias.html` enthält 34 Fragen in 17 Leseabschnitten für die vier Akte. Die vier Teile der Predigt in Akt II sind didaktische Unterteilungen. Seitenangaben beziehen sich auf die 55-seitige PDF-Ausgabe des Rowohlt Theater Verlags. Der Klassenlink öffnet die verschlüsselte Ausgabe aus `messias-klasse.dat` im Browser mit PDF.js (Version 5.4.296, Lizenz in `pdfjs/LICENSE`). Der Schlüssel steht im URL-Fragment und wird für die Dauer des Tabs im Sitzungsspeicher abgelegt. Wer den vollständigen Link erhält, kann die PDF lesen und weitergeben. Den Klassenlink nur im Kurs verteilen und nicht in Git einchecken. Ohne Klassenlink bleibt „PDF öffnen“ für eigene Kopien verfügbar. Mit der gedruckten Ausgabe lassen sich alle Aufgaben ebenfalls bearbeiten.

„Mein Heft“ speichert Antworten im Browser und bietet Text- und Druckexport. „Quelle einfügen“ übernimmt die aktuelle Seite oder den Seitenbereich der Aufgabe. Das lokale Sprachmodell vergleicht Aussagen mit den hinterlegten Deutungen. Bei geöffneter PDF prüft der Browser zusammenhängende Zitate gegen die Stückseiten 2 bis 55. Die Angaben folgen dem Format „(Akt I · Szene 1, S. 2)“ oder „(Akt II · Predigt, S. 18)“. Anführungszeichen und Leerraum werden beim Wortlautabgleich vereinheitlicht. Bei mehreren Aussagen lässt sich die Zuordnung im Feedback ändern. Sprachliche Ähnlichkeit, Hinweise auf Sprecherwechsel und Verneinungen helfen bei der Beurteilung des Bezugs. Diese Einschätzung ist eine Lernhilfe. Kürzungen und seitenübergreifende Passagen können getrennte Einzelbelege erfordern. Die Musterantworten mit Seitenbelegen stehen unter `lehrpersonen.html#messias`.

Die Seitenlinks der Fragen und Hinweise markieren in der Verlagsausgabe den Lesebereich gelb. „Zum Beleg“ und „Im Stück ansehen“ zeigen bei gefundenen Zitaten die Zeilen mit dem Wortlaut. „Zur Aussage zurück“ wählt die zugehörige Aussage im Antwortfeld wieder aus, wenn die Antwort unverändert ist.

Im Hinweis zu einem markierten Zitat oder seiner Quelle startet „Zitat aus der PDF ersetzen“ die Auswahl auf der ersten empfohlenen Seite der Aufgabe. Blättern bleibt möglich. „Zitat und Quelle ersetzen“ tauscht den ausgewählten Beleg gegen die neue Markierung mit Fundstelle aus. Bis zur nächsten Bearbeitung dieser Antwort oder bis zum Verlassen des Abschnitts ist die Ersetzung rückgängig zu machen.

### Einführung · Lessing hören

Die Startseite verlinkt auf `einfuehrung.html`. Die MP3 „Man verbot ihm das Streiten – seine Antwort Nathan der Weise“ bleibt bei Dropbox. Der öffentliche Freigabelink ist im Player hinterlegt. Drei Fragen führen vom Fragmentenstreit über die Zensur zur Ringparabel. Pro Hörfrage sind zwei Hörstellen mit Start und Ende in `hoerfragen.js` verzeichnet. Der Player bietet auch den ganzen Beitrag an. Die Vergleichsfrage H.4 verknüpft das Mendelssohn-Porträt mit III, 7 (V. 2033–2047). Markierte Stellen aus dem Porträt und der Ringparabel lassen sich mit Absatz- bzw. Versangabe in H.4 einfügen. Auch in der Lektüre von III, 7 lässt sich H.4 als Ziel auswählen. Das Feedback prüft den Rat, die Unterscheidung zwischen Handeln und Glauben und den Vergleich.

Der Textbelegverlauf speichert bei H.4 die gewählten Zitate mit Quelle je Aussage in diesem Browser unter `lessing-belege-v1-H.4.lesen`. Über „Alle bisherigen Textbelege vergleichen“ kann die Klasse den Verlauf im Zitathinweis erneut öffnen. Mit „Vergleichen“ wählen die Lernenden zwei beliebige Belege aus. Im Direktvergleich zeigen farbige Unterstreichungen die entscheidenden Formulierungen. Die Legende beschreibt, wie gut sie die Aussage stützen. Der Direktvergleich bewertet nur dieses Paar und verändert die Antwort erst bei einer ausdrücklichen Übernahme. Die Quellenangabe jedes Eintrags öffnet den zugehörigen Text mit markiertem Zitat. „Alle Fundstellen öffnen“ zeigt die Ausschnitte gemeinsam. Auch dort lassen sich neue Belege markieren und übernehmen. Bei verändertem Aussagewortlaut beginnt ein neuer Verlauf. Die Anwendung prüft jeden früheren Beleg als Alternative zum ausgewählten Zitat. Nur die übrigen Belege der aktuellen Antwort können ihn ergänzen. Sie empfiehlt nur passende Belege mit bestätigter Quelle und kennzeichnet annähernd gleichwertige Alternativen.

Die Leselinks bei H.4 öffnen den Absatz im Mendelssohn-Porträt oder die Verse der Ringparabel. Bei eindeutig gefundenen Zitaten ist der Wortlaut gelb markiert. „Zur Aussage zurück“ wählt die zugeordnete Aussage im unveränderten Antwortfeld aus. Das gilt auch beim Wechsel vom Porträt zur Ringparabel und für Ringparabel-Belege im Geschichtsblock.

Bei H.4 prüft das Sofortfeedback die Quellenangabe und die Belegkraft getrennt. Es ordnet Zitate zunächst der vorangehenden Aussage zu. Die Auswahl „Zugeordnete Aussage“ erlaubt eine Korrektur. Im Hinweis zum Zitat oder zur Quellenangabe lässt sich ein neuer Ausschnitt aus dem Porträt oder der Ringparabel wählen. „Zitat und Quelle ersetzen“ tauscht den Beleg an seiner bisherigen Stelle aus und startet das Feedback erneut. Im anschliessenden Popup stehen beide Belege, die zugeordnete Aussage, eine Begründung und ein Hinweis zur Überarbeitung. Über die Fundstellen oder „Beide Belege im Zusammenhang lesen“ lassen sich die Originaltexte unabhängig voneinander durchblättern. Die Markierung zeigt die zitierten Wörter. Wer im Popup eine neue Stelle markiert, kann mit „Auswahl als Zitat übernehmen“ den aktuellen Beleg ersetzen. Die Vorschau nennt den Absatz oder den Versbereich. Das Feedback vergleicht jede neue Auswahl mit dem ursprünglichen Beleg. Die Lernenden können den neuen Beleg behalten oder das ursprüngliche Zitat mit seiner Quelle wiederherstellen. Das lokale Sprachmodell vergleicht die Aussage mit Deutungen und Gegenpositionen. Zusätzlich prüft die Anwendung, welche Teile der Quelle tatsächlich markiert wurden, ob eine Verneinung fehlt und ob ein Vergleich beide Seiten belegt. Die Einschätzung dient der Überarbeitung. Freie Interpretationen und komplexe Sätze können mehrdeutig bleiben.

Die Antworten werden im Browser gespeichert und im Heft der Lessing-Lektüre angezeigt. Der automatische Vergleich nutzt die lokalen Vektoren in `sprache/hoeren.bin` und `sprache/hoeren.json`. Die Musterantworten mit Hörzeiten sind über `lehrpersonen.html#hoeren` erreichbar.

Das Transkript in `hoertext.js` enthält je Abschnitt die Startzeit in Sekunden, den Wortlaut und bei Kapitelanfängen die Überschrift. Es wurde automatisch transkribiert und redaktionell überarbeitet. `mitlesen.js` synchronisiert die Markierung mit der aktuellen Abspielposition. Ein Klick startet den gewählten Transkriptabschnitt oder das Kapitel. Der Player pausiert an der nächsten Abschnitts- bzw. Kapitelgrenze. «Noch einmal» wiederholt die Hörstelle, «Weiterhören» hebt die Begrenzung auf. Der Rücksprung aus einem Feedbackhinweis wählt die ursprüngliche Stelle in der unveränderten Antwort wieder aus. Manuelles Scrollen pausiert das Mitscrollen. Per Pfeiltaste lässt sich die Textstelle auswählen und mit der Eingabetaste abspielen.

Beim Markieren im Transkript pausiert das Mitscrollen. Die Vorschau bietet alle vier Antworten als Ziel an. Der markierte Wortlaut wird an der letzten Cursorposition mit einem Zeitbereich für die betroffenen Transkriptabschnitte eingefügt. Überschriften und Zeitmarken werden beim Kopieren ausgelassen. Das Sofortfeedback wertet übernommene Zitate nicht als eigene Aussagen.

Die Belegprüfung in `hoerbelege.js` sucht die zusammenhängende Wortfolge unabhängig von Grossschreibung und Satzzeichen. Sie prüft den angegebenen Zeitbereich gegen die Abschnittsgrenzen der Zitatfunktion. Bei mehreren Aussagen kann die Zuordnung im Feedback geändert werden. Der inhaltliche Vergleich nutzt das lokale Sprachmodell sowie Hinweise zu Kontext, Jahreszahlen und Verneinungen. Er ist eine Einschätzung. Bei fehlender Eindeutigkeit helfen längere Ausschnitte und der Vergleich mit dem Originalton.

Im Popup eines Hörzitats oder seiner zugehörigen Zeitangabe öffnet „Zitat im Transkript ersetzen“ den passenden Hörabschnitt. Nach der Textauswahl tauscht „Zitat und Zeit ersetzen“ nur den gewählten Beleg aus. Die letzte Ersetzung kann bis zur nächsten Änderung dieser Antwort oder bis zum Neuladen rückgängig gemacht werden.

Nach dem Austausch öffnet sich ein Vergleich für die zugeordnete Aussage. Er zeigt beide Belege, ordnet Wortlaut und Zeitangabe getrennt ein und gibt einen Überarbeitungshinweis. Der Vergleich verwendet die beim Austausch vorliegenden Bewertungen und bleibt nur für dieses Popup im Browser. „Zur Antwort“ behält die neue Fassung bei. „Altes Zitat wiederherstellen“ setzt den früheren Wortlaut samt Zeitangabe wieder ein.

Im Vergleich stehen die beiden Belege mit den benachbarten Transkriptabschnitten nebeneinander, auf kleinen Bildschirmen untereinander. „Zur Textstelle“ fokussiert die Fundstelle im Popup. „Mit Kontext“ spielt zusätzlich je einen Abschnitt davor und danach ab, soweit vorhanden. Für beide Belege wird nur ein gemeinsamer zweiter Player verwendet. Die Position im Hauptbeitrag bleibt erhalten. Eine am Wortlaut erkannte eindeutige Fundstelle hat Vorrang vor der notierten Zeit. Ohne bestätigten Wortlaut wird eine vorhandene gültige Zeitspanne als ungeprüft gekennzeichnet.

In beiden Transkriptausschnitten des Vergleichs lässt sich eine weitere Stelle markieren. „Ganzes Transkript“ erweitert den jeweiligen Ausschnitt auf alle 304 Abschnitte. Die Vorschau zeigt Wortlaut und Zeitbereich. „Als neuen Beleg übernehmen“ ersetzt das aktuell eingesetzte Zitat und aktualisiert den Vergleich. Der ursprüngliche Beleg bleibt auch bei mehreren Ersetzungen innerhalb des Vergleichs wiederherstellbar.

Der Vergleich zeigt die bisher gewählten Zitate pro Hörfrage und Aussage. Sie bleiben in diesem Browser unter `lessing-belege-v1-H.*` gespeichert. Gleicher Wortlaut an derselben Fundstelle erscheint einmal. Eine geänderte Aussage beginnt einen eigenen Verlauf. Über „Alle Belege vergleichen“ lässt sich der Verlauf aus dem Zitathinweis erneut öffnen. Beim Vergleich werden die Belege neu bewertet. Nur inhaltlich passende, bestätigte Fundstellen kommen für die Empfehlung infrage. Bei ähnlich hoher semantischer Übereinstimmung werden mehrere Kandidaten angezeigt. Mit einem Klick wird der gewählte Beleg samt geprüfter Zeit an der aktuellen Stelle eingesetzt.

### Porträts der Aufklärung

In der Audio-Einführung öffnen die Porträts einen Hintergrundtext und die zugehörige Hörstelle. Direkte Einstiege sind `einfuehrung.html#lessing`, `einfuehrung.html#mendelssohn` und `einfuehrung.html#goeze`.

- [Lessing von Anton Graff, 1771](https://commons.wikimedia.org/wiki/File:Gotthold_Lessing.jpg) · gemeinfrei
- [Mendelssohn-Büste nach Jean-Pierre-Antoine Tassaert](https://commons.wikimedia.org/wiki/File:Moses.Mendelssohn.jpg) · Foto von Membeth, 2014, CC0
- [Goeze von Franz Conrad Löhr nach Georg Ludwig Eckhardt, 1786](https://commons.wikimedia.org/wiki/File:Goeze_SUB_hh_007_web-1050.jpg) · gemeinfrei

Der Mendelssohn-Text stützt sich auf das [Jüdische Museum Berlin](https://www.jmberlin.de/feature-moses-mendelssohn) und die [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/mendelssohn/).
