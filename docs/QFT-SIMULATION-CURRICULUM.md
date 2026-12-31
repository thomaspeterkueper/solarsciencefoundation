# Curriculum: Von der Welle zum Quantenfeld-Simulator

**Version:** 0.1.0 (01.01.2027)
**Status:** Curriculum-Spezifikation, noch kein Lernpfad im Code
**Anlass:** `EXT-SSF-NOXIA-20260928-QFT-SIMULATION-CURRICULUM`
**Bezug:** `SSF-DIDAKTIK.md`, `LEARNING-PATH-LIFECYCLE.md`, `physics-learning-progression.md` (der Einstieg PHY-00 bis PHY-07 liegt vor diesem Curriculum)

## 1. Ziel

Lernende sollen erklären können, was ein Quantenfeld-Simulator leistet und was nicht. Ein solcher Simulator ist ein spezialisiertes Forschungsinstrument: Seine Bauteile übernehmen gezielt die Rolle bestimmter Größen eines Modells. Er ist kein allgemein schneller Computer.

Der Weg funktioniert ohne NOXIA. Die Freischaltungen in §5 sind Kandidaten; über Kennung, Wirkung und Werte entscheidet `noxiagame`.

## 2. Regeln für jede Stufe

- Ablauf nach `SSF-DIDAKTIK.md`: Beobachtung, erstes Modell, Erkundung, Vertiefung, Anwendung, Kurztest.
- Jede Stufe hat eine Aufgabe mit nachrechenbarem Ergebnis und eine Simulation oder Datendeutung, mit Textfassung für alle, die die Simulation nicht nutzen können.
- Drei Ebenen bleiben sichtbar getrennt: **gezeigt** (Experiment), **Weg zur Vergrößerung** (Theorie, Hochrechnung), **mögliche Anwendung** (noch nicht erreicht).
- Voraussetzungen werden durch Können nachgewiesen, nicht durch abgesessene Zeit.

## 3. Die elf Stufen

| Stufe | Voraussetzung | Lernziel | Nächster Schritt |
|---|---|---|---|
| 1 Mechanik, Wellen, klassische Felder | PHY-02, PHY-03, PHY-05 | aus vielen gekoppelten Schwingern ein Feld ableiten | Wie schnell kann sich eine Störung ausbreiten? |
| 2 Elektrodynamik, spezielle Relativität | 1 | Felder als eigenständige Träger von Energie, endliche Ausbreitung | Was, wenn Energie nur in Portionen kommt? |
| 3 Quantenmechanik | 1, Vektoren und Gleichungssysteme | Zustand, Überlagerung, Messwahrscheinlichkeit | Was ändert sich bei vielen gleichen Teilchen? |
| 4 Vielteilchenphysik, zweite Quantisierung | 3 | Besetzungszahlen statt einzelner Teilchen | Was, wenn auch die Teilchenzahl schwankt? |
| 5 Quantenfeldtheorie | 2, 4 | Teilchen als Anregungen eines Feldes | Wie rechnet man damit, wenn Formeln versagen? |
| 6 Gitterfeldtheorie, Eichsymmetrie | 5 | Raum als Gitter, Ladung und Feld durch eine örtliche Regel gebunden | Warum scheitern gewöhnliche Rechner an der Zeitentwicklung? |
| 7 Quanteninformation, Quantensimulation | 3, 4 | Qubit, Qudit, Verschränkung, Abbildung eines Modells | Wie baut man das Modell in Hardware? |
| 8 Analoge, digitale, hybride Simulatoren | 7 | Bauarten nach Eignung und Fehlern vergleichen | Was passiert nach einer plötzlichen Änderung? |
| 9 Nichtgleichgewicht, Realzeitdynamik | 5, 7 | Entwicklung nach einem Sprung vorhersagen und messen | Wie wird daraus eine Forschungsfrage? |
| 10 Quantenfeld-Simulation | 6, 8, 9 | ein Experiment von der Theorie bis zur Modellkorrektur planen | Welche Fragen sind heute offen? |
| 11 Vertiefung | 10 | dynamische Eichfelder, Fermionen mit Bosonen, Einschluss und Fadenriss | eigene Fragestellung |

