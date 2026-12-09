> Authoring-Quelle (kein Lernpfad im Code). Herkunft: noxiagame `docs/ssf-raumstationen-probleme-loesungen.md`, Stand 29.11.2026, im Auftrag von Thomas direkt in SSF abgelegt. Kanonische KG-Identitäten fehlen noch; Anfrage siehe `external-tasks/open/EXT-NOXIA-SSF-20261129-001-wissensfaelle-und-raumstationen.md`.

# SSF/KG/NOXIA – Raumstationen: Probleme und Lösungen (Vakuum, Atmosphäre, Vibration, Wärme)

Entstanden 29.11.2026 aus den Fällen Tiangong-BEC (`tiangong-picokelvin-bec.md`) und Nanokugel-Gasstöße (`nanokugel-einzelne-gasstoesse.md`). Erstfassung aus DeepSeek (Websuche, „KI-generiert, nur zur Referenz“), danach geprüft mit eigener Websuche (NASA-Blog, NTRS, Raumfahrtpresse) und Perplexity. Prüfstufen: **bestätigt** = Quelle gefunden (Adresse unten), **teils** = Kern belegt, Zahl oder Zeitraum offen, **offen** = nicht belegt.

## Epistemic status
Reale Vorfälle und Technik, größtenteils belegt; Einzelzahlen markiert. Presseberichte zu Russland (Sägeplan, Versiegelung) stützen sich teils auf Journalisten und Insider, nicht auf Roscosmos-Mitteilungen.

## 1. Vakuum, Lecks, Ausgasung
| Problem | Ursache | Lösung | Prüfstatus |
| --- | --- | --- | --- |
| Leck im PrK-Übergangstunnel (Swesda-Heck), seit 2019 | Risse im PrK; Ursache ungeklärt (NASA: Druckzyklen, Belastung, Alterung; russische Seite: Mikrovibration – Aussage nur von DeepSeek) | Risse 2020 provisorisch abgedichtet (erste 4-cm-Rissstelle, Okt. 2020, Interfax); Luke meist geschlossen; 5.6.2026 Leckrate laut NASA auf etwa 2 Pfund/Tag gestiegen, neue Verdachtsstellen; Besatzung etwa 2 Stunden im Dragon (Node-2-Luke zu); Roscosmos dichtete eine Stelle mit Zweikomponentendichtmasse „Germetall‑1“ ab, Absägen einer Halterung kam zur Sprache und die Arbeiten wurden pausiert; Ende Oktober 2026 laut Presse dauerhaft versiegelt | **bestätigt** (NASA-Blog 5.6.2026; Spaceflight Now; Euronews). **Korrigiert:** DeepSeek nannte 1 Pfund/Tag – NASA: 2 Pfund. Versiegelung: PJ Media 27.10. „offiziell“, Gizmodo „reportedly“, Interfax 29.10.: Roscosmos-Chef will das Swesda-Modul selbst **nicht** stilllegen – also nur den PrK-Zugang |
| Ausgasung von Klebern, Dichtungen | flüchtige organische Stoffe | Freon R‑218, COS, CS₂ als Gefahr für den Sabatier-Katalysator; acht Schutzansätze bewertet | **teils**: Stoffe und Katalysatorgefahr belegt (NTRS, Texas-Tech-Studie); Konzentration 1500–4500 mg/m³ und Ausfall 2010–2017 **offen** |
| Ausheizen neuer Bauteile | – | Standardverfahren | offen (Hintergrundwissen) |

## 2. Kabinenatmosphäre
- CO₂ der Besatzung, Spurengase; Vierbett-CO₂-Entfernung, Luftanalyse mit Massenspektrometer und Gaschromatograph; Sabatier-Reaktor wandelt CO₂ in Wasser und Methan um. Funktionsprinzip: Hintergrundwissen, plausibel. Katalysatorgift-Risiko: belegt (siehe oben).

