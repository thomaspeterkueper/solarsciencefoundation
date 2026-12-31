# Lernpfad-Entwurf: Wie bleibt ein Satellit trotz Luftwiderstand im Orbit?

Status: prototype / nicht veröffentlicht. SSF #119. Voraussetzung für aktive Registrierung: KG #418 und Draft https://github.com/thomaspeterkueper/kueper-knowledge-graph/pull/419 validieren und kanonische IDs übernehmen. Keine neuen IDs oder Unlocks vorab vergeben.

## Einheit 1: Luft im Weltraum
Einstiegsfrage: Warum kann ein Satellit langsam an Höhe verlieren?
Beobachtung: Auch in sehr dünner Atmosphäre übertragen Teilchen Impuls auf ein bewegtes Objekt.
Experiment (Entwurf): Dichte und Querschnitt variieren; bei festem Tempo Widerstand vergleichen.
Takeaway: Widerstand wächst im vereinfachten Modell proportional zur Dichte und Fläche.
Quiz: Dichte verdoppelt (Widerstand verdoppelt); Vakuum (kein atmosphärischer Widerstand); Fläche verdoppelt (Widerstand verdoppelt).

## Einheit 2: Luft als Stützmasse
Einstiegsfrage: Kann ein Satellit die Teilchen verwenden, die ihn abbremsen?
Beobachtung: Ein elektrischer Antrieb beschleunigt eingefangene Masse; Energie bleibt nötig.
Experiment: rho, intake area, capture efficiency, exhaust speed und verfügbare elektrische Leistung als getrennte Größen; F_drag=0.5*rho*Cd*A*v², mdot=rho*A_intake*v*eta_capture, F_thrust=mdot*ve, P_ideal=0.5*mdot*ve²/eta_propulsion. Nur stationäre vereinfachte Bilanz, keine Flugvorhersage. Bei Null-Dichte kein ABEP-Schub.
Rechenbeispiel: mdot=0.000001 kg/s, ve=10000 m/s, Wirkungsgrad 0.5: 0.01 N, 100 W. Bei 0.02 N Widerstand unzureichend.
Quiz: Stützmasse ist keine Energiequelle; 100 W reichen im Beispiel nur für 0.01 N; Vakuum liefert keine Stützmasse.
Takeaway: Erst positive Schub- und Leistungsbilanz erlaubt im Modell eine Bahnhaltung; reale Verluste separat.

## Einheit 3: Wissenschaft im Orbit
Einstiegsfrage: Wie kann ein Satellit aus einer unerwarteten Beobachtung lernen?
Beobachtung: Ein wiederverwendbares Labor kann Experimente und Messgeräte transportieren.
Experiment: Zwei konkurrierende Hypothesen über ein unerwartetes Messsignal formulieren; eine diskriminierende Folgemessung auswählen.
Quiz: Bild einer Nutzlast beweist nicht ihren Zweck; Herstellerankündigung beweist keinen Dauerbetrieb; Mars-Transfer erfordert neue Atmosphärenmodelle.
Takeaway: Beobachtung, Interpretation und unabhängige Validierung getrennt halten.

## Integration
Nach KG-Review Lernpfad gemäß docs/SSF-LERNPFAD-TEMPLATE.md registrieren; vorhandene Physik-Prerequisites wiederverwenden. NOXIA #1439: Lernfortschritt ist nicht gleich physischer Machbarkeit oder Fahrzeugbesitz. Erst nach geprüfter ID-Zuordnung Unlock anbinden; npm test und didaktischer Review erforderlich. Keine Laufzeitänderung in diesem Entwurf.
