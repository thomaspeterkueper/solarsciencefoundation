> Authoring-Quelle (kein Lernpfad im Code). Herkunft: noxiagame `docs/ssf-nanoparticle-single-gas-collisions-learning-path.md`, Stand 29.11.2026, im Auftrag von Thomas direkt in SSF abgelegt. Kanonische KG-Identitäten fehlen noch; Anfrage siehe `external-tasks/open/EXT-NOXIA-SSF-20261129-001-wissensfaelle-und-raumstationen.md`.

# SSF/KG Research Case – Eine Nanokugel registriert einzelne Gasstöße (Yale, 2026)

Quelle: Emily Conover, Science News, 22.10.2026, über Tseng et al., „Optomechanical detection of individual gas collisions“, *Physical Review Letters* (Ausgabe 23.10.2026), DOI 10.1103/xtzh-6t1f. Zusammenfassung in eigenen Worten. Studie selbst nicht gelesen [P]. Einordnung per Perplexity-Gegenlesung (29.11.2026), dort Quellen arXiv, NIST-Seite, Phys. Rev. A 109, 042616, Physics World, Quantum Zeitgeist – an Originalen zu prüfen. DeepSeek später befragt (Raumstationen): `raumstationen-probleme-loesungen.md`.

## Epistemic status
**Machbarkeitsnachweis im Labor (Primärdrucksensor-Prinzip), kein Flugsensor.** Messung im Ultrahochvakuum mit schweren Gasen; Raumfahrt-Nutzen ist Einschätzung, nicht belegt.

## Beobachtet / berechnet (laut Artikel)
- Ein Laser hält eine Glaskugel von etwa 100 nm Durchmesser (Masse rund ein Billiardstel Gramm) in einer fast leeren Vakuumkammer in der Schwebe; zugegeben wurden kleine Mengen Krypton, Xenon oder Schwefelhexafluorid (SF6). Das vom Partikel zurückgeworfene Laserlicht verrät dessen winzige Bewegungen.
- Die Kugel ist etwa 10 Millionen Mal schwerer als ein Gasteilchen; gemessene Impulse bis herab zu etwa einem Milliardstel Newton, Dauer etwa ein Zehn-Billionstel einer Sekunde.
- Stoßrate steigt mit Gasmenge und Druck; jedes Gas wirkt anders auf die Kugel, sodass sich Gassorten unterscheiden lassen.
- Mögliche Anwendungen laut Tseng: empfindliche Druckmessung, besonders bei sehr niedrigen Drücken (Weltraum, Vakuumkammern); ähnliche Geräte könnten die Zusammensetzung von Teilchen im All und womöglich auf anderen Planeten bestimmen.

## Einordnung (Perplexity-Gegenlesung, [P])
- Gruppe: laut Physics World David Moore (Yale, Wright Lab), nicht Jack Harris; Autoren Yu-Han Tseng, Clarke Hardy u. a., dazu ein Physiker vom Lawrence Berkeley National Laboratory. Die Annahme „Harris-Gruppe“ in meiner Frage war mein Irrtum, zurückgenommen.
- Zahlen aus arXiv-Fassung: Kugel aus Silika, Radius 50 nm, Masse etwa 1 fg, Laser 1064 nm; Impulse 200–600 keV/c; Partialdrücke aus Ereignisraten; kleinste auflösbare Partialdruckmenge etwa 2·10⁻⁹ mbar; getestet bis etwa 1,5 nbar.
- Verwandt: Theorie „Collision-resolved pressure sensing“ (Phys. Rev. A 109, 042616) – Zählen einzelner Stöße als primäre Druckmessung im UHV/XHV (etwa 1–100 Stöße/s); Dunkle-Materie-Suche mit levitierten Nanopartikeln (Restgasstöße als Untergrund); weitere Ziele: Quantenmechanik im Makroskopischen, Kernzerfälle, kurzreichweitige Kräfte. Autoren nennen möglichen XHV-Druckstandard.
- Raumfahrt: Nur Hinweise (Lecksuche, Prozesskontrolle); ein driftfreier Sensor ohne Heißkathode wäre für Stationen und Satelliten interessant – Einschätzung [S]. Hürden: Vibrationen, Laserstabilität, Teilchenfang; bisher nur schwere Edelgase und SF6.
- Raumstationen (Hintergrund, nur teils belegt): Cold Atom Lab auf der ISS erhitzt Rubidium/Kalium bis etwa 400 °C, kühlt per Laser und fängt magnetisch (NASA); Stöße mit Restgas begrenzen die Lebensdauer kalter Wolken (Standardphysik, [S]); in CAL-Pathfinder-Experimenten war ISS-Vibration eine Hauptursache für Sichtbarkeitsverlust (Nature-Paper, [P]); CAL im Mai 2026 aufgerüstet (NASA). Leckortung (Druckabfall, Ultraschall), Ausgasung aus Polymeren und Klebern, Kabinenatmosphäre: ohne Quelle, Hintergrundwissen.

## Unbekannt
- Ob der Sensor je fliegt; Verhalten bei leichten Gasen (Wasserstoff, Helium, Wasser, N₂, O₂ – für Stationen die wichtigen).
- Gruppenzuordnung und Zahlen erst nach Lesen der Studie sicher.

## Lernpfad (SSF-Vorschlag, „Vakuum und Stöße“)
1. Gas, Druck und Stoßrate: kinetische Gastheorie; was ein Druck von 10⁻⁹ mbar bedeutet (wenige Stöße pro Sekunde).
2. Vakuumbereiche (Grob-, Hoch-, Ultrahoch-, Extremhochvakuum) und klassische Messgeräte (Heißkathode, Pirani); warum sie driften.
3. Optische Levitation: Strahlungsdruck, Fallen, Detektion der Bewegung; Impuls und Energie eines Stoßes.
4. Von der Stoßzählung zum Druck: Primärstandard, Gassorte aus Impulsverteilung.
5. Brücke: Vakuum in Raumstationen – Restgas in Kaltatomexperimenten (siehe `tiangong-picokelvin-bec.md`), Ausgasung, Lecks, Vibration.

## Wirkung auf unsere Modelle
- AVI: Messkette „Einzelereignis → Rate → Zustandsgröße“ als Beispiel für Messmodell; Rauschen/Untergrund (Restgas bei Dunkle-Materie-Suche) als Beispiel für Untergrundtrennung. Nur Hinweis, niedrige Priorität.
- KG: Neue Knoten: levitierte Optomechanik, Primärdruckmessung, Stoßzählung, Ausgasung; Kanten zu BEC-Fall (Restgas begrenzt Kaltatom-Experimente [S]).
- SSF: neues Modul (oben), baut auf Tiangong-Modul auf.

## NOXIA (nur Vorschlag, nicht entschieden)
- Raumstation/Mars-Habitat als Problemfeld: Leck → Druckabfall, Ultraschall-Ortung; Ausgasung neuer Bauteile belastet Optik und Atemluft; Restgas stört empfindliche Instrumente; Vibration stört Messung. Lösungen im Spiel: Dichtigkeitsprüfung, Ausheizen neuer Bauteile vor Einbau, Filter und Getter, Schwingungsentkopplung.
- Mögliche Spielmechanik: Instrument „Vakuumsensor“ mit Messwert und Gassorte; Astronomie-/Physik-NPCs als Erklärer. Einbau in den Kanon nur nach Entscheidung von Thomas.
