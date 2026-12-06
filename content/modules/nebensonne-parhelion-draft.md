# Nebensonne (Parhelion) – warum die Sonne Begleiter bekommt

**Status:** fachlicher Lernentwurf; im KG als Lernmodul registriert (Status `planned`), noch nicht produktiv veröffentlicht; keine NOXIA-Freischaltung vergeben  
**KG-Modul-ID:** `PHY-L1-000035` (KD:PHYS:N1, `kueper-knowledge-graph/learning/ssf-phy-nebensonne-parhelion.yaml`)  
**KG-Konzepte:** `CON:L1:nebensonne-parhelion`, `CON:L1:halo-eiskristalle`, `CON:L1:prisma-minimalablenkung`, `CON:L1:atmosphaerischer-eiskristall`  
**Empfohlen vorher (keine harte Voraussetzung):** `PHY-L1-000030` (Lichtbrechung am Horizont)  
**Grundlagen-ID:** `DOC:KUE:KUE-SCI-0246-2026-DE` (Entwurf, kueper.com) – alle Sachaussagen stützen sich auf dieses Dokument; hier keine Kopie, nur didaktische Aufbereitung  
**Quelle der Dokumentmetadaten:** KUEPER Knowledge Graph  
**Request:** `EXT-KUE-SSF-20261203-001` (Parent: kueper.com#19)  
**Dauer:** etwa 20 Minuten · **Schwierigkeit:** 2 (Schulgeometrie, Prismenformel wird gegeben)

## Lernziele

- Eine Nebensonne am Himmel sicher erkennen und ohne Blick in die Sonne beobachten.
- Hypothesen zur Entstehung (Regenbogen, Spiegelung, Brechung in Eis) aufstellen und an Beobachtungen prüfen.
- Den Strahlengang durch ein sechseckiges Eisplättchen als 60°-Prisma erklären und die Minimalablenkung von etwa 22° begründen.
- Farbfolge und Abhängigkeit von der Sonnenhöhe aus dem Modell ableiten.
- Nebensonne, 22°-Ring und Regenbogen voneinander abgrenzen.

## 1. Beobachtung **[R]**

Schau an einem Tag mit dünnen, faserigen Eiswolken (Cirrus, Cirrostratus) oder bei strengem Frost mit glitzerndem Eisnebel zur Seite der Sonne:

- ein heller, oft farbiger Fleck **in derselben Höhe wie die Sonne**, links, rechts oder auf beiden Seiten,
- bei tief stehender Sonne etwa **22°** neben ihr – das ist ungefähr eine gespreizte Handspanne bei ausgestrecktem Arm,
- die **Innenkante zur Sonne hin ist rot**, nach außen folgen Gelb und ein weißlicher Schweif.

> **Sicherheit:** Nie direkt in die Sonne blicken, auch nicht kurz und nicht durch Kamera oder Fernglas. Decke die Sonne mit der Hand, einer Hausecke oder einem Mast ab und schau nur auf die Nebensonne.

**Beobachtungsauftrag:** Notiere Uhrzeit, ungefähre Sonnenhöhe (tief / mittel / hoch), Wolkenart, ob eine oder zwei Nebensonnen zu sehen sind und welche Farbe innen liegt.

## 2. Hypothesen sammeln und prüfen

Bevor du weiterliest: Was könnte die Nebensonne sein? Drei naheliegende Vermutungen – prüfe jede an deinen Notizen.

| Hypothese | Was müsste man dann sehen? | Passt das zur Beobachtung? |
|---|---|---|
| **Ein Stück Regenbogen** | Lage gegenüber der Sonne (Sonne im Rücken), Regen, Rot außen | Nein: Die Nebensonne steht neben der Sonne, bei Eiswolken, Rot innen. |
| **Spiegelbild der Sonne** an Eiskristallen | Weißes Abbild ohne Farbsaum, Lage hinge vom Spiegelwinkel ab | Nein: deutliche Farben und ein fester Abstand von etwa 22°. Spiegelung allein erklärt keine Farbzerlegung. |
| **Brechung in Eiskristallen** (wie in einem Glasprisma) | Farbzerlegung, fester Mindestwinkel, Abhängigkeit von der Kristallform | Ja – das wird im Modell (Schritt 3) geprüft. |

Merke: Eine Hypothese wird nicht dadurch richtig, dass sie gut klingt, sondern dadurch, dass ihre Vorhersagen zur Beobachtung passen.

## 3. Optisches Modell: ein Prisma aus Eis **[R]** / **[T]**

**Die Kristalle.** Eiskristalle in hohen Wolken sind oft sechseckige **Plättchen**. Beim Fallen richten sich ausreichend große Plättchen durch den Luftwiderstand mit ihren großen Flächen annähernd **waagerecht** aus; um die senkrechte Achse sind sie beliebig gedreht. Deshalb gibt es Nebensonnen auf beiden Seiten der Sonne.

**Der Strahlengang.** Licht tritt durch eine senkrechte Seitenfläche ein und durch die **übernächste** wieder aus. Diese beiden Flächen bilden einen Winkel von **60°** – das Plättchen wirkt wie ein 60°-Prisma.

**Minimalablenkung.** Ein Prisma lenkt Licht nie weniger als um eine Mindestablenkung D_min ab:

    n · sin(A/2) = sin((D_min + A)/2)

Mit A = 60° und der Brechzahl von Eis n ≈ 1,31:

    D_min = 2 · arcsin(1,31 · 0,5) − 60° ≈ 21,8°   [T] (Rechnung)

Nahe D_min ändert sich die Ablenkung kaum mit dem Einfallswinkel – viel Licht aus vielen Plättchen landet in fast derselben Richtung. Dort entsteht der helle Fleck mit scharfer Innenkante; näher an der Sonne kommt auf diesem Weg kein Licht an.

**Dispersion – warum Rot innen liegt.** Eis bricht rotes Licht etwas schwächer (n ≈ 1,307) als violettes (n ≈ 1,317). Damit liegt D_min für Rot bei etwa 21,6°, für Violett bei etwa 22,4° **[T]**. Rot wird am wenigsten abgelenkt und liegt deshalb innen, zur Sonne hin. Weiter außen mischen sich alle Farben zu Weiß – der Schweif.

**Sonnenhöhe.** Steht die Sonne höher, läuft das Licht schräg durch das Plättchen. In waagerechter Richtung wirkt das Prisma dann wie eines mit größerer Brechzahl (Bravais-Index n′ = √(n² − sin² h) / cos h). Folgen:

| Sonnenhöhe h | Abstand Sonne–Nebensonne (Richtwert) |
|---|---|
| 0° | ≈ 22° |
| 20° | ≈ 23° |
| 40° | ≈ 28° |

Bei n′ = 2 tritt Totalreflexion an der Austrittsfläche ein; das ist bei einer Sonnenhöhe von **gut 60°** (h ≈ 61°) erreicht **[T]**. Darüber gibt es keine Nebensonnen. In mittleren Breiten sind sie deshalb mittags im Hochsommer selten, morgens, abends und im Winterhalbjahr häufiger.

**Mitrechnen (optional):** Setze n = 1,31 in die Prismenformel ein und prüfe, dass D_min ≈ 21,8° herauskommt. Prüfe dann mit sin² h = (4 − n²)/3, dass die Grenzhöhe bei etwa 61° liegt.

## 4. Abgrenzung: 22°-Ring und Regenbogen **[R]**

| Merkmal | Nebensonne | 22°-Ring | Regenbogen |
|---|---|---|---|
| Medium | waagerecht ausgerichtete Eisplättchen | ungeordnet orientierte Eiskristalle (oft kleine Säulen) | Wassertropfen |
| Strahlengang | Brechung durch zwei Flächen (60°-Prisma) | derselbe 60°-Weg | Brechung, innere Reflexion, Brechung |
| Form und Lage | zwei Flecken in Sonnenhöhe neben der Sonne | vollständiger Kreis um die Sonne | Bogen um den Gegenpunkt der Sonne |
| Winkel | ≈ 22° bei tiefer Sonne, mit steigender Sonne größer | 22° (fest) | ≈ 42° vom Gegenpunkt (Hauptbogen) |
| Farbe innen | Rot | Rot | Violett (Rot außen) |
| Blickrichtung | zur Sonne hin | zur Sonne hin | Sonne im Rücken |

Nebensonnen sind die Bündelung des 22°-Ring-Effekts an zwei Stellen, weil die Plättchen ausgerichtet sind. Bei tiefer Sonne liegen sie auf dem Ring, bei höherer Sonne außerhalb.

## 5. Verständnisprüfung (Abschlussprüfung zu `PHY-L1-000035`)

Die fünf Aufgaben sind die Verständnisprüfung des KG-Lernmoduls `PHY-L1-000035`; das Modul gilt als abgeschlossen, wenn die Bewertungsregel unten erfüllt ist.

1. **Warum ist die Innenkante einer Nebensonne rot?**
2. **Warum sieht man mittags im Hochsommer (in mittleren Breiten) kaum Nebensonnen?**
3. **Warum kann man keine Nebensonne sehen, wenn man die Sonne im Rücken hat?**
4. **Mehrfachwahl:** Welcher Strahlengang erzeugt die Nebensonne?
   - A: Reflexion an der Wasseroberfläche von Tropfen
   - B: Brechung durch zwei Seitenflächen eines Eisplättchens, die ein 60°-Prisma bilden
   - C: Beugung an Staubteilchen
5. **Unterscheidung:** Du siehst einen vollständigen hellen Kreis um die Sonne, aber keine hellen Flecken. Was sagt das über die Orientierung der Eiskristalle?

**Erwartungshorizont:**

1. Eis bricht rotes Licht schwächer als blaues; die Minimalablenkung für Rot ist am kleinsten (≈ 21,6°), daher liegt Rot am nächsten zur Sonne. *(Nicht ausreichend: „Wie beim Regenbogen“ – dort liegt Rot außen.)*
2. Die Sonne steht dann hoch; mit wachsender Sonnenhöhe rücken Nebensonnen nach außen und werden schwächer, oberhalb von gut 60° tritt Totalreflexion ein und es gibt keine Nebensonnen.
3. Nebensonnen entstehen durch Brechung von Licht, das von der Sonne kommt und nur um etwa 22° (bei höherer Sonne etwas mehr) abgelenkt wird; sie erscheinen daher in Richtung der Sonne. Der Bogen gegenüber der Sonne ist der Regenbogen (Wassertropfen, Reflexion).
4. B.
5. Die Kristalle sind überwiegend ungeordnet orientiert (22°-Ring); waagerecht ausgerichtete Plättchen, die Nebensonnen bündeln würden, fehlen oder sind zu wenige.

**Bewertungsregel für die Freischaltung (Vorschlag):** Freischaltung nur, wenn alle fünf Aufgaben fachlich korrekt beantwortet sind; Aufgaben 1–3 erfordern jeweils den genannten physikalischen Grund (Dispersion, Sonnenhöhe/Totalreflexion, Brechung in Richtung der Sonne), nicht nur ein Schlagwort. Eine NOXIA-Freischaltungs-ID ist nicht vergeben; sie entscheidet `noxiagame`.

## Was die Beobachtung belegt – und was nicht **[T]**

- **Belegt:** In der Sichtlinie gibt es Eiskristalle, darunter annähernd waagerecht ausgerichtete Plättchen.
- **Nicht belegt:** eine sichere Wettervorhersage für den Einzelfall, und keine Deutung als Vorzeichen oder „mehrere Sonnen“ – das ist Kulturgeschichte, keine Physik.

## Werkkontext (kein Befund)

Die Werke *Dvārakā*, *Lösch das* und noχ¹ᐃ verwenden Nebensonnen als Motiv. Diese Bezüge sind literarischer Kontext und keine wissenschaftliche Aussage; sie sind nicht Teil der Verständnisprüfung.

## Provenienz und offene Punkte

- Fachliche Grundlage: `DOC:KUE:KUE-SCI-0246-2026-DE` v0.1 (Entwurf, 03.12.2026). Rechenwerte (21,8°; 21,6–22,4°; h ≈ 61°) für diesen Lernentwurf am 04.12.2026 nachgerechnet; die Tabellenwerte zur Sonnenhöhe sind Richtwerte aus dem Grundlagenartikel.
- Ändert sich der Grundlagenartikel bei seiner ersten Begutachtung (ECO-ARC-0037), ist dieser Entwurf anzugleichen.
- KG-Registrierung (06.12.2026, auf `.kueper/outbox/20261204-ssf-to-kg-nebensonne-modul.json` bzw. EXT-SSF-KG-20261204-001): Modul-ID `PHY-L1-000035` mit Status `planned` und die vier Konzepte oben; hier eingetragen per EXT-KG-SSF-20261206-001.
- Offen: Soll das Modul produktiv werden (KG-Status `planned` → `draft_productive`), meldet SSF das dem KG zurück. Eine NOXIA-Freischaltung entscheidet `noxiagame`.
