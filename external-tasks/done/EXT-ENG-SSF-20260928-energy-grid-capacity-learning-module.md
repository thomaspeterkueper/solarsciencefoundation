---
id: EXT-ENG-SSF-20260928-ENERGY-GRID-CAPACITY-LEARNING-MODULE
title: Energy-grid capacity and deliverability learning module
status: done
erledigt: 2027-01-01
source: KUEPER-ENGINEERING
target: SSF
created: 2026-09-28
priority: medium
---

# Request
Develop the scientific/educational learning layer for the energy-grid causal chain defined by KUEPER Engineering authority `ENG-SYS-EGCA-0001` / `ENG-EGCA-r1`.

## Learning objectives
Explain why:
- installed generation capacity is not equal to currently available generation;
- available generation is not equal to transferable grid power;
- transferable power is not equal to deliverable power at a load;
- storage has separate power and energy limits;
- grid links, converters/substations, losses and protection can become bottlenecks;
- curtailment is distinct from generation failure;
- flexible loads and storage can improve utilization without creating new generation;
- microgrids, reserve and blackstart change resilience;
- siting and network reinforcement can move the bottleneck.

Use terrestrial examples first, then carefully contrast lunar, Mars and orbital cases without treating Engineering assumptions as scientific canon.

## Boundary
SSF owns learning content and scientific explanation. Engineering authority remains source of truth for the technical architecture and interfaces; NOXIA owns gameplay implementation.


## Erledigt

2027-01-01

## Umgesetzt

01.01.2027 (Ökosystem-Kreislauf, Claude):

- Lernpfad `PATH:SSF:ENERGY-GRID-CAPACITY-0001` in `lib/learningPaths/energyGridCapacity.ts`: Prototyp, 7 Kapitel, 21 Quizfragen mit Erklärung, alle neun Lernziele. Irdische Beispiele zuerst, Mond, Mars und Orbit im letzten Kapitel; dort sind Messwerte und Annahmen getrennt.
- Neues Experiment `EXP:GRID:BOTTLENECK` (`components/learning/GridBottleneckExperiment.tsx`, Modell `lib/gridCapacity.ts`): Ausbau verschiebt den Engpass. Kapitel 3 und 6 nutzen die vorhandenen Experimente zu Habitat und Redundanz.
- Reale Netzwerte aus `DOC:KUE:KUE-SCI-0214-2026-DE`, Konzepte aus `ontology-energy-grid-learning-0.1` (KG). Engineering bleibt für die Technik maßgeblich (`ENG-SYS-EGCA-0001`).
- Keine Spiel-Freischaltung; darüber entscheidet NOXIA. Die Modulkennung ist lokal, bis der KG eine vergibt.
- Geprüft: `npm test` 160/160, `npm run build`, Durchlauf aller Kapitel im Browser.
