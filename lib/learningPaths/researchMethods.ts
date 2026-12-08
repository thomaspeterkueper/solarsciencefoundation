import type { LearningPath } from '../learningPaths';
import { q, quiz } from './quizAuthoring';

// Local SSF prototype; canonical KG mapping pending #370. No gameplay unlock.
export const researchMethodsLearningPath: LearningPath = {
  id:'PATH:SSF:RESEARCH-METHODS-0001',
  title:'Wie wird aus einer Frage eine belastbare Erkenntnis?',
  subtitle:'Modellorganismen, Alternativmethoden, 3R, Versuchsplanung und reproduzierbare Ergebnisse.',
  status:'prototype',
  sourceModuleId:'SSF-LOCAL-RESEARCH-METHODS',
  kxfModuleId:'LRN:SSF:LOCAL-RESEARCH-METHODS',
  domainsNeeded:['KD:MATH:N1'],
  suppliedBy:{
    knowledgeGraph:['https://github.com/thomaspeterkueper/kueper-knowledge-graph/issues/370 (kanonische Zuordnung ausstehend)'],
    kueperCom:[], overtimeArchive:[],
    ssf:['https://www.bf3r.de/angebote/ersatzmethoden/','https://eur-lex.europa.eu/eli/dir/2010/63/oj/deu (Art. 4)','https://arriveguidelines.org/arrive-guidelines','https://eda.nc3rs.org.uk/about','Alle Übungsdaten sind synthetisch. NOXIA-Berichte sind Simulationsevidenz.']
  },
  unlocks:[],
  units:[
    {id:'UNIT:RM:MODELS',title:'Ein Modell beantwortet nicht jede Frage',entryQuestion:'Warum untersucht man Regeneration an anderen Organismen als Gedächtnis?',takeaway:'Die Forschungsfrage bestimmt Modell und Messgröße; Übertragbarkeit muss separat begründet werden.',gate:{type:'quiz_all_correct',unlocksUnitId:'UNIT:RM:ALTERNATIVES'},sections:[
      {id:'OBS:RM:MODELS',kind:'observation',title:'Seestern, Fruchtfliege und Bärtierchen',summary:'Ein Seestern kann Regeneration veranschaulichen, eine Fruchtfliege Vererbung und ein Bärtierchen Kryptobiose. Daraus folgt nicht, dass die Ergebnisse unverändert auf Menschen oder andere Organismen übertragbar sind.'},
      {id:'EXPL:RM:MODELS',kind:'explanation',title:'Gültigkeitsbereich',summary:'Ein Modellorganismus repräsentiert bestimmte biologische Eigenschaften. Ein Computermodell repräsentiert Annahmen und Beziehungen. Beide müssen an der konkreten Zielgröße und ihrer Gültigkeitsgrenze beurteilt werden.'},
      {id:'EXERCISE:RM:MODELS',kind:'exercise',title:'Zwei Fragen, zwei Modelle',summary:'Unterscheide die Frage nach dem Überleben im Ruhezustand von der Frage nach Vermehrung. Welche Messgrößen wären erforderlich?',solution:'Überleben und Wiederaufnahme von Aktivität getrennt erfassen. Vermehrung erfordert zusätzlich lebensfähige Nachkommen. Ein Überlebensbefund genügt dafür nicht.'},
      {id:'QUIZ:RM:MODELS',kind:'quiz',title:'Modellwahl und Grenzen',summary:quiz([
        q('Was bestimmt die Auswahl eines Modells?',['Seine Bekanntheit','Die Forschungsfrage','Sein Alter','Die Zahl seiner Publikationen'],1,'Die Zielgröße bestimmt, welche Eigenschaften das Modell abbilden muss.'),
        q('Was beweist das Überleben im Ruhezustand?',['Fortpflanzung','Dauerhafte Aktivität','Anpassung aller Arten','Persistenz unter den geprüften Bedingungen'],3,'Überleben ist nicht dasselbe wie Reproduktion.'),
        q('Wann darf ein Ergebnis übertragen werden?',['Wenn die Übertragbarkeit begründet und geprüft ist','Wenn die Studie viele Diagramme enthält','Wenn das Modell besonders klein ist','Wenn die Hypothese plausibel klingt'],0,'Ein Gültigkeitsbereich muss belegt werden.')
      ])}
    ]},
    {id:'UNIT:RM:ALTERNATIVES',title:'Alternativen und das 3R-Prinzip',entryQuestion:'Kann dieselbe Frage ohne einen Tierversuch beantwortet werden?',takeaway:'Replace, Reduce und Refine sind eigenständige Prinzipien; Alternativen brauchen eine passende Validierung.',gate:{type:'quiz_all_correct',unlocksUnitId:'UNIT:RM:DESIGN'},sections:[
      {id:'OBS:RM:ALTERNATIVES',kind:'observation',title:'Beobachten statt eingreifen',summary:'Archivdaten, nichtinvasive Beobachtungen, Zellkulturen, Organoide, Organ-on-Chip und Simulationen beantworten unterschiedliche Fragen.'},
      {id:'EXPL:RM:3R',kind:'explanation',title:'Replace, Reduce, Refine',summary:'Replace: geeignete Alternativen nutzen. Reduce: die benötigte Tierzahl bei aussagefähigem Design minimieren. Refine: Belastungen minimieren und Wohlergehen verbessern. Art. 4 der Richtlinie 2010/63/EU beschreibt diese Grundsätze; ein Lernmodul ersetzt keine rechtliche Genehmigung.'},
      {id:'EXERCISE:RM:ALTERNATIVES',kind:'exercise',title:'Methode auswählen',summary:'Eine Frage betrifft die Stabilität eines mathematischen Populationsmodells. Welche Methode würdest du zuerst prüfen?',solution:'Eine Computersimulation mit dokumentierten Annahmen und Sensitivitätsanalyse. Ihre Ergebnisse gelten zunächst für das Modell, nicht automatisch für reale Populationen.'},
      {id:'QUIZ:RM:ALTERNATIVES',kind:'quiz',title:'3R anwenden',summary:quiz([
        q('Was bedeutet Replace?',['Eine geeignete Ersatzmethode verwenden','Eine größere Stichprobe wählen','Alle Messungen wiederholen','Eine andere Hypothese formulieren'],0,'Replace verlangt geeignete Alternativen.'),
        q('Was gehört zu Refine?',['Mehr Publikationen','Mehr Versuchstiere','Belastungen vermindern','Messwerte verbergen'],2,'Refine betrifft die Verminderung von Belastung.'),
        q('Wann ist ein Organoid als Ersatz geeignet?',['Immer bei jeder biologischen Frage','Wenn es alle Organfunktionen ersetzt','Wenn es besonders schnell wächst','Wenn seine Eignung für die Zielgröße geprüft ist'],3,'Die Eignung hängt von der konkreten Frage ab.')
      ])}
    ]},
    {id:'UNIT:RM:DESIGN',title:'Kontrollen und unabhängige Versuchseinheiten',entryQuestion:'Sind hundert Beobachtungen derselben Probe hundert unabhängige Experimente?',takeaway:'Unabhängige Versuchseinheiten, Kontrollen und vorab festgelegte Auswertung verhindern Scheingenauigkeit.',gate:{type:'quiz_all_correct',unlocksUnitId:'UNIT:RM:REPORT'},sections:[
      {id:'OBS:RM:DESIGN',kind:'observation',title:'Virtuelle Ameisenkolonien',summary:'In NOXIA können zwei virtuelle Kolonien mit gleichem Startzustand und unterschiedlicher Signalregel verglichen werden. Mehrere verschiedene Zufallsstarts prüfen die Empfindlichkeit gegenüber dem Startzustand.'},
      {id:'EXPL:RM:DESIGN',kind:'explanation',title:'Planen vor dem Ergebnis',summary:'Definiere Hypothese, Zielgröße, Kontrolle, Versuchseinheit und Stichprobenbegründung. Randomisierung und Verblindung können Verzerrungen vermindern. Bei gepaarten Simulationen ist ein Seed-Paar die Wiederholung, nicht jede einzelne virtuelle Ameise.'},
      {id:'EXERCISE:RM:DESIGN',kind:'exercise',title:'Was ist die Stichprobe?',summary:'Vier Seed-Paare enthalten je zwei virtuelle Kolonien mit je 100 Ameisen. Wie viele gepaarte Wiederholungen liegen vor?',solution:'Vier gepaarte Wiederholungen. Die Ameisen innerhalb einer Kolonie sind keine unabhängigen Wiederholungen der Koloniebehandlung.'},
      {id:'QUIZ:RM:DESIGN',kind:'quiz',title:'Versuchsplanung prüfen',summary:quiz([
        q('Wozu dient eine Kontrollgruppe?',['Zur Erhöhung der Ergebniszahl','Zum Ersatz aller Messungen','Als Vergleich unter definierten Bedingungen','Als Garantie für einen positiven Effekt'],2,'Kontrollen ermöglichen einen begründeten Vergleich.'),
        q('Vier Seed-Paare ergeben wie viele gepaarte Wiederholungen?',['Vier','Acht','Hundert','Achthundert'],0,'Ein Paar bildet eine Wiederholung.'),
        q('Wann sollte die primäre Zielgröße feststehen?',['Erst nach der Publikation','Vor der Auswertung','Nach Wahl des besten Ergebnisses','Nur bei positiven Befunden'],1,'Vorabfestlegung vermindert selektive Auswertung.')
      ])}
    ]},
    {id:'UNIT:RM:REPORT',title:'Auch ein Nullbefund ist ein Ergebnis',entryQuestion:'Was lernen wir, wenn ein Experiment keinen erwarteten Effekt zeigt?',takeaway:'Rohdaten, Modellversion, Unsicherheit und Grenzen gehören zum Ergebnis; Replikation stärkt seine Belastbarkeit.',sections:[
      {id:'OBS:RM:REPORT',kind:'observation',title:'Synthetische Messwerte',summary:'Vier virtuelle Versuchspaare liefern die Differenzen +2, −2, +1, −1 Einheiten. Die Effekte streuen, obwohl ihre mittlere Differenz null ist.'},
      {id:'EXPL:RM:REPORT',kind:'explanation',title:'Berichten und replizieren',summary:'Dokumentiere Frage, Modellversion, Eingaben, Seeds, Rohwerte, Auswertung und Einschränkungen. Ein Nullbefund beweist nicht automatisch Gleichwertigkeit. ARRIVE unterstützt transparente Berichterstattung über Tierstudien, garantiert aber weder Qualität noch Genehmigung. Simulationsevidenz ist keine empirische Bestätigung.'},
      {id:'EXERCISE:RM:REPORT',kind:'exercise',title:'Mittelwert und Aussagegrenze',summary:'Berechne den Mittelwert der vier synthetischen Differenzen +2, −2, +1, −1. Was folgt daraus?',solution:'Die Summe ist null, der Mittelwert ebenfalls null. Die Einzelwerte streuen. Aus vier Paaren allein folgt weder Gleichwertigkeit noch ein allgemeiner biologischer Befund.'},
      {id:'QUIZ:RM:REPORT',kind:'quiz',title:'Wissenschaftlich berichten',summary:quiz([
        q('Was ist für Reproduzierbarkeit wichtig?',['Nur ein schöner Mittelwert','Nur die positive Messung','Nur der Name des Labors','Version, Eingaben, Seeds und Rohwerte'],3,'Die Eingaben und Auswertung müssen nachvollziehbar sein.'),
        q('Was bedeutet ein Mittelwert von null?',['Alle Einzelwerte sind null','Die mittlere Differenz ist null','Die Modelle sind bewiesen gleichwertig','Das Experiment war sinnlos'],1,'Streuung und Aussagegrenzen bleiben relevant.'),
        q('Welche Evidenz liefert ein NOXIA-Experiment?',['Simulationsevidenz','Direkte Messung realer Tiere','Eine amtliche Genehmigung','Automatisch eine neue biologische Theorie'],0,'Virtuelle Ergebnisse beschreiben das Modell.')
      ])}
    ]}
  ]
};