### Stufe 1 – Mechanik, Wellen, klassische Felder
- **Erklärung:** Eine Kette aus Massen und Federn trägt Wellen. Rücken die Massen zusammen, wird aus der Kette ein Feld.
- **Rechnen:** Für die Kette gilt ω = 2·√(k/m)·|sin(qa/2)|. Mit √(k/m) = 1 s⁻¹ und qa = π/3 folgt ω = 1 s⁻¹, bei qa = π der Höchstwert 2 s⁻¹.
- **Simulation:** Kette anstoßen, Wellenlänge verändern, beide Werte ablesen.
- **Transfer:** Warum leitet ein Kristall sehr kurze Schallwellen nicht beliebig weiter?

### Stufe 2 – Elektrodynamik, spezielle Relativität
- **Erklärung:** Eine bewegte Ladung ändert das Feld nicht überall zugleich. Die Nachricht läuft mit Lichtgeschwindigkeit.
- **Rechnen:** Bei v = 0,6 c ist γ = 1,25. Aus 2,2 µs Lebensdauer eines Myons werden im Labor 2,75 µs.
- **Simulation:** Ladung ruckartig verschieben und den Knick in den Feldlinien wandern sehen.
- **Transfer:** Verzögerung bei Funk zwischen Erde und Mars.

### Stufe 3 – Quantenmechanik
- **Erklärung:** Ein Zustand legt Wahrscheinlichkeiten fest, nicht einzelne Messergebnisse.
- **Rechnen:** Ein angetriebenes Zwei-Zustands-System folgt P = sin²(Ωt/2). Bei Ω = 2π · 1 kHz ist nach 0,25 ms P = 0,5.
- **Simulation:** Pulsdauer wählen, 100-mal messen, Häufigkeit mit P vergleichen.
- **Transfer:** Wie eine Atomuhr oder ein Ionen-Qubit gesteuert wird.

### Stufe 4 – Vielteilchenphysik, zweite Quantisierung
- **Erklärung:** Bei gleichen Teilchen zählt nur, wie viele in welchem Zustand sind.
- **Rechnen:** Drei gleiche Bosonen auf zwei Plätzen: 4 Verteilungen; bei unterscheidbaren Kugeln wären es 8. Und: 50 Zwei-Zustands-Systeme haben 2⁵⁰ ≈ 1,1·10¹⁵ Grundzustände der Beschreibung; mit 16 Byte je Zahl sind das rund 18 Petabyte.
- **Simulation:** Systemgröße erhöhen und den Speicherbedarf wachsen sehen.
- **Transfer:** Warum man für manche Fragen ein Quantensystem mit einem anderen nachbildet.

### Stufe 5 – Quantenfeldtheorie
- **Erklärung:** Jede Schwingungsform des Feldes hat Energiestufen. Eine Anregung davon nennen wir Teilchen.
- **Rechnen:** Mit c = 1 gilt E = √(p² + m²); für p = 4 und m = 3 ist E = 5. Reichweite einer Kraft mit massivem Boten: ħc/(mc²), beim Pion 197,3 MeV·fm / 139,6 MeV ≈ 1,4 fm.
- **Datendeutung:** Aus Impuls- und Energiewerten die Masse bestimmen.
- **Transfer:** Warum Kernkräfte kurz reichen und elektrische Kräfte weit.

### Stufe 6 – Gitterfeldtheorie, Eichsymmetrie
- **Erklärung:** Ladungen sitzen auf Gitterplätzen, das Feld auf den Verbindungen. Das Gaußsche Gesetz bindet beide an jedem Platz.
- **Rechnen:** Offene Kette mit drei Plätzen und zwei Verbindungen, alles nur 0 oder 1. Regel: Ladung = Summe der angrenzenden Verbindungen modulo 2. Von 32 Einstellungen bleiben 4 erlaubt.
- **Simulation:** Verbindungen umschalten; verbotene Zustände werden mit Zeichen und Text markiert.
- **Transfer:** Eine verletzte Regel zeigt im Experiment einen Fehler an.

### Stufe 7 – Quanteninformation, Quantensimulation
- **Erklärung:** Ein Modell wird auf steuerbare Zustände abgebildet. Qudits haben mehr als zwei Stufen und passen gut zu Feldern mit mehreren Werten.
- **Rechnen:** Ein Feld mit fünf Stufen braucht ein Qudit mit d = 5 oder drei Qubits (log₂ 5 ≈ 2,32, aufgerundet).
- **Simulation:** Feld auf 2, 3 oder 5 Stufen kürzen und die Abweichung vergleichen.
- **Transfer:** Kürzung als eigene Fehlerquelle benennen.

