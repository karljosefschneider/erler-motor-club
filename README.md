# Erler Motor Club

Website des Erler Motor Clubs, veröffentlicht über GitHub Pages:
https://erler-motor-club.de/

## Lokal ansehen

Voraussetzung: Ruby und Bundler.

```bash
bundle install
bundle exec jekyll serve
```

Die lokale Vorschau liegt dann unter http://127.0.0.1:4000/.

## Hinweise für die Pflege

- Die meisten Inhalte stehen in den HTML-Dateien im Hauptverzeichnis.
- Rennberichte der Startseite liegen nach Jahren getrennt in `_includes/rennen/`.
- Das gemeinsame Layout liegt in `_layouts/default.html`.
- Google Analytics wird erst nach Einwilligung geladen (`js/consent.js`).
- Die Measurement-ID ist `G-W3Q2BMKKBF`.
- Datenschutzhinweise: `datenschutz.html`.
- Der interne Bereich bleibt vorerst unverändert.
