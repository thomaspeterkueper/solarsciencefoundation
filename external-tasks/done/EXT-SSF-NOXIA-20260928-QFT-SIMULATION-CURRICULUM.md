---
id: EXT-SSF-NOXIA-20260928-QFT-SIMULATION-CURRICULUM
title: Build staged Quantum Field Simulation learning path
status: done
source: NOXIA/OTA
target: SSF
created: 2026-09-28
priority: medium
---

# Ziel

Den Quantum-Field-Simulation-Technologiepfad als fachlich echten Lernpfad in SSF aufbauen, damit NOXIA-Freischaltungen auf Verständnis statt auf abstrakten Tech-Punkten beruhen.

## Lernprogression

1. Mechanik, Wellen, klassische Felder
2. Elektrodynamik und spezielle Relativität
3. Quantenmechanik
4. Vielteilchenphysik / zweite Quantisierung
5. Quantenfeldtheorie
6. Gitterfeldtheorie und Eichsymmetrien
7. Quanteninformation und Quantensimulation
8. analoge, digitale und hybride Simulatoren
9. Nichtgleichgewichts-QFT / Realzeitdynamik
10. Quantum Field Simulation
11. fortgeschrittene dynamische Eichfelder, Fermion-Boson-Systeme, Confinement/String Breaking und kosmologische Prozessmodelle.

## Didaktische Regel

Nicht nur Textmodule. Wo fachlich möglich, enthält jede Stufe:
- Lernziel
- Voraussetzungen
- konzeptionelle Erklärung
- kleine berechenbare/interactive Aufgabe
- Simulation oder Dateninterpretation
- Transferaufgabe in Richtung realer Anwendung
- klaren NOXIA-Unlock-Kandidaten.

## Wissenschaftliche Referenzfälle

Aktuelle Referenzanker:
- 2D lattice-gauge simulation with trapped-ion qudits (Nature Physics 2025)
- U(1) lattice gauge theory in a Rydberg simulator (Nature Physics 2026)
- universal Yang-Mills quantum-simulation framework (Communications Physics 2026)
- hybrid spin-phonon Yukawa/QFT dynamics (Nature Physics 2026)
- hybrid qubit-oscillator Z2 lattice gauge dynamics (Nature Physics 2026)
- string-breaking real-time dynamics (Nature Physics 2026).

Die Lerninhalte müssen klar zwischen demonstriertem Experiment, theoretischem Scaling-Pfad und Zukunftsanwendung unterscheiden.

## Cross-System-Regel

SSF besitzt Lerninhalt und Kompetenznachweis. NOXIA besitzt Unlock-Identität, Gameplay-Wirkung, Gebäude, Forschungszustand und Balancing. Keine parallelen Gameplay-Zustände in SSF.

## Übertragbares Prinzip

Dieser Pfad soll als Referenz dafür dienen, neue OTA-Erkenntnisse künftig systematisch in:
1. Wissen/Quelle,
2. Lernpfad,
3. Kompetenz/Unlock,
4. Anwendung/Experiment,
5. NOXIA-Technologie/Forschung
zu überführen, sofern fachlich sinnvoll.

## Abschluss

Status: done
Erledigt: 2027-01-01 (Claude, Ökosystem-Kreislauf)
Umgesetzt: Curriculum in `docs/QFT-SIMULATION-CURRICULUM.md` mit elf Stufen (Lernziel, Voraussetzung, Erklärung, nachrechenbare Aufgabe, Simulation oder Datendeutung, Transfer, Kandidaten für Freischaltungen) und sechs geprüften Referenzfällen. Noch **kein** Lernpfad im Code: Der Auftrag wurde aufgeteilt, der Bau beginnt mit `SSF-REQ-20270101-qft-stufe-1-kette-zum-feld`. Begriffsbedarf an den Knowledge Graph: `.kueper/outbox/20270101-ssf-to-kg-qft-begriffe.json`.
