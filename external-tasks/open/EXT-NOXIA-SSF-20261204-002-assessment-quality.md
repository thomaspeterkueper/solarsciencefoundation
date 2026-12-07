# EXT-NOXIA-SSF-20261204-002 — Prüfungsqualität und Handelsgebühren

Status: partially-done
Priorität: P1
Quelle: NOXIA #1102, #1105, Spieltest 04.12.2026.

## Befunde (Spielbericht, im SSF-Katalog verifizieren)
- Wasseraufbereitung I: richtige Antworten durch auffällige Länge und Begründung nach Gedankenstrich erkennbar.
- Weitere Prüfungen: wiederkehrende Antwortpositionsmuster und fachlich absurde Distraktoren.
- Arbitrage-Modul nennt 12 % Spediteursgebühr auf Erlös; beobachtet wurden in NOXIA 19 % auf Einkauf und 0 Spediteursgebühr. Das können unterschiedliche Gebührentypen sein; keine pauschale Gleichsetzung.
- Magnetobiologie: doppelte Unlock-ID in unterschiedlichen Schreibweisen und zusätzlich orientation gemeldet.

## Anforderungen
- Plausible fachlich falsche Distraktoren ähnlicher Länge und Struktur; Begründungen erst nach Abgabe.
- Antwortpositionen im Katalog variieren; NOXIA verantwortet sichere Laufzeit-Permutation und Bewertung.
- Gebührenbegriffe mit NOXIA-Vertrag abgleichen; Beispiele ausdrücklich als Beispiele kennzeichnen.
- Unlock-IDs gegen kanonische NOXIA-Registry prüfen, keine stillen neuen Berechtigungen vergeben.
- Modul-IDs und gültige Abschlüsse erhalten; keine Spielerkonten ändern.

## Abnahme
Dokumentierte Inhaltsprüfung, konsistente korrekte Indizes, keine systematischen Positions- oder Längenhinweise, geklärte Gebühren- und Mapping-Semantik.

## Bearbeitungsstand

### 07.12.2026 (Claude, Ökosystem-Kreislauf) – Branch `claude/EXT-NOXIA-SSF-20261204-002`

Im Katalog geprüft und umgesetzt:
- **Wasseraufbereitung I** (12 Fragen): Befund bestätigt – in allen 12 Fragen war die richtige Antwort deutlich länger und trug die Begründung nach dem Gedankenstrich. Alle Antworten neu und ähnlich lang formuliert, Begründung steht jetzt in der Erklärung nach der Abgabe.
- **Antwortpositionen:** Befund bestätigt – jeder Kurztest lief fortlaufend (A-B-C, B-C-D, C-D-A oder D-A-B). `lib/learningQuiz.ts` wählt jetzt eine von 24 Reihenfolgen; gilt für alle Kurztests.
- **Absurde Distraktoren:** in Arbitrage (`ECO-L1-000001`) und Magnetobiologie (`BIO-L2-000003`) durch typische Missverständnisse ersetzt.
- **Gebühren:** kein Widerspruch, sondern zwei Posten (abgeglichen mit `noxia_spot_trade`, NOXIA-Baseline 19.11.2026). Transaktionssteuer des Ortes auf den Warenwert bei Kauf und Verkauf (beobachtet 19 %); Spediteursgebühr 12 % vom Erlös nach Steuer, nur beim Verkauf ohne eigenes Schiff. Das Arbitrage-Modul erklärt beide, die Rechenbeispiele sind als Beispiele ohne Transaktionssteuer gekennzeichnet.
- **Doppelte Unlock-ID:** Das Magnetobiologie-Modul liefert nur noch `UNL:NOX:research:magnetobiology-experiment-design` (NOXIA-Registry). Die Großschreibung kennt NOXIA nicht; sie kommt weiter über den KG-Export, dafür Umschlag an das KG. `UNL:NOX:orientation` ist in der NOXIA-Registry Voraussetzung des Moduls (`requiresUnlocks`) und kommt nicht aus diesem SSF-Lernpfad.
- Modul-IDs unverändert, keine Spielerkonten berührt. Neue Tests in `tests/quizAnswerPositions.test.ts` (Muster, Länge, Begründung).

Offen:
- In 472 von 756 Fragen des Gesamtbestands ist die richtige Antwort noch mehr als 30 % länger als jede falsche. Modulweise überarbeiten und in `BALANCED_MODULES` (Test) aufnehmen; zuerst die NOXIA-Prüfungen `NOX-SCIENTIFIC-OBSERVATION`, `NOX-POWER-GENERATION`, `NOX-SMELTING`, `NOX-RESOURCE-EXTRACTION`.
- `docs/SSF-QUIZ-RICHTLINIEN.md` (kanonisch) erlaubt die Begründung in der richtigen Antwort ausdrücklich; das steht im Widerspruch zu diesem Auftrag und ist hier nicht geändert.

### 07.12.2026, Teil 2 (Claude, Ökosystem-Kreislauf) – Branch `claude/EXT-NOXIA-SSF-20261204-002-teil2`

Die vier vorrangigen NOXIA-Prüfungen sind überarbeitet: `NOX-SCIENTIFIC-OBSERVATION`, Energieerzeugung (`LRN:SSF:ENG-POWER-GENERATION-0001`), `NOX-SMELTING`, `NOX-RESOURCE-EXTRACTION` (39 Fragen geprüft).

- Richtige und falsche Antworten ähnlich lang, Begründungen stehen in der Erklärung nach der Abgabe.
- Absurde Distraktoren durch typische Missverständnisse ersetzt.
- `NOX-RESOURCE-EXTRACTION` hatte keine Erklärungen; alle neun Fragen haben jetzt eine.
- Alle vier Module stehen in `BALANCED_MODULES` (Test). Modul-IDs, Fragen und Freischaltungen unverändert.

Weiter offen: In 452 von 756 Fragen des Gesamtbestands ist die richtige Antwort noch mehr als 30 % länger als jede falsche. Der Widerspruch zu `docs/SSF-QUIZ-RICHTLINIEN.md` besteht fort.
