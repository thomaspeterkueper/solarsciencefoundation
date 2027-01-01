# SSF-20260929 — Lernpfad Verbundenheit, Oxytocin und Clozapin

Status: done

## Ziel
Lernpfad auf Basis des KG-Modells zu biologischer, psychologischer und sozialer Verbundenheit. Kern: keine „ein Molekül = ein Gefühl“-Erklärung.

## Lernziele
Lernende können unterscheiden:
1. Neurotransmitter-/Rezeptorebene vs. Netzwerkzustand.
2. Symptomreduktion vs. funktionelle Erholung.
3. soziale Kognition vs. tatsächliche Interaktion/Teilhabe.
4. Korrelation vs. Mechanismus vs. subjektives Erleben vs. Beziehung.
5. klinische Stabilisierung/Entlassungsfähigkeit vs. Alltagsteilhabe.

## Module
A. „Warum Oxytocin nicht das Liebeshormon ist“
B. Salienz, Dopamin, Glutamat/GABA und soziale Inferenz
C. Clozapin als Interventionsfall bei therapieresistenter Schizophrenie
D. Recovery: klinisch, funktionell, sozial, subjektiv
E. Fallübung: Person klinisch stabil, aber unterhalb einer alltagsbezogenen Teilhabeschwelle — welche Ebenen dürfen daraus NICHT kausal geschlossen werden?

## Didaktik
KG→KXF→SSF beibehalten. Keine medizinische Selbstdiagnose oder Therapieempfehlung. Fallpersonen synthetisch/fiktional halten.

## Acceptance
- PATH-ID + Module im Registry-Schema
- Prerequisites/Knowledge IDs aus KG, keine lokale Wissensduplikation
- Quiz/Fallübung prüft die vierfach Invariante
- Quellen/Stand explizit

## Erledigt

2027-01-01

## Umgesetzt

01.01.2027 (Ökosystem-Kreislauf, Claude):

- Lernpfad `PATH:SSF:MED-CONNECTEDNESS-RECOVERY-0001` in `lib/learningPaths/connectednessRecovery.ts`: Prototyp, 5 Kapitel (Module A–E), 15 Quizfragen mit Erklärung, alle fünf Lernziele.
- Die vierfache Invariante (Korrelation, Mechanismus, Erleben, Beziehung) wird in Kapitel 1 eingeführt und in der Fallübung mit den zugehörigen Fragen geprüft. Die Fallperson ist erfunden.
- Begriffe aus `exports/ontology-recovery-connectedness-0.1.json` (KG). Kennungen für Oxytocin, Dopamin, Glutamat, GABA und soziale Inferenz fehlen dort; Antrag an den KG in `.kueper/outbox/20270101-ssf-to-kg-verbundenheit-botenstoffe.json`. Die Modulkennung ist bis dahin lokal.
- Zwölf Quellen mit DOI, Stand 01.01.2027, anhand der Zusammenfassungen in PubMed geprüft, nicht am Volltext. Die Studie von 2005 ist nur über die Wiederholungsstudie von 2020 belegt, die Wühlmaus-Befunde über den Kommentar in *Neuron* 2023.
- Keine Dosisangaben, keine Therapieempfehlung, keine Spiel-Freischaltung. Vor dem Status `active` sollte eine Fachperson aus der Psychiatrie gegenlesen.
- Geprüft: `npm test` 163/163, `npm run build`, Durchlauf aller Kapitel im Browser.
