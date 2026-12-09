---
id: EXT-NOXIA-SSF-20261129-001
title: Fünf Wissensfälle und Lernpfad „Eine Station am Leben halten“ einordnen und als governed Lernpfade bauen
status: open
source: NOXIA
target: SSF
created: 2026-11-29
requested_by: Thomas (über Claude, direkt abgelegt)
priority: normal
cost_policy: normal
estimated_effort: medium
affects: [SSF, KG, NOXIA]
parent_task: null
routing_depth: 1
---

## Anlass

Thomas, 29.11.2026: Artikel zu Mondlavaröhren, durchquerbarem Wurmloch, Rekordkälte auf Tiangong, Nanokugel-Gasstößen und Raumstations-Problemen sollen als SSF-Lernstoff geprüft werden („du kannst auch direkt auf SSF zugreifen und es dort ablegen“). Die Quellen liegen jetzt hier unter `learning/`:

| Datei | Inhalt | Status |
| --- | --- | --- |
| `learning/mond-lavaroehren-grail.md` | Lavaröhren unter dem Mond (GRAIL, Losarcos/Dombard 2026) | Studie nicht im Volltext gelesen |
| `learning/durchquerbares-wurmloch-cataldo.md` | Gedankenmodell Cataldo 2026 | nur mathematisches Modell |
| `learning/tiangong-picokelvin-bec.md` | BEC bei 9,7 pK auf Tiangong (Science 2026) | Studie nicht gelesen |
| `learning/nanokugel-einzelne-gasstoesse.md` | Nanokugel misst einzelne Gasstöße (PRL 2026, Yale) | Studie nicht gelesen |
| `learning/raumstationen-probleme-loesungen.md` | Vakuum, Luft, Vibration, Wärme; geprüft gegen NASA/NTRS/Presse | teils bestätigt |
| `learning/station-am-leben-halten.md` | Lernpfad-Entwurf (fünf Schritte) | Entwurf |
| `learning/ki-in-der-mathematik.md` | KI und Mathematik (Erdős-Probleme, Lean, Provenienz), Pfad „Was ist ein Beweis – und wer prüft ihn?“ | Spiegel-Artikel nicht lesbar; aus anderen Quellen, teils [P] |

## Gewünschte Änderung

1. Prüfen, welche der Fälle SSF als Lernpfad aufnimmt; Reihenfolge: Station am Leben halten, Tiangong-BEC, Nanokugel-Gasstöße, danach Lavaröhren und Wurmloch (beide mit klarem Modell-Status).
2. **Keine Doppelung:** SSF hat schon `EXP:HABITAT:PRESSURE-LEAK`, `CO2-BUILDUP`, `THERMAL-DRIFT`, `MONITORING-TREND` (lib/habitatModels.ts) und das Modul `SSF-PHY-LEVITATION-2026` (Nanokugel-Verschränkung, andere Studie). Der Pfad „Station am Leben halten“ soll diese Modelle einbinden und durch reale Fälle (PrK-Leck, Sabatier-Katalysatorgifte, Ammoniakleck mit RELL, Schwingungsisolation) ergänzen; Nanokugel-Gasstöße ergänzt das Levitationsmodul, ersetzt es nicht.
3. Kanonische KG-Identitäten abwarten (Anfragen liegen im KG-Repo/Outbox von noxiagame vor); **keine IDs erfinden**. Neue Pfade als governed Dateien unter `lib/learningPaths/*.ts` anlegen, nicht in `lib/learningPaths.ts`; Status `prototype`.
4. Offene Zahlen (Sabatier-Zeitraum, Freon-Konzentration, Mir-Vorfälle, Wurmloch-Geschwindigkeit, Vallis-Schröteri-Länge) nur als Beispielwert kennzeichnen, Prüffrage „belegt oder Einschätzung?“ in jedem Kapitel.

## Begründung

Wissensrecherche von Thomas soll in SSF-Lernpfade münden; die Bausteine sind belegt, aber nicht im Volltext der Originalstudien geprüft.

## Betroffene Repositories

- `SSF`
- `KG` (kanonische IDs)
- `NOXIA` (nur Vorschlag `docs/noxia-habitat-systeme-vorschlag.md` in noxiagame)

## Erwartetes Ergebnis

Ein governed Lernpfad „Station am Leben halten“ (prototype) mit Einbindung der Habitat-Modelle, danach die weiteren Pfade nach KG-Freigabe.

## Hinweise

Direkt abgelegt auf Wunsch von Thomas, nicht über den Routing-Loop. Die fünf passenden SSF-Envelopes in noxiagame (`.kueper/outbox/20261129-*-earth-to-ssf-*.json`) wurden entfernt, damit kein Doppel-Task entsteht.

## Nachtrag 29.11.2026

Weiterer Fall (niedrige Priorität, nach den genannten): `learning/knochen-datierung-herkunft-phaleron.md` – Datierung und Herkunft aus Knochen und Scherben (Radiokarbon-Plateau, Strontium). Prototype erst nach KG-IDs.
