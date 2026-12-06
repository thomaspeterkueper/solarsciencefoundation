# EXT-NOXIA-SSF-20261204-001 — Energieumwandlung: eindeutige Prüfungsfrage

Status: done
Priorität: P2
Quelle: NOXIA Spieltest 04.12.2026, Issue thomaspeterkueper/noxiagame#1101.

## Befund
Im Lernmodul Energieerzeugung I wurde Frage 1 als mehrdeutig gemeldet: Das Solarmodul ist als Wandler gemeint, aber auch die Lampe wandelt elektrische Energie in Licht und Wärme um. Exakter Wortlaut und Modul-ID sind im SSF-Katalog zu verifizieren; der Spielbericht ist keine vollständige Wiedergabe.

## Anforderung
- Präzisiere die Frage auf die beabsichtigte Umwandlung (Strahlungsenergie in elektrische Energie), ohne die Lösung im Fragetext vorwegzunehmen.
- Überprüfe Antwortoptionen, Erklärung und korrekten Index gemeinsam.
- Prüfe außerdem, ob der Regolith-Lerninhalt Mars-spezifische Druckbedingungen sauber von Mondvakuum unterscheidet. Keine pauschale Gleichsetzung der Umgebungen.
- Bestehende Modul-ID und Unlock-Mapping bewahren; bereits erworbene Abschlüsse nicht entwerten.
- SSF entscheidet über Inhalt und Umsetzung; NOXIA bleibt für Spielberechtigungen zuständig.

## Abnahme
Eindeutige fachliche Frage, konsistente Bewertung, dokumentierte Prüfung des unveränderten Unlock-Mappings. Keine Änderung an NOXIA-Spielerkonten.

## Abschluss

Status: done  
Erledigt: 2026-12-06 (Claude, Lauf 1)  
Umgesetzt:
- Modul verifiziert: `PATH:SSF:NOX-POWER-GENERATION-0001` (Energieerzeugung I), Quiz `QUIZ:POWER:CONVERSION` in `lib/learningPaths/noxiaExamQuizzes.ts`, Frage 1.
- Frage präzisiert auf die Umwandlung Sonnenstrahlung → elektrische Energie, ohne die Lösung zu nennen; Optionen und korrekter Index (1, Solarmodul) unverändert; Erklärung ergänzt: Die Lampe wandelt ebenfalls um, aber elektrische Energie in Licht und Wärme, und ist in der Kette der Verbraucher.
- Unlock-Mapping geprüft und unverändert: `unlocks: ['UNL:NOX:power-generation']`, Modul-ID, Quiz-ID und Unit-ID unverändert; erworbene Abschlüsse bleiben gültig. Keine Änderung an NOXIA-Spielerkonten.
- Regolith-Inhalte geprüft (`PATH:SSF:AST-MARS-REGOLITH-0001`, `PATH:SSF:PHY-WASSER-VAKUUM-0001`, Quiz-Reparaturen): Mars wird mit 400–870 Pa (Mittel 636 Pa) geführt, „Vakuum“ nur im Mondkontext (Mondstaub-Elektrostatik, Anzugleck auf dem Mond). Keine Gleichsetzung gefunden, keine Änderung nötig.
- `npm test`: 146/146 grün; `tsc --noEmit` ohne Fehler.
