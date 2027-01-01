# Request — Interactive photophoretic operating-window experiment

Date: 2026-09-29
Status: parked
Dependencies: KG photophoretic knowledge model; ENG-CALC-PHOTOPHORETIC-0001

Build a native SSF interactive Experiment using the existing Experiment.tsx architecture.

Inputs: atmosphere/profile, pressure, temperature, irradiance, pore size, deltaT, areal mass, characteristic size. Advanced mode exposes gas/material parameters.

Pipeline:
pressure + temperature + gas -> mean free path -> Kn_pore / Kn_body -> validated force model -> supported areal mass -> payload margin -> operating state.

UI must explain why an input changes the result and link each stage to KG learning prerequisites. Include Earth and Mars presets only as presets; never as hard-coded applicability flags.

Visual outputs: regime indicator, Kn values, force/area, supported areal mass, payload margin and limiting factors. Add day/night and altitude sweep once the scalar model is validated.

Do not present future large-payload scaling as demonstrated fact.

## Stand 01.01.2027 (Ökosystem-Kreislauf, Claude)

Geparkt, weil eine Vorleistung aus `kueper-engineering` fehlt. Eine Entscheidung von Thomas ist nicht nötig.

- **KG:** erledigt (`exports/ontology-photophoretic-flight-0.1.json`).
- **Engineering:** Der Konsumentenvertrag `ENG-CALC-PHOTOPHORETIC-0001@0.1` führt die Kraftschicht (Gate B–D) als `MODEL_UNVALIDATED`. Kraft, tragbare Flächenmasse und Nutzlastreserve müssen dann leer bleiben, Ersatzformeln sind verboten. Genau diese Größen soll das Experiment zeigen. Auch die Regime-Schicht (Gate A, PR #113 dort) ist nicht abgenommen, und für Luft und CO2 ist kein Gasparametersatz festgelegt.
- **Bedarf dort schon eingetragen:** `EXT-ECO-ENG-20261006-photophoretic-operating-envelope` (offen). Ein weiterer Antrag ist nicht nötig.

**Wieder öffnen**, sobald Gate A–D bestanden sind und Parametersätze für Luft und CO2 mit Quelle vorliegen. Dann zuerst das Skalarmodell, danach Tag/Nacht und Höhenverlauf.
