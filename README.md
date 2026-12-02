# Kreis und Körper – Jahrgang 10

**Lernseite online:** <https://joergbertholdgnw-cmd.github.io/Berechnung_Koerper_Jg10/>

Interaktive Lernseite zur Unterrichtsreihe „Kreis- und Körperberechnung“ in Jahrgang 10 (Gymnasium Niedersachsen, G9).

Die Seite zeigt den Lernweg als Karte mit „Du bist hier“-Markierung. Jede Station hat:
Ziele (Ich-kann-Sätze) → Animation → Herleitung Schritt für Schritt → Lernvideo → Kernfragen zur Herleitung → Lernprotokoll (Aufgabe, Umkehraufgabe, Vertiefung, Rückblick).
Der Fortschritt wird nur im Browser der Schülerin oder des Schülers gespeichert (localStorage), ohne Anmeldung. Mit „Fortschritt sichern“ lässt er sich als JSON-Datei herunterladen und mit „Fortschritt laden“ auf einem anderen Gerät wiederherstellen. Dabei geht nichts an einen Server.

## Stand

| Station | Thema | Stand |
|---|---|---|
| 0 | Startcheck | fertig |
| 1 | Kreisumfang und π (mit Messreihe und Lernprotokoll) | fertig |
| 2 | Flächeninhalt des Kreises (mit Lernprotokoll) | fertig |
| 3 | Kreisausschnitt und Kreisbogen | fertig |
| 4 | Zylinder: Netz und Oberfläche | fertig |
| 5 | Zylinder: Volumen | fertig |
| 6 | Pyramide und Kegel: Oberfläche | fertig |
| 7 | Pyramide und Kegel: Volumen | fertig |
| 8 | Kugel: Volumen | fertig |
| 9 | Kugel: Oberfläche | fertig |
| 10 | Zusammengesetzte Körper und Modellieren | fertig |

Der vollständige Lernweg steht in [docs/lernweg.md](docs/lernweg.md).

## Zusatzmaterial

Die druckfreundliche Lernseite „Körperberechnung“ (Quader und Würfel bis Kugel, mit Schritt-für-Schritt-Animationen, Rechenübungen und Selbsteinschätzung) liegt in `koerperberechnung.html` und ist online erreichbar unter <https://joergbertholdgnw-cmd.github.io/Berechnung_Koerper_Jg10/koerperberechnung.html>.

## Dateien

- `src/lernseite.html` – Quelltext der Stationen-Seite (HTML, CSS, JavaScript in einer Datei)
- `index.html` – daraus gebaute Startseite für GitHub Pages; nach Änderungen an `src/lernseite.html` `./build.sh` ausführen
- `koerperberechnung.html` – eigenständige Lernseite „Körperberechnung“ (wird nicht gebaut, direkt bearbeiten)
- `docs/lernweg.md` – Stationen, Lernziele und Lernvideos (mit Prüfliste für die Videos)
- `tools/pruefe-aufgaben.js` – rechnet alle Aufgaben nach und prüft Fehlwerte, Kennungen und den Build: `node tools/pruefe-aufgaben.js`
- `fonts/` – lokal eingebundene Schriften (SIL Open Font License, Lizenztexte liegen daneben). Die Seite lädt dadurch nichts von Google Fonts.

## Antwortprüfung im Lernprotokoll

- Richtig ist das korrekt gerundete Ergebnis. Die Toleranz ergibt sich aus der Rundungsvorgabe der Aufgabe (`round`), nicht mehr aus einem eigenen Wert pro Aufgabe.
- Jede Aufgabe hat eine feste Kennung (`id`, z. B. `"etikett"`). Gespeicherte Antworten und typische Fehlwerte hängen an dieser Kennung, nicht an der Position. Aufgaben dürfen deshalb eingefügt und umsortiert werden. Ältere Stände (Schlüssel nach Position) werden beim Laden automatisch umgestellt.
- Typische Fehlwerte stehen im Abschnitt `ERRS` in `src/lernseite.html` (Schlüssel „Station-Kennung“, z. B. `"4-etikett"`). Wer eine Aufgabe ändert oder anlegt, passt dort die Fehlwerte und in `tools/pruefe-aufgaben.js` den exakten Wert an und lässt das Skript laufen.
- Steht hinter der Zahl eine Einheit, muss sie passen („25,13 m“ ist bei einer Antwort in cm falsch). Ohne Einheit wird die Zahl allein bewertet. Vorangestelltes „≈“, „ca.“ oder „u =“ wird ignoriert. Zu viele Nachkommastellen gelten als richtig, mit dem Hinweis, noch zu runden.
- Zusätzlich erkennt die Seite Einheitenfehler (Faktor 10 bis 1 000 000), fehlendes π und Werte, die knapp daneben liegen (π ≈ 3,14, zu frühes Runden).
- Eingaben mit Komma oder Punkt, Tausenderpunkten und angehängter Einheit werden verstanden. „8π“ oder „1/3“ werden mit einem Hinweis zurückgewiesen.
- Der Lösungsweg lässt sich erst nach einem eigenen Prüfversuch öffnen. Musterlösungen zu Begründungen erscheinen erst, wenn mindestens 40 Zeichen eigener Text eingegeben sind.

