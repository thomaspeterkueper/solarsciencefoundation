> Authoring-Quelle (kein Lernpfad im Code). Herkunft: noxiagame `docs/ssf-ki-mathematik-learning-path.md`, Stand 29.11.2026, im Auftrag von Thomas direkt in SSF abgelegt. Kanonische KG-Identitäten fehlen noch; siehe `external-tasks/open/EXT-NOXIA-SSF-20261129-001-wissensfaelle-und-raumstationen.md`.

# SSF/KG Research Case – Wie KI die Mathematik verändert (2025/26) und was das für unsere Zusammenarbeit heißt

Anlass: Thomas, 29.11.2026, Spiegel-Artikel „Künstliche Intelligenz in der Forschung: Wie KI die Mathematik grundlegend verändert“. **Der Spiegel-Text war nicht abrufbar (Seite für den Abruf gesperrt) und ist nicht gelesen.** Die Zusammenstellung stützt sich auf andere Quellen unten; wenn Thomas den Spiegel-Text einfügt, wird ein Abschnitt „Spiegel“ ergänzt und mit den anderen Quellen abgeglichen.

## Epistemic status
Berichtslage aus Presse und einem arXiv-Preprint; Einzelergebnisse (Erdős-Probleme) sind teils von Fachleuten geprüft, teils nur angekündigt. Nichts hiervon ist an den Beweisen selbst geprüft.

## Beobachtet (laut Quellen)
- **Erdős-Probleme:** Seit Oktober 2025 wurden laut Scientific American (12.2.2026) rund 100 Erdős-Probleme mit KI-Hilfe in „gelöst“ verschoben; der größte Teil der Hilfe war eine Art aufgerüstete Literatursuche (verschollene Lösungen in alten Arbeiten gefunden). Kein großes Mathematik-Journal hatte damals KI-Beweise veröffentlicht.
- **Formale Beweissuche:** DeepMind-Preprint arXiv 2605.22763 (22.5.2026): bester Agent löste autonom 9 von 353 offenen Erdős-Problemen mit Beweisen in Lean (Compiler prüft jeden Schritt); ein einfacher Agent aus Erzeugen und Lean-Prüfen wiederholte die Erfolge, war aber bei den schwersten Problemen teurer.
- **Verifikation als Garantie:** LeanMarathon (arXiv 2606.05400) argumentiert, dass bei KI-entdeckten Beweisen die maschinengeprüfte Formalisierung, nicht die Prosa, die Garantie der Richtigkeit ist.
- **Formalisierung:** Das Start-up Math Inc. meldet, mit seiner KI „Gauss“ zwei Beweise von Maryna Viazovska (Fields-Medaille 2022, Kugelpackungen) in Lean formalisiert zu haben (Spektrum).
- **Mai 2026:** Laut taz widerlegte eine OpenAI-KI eine Vermutung von Paul Erdős (Kombinatorik, über 80 Jahre offen); OpenAI veröffentlichte zuvor 377 Ergebnisse auf einmal. Quanta (3.8.2026): am 1.8.2026 meldete OpenAI mit dem unveröffentlichten Modell „Astra“ zehn weitere Fortschritte.
- **Oktober/November 2026:** Laut einem Pressebericht (schwächere Quelle, [P]) veröffentlichte OpenAI am 6.10. 722 KI-erzeugte Manuskripte, teils in Lean formalisiert, und zog schon am nächsten Tag drei wegen eines Vorzeichenfehlers zurück; Frank Calegari forderte am 1.11. auf Terence Taos Blog, Annahmen, Zeitschriften, Promotionen und Seminare zu überdenken.
- **Grenzen:** Nature (2026): aktuelle Modelle erzeugen Beweise von höchstens drei bis vier Seiten; Skeptiker wie Litt halten Ergebnisse für „einigermaßen interessant“ und warnen vor Hype. Scholze vergleicht Mathematik mit einer Landschaft, deren ferne Gipfel die Millenniumsprobleme sind (taz zitiert ein Spiegel-Interview).