### Stufe 8 – Analoge, digitale, hybride Simulatoren
- **Erklärung:** Analog bildet die Wechselwirkung direkt nach, digital setzt sie aus Schritten zusammen, hybrid verbindet beides oder nutzt Qubits und Schwingungen gemeinsam.
- **Rechnen:** 100 Schritte mit je 99 % Güte ergeben 0,99¹⁰⁰ ≈ 0,37. Mehr Schritte senken den Zerlegungsfehler (erste Ordnung: doppelt so viele, halber Fehler), erhöhen aber den Gerätefehler.
- **Simulation:** Schrittzahl mit dem kleinsten Gesamtfehler finden.
- **Transfer:** Ionen, neutrale Atome, supraleitende Schaltungen und hybride Geräte nach unterstützten Größen, Ausbaufähigkeit, Güte, Kohärenz, Messzugang und Fehlerbudget vergleichen. Keine Bauart ist pauschal die beste.

### Stufe 9 – Nichtgleichgewicht, Realzeitdynamik
- **Erklärung:** Nach einer plötzlichen Änderung wandert Energie zwischen den Teilen des Systems.
- **Rechnen:** Wird ein ruhender Quantenschwinger plötzlich mit Stärke g ausgelenkt, gilt ⟨n⟩ = 4(g/ω)²·sin²(ωt/2). Bei g = ω liegt der Höchstwert bei 4. Wer nur n = 0 bis 3 mitrechnet, erfasst dann rund 43 % der Verteilung.
- **Simulation:** Kürzungsgrenze verschieben und sehen, ab wann das Ergebnis stimmt.
- **Transfer:** Warum Schwingungen als Speicher für Bosonen nützlich sind.

### Stufe 10 – Quantenfeld-Simulation
- **Erklärung:** Theorie → Abbildung auf Hardware → Präparation → Entwicklung → Messung → Schluss → Modellkorrektur.
- **Rechnen:** Bei p = 0,5 und 1000 Messungen ist die statistische Unsicherheit √(p(1−p)/N) ≈ 0,016. Halbe Unsicherheit kostet viermal so viele Messungen.
- **Datendeutung:** Messreihe mit eingebautem Gerätefehler; Lernende entscheiden, ob Modell, Gerät oder Statistik die Abweichung erklärt.
- **Transfer:** eigenen Versuchsplan mit Abbruchkriterium schreiben.

### Stufe 11 – Vertiefung
- **Erklärung:** Zwischen zwei Ladungen kann ein Feldfaden mit fester Spannung liegen. Reicht seine Energie für ein neues Paar, kann er reißen.
- **Rechnen:** Energieabschätzung σ·L > 2m. Mit m = 3 und σ = 0,5 (Modelleinheiten) ist das ab L > 12 möglich. Ob und wie schnell es geschieht, sagt die Abschätzung nicht.
- **Simulation:** Länge und Spannung ändern, energetische Schwelle und zeitlichen Verlauf getrennt betrachten.
- **Transfer:** Ein Faden in einem eindimensionalen Modell ist nicht die starke Kernkraft. Was fehlt zur Quantenchromodynamik?
- **Kosmologie:** Nur einzelne Vorgänge, etwa Teilchenerzeugung in einem veränderlichen Hintergrund. Nie „Simulation eines Universums“.

## 4. Referenzfälle

Bibliografie über Crossref und OpenAlex geprüft, Inhalt an den Zusammenfassungen (01.01.2027). Volltexte sind nicht ausgewertet; vor dem Bau der Stufen 6 bis 11 nachholen.