## 3. Vibration und Mikrogravitation
- China, Tianhe-Kernmodul, Hochmikrogravitations-Rack: innen magnetisch levitiert, außen per Bildmessung und Düsen nachgeführt; im Orbit 10⁻⁶ bis 10⁻⁷ g bei f ≤ 0,1 Hz gemessen, bei einzelnen Frequenzen besser als 10⁻⁷ g. **bestätigt** (CAS/NSSC; de-Wikipedia). **Korrigiert:** 10⁻⁷ g sind teils schon gemessen, nicht nur theoretisch.
- Tiangong-Kaltatomexperiment: 9,7 pK, Mengtian-Modul, Wolke 7 s beobachtet, Cold Atom Physics Rack – **bestätigt** (Perplexity mit Henan-Regierungsseite, CAS); 20.000 Atome und Lichtfallen aus schwächerer Quelle.
- ISS Cold Atom Lab: 52 pK (Nat. Commun. 2022 laut Science News); ISS-Vibration begrenzte Interferometer-Experimente (Nature-Paper, nur über Perplexity [P]).

## 4. Wärmeabfuhr
- Ammoniak-Leck im Wärmekreislauf (P1-EATCS): langsam seit 2011, ab 2013 schneller, Bestand fiel exponentiell; 2011–2017 Risiko (NTRS 20190030293). **Korrigiert:** DeepSeek nannte „um 2012“.
- RELL (Robotic External Leak Locator): gestartet 3.12.2015 (Cygnus/Orbital ATK CRS-4); zwei Sensoren: Restgasanalysator (Massenspektrometer) und Kaltkathoden-Ionisationsmanometer; Masse 16 und 17 stiegen in Richtung der Radiator-Ventilmodule (RBVM); Leck an den flexiblen Schlauchverbindungen von Radiator 3, am stärksten nahe RBVM 1; Raumausstieg März 2017; Radiator im April 2017 abgetrennt, Ammoniak abgelassen; Leck stoppte. **bestätigt** (NASA-NTRS, NASA-Seite).
- **Verbindung zur Nanokugel:** RELL misst mit Restgasanalyse plus Kaltkathoden-Manometer – die Messart, die ein stoßzählender Nanokugel-Sensor ohne Drift ergänzen könnte [S, Einschätzung].

## 5. Mir (Hintergrundwissen, nicht per Quelle geprüft)
- Brand 23.2.1997 an einer Sauerstoffkerze im Modul Kvant‑1 (Löschen, Atemmasken); Kollision 25.6.1997 von Progress M‑34 mit Spektr bei manuellem Andocktest, Druckverlust; Besatzung durchtrennte Kabel durch die Luke, schloss Spektr ab. Perplexity bestätigte aus eigenem Wissen, ohne Suche – **offen**, an NASA „Shuttle-Mir“-Berichten prüfen.

## Quellen (gefunden 29.11.2026)
- NASA, Update zum Leck, 5.6.2026: https://www.nasa.gov/blogs/spacestation/2026/06/05/nasa-provides-update-on-space-station-leak/
- NASA NTRS, P1-EATCS-Ammoniakleck: https://ntrs.nasa.gov/citations/20190030293 ; RELL-Demonstration: https://ntrs.nasa.gov/api/citations/20170004355/downloads/20170004355.pdf ; RELL-Plume: https://ntrs.nasa.gov/citations/20190001392 ; NASA RELL: https://www.nasa.gov/isam/robotic-external-leak-locator
- Spaceflight Now 5.6.2026; Euronews 5.6.2026; Gizmodo (Russland schließt PrK); Interfax 29.10.2026; Hackaday 18.6.2026.

## Noch zu holen
- Mir-Zwischenfälle an Primärquelle; Sabatier-Betriebsgeschichte der ISS; Wasseraufbereitung, Brandschutz, Strahlung, Staub für Mars-Habitat.

# Ableitungen (Thomas, 29.11.2026) – umgesetzt in:
- A: `ssf-station-am-leben-halten-learning-path.md`; B: `coordination/open/20261129-0905-earth-to-kg-raumstationen-ableitungen.md`; D: noxiagame `docs/noxia-habitat-systeme-vorschlag.md`. Die folgenden Abschnitte bleiben als Kurzfassung.

