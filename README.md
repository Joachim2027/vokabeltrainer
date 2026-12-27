# Vokabeltrainer

Web-App zum Vokabellernen mit fünf Fächern (Leitner-System). Sie läuft im Browser, auf dem iPhone vom Home-Bildschirm und auch offline.

## Aufs iPhone

Link in Safari öffnen, auf „Teilen“ tippen, dann „Zum Home-Bildschirm“.

## Daten

Wörter und Fortschritt liegen nur auf dem Gerät. „Sicherung kopieren“ sichert alle Stapel, „Weitergeben“ verschickt einen Stapel als Link.

## Aussprache

Die fertigen rumänischen Stapel haben eine Lautschrift für Deutschsprachige und Aufnahmen in `audio/`. Die Aufnahmen spricht eine Computerstimme, erzeugt mit [Supertonic 3](https://github.com/supertone-inc/supertonic) (Modell unter OpenRAIL-M). Eigene Wörter liest die Stimme des Geräts.

## Technik

Reines HTML, CSS und JavaScript ohne Build-Schritt. Veröffentlicht wird der Branch `main` über GitHub Pages.