## Lernprotokoll: Aufbau jeder Aufgabe

- **Überschlag:** Vor dem Prüfen tragen die Lernenden eine Schätzung mit gerundeten Zahlen ein (Pflicht bei Basis- und Übungsaufgaben, freiwillig im Wahlteil). Nach dem ersten Prüfen steht der Überschlag fest. Jede Station zeigt oben ein Beispiel für einen Überschlag.
- **Gestufte Hilfen:** Hilfe 1 Strategie (`s`), Hilfe 2 Ansatz (`hint`), Hilfe 3 Rechenweg (`sol`). Der Rechenweg erscheint erst nach einem eigenen Prüfversuch.
- **Drei Stufen:** Aufgaben mit `basis: true` sind der Mindeststandard (Pflicht für „Station geschafft“, je Station 2 bis 3 Rechenaufgaben und der Rückblick). Aufgaben ohne Kennzeichnung sind „Übung · empfohlen“ und zählen nur in der Bilanz. Aufgaben mit `wahl: true` stehen im Wahlteil ★, jede Station hat dort eine Knobelaufgabe auf AFB-III-Niveau.
- **Abschluss nur mit Eigenleistung:** Eine Rechenaufgabe zählt erst, wenn das richtige Ergebnis selbst eingetragen wurde, auch nach dem Ansehen des Rechenwegs. Wer eine Basisaufgabe erst nach dem Rechenweg löst, sieht die Station auf der Karte als „geschafft mit Rechenweg“.
- **Kernfragen:** Braucht jemand für eine Kernfrage mehr als zwei Versuche, zählt sie erst, wenn ein kurzer Satz begründet, warum die Antwort stimmt.
- **Station 1:** Die Messreihe nutzt echte Messwerte, die die Klasse an runden Gegenständen erhebt.

## Druckansicht „Mein Lernprotokoll“

Jede Station hat unten den Knopf „Mein Lernprotokoll drucken“. Gedruckt wird nur ein Blatt für diese Station: Ziele, Antworten auf die Kernfragen (mit Begründungssätzen), die eigene Begründung, Überschlag und Ergebnis jeder Aufgabe mit Hilfestatus, die Selbsteinschätzung und die Bilanz, dazu Felder für Name, Klasse und eine Rückmeldung der Lehrkraft. Über „Als PDF speichern“ lässt sich das Blatt auch digital abgeben. Druckt man die Seite über das Browsermenü, erscheint dasselbe Blatt.

## Bezeichnungen auf beiden Seiten

Lernseite (`index.html`) und Zusatzseite (`koerperberechnung.html`) verwenden dieselben Zeichen: u für Umfänge (u₁, u₂ beim Pyramidenstumpf), a für Grundkanten (beim Stumpf a unten, c oben), hₛ für die Seitenhöhe der Pyramide, k für die Seitenkante der Pyramide, s für die Mantellinie des Kegels, y für die Schnitthöhe beim Kugelvolumen, O, M und G wie gewohnt. Gerechnet wird mit der π-Taste, überschlagen mit π ≈ 3. Die Lernseite ist für die Erarbeitung da, die Zusatzseite zum Nachschlagen und Üben; beide verlinken an den passenden Stellen aufeinander.

## Veröffentlichen

In den Repository-Einstellungen unter *Pages* den Branch `main` und den Ordner `/ (root)` wählen. Die Seite ist dann unter der oben genannten Adresse erreichbar.
