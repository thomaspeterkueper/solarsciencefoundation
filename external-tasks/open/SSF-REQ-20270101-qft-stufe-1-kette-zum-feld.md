# SSF-REQ-20270101 – Stufe 1 bauen: Von der Federkette zum Feld

Status: open
Source Repository: `solarsciencefoundation`
Target Repository: `solarsciencefoundation`
Created: 2027-01-01
Priority: medium
Parent: `EXT-SSF-NOXIA-20260928-QFT-SIMULATION-CURRICULUM`

## Gewünschte Änderung

Stufe 1 aus `docs/QFT-SIMULATION-CURRICULUM.md` als Lernpfad mit Status `prototype` unter `lib/learningPaths/` anlegen und registrieren. Vorher `PATH:SSF:PHY-WAVE-SPECTRUM-0001` und `PATH:SSF:PHY-DYNAMIK-0001` auf Überschneidung prüfen und vorhandene Einheiten verlinken statt doppeln.

## Erwartetes Ergebnis

- Interaktive Federkette mit Textfassung und Tastaturbedienung.
- Die Rechnung ω = 2·√(k/m)·|sin(qa/2)| ist getestet (qa = π/3 → 1, qa = π → 2 bei √(k/m) = 1).
- Kein NOXIA-Begriff im Lerntext, keine neue Freischaltung.
- `npm test` grün. Danach die Stufen 2 bis 4 als nächste Aufgabe anlegen.
