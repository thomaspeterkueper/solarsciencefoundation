---
id: EXT-KG-SSF-20261228-neutronensterne
title: "Neutronensterne: Was verrät ein Radius – und was nicht?"
status: open
source: KG
target: SSF
created: 2026-12-28
requested_by: T.P.K.
priority: medium
affects: [KG, SSF]
supersedes: []
---

# EXT-KG-SSF-20261228-neutronensterne – Neutronensterne: Was verrät ein Radius – und was nicht?

Erstfassung / letzte Überarbeitung: 2026-12-28

## Anlass
KG-Research-Candidate [RES-20261228-AC8A5D23](https://github.com/thomaspeterkueper/kueper-knowledge-graph/blob/main/research/candidates/RES-20261228-AC8A5D23.md) zu einem scinexx-Beitrag vom 27.12.2026. Die Studie dahinter stammt von 2012 (Li, Wang, Cheng, JCAP 10 (2012) 031, arXiv:1210.1748) und ist eine Modellrechnung, keine Beobachtung. Eine Textsuche in SSF am 28.12.2026 fand kein Modul zu Neutronensternen oder Weißen Zwergen.

## Gewünschte Änderung
Kurzer Lernpfad (DE/EN) aus drei Modulen, Anker KD:ASTRO-STELLAR:N2:

1. **Kompakte Sterne:** Weißer Zwerg, Neutronenstern, Schwarzes Loch; Entartungsdruck; warum mehr Masse nicht mehr Radius heißen muss.
2. **Wiegen und Messen:** Masse aus Doppelsternen, Radius aus Röntgenpulsen (NICER), Verformbarkeit aus Gravitationswellen (GW170817); Zustandsgleichung als große Unbekannte.
3. **Unsichtbare Beimischung:** Zwei-Komponenten-Modell mit Dunkler Materie; Kern gegen Halo; warum ein kleiner Radius allein kein Nachweis ist.

Das Kondensat-Kapitel mit `learning/tiangong-picokelvin-bec.md` verknüpfen statt neu erklären.

### Übungen mit Lösung
- **Dichte:** 1,4 Sonnenmassen, 12 km Radius → mittlere Dichte rund 3,9 · 10^14 g/cm³.
- **Sternstatistik:** Salpeter-Verteilung (Exponent 2,35, Obergrenze 100 Sonnenmassen). Schwelle sinkt von 30 auf 20 Sonnenmassen → rund 91 % mehr Sterne. Danach fragen: Woher kommt die Schwelle 20? (Annahme, kein Messwert.)
- **Falle:** 0,04 Sonnenmassen sichtbar bis 4,5 km, 1,31 Sonnenmassen dunkel bis 13 km. Warum darf man für den sichtbaren Rand nicht einfach die Gesamtmasse einsetzen? (Ein Teil der dunklen Masse liegt außerhalb.)
- **Quellenkritik:** Meldung von 2026, Studie von 2012 – wie findet man das heraus? (DOI, arXiv-Nummer.) Was wurde seitdem gemessen?

## Begründung
Verbindet Sternphysik mit wissenschaftlichem Denken: Modell gegen Messung, mehrere Erklärungen für denselben Befund, Alter einer Quelle.

## Betroffene Repositories
- `solarsciencefoundation`
- `kueper-knowledge-graph`

## Erwartetes Ergebnis
- Bestands- und Duplikatprüfung, auch gegen SSF-PR #142 (GWTC-6.0, Gravitationswellen).
- Reviewfähiger Entwurf mit Kennzeichnung R/I/H/OFFEN oder begründete Nichtübernahme; Rückmeldung an KG mit Research-ID.

## Hinweise
Die Werte 0,74/0,12 und 0,04/1,31 Sonnenmassen sind bisher nur über scinexx belegt; vor Veröffentlichung an Abbildung 6 der Studie prüfen. Nicht behaupten, Dunkle Materie sei in Neutronensternen nachgewiesen. Keine Bilder von scinexx oder aus den Studien ohne Rechteprüfung. Keine neue Modul-ID ohne KG-Kuration. Keine automatische Veröffentlichung.