## A. SSF-Lernpfad „Eine Station am Leben halten“
Voraussetzung: Module Tiangong-BEC und Vakuum/Gasstöße. Jeder Schritt mit realem Fall und Prüffrage.
1. **Druck und Lecks:** Druck, Leckrate, Luken als Brandschott; Fall PrK (2 Pfund/Tag ≈ 0,9 kg/Tag; Kabinenluft der ISS wiegt im Vielfachen davon – Rechenübung, Zahl vor Gebrauch prüfen). Lösungsfolge: orten, abdichten, isolieren.
2. **Atemluft:** CO₂-Entfernung, Spurengase, Katalysatorvergiftung (Sabatier, Freon R‑218, COS, CS₂).
3. **Wärme:** Ammoniak-Kreislauf, Leck 2011–2017, RELL als Beispiel für Messen im Vakuum (Masse 16/17).
4. **Ruhige Plattform:** Mikrogravitation ist nie null; magnetische Schwebe-Isolation; 10⁻⁶–10⁻⁷ g.
5. **Messen im Vakuum:** Restgas, Stoßzählung, Nanokugel; Bezug zu Kaltatomexperimenten.
Prüffrage je Schritt: Was ist belegt, was Einschätzung?

## B. Wissensgraph (KG)
- Knoten: PrK-Leck (Ereignis 2019–2026), Germetall‑1, Sabatier-Reaktor, Freon R‑218/COS/CS₂ (Katalysatorgifte), HMLR-Rack, Cold Atom Lab, Cold Atom Physics Rack, RELL, P1-EATCS-Leck, Nanokugel-Drucksensor, Mir 1997 (ungeprüft).
- Kanten: PrK-Leck → gelöst durch Luken-Isolation/Versiegelung; Gift → schädigt → Sabatier; HMLR → ermöglicht → Kaltatomexperiment; RELL → misst mit → Restgasanalysator; Nanokugel → könnte ergänzen → RELL [S].
- Jede Kante trägt Prüfstatus (bestätigt/teils/offen) und Quelle.

## C. Modelle
- **AVI:** Beispiele für Messketten „Einzelereignis → Rate → Zustandsgröße“ (Nanokugel; Leckrate aus Druckverlust) und Untergrundtrennung (Restgas); nur Hinweis.
- **NOXIA-Simulation:** Die Leckrate als exponentieller Verlust (Ammoniak: exponentieller Rückgang) liefert ein einfaches Modell für Ressourcenverlust mit Rückkopplung.

## D. NOXIA-Vorschlag (nicht entschieden, Thomas entscheidet über den Kanon)
**Idee:** Habitat- und Stationsbetrieb auf dem Mars als Kreis aus Messen, Orten, Abdichten, Isolieren. Vier Systeme mit je einem realen Vorbild:
| System | Spielgröße | Störung | Messmittel | Gegenmaßnahme | Vorbild |
| --- | --- | --- | --- | --- | --- |
| Druckhülle | Leckrate (kg/Tag) | schleichend wachsende Risse | Druckverlauf, Ultraschall, Restgas | Dichtmasse, Luke schließen, Segment aufgeben | PrK |
| Atemluft | CO₂, Spurengase | Adsorberbett erschöpft, Katalysator vergiftet | Massenspektrometer | Bett tauschen, Vorfilter, neue Bauteile ausheizen | Sabatier/FBCO2 |
| Wärme | Kühlmittelbestand | Leck im Außenkreis, exponentieller Schwund | Bestandsverlauf, Lecksucher am Roboterarm | Radiator abtrennen, Kreis entleeren | EATCS/RELL |
| Ruhige Plattform | Störpegel (g) | Pumpen, Lüfter, Besatzung | Beschleunigungsmesser | Isolationsrack aktivieren | HMLR |
**Spielregeln (Entwurf):** Fehler wachsen, wenn Wartung ausbleibt; Entscheidung Reparieren oder Abtrennen (wie PrK: ein Andockport weniger); Messinstrumente als Aufgabe (Lecksucher, Vakuumsensor mit Gassorte); NPC-Ingenieure erklären reale Vorfälle als Lernstoff. Mars-Bezug: 6 % Luftdruck draußen, Staub, Strahlung (noch zu recherchieren).
**Prüfung vor Einbau:** Zahlen aus diesem Dokument nur mit Status „bestätigt“ als Spielwert; Rest als Fantasiewert kennzeichnen.