| Fall | Gezeigt | Noch nicht gezeigt | Stufen |
|---|---|---|---|
| Meth et al. 2025 [1] | Grundbaustein zweidimensionaler Gitter-Quantenelektrodynamik mit Materie auf einem Ionen-Qudit-Rechner; verschiedene Kürzungen des Feldes | großes Gitter | 6, 7 |
| Datla et al. 2026 [2] | Hinweise auf statistische Lokalisierung in einem eingeschränkten Gittereichmodell mit Rydberg-Atomen | allgemeine Aussage über Eichtheorien | 6, 8 |
| Halimeh et al. 2026 [3] | theoretischer Rahmen (Orbifold-Gitter) für Yang-Mills-Theorien | Experiment | 10, 11 |
| Than et al. 2026 [4] | Realzeitdynamik eines Yukawa-Modells in 1+1 Dimensionen; Bosonen in den Schwingungen der Ionen | Vorteil gegenüber klassischen Rechnern; die Autoren sehen ihn als offenes Ziel | 8, 9 |
| Saner et al. 2026 [5] | Z₂-Gittereichtheorie mit Qubits als Feld und Schwingungen als Materie, Schleife aus zwei Qubits und zwei Schwingern | ausgedehntes zweidimensionales Gitter | 8, 11 |
| De et al. 2026 [6] | Fadenriss in einer Z₂-Gittereichtheorie in 1+1 Dimensionen, örtlich und zeitlich aufgelöst | Fadenriss der Quantenchromodynamik | 9, 11 |

## 5. Kandidaten für Freischaltungen

Die Namen stammen aus `noxiagame/coordination/open/20260928-0345-science-to-core-qft-simulation-unlocks.md`. SSF legt keine davon an.

| Nach Stufe | Kandidat |
|---|---|
| 3 | `quantum-mechanics-foundation` |
| 4 | `quantum-many-body` |
| 5 | `quantum-field-theory` |
| 6 | `lattice-gauge-theory` |
| 8 | `quantum-simulation` |
| 9 | `nonequilibrium-qft` |
| 10 | `quantum-field-simulator` |
| 11 | `advanced-gauge-dynamics` |

Die Stufen 1, 2 und 7 sind Voraussetzungen ohne eigene Freischaltung. Wissen erlaubt Planung und Bedienung; Forschungsergebnisse entstehen erst durch Versuche im Spiel.

## 6. Grenzen

- Gedächtniseffekte wie Hysterese oder Umgebungskorrelationen sind bekannte Physik. Sie werden nicht als Beleg für das AVI-Modell gelehrt.
- Fachbegriffe brauchen Kennungen aus dem Knowledge Graph. SSF erfindet keine; der Bedarf ist gemeldet (`.kueper/outbox/20270101-ssf-to-kg-qft-begriffe.json`).

## 7. Umsetzung

Elf Stufen sind zu viel für einen Schritt. Reihenfolge:

1. Stufe 1 als Prototyp (`external-tasks/open/SSF-REQ-20270101-qft-stufe-1-kette-zum-feld.md`). Sie nützt auch dem allgemeinen Physik-Einstieg.
2. Stufen 2 bis 4.
3. Stufen 5 bis 8, nach KG-Kennungen und Auswertung der Volltexte.
4. Stufen 9 bis 11.

## 8. Muster für andere Themen

Quelle → Lernpfad → nachgewiesenes Können → Versuch → Freischaltung oder Forschung im Spiel. Jeder Schritt bleibt bei seinem zuständigen Repository.

## Quellen

1. Meth, M., Zhang, J., Haase, J. F. et al. (2025): Simulating two-dimensional lattice gauge theories on a qudit quantum computer. *Nature Physics* 21, 570–576. https://doi.org/10.1038/s41567-025-02797-w
2. Datla, P. R., Zhao, L., Ho, W. W. et al. (2026): Statistical localization of U(1) lattice gauge theory in a Rydberg simulator. *Nature Physics* 22, 355–361. https://doi.org/10.1038/s41567-026-03183-w
3. Halimeh, J. C., Hanada, M., Matsuura, S. et al. (2026): A universal framework for the quantum simulation of Yang–Mills theory. *Communications Physics*. https://doi.org/10.1038/s42005-025-02421-6
4. Than, A. T., Kadam, S. V., Vikramaditya, V. et al. (2026): Quantum field theory dynamics on a spin–phonon quantum computer. *Nature Physics* 22, 1557–1564. https://doi.org/10.1038/s41567-026-03402-4
5. Saner, S., Băzăvan, O., Webb, D. J. et al. (2026): Aharonov–Bohm interference in a Z₂ lattice gauge theory on a hybrid qubit–oscillator quantum computer. *Nature Physics* 22, 1565–1571. https://doi.org/10.1038/s41567-026-03400-6
6. De, A., Lerose, A., Luo, D. et al. (2026): String-breaking dynamics in a quantum simulator. *Nature Physics* 22, 1823–1830. https://doi.org/10.1038/s41567-026-03422-0
