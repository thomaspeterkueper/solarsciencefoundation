import type { LearningPath } from '../learningPaths';
import { q, quiz } from './quizAuthoring';

// Erstfassung und letzte Überarbeitung: 2026-12-22, v0.1.0.
// SSF #136: didaktischer Prototyp; KG-Dossier Hamm, Q2–Q6.
// Keine Reproduktion historischer Fotos oder menschlicher Überreste.
export const hammReconstructionLearningPath: LearningPath = {
  id: 'PATH:SSF:HIS-HAMM-REKONSTRUKTION-0001',
  title: 'Was verrät uns ein altes Foto – und was nicht?',
  subtitle: 'Quellenkritik, geometrische Modelle und verantwortungsvolle Rekonstruktion am Beispiel Hamm.',
  status: 'prototype',
  sourceModuleId: 'HIS-L1-000002',
  kxfModuleId: 'HIS-L1-000002',
  domainsNeeded: ['KD:MATH:N1'],
  suppliedBy: {
    knowledgeGraph: [
      'HIS-L1-000002',
      'DOC:L1:hamm-mumienaktie-1886',
      'DOC:L1:hamm-mumie-foto-1930er',
      'OBJ:L1:hamm-mumie-replik',
      'EVT:L1:hamm-mumie-kriegsverlust',
      'EVT:L1:hamm-mumienverein-ausstellung-2026',
      'Dossier: https://github.com/thomaspeterkueper/kueper-knowledge-graph/blob/main/research/hamm-mumienverein/README.md',
    ],
    kueperCom: [],
    overtimeArchive: [],
    ssf: ['Lernentwurf learning/hamm-foto-rekonstruktion.md; eigene synthetische Quader, Aufgaben und Kurztests'],
  },
  unlocks: [],
  units: [
    {
      id: 'UNIT:HIS-HAMM-SOURCES',
      title: 'Was ist erhalten?',
      entryQuestion: 'Kann ein verlorener Gegenstand noch untersucht werden?',
      takeaway: 'Eine Quelle belegt bestimmte Eigenschaften, aber nicht automatisch jede Erklärung dafür.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:HIS-HAMM-PROJECTION' },
      sections: [
        { id: 'OBS:HIS-HAMM-SHARE', kind: 'observation', title: 'Ein erhaltenes Dokument', evidence: 'quelle',
          summary: 'Auf der im Ausstellungskatalog dokumentierten Aktie vom 26. Juni 1886 steht ein Nennwert von 20 Mark (KG-Dossier Q3, S. 44). Das ist eine Aussage über das Dokument, nicht über die antike Herkunft der Verstorbenen.' },
        { id: 'EXPL:HIS-HAMM-SOURCES', kind: 'explanation', title: 'Drei Arten von Aussagen', evidence: 'forschung',
          summary: 'Der Hammer Mumienverein erwarb im 19. Jahrhundert ein ägyptisches Bestattungsensemble. Die Mumie und der Sarg gingen im Krieg verloren; Dokumente und historische Aufnahmen, auch von der Kartonage, erlauben begrenzte Untersuchungen; der Verbleib einzelner weiterer Bestandteile ist offen. Name und genauer Grabort sind nicht gesichert. Beobachtung bezeichnet den belegten Befund, Hypothese eine prüfbare Vermutung, Rekonstruktion ein Modell auf Grundlage von Befunden und Annahmen (KG-Dossier Q2–Q6).' },
        { id: 'TASK:HIS-HAMM-CLASSIFY', kind: 'exercise', title: 'Drei Aussagen einordnen', evidence: 'rekonstruktion',
          summary: 'Ordne zu: (1) Auf der Aktie steht 20 Mark. (2) Die genaue antike Grabstätte ist eine bestimmte, aber nicht belegte Stätte. (3) Eine digitale Nachbildung zeigt eine mögliche Form.',
          solution: '1: dokumentierter Quellenbefund. 2: ungesicherte Hypothese, nicht als Tatsache übernehmen. 3: Rekonstruktion mit Annahmen.' },
        { id: 'QUIZ:HIS-HAMM-SOURCES', kind: 'quiz', title: 'Kurztest: Was sagt eine Quelle?', evidence: 'rekonstruktion', summary: quiz([
          q('Welcher Befund folgt aus der Aktie?', ['Der genaue Grabort', 'Der Nennwert des Dokuments', 'Der Name der Verstorbenen', 'Die vollständige Transportstrecke'], 1, 'Nur der Nennwert ist unmittelbar am Dokument belegt.'),
          q('Was ist eine Rekonstruktion?', ['Eine neue Originalquelle', 'Ein Beweis ohne Annahmen', 'Eine mögliche Modellierung aus Befunden und Annahmen', 'Ein vollständiger Ersatz des Originals'], 2, 'Eine Rekonstruktion bleibt ein Modell.'),
          q('Ein verschwundenes Haus ist auf einer Skizze zu sehen. Was ist zunächst sicher?', ['Nur die auf der Skizze erkennbaren Merkmale', 'Die Wandstärke', 'Die frühere Nutzung jedes Raums', 'Alle Gebäudemaße'], 0, 'Weitere Eigenschaften brauchen zusätzliche Belege.'),
        ]) },
      ],
    },
    {
      id: 'UNIT:HIS-HAMM-PROJECTION',
      title: 'Gleiche Ansicht, verschiedene Körper',
      entryQuestion: 'Kann eine Frontaufnahme immer die Tiefe eines Körpers verraten?',
      takeaway: 'Eine Projektion verliert Informationen; eine zweite Ansicht schränkt Möglichkeiten ein, ohne jede Form eindeutig festzulegen.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:HIS-HAMM-CONFLICT' },
      sections: [
        { id: 'OBS:HIS-HAMM-CUBOIDS', kind: 'observation', title: 'Drei künstliche Körper', evidence: 'rekonstruktion',
          summary: 'A: 4 × 3 × 1 cm. B: 4 × 3 × 3 cm. C: 4 × 3 × 5 cm (Breite × Höhe × Tiefe). Die orthografische Frontansicht zeigt für alle dieselbe Fläche von 4 × 3 cm. Dies sind synthetische Quader, keine Maße historischer Überreste.' },
        { id: 'EXPL:HIS-HAMM-PROJECTION', kind: 'explanation', title: 'Information geht verloren',
          summary: 'Bei orthografischer Projektion wird entlang paralleler Sichtlinien abgebildet. Die Tiefe fehlt in der Frontansicht. Volumen = Breite × Höhe × Tiefe; A hat 12 cm³, B 36 cm³, C 60 cm³. Bei perspektivischen Fotos können außerdem Maßstab und Entfernung unbekannt sein.' },
        { id: 'TASK:HIS-HAMM-VIEWS', kind: 'exercise', title: 'Front- und Seitenansicht zeichnen', evidence: 'rekonstruktion',
          summary: 'Zeichne die drei 4 × 3 cm großen Frontflächen auf Karopapier. Zeichne daneben jede Ansicht von rechts. Welche der drei Varianten passt, wenn zusätzlich eine Seitenansicht von 3 × 3 cm vorliegt?',
          solution: 'Seiten A: 1 × 3 cm, B: 3 × 3 cm, C: 5 × 3 cm. Unter den drei vorgegebenen Quadern passt nur B. Andere, nicht untersuchte Formen sind nicht ausgeschlossen.' },
        { id: 'QUIZ:HIS-HAMM-PROJECTION', kind: 'quiz', title: 'Kurztest: Projektion und Volumen', summary: quiz([
          q('Welches Volumen hat Quader C?', ['60 cm³', '12 cm³', '36 cm³', '20 cm³'], 0, '4 × 3 × 5 = 60 cm³.'),
          q('Warum ist die Frontansicht für A, B und C gleich?', ['Alle Volumina sind gleich', 'Die Körper haben keine Tiefe', 'Der Maßstab wurde geändert', 'Die orthografische Projektion blendet die Tiefe aus'], 3, 'Die sichtbare Breite und Höhe stimmen überein.'),
          q('Zwei Ansichten passen zu Quader B. Was ist erlaubt?', ['Jede beliebige komplexe Form ist ausgeschlossen', 'B passt in diesem Modell, andere Formen bleiben möglich', 'Das Original ist eindeutig bekannt', 'Die Ansichten beweisen das Alter'], 1, 'Weitere Formen könnten dieselben Projektionen erzeugen.'),
        ]) },
      ],
    },
    {
      id: 'UNIT:HIS-HAMM-CONFLICT',
      title: 'Wenn Quellen widersprechen',
      entryQuestion: 'Sind zwei Zeitungsberichte immer zwei unabhängige Befunde?',
      takeaway: 'Ein Widerspruch bleibt sichtbar, bis bessere Quellen ihn auflösen; Wiederholung ersetzt keine unabhängige Evidenz.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:HIS-HAMM-TRANSFER' },
      sections: [
        { id: 'OBS:HIS-HAMM-REPORTS', kind: 'observation', title: 'Zwei Berichte, ein offener Konflikt', evidence: 'quelle',
          summary: 'Im KG-Dossier Q6 wird eine Namensbestimmung berichtet, während Q5 (WELT) die Lesung für nicht möglich hält. Beide Berichte beziehen sich auf dieselbe Ausstellung. Das ist ein Konflikt der Berichte, keine gesicherte Lesung. Ein Name wird hier nicht zugewiesen.' },
        { id: 'EXPL:HIS-HAMM-INDEPENDENCE', kind: 'explanation', title: 'Unabhängigkeit und Nachprüfbarkeit', evidence: 'forschung',
          summary: 'Wenn zwei Medien dieselbe Museumsinformation übernehmen, sind das nicht ohne Weiteres zwei unabhängige Befunde. Eine überprüfbare Transkription, das Original und alternative fachliche Lesungen wären entscheidende zusätzliche Informationen.' },
        { id: 'TASK:HIS-HAMM-LOG', kind: 'exercise', title: 'Ein Quellenprotokoll', evidence: 'rekonstruktion',
          summary: 'Notiere für beide Aussagen: Quelle, Datum, gemeinsamer Ausgangspunkt, belegtes Material, behauptete Deutung und offene Prüfung. Nutze Q5 und Q6 im verlinkten Dossier.',
          solution: 'Zwei getrennte Einträge, gemeinsamer Ausstellungskontext, gegensätzliche Aussagen zur Lesbarkeit; keine künstliche Mehrheitsentscheidung. Originalaufnahme oder Inventar und Transkription als offene Prüfschritte.' },
        { id: 'QUIZ:HIS-HAMM-CONFLICT', kind: 'quiz', title: 'Kurztest: Konflikte prüfen', evidence: 'rekonstruktion', summary: quiz([
          q('Zwei Artikel zitieren dasselbe Museum. Was folgt?', ['Zwei unabhängige Befunde', 'Die Aussage ist sicher falsch', 'Die Unabhängigkeit muss geprüft werden', 'Eine Lesung ist automatisch bewiesen'], 2, 'Zwei Veröffentlichungen können eine gemeinsame Quelle haben.'),
          q('Welche neue Quelle hilft bei einem Lesekonflikt am meisten?', ['Eine überprüfbare Transkription mit zugänglicher Originalgrundlage', 'Ein dritter Artikel ohne Belege', 'Eine farbige Illustration', 'Ein beliebiges Votum'], 0, 'Die Transkription kann fachlich nachgeprüft werden.'),
          q('Wie erfasst du zwei widersprüchliche Datierungen einer Ruine?', ['Nur den neueren Bericht', 'Nur den älteren Bericht', 'Den arithmetischen Mittelwert', 'Beide Angaben mit Belegen und offenem Prüfstatus'], 3, 'Die Unsicherheit muss bis zur Klärung sichtbar bleiben.'),
        ]) },
      ],
    },
    {
      id: 'UNIT:HIS-HAMM-TRANSFER',
      title: 'Rekonstruktionen verantwortlich publizieren',
      entryQuestion: 'Wie zeigen wir etwas Verlorenes, ohne eine erfundene Gewissheit zu erzeugen?',
      takeaway: 'Ein nachvollziehbares Modell zeigt Belege, Annahmen, Alternativen und Grenzen; menschliche Würde und Rechte bleiben gewahrt.',
      sections: [
        { id: 'OBS:HIS-HAMM-REPLICA', kind: 'observation', title: 'Original und moderne Nachbildung', evidence: 'forschung',
          summary: 'Der moderne Nachbau im Hammer Ausstellungskontext ist von den erhaltenen historischen Quellen und dem verlorenen Original zu unterscheiden. Er zeigt eine mögliche Rekonstruktion. Das Dossier führt die Replik deshalb als eigenes Objekt, nicht als Original.' },
        { id: 'EXPL:HIS-HAMM-ETHICS', kind: 'explanation', title: 'Würde, Herkunft, Rechte und Modellgrenzen', evidence: 'rekonstruktion',
          summary: 'Menschliche Überreste sind keine beliebigen Anschauungsobjekte. Dieser Lernpfad verwendet nur geometrische Ersatzmodelle. Vor einer Publikation historischer Aufnahmen sind Rechte, Herkunft, zulässige Nutzung und ethisch angemessene Präsentation zu klären. Unsichere Identität oder Herkunft bleiben offen.' },
        { id: 'TASK:HIS-HAMM-BUILDING', kind: 'exercise', title: 'Transfer: Ein verlorenes Gebäude', evidence: 'rekonstruktion',
          summary: 'Erfinde zwei einfache Skizzen eines Gebäudes (Front und Seite). Erstelle ein Mini-Dossier mit sichtbaren Maßen, unbekannten Teilen, zwei möglichen Varianten, Annahmen, einer benötigten zusätzlichen Quelle und einem klaren Modellhinweis.',
          solution: 'Beispiel: Frontbreite 4 m belegt, Rückseite und Raumaufteilung unbekannt; zwei Grundrissvarianten; gesucht wird der Originalgrundriss. Zeichnungen sind eigene Modelle, keine historische Wiedergabe.' },
        { id: 'QUIZ:HIS-HAMM-TRANSFER', kind: 'quiz', title: 'Kurztest: Verantwortung und Transfer', evidence: 'rekonstruktion', summary: quiz([
          q('Ein Modell sieht realistisch aus. Was beweist das?', ['Die korrekte Identität', 'Seine visuelle Plausibilität, nicht die historische Richtigkeit', 'Den genauen Fundort', 'Die vollständige Übereinstimmung'], 1, 'Realismus ersetzt keinen belegten Befund.'),
          q('Wann darf eine historische Aufnahme veröffentlicht werden?', ['Immer, wenn sie online ist', 'Immer, wenn sie alt aussieht', 'Wenn Quellenbezug und Nutzungsrechte geklärt und die Darstellung ethisch angemessen sind', 'Sobald ein Nachbau existiert'], 2, 'Zugänglichkeit allein ist keine Nutzungsfreigabe.'),
          q('Welche Beschriftung ist für ein eigenes Gebäudemodell aussagekräftig?', ['Mögliches Modell, Maße teilweise belegt, Grundriss hypothetisch', 'Original exakt wiederhergestellt', 'Historisch bewiesenes Gebäude', 'Alle Unsicherheiten geklärt'], 0, 'Die Beschriftung trennt gesicherte und angenommene Anteile.'),
        ]) },
      ],
    },
  ],
};