## Einordnung für unsere Zusammenarbeit
- **Prüfen statt glauben:** Lean-Verifikation entspricht unserer Evidenzkennzeichnung ([R] Befund, [S] erschlossen, [P] zu prüfen, Spalte „Gelesen“). Ein KI-Fund ohne Prüfung bleibt [P] – genau wie Perplexity- und DeepSeek-Antworten bei uns.
- **Literatursuche ist Hauptnutzen:** Die „Lösungen“ waren oft wiedergefundene Literatur. Unser Vorgehen (Perplexity als Hinweisgeber, am Original prüfen) trifft denselben Punkt.
- **Rücknahmen sind normal:** Vorzeichenfehler und widerlegte Behauptungen zeigen, warum „Aktualisiert/Version“ und das Nichts-überschreiben-Prinzip (alte Angabe bleibt mit Datum) nötig sind.
- **Herkunft sichtbar machen:** Bei KI-gefundenen Beweisen zählt die Herkunft (Provenienz) – bei uns: Quelle, Prüfstufe, Datum in jedem Blatt.

## Lernpfad (SSF-Vorschlag, „Was ist ein Beweis – und wer prüft ihn?“)
1. Was ein Beweis ist: Behauptung, Schritte, Widerspruchsbeweis (Euklid: unendlich viele Primzahlen).
2. Offene Probleme und Erdős: einfach zu fragen, schwer zu lösen; Beispiel für eine Frage, die „gelöst“ erscheint, weil jemand sie in alter Literatur fand.
3. Formale Beweise: Lean macht versteckte Schritte („offensichtlich“) explizit.
4. KI als Suchhilfe, Beweiserzeuger und Prüfer – drei Rollen, drei Fehlerarten.
5. Vertrauen und Prüfung: Rücknahmen, Provenienz, Peer Review; Prüffrage „belegt, erschlossen oder zu prüfen?“.

## Wirkung auf unsere Modelle
- **AVI:** Formelsammlung und Modellaussagen könnten formal geprüft werden (Konsistenz, Einheiten, Annahmen) – nur Hinweis, niedrige Priorität; kein Versprechen.
- **KG:** Knoten Erdős-Probleme, Lean, Formalisierung, Provenienz, Rücknahme; Kante „Befund → geprüft durch → Formalisierung“.
- **Arbeitsweise:** Unser Prüfstatus je Aussage ist das alltagstaugliche Gegenstück zu Lean; bei Chronomaps und Wissensfällen beibehalten.

## NOXIA (nur Vorschlag, nicht entschieden)
- Gesprächsstoff für Mathematik-/Archiv-NPCs: „Wer hat das geprüft?“ – ein NPC unterscheidet Behauptung, Prüfung, Rücknahme. Keine Aussage über reale Personen ohne Prüfung.
- Spielmechanik „Beweis-Archiv“ möglich: Aussagen mit Prüfstufe, die der Spieler hochstufen oder zurückziehen kann.

## Quellen (Suche 29.11.2026)
- taz: https://taz.de/!6227496 · Spektrum: https://www.spektrum.de/news/ki-uebersetzt-beweis-ueber-kugelpackungen-in-formalen-lean-code/2313809 · Scientific American: https://www.scientificamerican.com/article/ai-uncovers-solutions-to-erdos-problems-moving-closer-to-transforming-math/
- arXiv 2605.22763: https://arxiv.org/abs/2605.22763 · arXiv 2606.05400: https://arxiv.org/pdf/2606.05400 · Quanta: https://quantamagazine.org/why-the-legendary-erdos-problems-are-falling-to-ai-20260803 · Physics World 29.5.2026: https://physicsworld.com/?p=128449 · Calegari/Tao-Bericht: https://pasqualepillitteri.it/de/news/29593/calegari-terence-tao-mathematik-ki
