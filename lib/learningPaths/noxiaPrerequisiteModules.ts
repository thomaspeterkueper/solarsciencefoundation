import type { LearningPath, LearningPathSection, LearningPathUnit } from '../learningPaths';
import { quiz, type QuizQuestion } from './quizAuthoring';

/**
 * Lernmodule für NOXIA-Lernvoraussetzungen (Request EXT-NOXIA-SSF-20261029-learning-prerequisites).
 *
 * Jedes Modul liefert genau die NOXIA-Freischaltung, die NOXIA serverseitig verlangt
 * (Präfix und Schreibweise unverändert), und enthält Kurztests nach docs/SSF-QUIZ-RICHTLINIEN.md:
 * je Test drei Fragen (Anwendung, Verständnis, Transfer) mit vier Antworten und Erklärung.
 *
 * Identitäten: `sourceModuleId` ist die Legacy-ID, `kxfModuleId` die KXF-ID. Wo das KG noch
 * keine Kennung vergeben hat (NOX-SMELTING, NOX-ROBOT-FABRICATION, NOX-PRECISION-INSTRUMENTATION),
 * folgt die Benennung dem Muster der bestehenden NOXIA-Fundamentmodule und wird beim KG
 * zur Bestätigung gemeldet.
 */

function section(
  id: string,
  kind: LearningPathSection['kind'],
  title: string,
  summary: string,
  depthPoints: number,
  extra: Partial<LearningPathSection> = {},
): LearningPathSection {
  return { id, kind, title, summary, depthPoints, ...extra };
}

type UnitSpec = {
  id: string;
  title: string;
  entryQuestion: string;
  takeaway: string;
  nextUnitId?: string;
  observation: [string, string];
  explanations: Array<[string, string, string]>;
  exercise: [string, string, string];
  experiment?: { id: string; title: string; summary: string };
  quiz: [QuizQuestion, QuizQuestion, QuizQuestion];
};

function unit(spec: UnitSpec): LearningPathUnit {
  const slug = spec.id.replace(/^UNIT:/, '');
  const sections: LearningPathSection[] = [
    section(`OBS:${slug}`, 'observation', spec.observation[0], spec.observation[1], 5),
    ...spec.explanations.map(([id, title, summary]) => section(`EXPL:${slug}-${id}`, 'explanation', title, summary, 8)),
    ...(spec.experiment ? [section(`EXPERIMENT:${slug}`, 'experiment', spec.experiment.title, spec.experiment.summary, 12, { interactive: true, interactiveId: spec.experiment.id })] : []),
    section(`EXERCISE:${slug}`, 'exercise', spec.exercise[0], spec.exercise[1], 10, { solution: spec.exercise[2] }),
    section(`QUIZ:${slug}`, 'quiz', 'Kurztest', quiz(spec.quiz), 10),
  ];
  return {
    id: spec.id,
    title: spec.title,
    entryQuestion: spec.entryQuestion,
    takeaway: spec.takeaway,
    ...(spec.nextUnitId ? { gate: { type: 'quiz_all_correct' as const, unlocksUnitId: spec.nextUnitId } } : {}),
    sections,
  };
}

/* ------------------------------------------------------------------ */
/* B · Schmelze                                                        */
/* ------------------------------------------------------------------ */

export const noxiaSmeltingLearningPath: LearningPath = {
  id: 'PATH:SSF:NOX-SMELTING-0001',
  title: 'Wie wird aus Erz ein nutzbares Metall?',
  subtitle: 'Reduktion, Schmelzen, Schlacke, Energiebedarf, Reinheit, Legieren und Gießen als zusammenhängende Prozesskette.',
  status: 'prototype',
  sourceModuleId: 'SSF-NOX-SMELTING-0001',
  kxfModuleId: 'LRN:SSF:NOX-SMELTING',
  domainsNeeded: ['KD:ENG:N1', 'KD:MTL:N1', 'KD:PHYS-THERM:N1'],
  suppliedBy: {
    knowledgeGraph: ['Kanonische Modulidentität LRN:SSF:NOX-SMELTING (Vorschlag, KG-Bestätigung offen)', 'Fachliche Voraussetzung: LRN:SSF:NOX-RESOURCE-EXTRACTION'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: ['Problemorientierte Lernsequenz Reduktion → Schmelze → Legierung', 'Rechenaufgaben zu Massen- und Energiebilanz', 'Kurztests mit Erklärung'],
  },
  unlocks: ['UNL:NOX:smelting'],
  units: [
    unit({
      id: 'UNIT:NOX-SMELTING-1',
      title: 'Im Erz steckt Metall nur gebunden',
      entryQuestion: 'Warum lässt sich aus einem rostroten Stein nicht einfach durch Erhitzen ein Eisenbarren schmelzen?',
      takeaway: 'Im Erz ist das Metall chemisch an Sauerstoff gebunden; erst eine Reduktion macht daraus Metall, das Schmelzen kommt danach.',
      nextUnitId: 'UNIT:NOX-SMELTING-2',
      observation: ['Rost und Erz sind verwandt', 'Rost auf einem Nagel und rotes Eisenerz bestehen im Kern aus demselben Stoffgrundtyp: Eisenoxid. Erhitzt du einen Rostfleck, entsteht kein glänzendes Eisen – das Metall bleibt an Sauerstoff gebunden. Zum Metall führt nur der umgekehrte Weg: der Sauerstoff muss weg.'],
      explanations: [
        ['REDUKTION', 'Reduktion: dem Oxid den Sauerstoff wegnehmen', 'Ein Reduktionsmittel nimmt dem Metalloxid den Sauerstoff ab. Mit Kohlenstoffmonoxid gilt Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂, mit Wasserstoff entsteht stattdessen Wasserdampf. Welches Reduktionsmittel einer Basis zur Verfügung steht, entscheidet die Prozesskette: Auf dem Mond gibt es kaum Kohlenstoff, aber Wassereis, das sich elektrolytisch in Wasserstoff und Sauerstoff zerlegen lässt – hier greift das Modul zur Wasseraufbereitung ein.'],
        ['AUSBEUTE', 'Wie viel Metall steckt im Erz?', 'Fe₂O₃ besteht zu rund 70 % seiner Masse aus Eisen (2 · 55,85 u von 159,7 u). Der Rest ist Sauerstoff. Enthält ein Erz nur einen Teil Eisenoxid, sinkt der theoretisch mögliche Eisenanteil entsprechend – und praktisch geht ein Teil in die Schlacke verloren.'],
      ],
      exercise: [
        'Erzbilanz',
        '1 t Erz enthält 40 % Eisenoxid Fe₂O₃. Wie viel Eisen steckt höchstens darin? Und wie viel Sauerstoff muss das Reduktionsmittel entfernen?',
        '400 kg Fe₂O₃ · 0,70 ≈ 280 kg Eisen. Die übrigen rund 120 kg Fe₂O₃-Masse sind Sauerstoff, den das Reduktionsmittel aufnehmen muss. Die restlichen 600 kg des Erzes sind Begleitgestein.',
      ],
      quiz: [
        {
          q: 'Ein Erz besteht zu 50 % aus Eisenoxid Fe₂O₃, das zu rund 70 % seiner Masse aus Eisen besteht. Wie viel Eisen steckt höchstens in 100 kg Erz?',
          a: ['50 kg', '70 kg', '35 kg', '100 kg'],
          correct: 2,
          why: '50 kg Fe₂O₃ · 0,70 = 35 kg Eisen. Der Rest ist Sauerstoff und Begleitgestein. Das ist eine Obergrenze: In der Praxis geht ein Teil des Eisens in die Schlacke.',
        },
        {
          q: 'Warum reicht bloßes Erhitzen von Eisenoxid nicht, um Eisenmetall zu erhalten?',
          a: ['Weil Eisenoxid auch bei hoher Temperatur nicht schmilzt', 'Weil der Sauerstoff im Oxid chemisch gebunden bleibt', 'Weil das Eisen vor dem Schmelzen als Gas entweicht', 'Weil das Begleitgestein die Wärme vom Oxid abschirmt'],
          correct: 1,
          why: 'Schmelzen ändert nur den Aggregatzustand. Um aus dem Oxid Metall zu machen, muss ein Reduktionsmittel den Sauerstoff aufnehmen – das ist die Reduktion.',
        },
        {
          q: 'Auf einer Mondbasis gibt es kaum Kohlenstoff, aber Wassereis aus Polarkratern. Welches Reduktionsmittel liegt nahe?',
          a: ['Wasserstoff aus der Wasser-Elektrolyse', 'Sauerstoff aus der Wasser-Elektrolyse', 'Stickstoff aus der Mondatmosphäre', 'Siliziumdioxid aus dem Regolith'],
          correct: 0,
          why: 'Wasserstoff nimmt den Sauerstoff als Wasserdampf auf, der kondensiert und wieder elektrolysiert werden kann. Sauerstoff würde oxidieren statt reduzieren, der Mond hat keine nutzbare Atmosphäre, und Siliziumdioxid ist selbst ein Oxid.',
        },
      ],
    }),
    unit({
      id: 'UNIT:NOX-SMELTING-2',
      title: 'Schmelze, Schlacke und Energie',
      entryQuestion: 'Wenn das Metall flüssig ist – warum ist der Barren noch nicht fertig?',
      takeaway: 'Metall entsteht im Ofen als Gesamtsystem: Energie, Schlacke, Reinheit, Legierung und Erstarrung bestimmen Menge und Qualität.',
      observation: ['Zwei Flüssigkeiten im Tiegel', 'Im Ofen trennen sich zwei flüssige Schichten: unten das schwere Metall, oben eine dünnere Schicht Schlacke aus dem verflüssigten Begleitgestein. Wie Öl auf Wasser schwimmt die leichtere Schlacke oben.'],
      explanations: [
        ['SCHLACKE', 'Schlacke bindet Verunreinigungen', 'Begleitgestein besteht oft aus Silikaten. Mit passenden Zuschlägen wird es zu einer flüssigen Schlacke mit deutlich geringerer Dichte (etwa 2,5 bis 3 g/cm³ gegenüber rund 7 g/cm³ bei Eisen). Sie sammelt Verunreinigungen und lässt sich vom Metall abziehen. Ihre Menge und ihr Wärmeinhalt gehören zur Energiebilanz.'],
        ['ENERGIE', 'Schmelzen kostet Energie', 'Eisen schmilzt bei etwa 1538 °C. Aufheizen und Schmelzen eines Kilogramms braucht größenordnungsmäßig 1 MJ, dazu kommen Wärmeverluste, die Schlacke und ggf. die Reduktion. Je höher der Verlustanteil, desto weniger Metall schafft ein Ofen mit gegebener Leistung.'],
        ['LEGIEREN', 'Legieren und Gießen', 'Kleine Zusätze verändern Eigenschaften: Stahl ist Eisen mit wenigen Prozent Kohlenstoff oder weniger. Beim Gießen schrumpft das Metall beim Erstarren; die Form muss das berücksichtigen, sonst entstehen Hohlräume (Lunker). Die nötige Reinheit hängt vom Verwendungszweck ab – für einfache Halterungen genügt weniger als für tragende Präzisionsteile.'],
      ],
      experiment: { id: 'EXP:NOX:SMELTING-FURNACE', title: 'Was schafft ein Schmelzofen?', summary: 'Verändere Ofenleistung, Wärmeverluste, Erzqualität und Schlacke und beobachte, wie lange ein Auftrag dauert.' },
      exercise: [
        'Ofenleistung abschätzen',
        'Ein Ofen mit 5 kW elektrischer Leistung verliert die Hälfte der Energie als Wärme an die Umgebung. Aufheizen und Schmelzen brauchen rund 1,2 MJ je kg. Wie viel Metall schafft er in einer Stunde?',
        '5 kW · 3600 s = 18 MJ; die Hälfte (9 MJ) kommt am Metall an. 9 MJ / 1,2 MJ je kg ≈ 7,5 kg pro Stunde. Halbiert man die Verluste, steigt die Menge auf rund 11 kg – Isolierung lohnt sich.',
      ],
      quiz: [
        {
          q: 'Ein Ofen liefert nutzbar 9 MJ pro Stunde ans Metall. Aufheizen und Schmelzen brauchen rund 1,2 MJ je kg. Wie viel Metall schafft er etwa pro Stunde?',
          a: ['10,8 kg', '7,5 kg', '1,2 kg', '75 kg'],
          correct: 1,
          why: '9 MJ geteilt durch 1,2 MJ je kg ergibt 7,5 kg. Wer multipliziert statt dividiert, erhält 10,8 – die Einheit MJ je kg zeigt, dass geteilt werden muss.',
        },
        {
          q: 'Warum schwimmt die Schlacke im Ofen oben auf dem flüssigen Metall?',
          a: ['Weil sie heißer ist als das Metall', 'Weil Gasblasen sie nach oben tragen', 'Weil sie zuerst erstarrt und dann aufsteigt', 'Weil sie eine geringere Dichte hat'],
          correct: 3,
          why: 'Schlacke ist deutlich leichter als flüssiges Eisen und mischt sich nicht damit. Deshalb sammelt sie sich oben und lässt sich abziehen.',
        },
        {
          q: 'Eine Basis hat knappen Strom und braucht zuerst einfache Halterungen. Höhere Reinheit kostet mehr Energie und liefert weniger Metall. Was ist sinnvoll?',
          a: ['Die höchste Reinheit anstreben, weil sie immer hält', 'Die Reinheit am Verwendungszweck ausrichten', 'Die Schlackentrennung weglassen, um Strom zu sparen', 'Die Halterungen aus legiertem Spezialstahl fertigen'],
          correct: 1,
          why: 'Reinheit ist ein Kompromiss zwischen Qualität, Energie und Ausbeute. Wo das Bauteil geringe Anforderungen hat, spart eine angepasste Reinheit knappe Ressourcen.',
        },
      ],
    }),
  ],
};

/* ------------------------------------------------------------------ */
/* C · Phobos-Werkstatt                                                */
/* ------------------------------------------------------------------ */

export const noxiaRobotFabricationLearningPath: LearningPath = {
  id: 'PATH:SSF:NOX-ROBOT-FABRICATION-0001',
  title: 'Wie baut man Werkzeuge für Roboter, die bei fast keiner Schwerkraft arbeiten?',
  subtitle: 'Modulare Werkzeuge, Schnittstellen, Reaktionskräfte beim Bohren, Staubdichtigkeit und Ersatzteilhaltung.',
  status: 'prototype',
  sourceModuleId: 'SSF-NOX-ROBOT-FABRICATION-0001',
  kxfModuleId: 'LRN:SSF:NOX-ROBOT-FABRICATION',
  domainsNeeded: ['KD:ENG:N1', 'KD:PHYS:N1', 'KD:MTL:N1'],
  suppliedBy: {
    knowledgeGraph: ['Kanonische Modulidentität LRN:SSF:NOX-ROBOT-FABRICATION (Vorschlag, KG-Bestätigung offen)'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: ['Problemorientierte Lernsequenz Modularität → Reaktionskraft', 'Rechenaufgaben zu Masse und Beschleunigung', 'Kurztests mit Erklärung'],
  },
  unlocks: ['UNL:NOX:ENG:ROBOT-FABRICATION'],
  units: [
    unit({
      id: 'UNIT:NOX-ROBOT-FAB-1',
      title: 'Ein Arm, viele Werkzeuge',
      entryQuestion: 'Warum bekommt ein Roboter nicht einfach für jede Aufgabe eine eigene Hand?',
      takeaway: 'Modulare Werkzeuge sparen Masse und Ersatzteile, brauchen aber eine definierte mechanische, elektrische und Datenschnittstelle.',
      nextUnitId: 'UNIT:NOX-ROBOT-FAB-2',
      observation: ['Der Akkuschrauber mit Bits', 'Ein Akkuschrauber hat einen Antrieb, aber viele Aufsätze: Bohrer, Schraubendreher, Fräser. Der teure Teil – Motor, Akku, Gehäuse – wird einmal gebaut, der Wechselteil ist klein, leicht und ersetzbar.'],
      explanations: [
        ['SCHNITTSTELLE', 'Drei Schnittstellen in einer', 'Ein Werkzeugwechsler muss drei Dinge leisten: mechanisch fest und spielfrei verriegeln, elektrisch Energie übertragen und per Daten dem Roboter melden, welches Werkzeug angekoppelt ist. Fehlt eine dieser drei, kann das Werkzeug zwar sitzen, aber nicht sicher gesteuert werden.'],
        ['MASSE', 'Masse ist im All Geld', 'Jedes Kilogramm kostet Transportenergie. Ein Arm mit Wechsler spart gegenüber mehreren fest montierten Armen die Antriebe der zusätzlichen Arme, braucht aber Wechsler und ein Magazin. Dazu kommt ein Ersatzteilrack: Verschleißteile werden vorab geplant, statt im Notfall improvisiert.'],
      ],
      exercise: [
        'Masse vergleichen',
        'Variante A: drei Arme, je 15 kg inkl. Antrieb, fest montierte Werkzeuge 8 kg, 12 kg und 10 kg. Variante B: ein Arm (15 kg), Wechsler 4 kg, dieselben drei Werkzeuge. Wie viel Masse spart B?',
        'A: 3 · 15 kg + 30 kg = 75 kg. B: 15 kg + 4 kg + 30 kg = 49 kg. Ersparnis: 26 kg. Preis dafür: nur ein Werkzeug gleichzeitig, und der Wechsler muss zuverlässig sein.',
      ],
      quiz: [
        {
          q: 'Ein Roboter kann entweder zwei fest montierte Arme (je 20 kg) mit Werkzeugen von 6 kg und 9 kg tragen oder einen Arm (20 kg) mit Wechsler (3 kg) und beiden Werkzeugen. Wie groß ist die Massenersparnis des Wechslers?',
          a: ['3 kg', '15 kg', '20 kg', '17 kg'],
          correct: 3,
          why: 'Fest montiert: 2 · 20 + 15 = 55 kg. Mit Wechsler: 20 + 3 + 15 = 38 kg. Die Differenz beträgt 17 kg – die Einsparung ist der eingesparte Arm abzüglich des Wechslers.',
        },
        {
          q: 'Wozu braucht ein Werkzeugwechsler neben der mechanischen Verriegelung eine Datenverbindung?',
          a: ['Damit der Roboter erkennt, welches Werkzeug angekoppelt ist, und es richtig ansteuert', 'Damit das Werkzeug schwerer wird', 'Damit kein Strom fließen muss', 'Damit die Schwerkraft ausgeglichen wird'],
          correct: 0,
          why: 'Ohne Rückmeldung wüsste der Roboter nicht, ob er gerade eine Schaufel oder einen Bohrer führt. Daten machen aus „sitzt fest“ ein „ist sicher steuerbar“.',
        },
        {
          q: 'Werkzeug und Roboterarm stammen von verschiedenen Herstellern und passen mechanisch zusammen, aber der Roboter erkennt das Werkzeug nicht. Was fehlt?',
          a: ['Mehr Masse am Werkzeug', 'Eine abgestimmte Daten- und Energieschnittstelle zusätzlich zur Mechanik', 'Eine dickere Staubschicht', 'Nichts – mechanisch passend reicht immer'],
          correct: 1,
          why: 'Eine Schnittstelle besteht aus Mechanik, Energie und Daten. Nur wenn alle drei vereinbart sind, ist das Werkzeug nutzbar.',
        },
      ],
    }),
    unit({
      id: 'UNIT:NOX-ROBOT-FAB-2',
      title: 'Bohren, wo nichts andrückt',
      entryQuestion: 'Warum kann ein Bohrer auf Phobos den Roboter vom Boden abdrücken?',
      takeaway: 'Wo kaum Gewichtskraft andrückt, wird die Reaktionskraft zur Hauptsache: Bohren braucht Verankerung oder Kraftkompensation.',
      observation: ['Gewicht hält den Bohrer unten', 'Auf der Erde drückt das Eigengewicht eines Geräts den Bohrer ins Material. Auf Phobos beträgt die Schwerebeschleunigung nur rund 0,006 m/s² – weniger als ein Tausendstel des Erdwerts. Ein 40-kg-Roboter wiegt dort gerade 0,23 N und hält praktisch nichts.'],
      explanations: [
        ['REAKTION', 'Kraft und Gegenkraft', 'Drückt der Bohrer mit einer Kraft F auf das Gestein, wirkt dieselbe Kraft entgegengesetzt auf den Roboter. Seine Beschleunigung ist a = F / m. Ohne Verankerung wird er weggedrückt, statt zu bohren. Lösungen: Anker oder Spreizen, die den Roboter am Boden fixieren, oder ein reaktionskompensierter Bohrer, dessen Gegenkraft über eine bewegte Gegenmasse aufgefangen wird.'],
        ['STAUB', 'Staub und Verschleiß', 'Regolith ist feinkörnig, scharfkantig und elektrostatisch aufgeladen. Er dringt in Gelenke ein und schleift Dichtungen ab. Dagegen helfen staubdichte Gehäuse, geschlossene Förderwege (etwa ein geschlossener Materialhopper) und planbarer Austausch von Verschleißteilen aus dem Ersatzteilrack.'],
      ],
      experiment: { id: 'EXP:NOX:ROBOT-DRILL', title: 'Bohren, wo nichts andrückt', summary: 'Wähle Himmelskörper, Masse, Bohrkraft und Verankerung und beobachte, ob der Roboter am Boden bleibt.' },
      exercise: [
        'Abdrücken berechnen',
        'Ein 40-kg-Roboter presst auf Phobos mit 300 N gegen das Gestein. Wie groß ist die Beschleunigung, mit der er ohne Verankerung wegfliegt? Vergleiche mit seiner Gewichtskraft von 0,23 N.',
        'a = F / m = 300 N / 40 kg = 7,5 m/s². Die Gewichtskraft von 0,23 N ist rund 1300-mal kleiner als die Bohrkraft und kann sie nicht ausgleichen – ohne Anker oder Kompensation scheitert das Bohren.',
      ],
      quiz: [
        {
          q: 'Ein 40-kg-Roboter drückt auf Phobos mit 300 N gegen das Gestein. Welche Beschleunigung erfährt er ohne Verankerung etwa in Gegenrichtung?',
          a: ['0,13 m/s²', '300 m/s²', '7,5 m/s²', '0,006 m/s²'],
          correct: 2,
          why: 'a = F / m = 300 N / 40 kg = 7,5 m/s². Die Schwerebeschleunigung von Phobos (rund 0,006 m/s²) spielt dafür praktisch keine Rolle – sie hält ihn nicht am Boden.',
        },
        {
          q: 'Was leistet ein reaktionskompensierter Bohrer?',
          a: ['Er fängt die Gegenkraft des Bohrens durch Verankerung oder eine bewegte Gegenmasse auf, damit der Roboter nicht abgedrückt wird', 'Er bohrt ohne jede Kraft', 'Er erhöht die Schwerkraft am Einsatzort', 'Er macht das Gestein weicher'],
          correct: 0,
          why: 'Kraft und Gegenkraft lassen sich nicht abschaffen, nur auffangen. Bei fast fehlender Gewichtskraft muss das Gerät die Gegenkraft selbst aufnehmen.',
        },
        {
          q: 'Welche Maßnahme verlängert die Lebensdauer von Gelenken im scharfkantigen Regolithstaub am meisten?',
          a: ['Mehr Schmierfett offen auftragen', 'Staubdichte Gehäuse und Dichtungen sowie planbarer Austausch von Verschleißteilen', 'Gelenke größer bauen und ungeschützt lassen', 'Nur nachts arbeiten, weil der Staub dann verschwindet'],
          correct: 1,
          why: 'Offenes Fett bindet Staub und wirkt wie Schleifpaste. Dichtungen halten Staub fern, und ein Ersatzteilrack macht den unvermeidlichen Verschleiß planbar.',
        },
      ],
    }),
  ],
};

/* ------------------------------------------------------------------ */
/* C · Präzisionsinstrumente                                           */
/* ------------------------------------------------------------------ */

export const noxiaPrecisionInstrumentationLearningPath: LearningPath = {
  id: 'PATH:SSF:NOX-PRECISION-INSTRUMENTATION-0001',
  title: 'Wie misst man genau, wo nichts so ist wie auf der Erde?',
  subtitle: 'Messprinzip, Kalibrierung und Messunsicherheit – dazu Bodenradar, Massemessung ohne Gewichtskraft und Bildinspektion.',
  status: 'prototype',
  sourceModuleId: 'SSF-NOX-PRECISION-INSTRUMENTATION-0001',
  kxfModuleId: 'LRN:SSF:NOX-PRECISION-INSTRUMENTATION',
  domainsNeeded: ['KD:ENG:N1', 'KD:PHYS:N1', 'KD:MATH:N1'],
  suppliedBy: {
    knowledgeGraph: ['Kanonische Modulidentität LRN:SSF:NOX-PRECISION-INSTRUMENTATION (Vorschlag, KG-Bestätigung offen)'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: ['Problemorientierte Lernsequenz Messen → Messunsicherheit → Instrumente', 'Rechenaufgaben zu Radarlaufzeit und Schwingungsmessung', 'Kurztests mit Erklärung'],
  },
  unlocks: ['UNL:NOX:ENG:PRECISION-INSTRUMENTATION'],
  units: [
    unit({
      id: 'UNIT:NOX-PRECISION-1',
      title: 'Messen heißt vergleichen',
      entryQuestion: 'Eine Waage zeigt 100,0 g an – warum kann der wahre Wert trotzdem 100,4 g sein?',
      takeaway: 'Jede Messung ist ein Vergleich mit einer Referenz und trägt eine Unsicherheit; Kalibrierung macht Abweichungen bekannt und kleiner.',
      nextUnitId: 'UNIT:NOX-PRECISION-2',
      observation: ['Zwei Küchenwaagen, zwei Zahlen', 'Legst du dasselbe Paket auf zwei Waagen, zeigen sie selten genau dasselbe. Nicht jede Zahl auf einem Display ist der wahre Wert – sie ist das Ergebnis eines Vergleichs mit einer Referenz, die nie perfekt ist.'],
      explanations: [
        ['FEHLER', 'Systematisch und zufällig', 'Ein Messwert weicht aus zwei Gründen vom wahren Wert ab. Ein systematischer Fehler verschiebt alle Werte in dieselbe Richtung (falscher Nullpunkt, falscher Faktor). Ein zufälliger Fehler streut die Einzelwerte um einen Mittelwert. Mehrfaches Messen und Mitteln verkleinert die Streuung, aber nicht den systematischen Fehler.'],
        ['KALIBRIERUNG', 'Kalibrierung und Messunsicherheit', 'Bei der Kalibrierung misst man eine bekannte Referenz und korrigiert das Gerät. Zu jedem Messwert gehört eine Unsicherheit, etwa 100,0 g ± 0,5 g. Sie sagt, wie weit man Schlussfolgerungen trauen darf – zum Beispiel ob zwei Messwerte wirklich verschieden sind.'],
      ],
      experiment: { id: 'EXP:NOX:CALIBRATION-SERIES', title: 'Messreihe an einem Referenzgewicht', summary: 'Verändere systematischen Fehler, Streuung und Messzahl und beobachte, wann sich ein Fehler vom Zufall trennen lässt.' },
      exercise: [
        'Kalibrierung auswerten',
        'Ein Referenzgewicht von 100,0 g wird fünfmal gewogen: 100,2 g; 100,3 g; 100,2 g; 100,4 g; 100,3 g. Was verrät das über Waage und Messung?',
        'Mittelwert ≈ 100,28 g, also eine systematische Abweichung von rund +0,3 g; die Streuung der Einzelwerte ist mit etwa 0,1 g klein. Die Waage ist präzise (wenig Streuung), aber nicht richtig (falscher Nullpunkt oder Faktor). Eine Kalibrierung korrigiert die +0,3 g.',
      ],
      quiz: [
        {
          q: 'Eine Waage zeigt für ein Referenzgewicht von 100,0 g im Mittel 100,3 g an, die Einzelwerte streuen kaum. Was ist das Hauptproblem?',
          a: ['Zufällige Streuung, die nur mehr Messungen beseitigen', 'Ein systematischer Fehler, den eine Kalibrierung korrigieren kann', 'Die Referenz ist zu schwer', 'Es gibt kein Problem, weil die Streuung klein ist'],
          correct: 1,
          why: 'Kleine Streuung heißt hohe Präzision, nicht Richtigkeit. Alle Werte liegen um etwa 0,3 g zu hoch – das ist ein systematischer Fehler, den man über eine Referenz korrigiert.',
        },
        {
          q: 'Warum gehört zu einem Messwert eine Messunsicherheit?',
          a: ['Weil Messgeräte nie funktionieren', 'Weil jede Messung begrenzt genau ist und die Angabe zeigt, wie sicher Schlussfolgerungen sind', 'Weil man Zahlen sonst nicht runden darf', 'Weil die Unsicherheit den Messwert ersetzt'],
          correct: 1,
          why: 'Ohne Unsicherheit lässt sich nicht beurteilen, ob zwei Werte verschieden sind oder ein Grenzwert eingehalten ist.',
        },
        {
          q: 'Zwei Sensoren messen dasselbe Bauteil: A zeigt 21,0 ± 0,1 °C, B zeigt 21,5 ± 0,1 °C. Was folgt daraus?',
          a: ['Beide stimmen exakt überein', 'B ist richtiger, weil sein Wert größer ist', 'Die Unsicherheit spielt keine Rolle', 'Die Werte sind innerhalb ihrer Unsicherheiten nicht vereinbar – mindestens ein Gerät hat einen systematischen Fehler'],
          correct: 3,
          why: 'Die Bereiche 20,9 bis 21,1 °C und 21,4 bis 21,6 °C überlappen nicht. Damit muss mindestens ein Sensor falsch kalibriert sein.',
        },
      ],
    }),
    unit({
      id: 'UNIT:NOX-PRECISION-2',
      title: 'Radar, Masse ohne Gewicht, Bildinspektion',
      entryQuestion: 'Wie wiegt man etwas, wenn es kaum Gewichtskraft gibt – und wie sieht man unter den Boden?',
      takeaway: 'Instrumente nutzen verschiedene Messprinzipien – Wellenlaufzeit, Trägheit, Licht – und jedes hat eigene Grenzen.',
      observation: ['Eine Federwaage auf Phobos', 'Eine Probe von 1 kg wiegt auf Phobos nur etwa 0,006 N. Eine Federwaage zeigt praktisch nichts an – obwohl die Masse unverändert 1 kg beträgt. Masse und Gewichtskraft sind verschiedene Größen.'],
      explanations: [
        ['TRAEGHEIT', 'Masse aus der Trägheit', 'Hängt man eine Probe an eine Feder (Federkonstante k) und lässt sie schwingen, gilt T = 2π · √(m / k). Aus der Periode T folgt die Masse, auch ohne nennenswerte Gewichtskraft – denn die Schwingung hängt von der Trägheit ab, nicht vom Gewicht.'],
        ['RADAR', 'Bodenradar misst Laufzeiten', 'Ein Radar sendet einen Puls in den Boden und misst die Zeit, nach der Reflexionen von Schichtgrenzen zurückkommen. Die Tiefe ist d = v · t / 2, weil der Weg hin und zurück läuft. Die Ausbreitungsgeschwindigkeit im Gestein ist kleiner als c; für trockenen Regolith nimmt man etwa die Hälfte bis zwei Drittel der Lichtgeschwindigkeit an.'],
        ['BILD', 'Bildinspektion hat Grenzen', 'Kamerabilder zeigen Oberflächen. Auflösung, Beleuchtung und Kontrast bestimmen, welche Risse oder Verschleißspuren sichtbar sind. Ein Bild ersetzt weder eine Maßprüfung noch eine Materialprüfung – es ergänzt sie.'],
      ],
      exercise: [
        'Zwei Messungen auswerten',
        'a) Ein Bodenradar misst eine Echolaufzeit von 60 ns; die Wellen laufen mit 1,5·10⁸ m/s. b) Ein Schwinger aus Probe und Feder (k = 200 N/m) hat die Periode 0,63 s. Berechne Tiefe und Masse.',
        'a) d = v · t / 2 = 1,5·10⁸ m/s · 60·10⁻⁹ s / 2 = 4,5 m. b) m = k · T² / (4π²) = 200 N/m · 0,397 s² / 39,5 ≈ 2,0 kg.',
      ],
      quiz: [
        {
          q: 'Ein Bodenradar misst eine Echolaufzeit von 60 ns. Im Regolith breiten sich die Wellen mit etwa 1,5·10⁸ m/s aus. Wie tief liegt die Schichtgrenze etwa?',
          a: ['9 m', '0,9 m', '4,5 m', '18 m'],
          correct: 2,
          why: 'Das Echo läuft hin und zurück: d = v · t / 2 = 1,5·10⁸ · 60·10⁻⁹ / 2 = 4,5 m. Wer die Laufzeit nicht halbiert, erhält 9 m.',
        },
        {
          q: 'Warum kann eine Federwaage auf Phobos die Masse einer Probe nicht sinnvoll bestimmen?',
          a: ['Weil die Masse auf Phobos kleiner ist als auf der Erde', 'Weil Federn im Vakuum schmelzen', 'Weil sie die sehr kleine Gewichtskraft misst, nicht die Trägheit – eine Schwingungsmessung nutzt die Trägheit', 'Weil Masse dort nicht existiert'],
          correct: 2,
          why: 'Die Masse ändert sich nicht, nur die Gewichtskraft. Beim Schwingen bestimmt die Trägheit die Periode, also bleibt die Messung auch bei fast fehlender Schwere möglich.',
        },
        {
          q: 'Ein Schwinger aus Probe und Feder (k = 200 N/m) schwingt mit der Periode 1,26 s. Ungefähr welche Masse hat die Probe?',
          a: ['8 kg', '2 kg', '16 kg', '63 kg'],
          correct: 0,
          why: 'm = k · T² / (4π²) = 200 · 1,59 / 39,5 ≈ 8 kg. Die doppelte Periode gegenüber dem Beispiel mit 0,63 s bedeutet die vierfache Masse (2 kg → 8 kg), weil T mit √m wächst.',
        },
      ],
    }),
  ],
};

/* ------------------------------------------------------------------ */
/* E · Sicherheitenwert                                                */
/* ------------------------------------------------------------------ */

export const ecoCollateralLearningPath: LearningPath = {
  id: 'PATH:SSF:ECO-SICHERHEIT-NOXIA-0001',
  title: 'Was ist ein Sicherheitenwert?',
  subtitle: 'Warum eine Bank nur einen Teil des Werts einer Sicherheit beleiht – und wie daraus ein Kreditrahmen entsteht.',
  status: 'prototype',
  sourceModuleId: 'ECO-L0-000003',
  kxfModuleId: 'LRN:SSF:ECO-L0-000003',
  domainsNeeded: ['KD:ECO-FINANCE:N2', 'KD:MATH:N1'],
  suppliedBy: {
    knowledgeGraph: ['ECO-L0-000003', 'KD:ECO-FINANCE:N2', 'KD:MATH:N1'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: ['Problemorientierte Einführung Sicherheit und Beleihung', 'Rechenaufgaben zu Beleihungsquote und Kreditrahmen', 'NOXIA-Anwendung und Transfer'],
  },
  unlocks: ['UNL:NOX:bank-collateral'],
  units: [
    unit({
      id: 'UNIT:ECO-SICHERHEIT:GRUNDLAGEN',
      title: 'Warum die Bank nicht den vollen Wert leiht',
      entryQuestion: 'Dein Schiff ist 10 000 Cr wert – warum bekommst du dafür keinen Kredit über 10 000 Cr?',
      takeaway: 'Eine Sicherheit deckt das Ausfallrisiko nur, wenn ihr Wert bei der Verwertung noch reicht; deshalb beleiht die Bank nur einen Teil.',
      nextUnitId: 'UNIT:ECO-SICHERHEIT:NOXIA',
      observation: ['Das Pfandhaus', 'Ein Pfandhaus gibt für eine Uhr im Wert von 1000 Cr nicht 1000 Cr, sondern weniger. Es muss die Uhr bei Nichtzahlung verkaufen – und beim schnellen Verkauf erzielt man selten den vollen Wert.'],
      explanations: [
        ['BELEIHUNG', 'Beleihungsquote und Kreditrahmen', 'Eine Sicherheit ist ein Gegenstand, auf den die Bank im Notfall zugreifen darf. Der Kreditrahmen ergibt sich als Sicherheitenwert mal Beleihungsquote. Die Quote liegt unter 100 %, weil der Verwertungserlös unter dem Wert liegen kann, Preise schwanken und der Verkauf Zeit und Kosten braucht. Je stärker eine Sicherheit an Wert verliert, desto niedriger die Quote.'],
      ],
      exercise: [
        'Kreditrahmen berechnen',
        'Eine Bank beleiht eine Maschine im Wert von 8000 Cr mit 70 %. Wie hoch ist der Kreditrahmen? Und wie hoch wäre er bei einer Beleihungsquote von 50 %?',
        '8000 Cr · 0,70 = 5600 Cr. Bei 50 %: 4000 Cr. Die Quote spiegelt das Risiko wider: Je unsicherer der Wiederverkaufswert, desto weniger leiht die Bank.',
      ],
      quiz: [
        {
          q: 'Eine Bank beleiht eine Maschine im Wert von 8000 Cr mit 70 %. Wie hoch ist der Kreditrahmen?',
          a: ['8000 Cr', '2400 Cr', '11 429 Cr', '5600 Cr'],
          correct: 3,
          why: '8000 · 0,70 = 5600 Cr. Wer durch 0,70 teilt (11 429 Cr), dreht die Rechnung um.',
        },
        {
          q: 'Warum leiht eine Bank nicht 100 % des Sicherheitenwerts?',
          a: ['Weil Banken grundsätzlich keine Gewinne wollen', 'Weil Sicherheiten keinen Wert haben', 'Weil der Verwertungserlös bei einem Ausfall unter dem Wert liegen kann und der Abschlag diese Lücke abdeckt', 'Weil der Zinssatz sonst negativ wird'],
          correct: 2,
          why: 'Der Abschlag ist ein Puffer: Fällt der Preis oder verursacht der Verkauf Kosten, reicht der Erlös trotzdem für die Restschuld.',
        },
        {
          q: 'Zwei Kreditnehmer haben gleich hohe Sicherheitenwerte. A besitzt Gebäude mit stabilem Wert, B ein Fahrzeug, das schnell an Wert verliert. Was ist plausibel?',
          a: ['Die Bank setzt für B eine niedrigere Beleihungsquote an', 'B bekommt mehr Kredit als A', 'Beide bekommen immer exakt gleich viel', 'Der Wert der Sicherheit ist für den Kreditrahmen unerheblich'],
          correct: 0,
          why: 'Je schneller eine Sicherheit an Wert verliert, desto größer das Risiko der Bank – und desto niedriger die Beleihungsquote.',
        },
      ],
    }),
    unit({
      id: 'UNIT:ECO-SICHERHEIT:NOXIA',
      title: 'Der Kreditrahmen in NOXIA',
      entryQuestion: 'Wie viel Kredit gibt dir die Bank in NOXIA, wenn du Gebäude und ein Schiff besitzt?',
      takeaway: 'Der Kreditrahmen folgt dem Wert der Sicherheiten, nicht dem Wunsch des Kreditnehmers – und hat eine Obergrenze je Kunde.',
      observation: ['Gebäude und Schiff als Sicherheit', 'In NOXIA zählen Gebäude und Schiffe als Sicherheiten. Schiffe verlieren schnell an Wert und zählen deshalb nur zu 60 % ihres Neupreises. Dieser Wert wird anschließend mit der Beleihungsquote von 70 % multipliziert. Der Rahmen ist außerdem auf höchstens 50 000 Cr begrenzt (Stand dieses Moduls).'],
      explanations: [
        ['OBERGRENZE', 'Warum es eine Obergrenze gibt', 'Eine Bank begrenzt das Gesamtrisiko je Kunde, auch wenn die Sicherheiten hoch sind. Ein sehr hoher Sicherheitenwert ergibt dann nicht beliebig viel Kredit; ab der Grenze bremst die Obergrenze, nicht mehr die Sicherheit.'],
      ],
      experiment: { id: 'EXP:NOX:COLLATERAL-FRAME', title: 'Kreditrahmen aus Sicherheiten', summary: 'Verändere Gebäudewert, Schiffswert, Quote und Wertverlust und beobachte, wo die Obergrenze greift.' },
      exercise: [
        'Kreditrahmen in NOXIA',
        'Ein Spieler besitzt Gebäude im Wert von 20 000 Cr und ein Schiff mit Neupreis 30 000 Cr (zählt zu 60 %). Wie hoch ist der Kreditrahmen bei 70 % Beleihung? Was ändert sich, wenn das Schiff verkauft wird?',
        'Sicherheitenwert: 20 000 + 0,6 · 30 000 = 38 000 Cr. Rahmen: 0,7 · 38 000 = 26 600 Cr. Ohne das Schiff bleibt 0,7 · 20 000 = 14 000 Cr – der Rahmen sinkt um 12 600 Cr.',
      ],
      quiz: [
        {
          q: 'Ein Spieler besitzt Gebäude im Wert von 20 000 Cr und ein Schiff mit Neupreis 30 000 Cr (zählt zu 60 %). Beleihungsquote 70 %. Wie hoch ist der Kreditrahmen?',
          a: ['32 000 Cr', '26 600 Cr', '38 000 Cr', '50 000 Cr'],
          correct: 1,
          why: 'Sicherheitenwert: 20 000 + 18 000 = 38 000 Cr, davon 70 % = 26 600 Cr. Die 32 000 Cr entstehen, wenn die 70-%-Beleihung nur auf die Gebäude angewendet wird.',
        },
        {
          q: 'Warum ist der Kreditrahmen auch bei sehr hohem Sicherheitenwert nach oben begrenzt?',
          a: ['Weil Sicherheiten nach einiger Zeit verfallen', 'Weil Kredite dann nie zurückgezahlt werden', 'Weil Zinsen dann null sind', 'Weil die Bank das Gesamtrisiko je Kunde begrenzt, auch wenn Sicherheiten vorhanden sind'],
          correct: 3,
          why: 'Selbst gute Sicherheiten können im Krisenfall an Wert verlieren. Eine Obergrenze begrenzt das Klumpenrisiko eines einzelnen Kunden.',
        },
        {
          q: 'Ein Schiff, das als Sicherheit für einen Kredit dient, wird verkauft. Was folgt?',
          a: ['Die Sicherheit entfällt, der verfügbare Kreditrahmen sinkt', 'Nichts – die Schuld bleibt unverändert und der Rahmen auch', 'Der Rahmen steigt, weil Geld hereinkommt', 'Die Schuld verschwindet'],
          correct: 0,
          why: 'Der Rahmen hängt am Wert der vorhandenen Sicherheiten. Fällt eine weg, sinkt der Rahmen – bestehende Schulden bleiben bestehen.',
        },
      ],
    }),
  ],
};

/* ------------------------------------------------------------------ */
/* F · Handel und Bodenwert                                            */
/* ------------------------------------------------------------------ */

export const ecoArbitrageLearningPath: LearningPath = {
  id: 'PATH:SSF:ECO-ARBITRAGE-NOXIA-0001',
  title: 'Was ist Arbitrage?',
  subtitle: 'Preisunterschiede zwischen Orten nutzen: Transportkosten, Gebühren, Zeit und Risiko entscheiden, ob aus dem Unterschied ein Gewinn wird.',
  status: 'prototype',
  sourceModuleId: 'ECO-L1-000001',
  kxfModuleId: 'LRN:SSF:ECO-L1-000001',
  domainsNeeded: ['KD:ECO-FINANCE:N2', 'KD:MATH:N1'],
  suppliedBy: {
    knowledgeGraph: ['ECO-L1-000001', 'KD:ECO-FINANCE:N2', 'KD:MATH:N1'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: ['Problemorientierte Einführung in Preisunterschiede', 'Rechenaufgaben zu Gewinn, Gebühren und Zeit', 'NOXIA-Anwendung Warenhandel'],
  },
  unlocks: ['UNL:NOX:advanced-trading'],
  units: [
    unit({
      id: 'UNIT:ECO-ARBITRAGE:PREISUNTERSCHIED',
      title: 'Preisunterschied ist noch kein Gewinn',
      entryQuestion: 'Brot kostet in Ort A 100 Cr je Tonne und in Ort B 140 Cr. Warum sind die 40 Cr nicht dein Gewinn?',
      takeaway: 'Arbitragegewinn = Preisunterschied minus Transportkosten, Gebühren und Risiko – und er schrumpft, wenn viele ihn nutzen.',
      nextUnitId: 'UNIT:ECO-ARBITRAGE:ZEIT',
      observation: ['Zwei Märkte, zwei Preise', 'Dieselbe Ware kostet an zwei Orten verschieden viel, weil dort Angebot und Nachfrage verschieden sind. Wer sie am billigen Ort kauft und am teuren verkauft, kann daran verdienen – muss sie aber zuerst dorthin bringen.'],
      explanations: [
        ['KOSTEN', 'Was vom Preisunterschied übrig bleibt', 'Vom Erlös gehen Einkaufspreis, Transportkosten und Gebühren ab. In NOXIA sind das zwei verschiedene Posten: Die Transaktionssteuer des Ortes fällt bei jedem Kauf und jedem Verkauf auf den Warenwert an, ihr Satz ist von Ort zu Ort verschieden. Die Spediteursgebühr zahlt nur, wer ohne eigenes Schiff verkauft; sie beträgt derzeit 12 % vom Erlös nach Steuer (bis 40 t je Fahrt). Die Beispiele hier rechnen zur Vereinfachung ohne Transaktionssteuer. Ein Preisunterschied lohnt sich nur, wenn er größer ist als diese Kosten.'],
        ['AUSGLEICH', 'Warum Unterschiede verschwinden', 'Wenn viele Händler dieselbe Route nutzen, steigt am billigen Ort die Nachfrage und am teuren Ort das Angebot. Die Preise nähern sich an, und der Gewinn schrumpft. Arbitrage ist deshalb eher ein Ausgleichsprozess als ein dauerhaftes Geschenk.'],
      ],
      exercise: [
        'Gewinn einer Route',
        'Beispiel ohne Transaktionssteuer: Du kaufst 40 t zu 100 Cr/t und verkaufst sie am anderen Ort zu 140 Cr/t. Der Spediteur nimmt 12 % vom Erlös. Wie hoch ist dein Gewinn?',
        'Erlös: 40 · 140 = 5600 Cr. Einkauf: 40 · 100 = 4000 Cr. Spediteur: 0,12 · 5600 = 672 Cr. Gewinn: 5600 − 4000 − 672 = 928 Cr. Der Roh-Unterschied von 1600 Cr schrumpft auf knapp 60 %.',
      ],
      quiz: [
        {
          q: 'Beispiel ohne Transaktionssteuer: Du kaufst 40 t zu 100 Cr/t und verkaufst sie am anderen Ort zu 140 Cr/t. Ein Spediteur nimmt 12 % vom Erlös. Wie hoch ist der Gewinn?',
          a: ['1600 Cr', '672 Cr', '928 Cr', '5600 Cr'],
          correct: 2,
          why: 'Erlös 5600 Cr, Einkauf 4000 Cr, Spediteur 672 Cr: 5600 − 4000 − 672 = 928 Cr. Die 1600 Cr sind nur der Preisunterschied vor Kosten.',
        },
        {
          q: 'Warum schrumpft ein Arbitragegewinn, wenn viele Händler dieselbe Route nutzen?',
          a: ['Weil sich die Preise an beiden Orten einander annähern', 'Weil die Spediteure dann einen höheren Anteil verlangen', 'Weil der Preis am Startort sinkt und am Zielort steigt', 'Weil sich die Händler eine feste Gewinnsumme teilen'],
          correct: 0,
          why: 'Mehr Ware am Zielort senkt dort den Preis, stärkere Nachfrage am Startort hebt ihn. Der Unterschied – und damit der Gewinn – wird kleiner.',
        },
        {
          q: 'Beispiel ohne Transaktionssteuer: Der Preisunterschied zwischen zwei Orten beträgt 8 %, der Spediteur nimmt 12 % vom Erlös. Lohnt sich die Route?',
          a: ['Ja, der Verkaufspreis liegt über dem Einkaufspreis', 'Nein, die Gebühr ist größer als der Preisvorteil', 'Ja, sobald die Menge groß genug gewählt wird', 'Nein, unter 10 % lohnt sich Handel grundsätzlich nie'],
          correct: 1,
          why: 'Bei Einkauf 100 und Verkauf 108 kostet der Spediteur 12,96: 108 − 100 − 12,96 ≈ −5. Eine größere Menge vergrößert nur den Verlust.',
        },
      ],
    }),
    unit({
      id: 'UNIT:ECO-ARBITRAGE:ZEIT',
      title: 'Zeit und Risiko gehören zur Rechnung',
      entryQuestion: 'Warum nimmt ein Händler manchmal den kleineren Gewinn, wenn er dafür früher zurück ist?',
      takeaway: 'Kapital, das in Ware auf dem Weg steckt, arbeitet nicht; schneller Umschlag und sichere Preise können einen kleineren Einzelgewinn überholen.',
      observation: ['Die Ware ist unterwegs', 'Solange die Ware transportiert wird, ist dein Geld gebunden: Du kannst es nicht für eine zweite Fahrt einsetzen. Außerdem kann sich der Preis am Zielort ändern, bevor du ankommst.'],
      explanations: [
        ['UMSCHLAG', 'Gewinn pro Zeit', 'Der Vergleich zweier Routen sollte den Gewinn je Zeiteinheit betrachten, nicht nur den Gewinn je Fahrt. Eine kürzere Route mit kleinerem Gewinn kann pro Tag mehr bringen und das Kapital früher für die nächste Fahrt freigeben.'],
        ['RISIKO', 'Preisrisiko', 'Der Zielpreis kann bis zur Ankunft fallen. Wer nur auf den heutigen Preisunterschied schaut, rechnet mit einem Wert, der sich vor dem Verkauf noch ändern kann. Ein Sicherheitsabschlag oder eine Verteilung auf mehrere Routen senkt das Risiko.'],
      ],
      experiment: { id: 'EXP:NOX:ARBITRAGE-ROUTE', title: 'Lohnt sich die Handelsroute?', summary: 'Verändere Preise, Spediteur, Wettbewerber und Reisedauer und vergleiche zwei Routen über 60 Tage.' },
      exercise: [
        'Zwei Routen vergleichen',
        'Route A bringt 900 Cr Gewinn in 10 Tagen, Route B 600 Cr in 5 Tagen. Beide binden dasselbe Kapital. Welche Route bringt pro Tag mehr, und wie viel Gewinn schafft Route B in 10 Tagen, wenn die Fahrt sofort wiederholt wird?',
        'A: 90 Cr/Tag. B: 120 Cr/Tag. In 10 Tagen schafft B zwei Fahrten mit zusammen 1200 Cr. Die kleinere Einzelfahrt gewinnt wegen des schnelleren Umschlags.',
      ],
      quiz: [
        {
          q: 'Route A bringt 900 Cr Gewinn in 10 Tagen, Route B 600 Cr in 5 Tagen. Beide binden dasselbe Kapital. Welche Aussage stimmt?',
          a: ['A bringt pro Tag mehr, weil 900 größer als 600 ist', 'B bringt pro Tag mehr, weil die Fahrt kürzer bindet', 'Beide bringen pro Tag gleich viel, das Kapital ist gleich', 'A und B lassen sich ohne den Warenpreis nicht vergleichen'],
          correct: 1,
          why: 'Gewinn je Tag: A = 90 Cr, B = 120 Cr. Wird B wiederholt, erzielt es in 10 Tagen 1200 Cr und schlägt A.',
        },
        {
          q: 'Warum kann der Zielpreis ein Risiko für den Händler sein?',
          a: ['Weil er bis zur Ankunft der Ware sinken kann', 'Weil er erst nach dem Verkauf bekannt wird', 'Weil er vom Spediteur festgelegt wird', 'Weil er immer unter dem Einkaufspreis liegt'],
          correct: 0,
          why: 'Der Gewinn entsteht erst beim Verkauf. Ändert sich der Preis unterwegs, passt die ursprüngliche Rechnung nicht mehr.',
        },
        {
          q: 'Ein Händler hat nur Geld für eine Ladung und kann zwischen einer riskanten Route mit hohem Einzelgewinn und einer sicheren mit kleinerem Gewinn wählen. Was ist eine sinnvolle Überlegung?',
          a: ['Die riskante Route wählen, weil ihr Einzelgewinn höher ist', 'Erwarteten Gewinn, Dauer und möglichen Verlust vergleichen', 'Die sichere Route wählen, weil Risiko sich nie auszahlt', 'Die kürzere Route wählen, weil nur die Dauer entscheidet'],
          correct: 1,
          why: 'Ein einzelner Maximalwert sagt wenig. Sinnvoll sind erwarteter Ertrag, Dauer und die Frage, ob ein möglicher Verlust verkraftbar ist.',
        },
      ],
    }),
  ],
};

export const ecoLandValueLearningPath: LearningPath = {
  id: 'PATH:SSF:ECO-BODENWERT-NOXIA-0001',
  title: 'Was ist Bodenwert?',
  subtitle: 'Warum gleich große Grundstücke verschieden viel kosten – und welche Rolle Lage, Steuern und Nutzung spielen.',
  status: 'prototype',
  sourceModuleId: 'ECO-L1-000002',
  kxfModuleId: 'LRN:SSF:ECO-L1-000002',
  domainsNeeded: ['KD:ECO-FINANCE:N2', 'KD:MATH:N1'],
  suppliedBy: {
    knowledgeGraph: ['ECO-L1-000002', 'KD:ECO-FINANCE:N2', 'KD:MATH:N1'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: ['Problemorientierte Einführung Lage und Bodenwert', 'Rechenaufgaben zu Bodenwert, Netto/Brutto und laufenden Kosten', 'NOXIA-Anwendung Verwaltung'],
  },
  unlocks: ['UNL:NOX:land-value'],
  units: [
    unit({
      id: 'UNIT:ECO-BODENWERT:LAGE',
      title: 'Die Lage macht den Preis',
      entryQuestion: 'Zwei Grundstücke sind gleich groß – warum kostet das eine mehr als das doppelte?',
      takeaway: 'Bodenwert entsteht aus Lage und Nutzbarkeit; er ist nicht der Preis des Gebäudes darauf.',
      nextUnitId: 'UNIT:ECO-BODENWERT:KOSTEN',
      observation: ['Mitte und Rand', 'Ein Laden in der Ortsmitte erreicht viele Kunden, am Ortsrand nur wenige. Wer an der besten Stelle baut, kann mehr verdienen – und ist deshalb bereit, mehr für den Boden zu zahlen.'],
      explanations: [
        ['LAGE', 'Warum Lage zählt', 'Der Bodenwert hängt davon ab, welchen Nutzen man von dem Grundstück haben kann: Erreichbarkeit, Nähe zu Kunden und Infrastruktur, Platz zum Bauen. Boden lässt sich nicht vermehren – gute Lagen sind knapp, und Knappheit hebt den Preis. Gebäude kann man nachbauen, die Lage nicht.'],
      ],
      exercise: [
        'Bodenwert vergleichen',
        'Ein Grundstück nahe der Ortsmitte kostet 400 Cr/m², eines am Rand 150 Cr/m². Beide sind 200 m² groß. Wie viel kosten sie, und wie groß ist der Unterschied?',
        '200 · 400 = 80 000 Cr gegenüber 200 · 150 = 30 000 Cr. Unterschied: 50 000 Cr bei gleicher Fläche – der Mehrwert stammt allein aus der Lage.',
      ],
      quiz: [
        {
          q: 'Ein Grundstück nahe der Ortsmitte kostet 400 Cr/m², eines am Rand 150 Cr/m². Beide haben 200 m². Wie groß ist der Preisunterschied?',
          a: ['30 000 Cr', '80 000 Cr', '250 Cr', '50 000 Cr'],
          correct: 3,
          why: '200 · 400 = 80 000 Cr, 200 · 150 = 30 000 Cr, Unterschied 50 000 Cr. Die 250 Cr sind nur der Unterschied je Quadratmeter.',
        },
        {
          q: 'Warum ist ein Grundstück in guter Lage meist teurer als ein gleich großes in schlechter Lage?',
          a: ['Weil gute Lagen mehr Nutzen bringen und knapp sind', 'Weil die Erde dort schwerer ist', 'Weil dort nie Steuern anfallen', 'Weil Gebäude dort teurer zu bauen sind'],
          correct: 0,
          why: 'Wer an der besten Stelle mehr verdienen kann, zahlt mehr für den Boden. Weil gute Lagen nicht vermehrbar sind, bleibt der Preis hoch.',
        },
        {
          q: 'Ein Grundstück wird mit einem teuren Gebäude bebaut. Was passiert mit dem Bodenwert?',
          a: ['Er steigt automatisch um den Gebäudepreis', 'Er hängt weiter vor allem von der Lage ab – das Gebäude ist ein eigener Wert', 'Er wird null', 'Er entspricht immer den Baukosten'],
          correct: 1,
          why: 'Boden und Gebäude sind getrennte Werte. Das Gebäude kann verschleißen, der Bodenwert hängt an der Lage.',
        },
      ],
    }),
    unit({
      id: 'UNIT:ECO-BODENWERT:KOSTEN',
      title: 'Steuern und laufende Kosten',
      entryQuestion: 'Was kostet es wirklich, ein Grundstück zu besitzen und zu bebauen?',
      takeaway: 'Zum Preis kommen Steuern und laufende Kosten; dabei rechnet man brutto und netto sauber getrennt.',
      observation: ['Preisschild und Rechnung', 'Auf einer Rechnung stehen Nettopreis, Steuer und Bruttopreis. Wer von 1190 Cr brutto einfach 19 % abzieht, erhält nicht den Nettopreis – die Steuer wurde auf den Nettopreis aufgeschlagen, nicht auf den Bruttopreis.'],
      explanations: [
        ['STEUER', 'Netto, Brutto und Grundsteuer', 'Bei 19 % Konsumsteuer gilt Brutto = Netto · 1,19. Umgekehrt ist Netto = Brutto / 1,19, nicht Brutto · 0,81. Zusätzlich kann der Besitz von Boden laufende Kosten verursachen, etwa eine Grundsteuer, die sich am Bodenwert orientiert: Wer wertvollen Boden unbebaut hält, zahlt, ohne zu verdienen.'],
      ],
      experiment: { id: 'EXP:NOX:LAND-VALUE-PAYBACK', title: 'Lage, Steuern und Amortisation eines Grundstücks', summary: 'Vergleiche Ortsmitte und Ortsrand bei gleichem Gebäude und sieh, wann der Einsatz zurück ist.' },
      exercise: [
        'Netto und Brutto',
        'Ein Gebäude kostet brutto 1190 Cr bei 19 % Konsumsteuer. Wie hoch ist der Nettopreis und wie viel Steuer ist enthalten? Warum ist 1190 · 0,81 falsch?',
        'Netto = 1190 / 1,19 = 1000 Cr, Steuer = 190 Cr. 1190 · 0,81 = 963,9 Cr wäre zu niedrig, weil die 19 % auf den Nettopreis, nicht auf den Bruttopreis berechnet wurden.',
      ],
      quiz: [
        {
          q: 'Ein Gebäude kostet brutto 1190 Cr bei 19 % Konsumsteuer. Wie hoch ist der Nettopreis?',
          a: ['964 Cr', '1000 Cr', '1171 Cr', '1416 Cr'],
          correct: 1,
          why: 'Netto = Brutto / 1,19 = 1000 Cr. Wer 19 % vom Bruttopreis abzieht (964 Cr), rechnet mit der falschen Basis.',
        },
        {
          q: 'Warum kann unbebauter Boden in guter Lage teuer im Unterhalt sein?',
          a: ['Weil er automatisch verfällt', 'Weil Steuern und Kosten sich am Bodenwert orientieren können, ohne dass der Boden Erträge bringt', 'Weil Boden schwerer wird', 'Weil man ihn nicht verkaufen darf'],
          correct: 1,
          why: 'Eine wertbezogene Steuer fällt auch ohne Nutzung an. Teurer Boden ohne Ertrag kostet daher laufend Geld.',
        },
        {
          q: 'Du kannst ein Grundstück in der Ortsmitte (hoher Preis, hohe Erträge) oder am Rand (niedriger Preis, geringe Erträge) kaufen. Was solltest du vergleichen?',
          a: ['Nur den niedrigeren Kaufpreis', 'Nur die Farbe der Karte', 'Nur die Größe des Gebäudes', 'Erträge, Kaufpreis und laufende Kosten gemeinsam'],
          correct: 3,
          why: 'Ein günstiger Preis nützt wenig, wenn der Ertrag fehlt; ein hoher Preis ist tragfähig, wenn der Ertrag ihn trägt. Entscheidend ist die Gesamtrechnung.',
        },
      ],
    }),
  ],
};

/* ------------------------------------------------------------------ */
/* G · Bahnkrümmung (KG-Anker MAT-L0-000003)                          */
/* ------------------------------------------------------------------ */

export const noxiaCurvatureLearningPath: LearningPath = {
  id: 'PATH:SSF:MAT-KRUEMMUNG-NOXIA-0001',
  title: 'Wie stark biegt sich eine Bahn?',
  subtitle: 'Kreis, Radius und Krümmung als Grundwerkzeug, um Kurven zu vergleichen und Kurse zu planen.',
  status: 'prototype',
  sourceModuleId: 'MAT-L0-000003',
  kxfModuleId: 'LRN:SSF:MAT-L0-000003',
  domainsNeeded: ['KD:MATH-GEO:N1', 'KD:SPACE-NAVIGATION:N2'],
  suppliedBy: {
    knowledgeGraph: ['Kanonische Modulidentität MAT-L0-000003 (Geometrie Grundlagen, KG-Legacy LRN:SSF:MAT-1003)', 'Unlock-Zuordnung UNL:NOX:NAV:CURVATURE (KG-20261102-magnetobiology-learning-evidence-gate)'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: ['Einstieg Krümmung als Kehrwert des Radius', 'Bogenlänge und Kurswinkel im Bogenmaß', 'Kurztests mit Erklärung'],
  },
  unlocks: ['UNL:NOX:NAV:CURVATURE'],
  units: [
    unit({
      id: 'UNIT:MAT-KRUEMMUNG-NOXIA-1',
      title: 'Kreis, Radius und Krümmung',
      entryQuestion: 'Wie sagt man mit einer Zahl, wie stark sich eine Linie biegt?',
      takeaway: 'Die Krümmung eines Kreises ist der Kehrwert seines Radius: κ = 1/r. Kleiner Radius bedeutet starke Krümmung, eine Gerade hat die Krümmung null.',
      nextUnitId: 'UNIT:MAT-KRUEMMUNG-NOXIA-2',
      observation: ['Enge und weite Kurven', 'Ein Kreisverkehr ist eng, eine Autobahnkurve weit. Beide sind Kreisbögen, aber auf dem Kreisverkehr dreht sich die Fahrtrichtung auf wenigen Metern um viel, auf der Autobahn erst nach Hunderten Metern. Der Radius des Kreises sagt, wie eng die Kurve ist.'],
      explanations: [
        ['KRUEMMUNG', 'Krümmung ist 1 durch Radius', 'Für einen Kreis mit Radius r gilt κ = 1/r, gemessen in 1/m. Ein Kreis mit 10 m Radius hat κ = 0,1 1/m, einer mit 1000 m Radius nur 0,001 1/m. Je größer der Radius, desto mehr gleicht der Bogen einer Geraden; eine Gerade hat keinen Mittelpunkt in endlicher Entfernung und daher die Krümmung null.'],
        ['BOGEN', 'Bogenlänge und Winkel', 'Läuft man auf einem Kreis den Winkel φ ab, legt man die Bogenlänge s = r · φ zurück – wenn φ im Bogenmaß steht. Das Bogenmaß ist genau so definiert: Bogenlänge geteilt durch Radius. Ein voller Kreis hat 2π, also gilt für den Umfang U = 2π · r.'],
      ],
      exercise: [
        'Kurven vergleichen',
        'Eine Bahn hat 50 m Radius, eine andere 500 m. Berechne beide Krümmungen. Wie viel stärker ist die erste gekrümmt?',
        'κ₁ = 1/50 m = 0,02 1/m, κ₂ = 1/500 m = 0,002 1/m. Die erste Bahn ist zehnmal stärker gekrümmt – der Radius ist zehnmal kleiner.',
      ],
      quiz: [
        {
          q: 'Ein Fahrzeug fährt auf einem Kreisbogen mit 200 m Radius. Wie groß ist die Krümmung der Bahn?',
          a: ['200 1/m', '0,005 1/m', '0,5 1/m', '2π · 200 m'],
          correct: 1,
          why: 'κ = 1/r = 1/200 m = 0,005 1/m. 2π · 200 m wäre der Umfang des Kreises, keine Krümmung.',
        },
        {
          q: 'Warum hat eine Gerade die Krümmung null?',
          a: ['Weil sie keine Länge hat', 'Weil ihre Richtung sich nie ändert – ein passender Kreis müsste einen unendlich großen Radius haben', 'Weil Geraden nur auf Papier vorkommen', 'Weil man Krümmung nur bei geschlossenen Kurven messen kann'],
          correct: 1,
          why: 'Krümmung misst, wie schnell sich die Richtung entlang der Kurve ändert. Bei einer Geraden ändert sie sich nicht; das entspricht κ = 1/r mit unbegrenzt wachsendem r.',
        },
        {
          q: 'Kurve A hat 40 m Radius, Kurve B hat 400 m Radius. Was gilt?',
          a: ['B ist zehnmal stärker gekrümmt', 'Beide sind gleich stark gekrümmt, nur verschieden lang', 'A ist zehnmal stärker gekrümmt', 'A ist hundertmal stärker gekrümmt'],
          correct: 2,
          why: 'κ_A = 1/40 m = 0,025 1/m, κ_B = 1/400 m = 0,0025 1/m. Krümmung und Radius verhalten sich umgekehrt: zehnmal kleiner Radius, zehnmal stärkere Krümmung.',
        },
      ],
    }),
    unit({
      id: 'UNIT:MAT-KRUEMMUNG-NOXIA-2',
      title: 'Bahnkrümmung in der Navigation',
      entryQuestion: 'Wie eng ist die Kurve, die ein Fahrzeug fährt, wenn man nur Kursänderung und Strecke kennt?',
      takeaway: 'Aus Kursänderung Δθ und zurückgelegter Strecke Δs folgt die Bahnkrümmung κ = Δθ/Δs und damit der Kurvenradius r = Δs/Δθ. Engere Kurven verlangen bei gleicher Geschwindigkeit mehr Seitenkraft.',
      observation: ['Der Kompass dreht sich', 'Ein Rover fährt gleichmäßig eine Kurve. Der Bordkompass zeigt: Nach 314 m Fahrt hat sich der Kurs um 90° gedreht. Den Kreis selbst sieht niemand – aber aus diesen beiden Zahlen lässt sich sein Radius bestimmen.'],
      explanations: [
        ['KURS', 'Krümmung aus Kurswinkel und Strecke', 'Entlang einer Kurve dreht sich der Kurs. Die Krümmung ist die Kursänderung je Wegstück: κ = Δθ/Δs, Δθ im Bogenmaß. 90° sind π/2 ≈ 1,57. Dreht sich der Kurs um 1,57 auf 314 m, ist κ = 1,57/314 m = 0,005 1/m und der Radius r = 1/κ = 200 m.'],
        ['SCHMIEGEKREIS', 'Jede glatte Kurve hat in jedem Punkt einen passenden Kreis', 'Auch eine Bahn, die kein Kreis ist, lässt sich Stück für Stück durch Kreise annähern. Der Kreis, der sich in einem Punkt am besten anschmiegt, heißt Schmiegekreis; sein Radius gibt die örtliche Krümmung an. Navigation plant so: gerade Abschnitte (κ = 0) und Kreisbögen mit bekanntem Radius.'],
        ['SEITENKRAFT', 'Warum enge Kurven fordern', 'Wer mit der Geschwindigkeit v einen Kreis mit Radius r fährt, braucht eine Beschleunigung zum Mittelpunkt hin von a = v²/r. Halbiert man den Radius bei gleicher Geschwindigkeit, verdoppelt sich die nötige Seitenkraft. Deshalb begrenzen Haftung, Schub oder Steuerruder, wie eng ein Fahrzeug bei gegebenem Tempo wenden kann.'],
      ],
      exercise: [
        'Kurvenradius aus dem Fahrtenbuch',
        'Ein Fahrzeug ändert gleichmäßig seinen Kurs um 60° auf 2 km Strecke. Wie groß sind Krümmung und Radius der Kurve?',
        '60° = π/3 ≈ 1,047. κ = 1,047 / 2000 m ≈ 0,00052 1/m, r = 2000 m / 1,047 ≈ 1910 m. Mit Grad statt Bogenmaß (60/2000) käme ein falscher Wert heraus.',
      ],
      quiz: [
        {
          q: 'Ein Rover dreht seinen Kurs gleichmäßig um 90° (≈ 1,57 im Bogenmaß) und legt dabei 314 m zurück. Wie groß ist der Kurvenradius?',
          a: ['200 m', '314 m', '90 m', '493 m'],
          correct: 0,
          why: 'r = Δs/Δθ = 314 m / 1,57 = 200 m. Wer 314 · 1,57 rechnet, multipliziert statt zu dividieren.',
        },
        {
          q: 'Warum muss der Winkel in s = r · φ im Bogenmaß stehen?',
          a: ['Weil Grad in der Navigation verboten sind', 'Weil das Bogenmaß als Bogenlänge geteilt durch Radius definiert ist – nur dann stimmt die Gleichung ohne Umrechnungsfaktor', 'Weil Bogenmaß immer kleinere Zahlen liefert', 'Weil Kreise sonst keinen Umfang hätten'],
          correct: 1,
          why: 'φ = s/r ist die Definition des Bogenmaßes. In Grad bräuchte man den Faktor π/180, sonst ist das Ergebnis um rund das 57-Fache falsch.',
        },
        {
          q: 'Ein Fahrzeug fährt mit gleicher Geschwindigkeit eine Kurve mit halbem Radius. Was passiert mit der nötigen Seitenbeschleunigung a = v²/r?',
          a: ['Sie halbiert sich', 'Sie bleibt gleich', 'Sie vervierfacht sich', 'Sie verdoppelt sich'],
          correct: 3,
          why: 'r steht im Nenner: halber Radius, doppelte Beschleunigung. Vervierfachen würde sie sich bei doppelter Geschwindigkeit, weil v quadriert wird.',
        },
      ],
    }),
  ],
};

/* ------------------------------------------------------------------ */
/* G · Magnetobiologie-Experimentdesign (KG-Anker BIO-L2-000003)       */
/* ------------------------------------------------------------------ */

export const noxiaMagnetobiologyExperimentDesignLearningPath: LearningPath = {
  id: 'PATH:SSF:BIO-MAGNETOBIOLOGIE-EXPERIMENT-NOXIA-0001',
  title: 'Vom Paper zum Habitat-Experiment',
  subtitle: 'Magnetfeld-Expositionen als Forschungsvariable planen – mit Kontrollen, Endpunkten, Replikation und Nullbefunden, ohne Human- oder Therapiewirkung vorauszusetzen.',
  status: 'prototype',
  sourceModuleId: 'BIO-L2-000003',
  kxfModuleId: 'LRN:SSF:BIO-L2-000003',
  domainsNeeded: ['KD:BIO:N1', 'KD:PHYS-EM:N2', 'KD:MATH-STAT:N2'],
  suppliedBy: {
    knowledgeGraph: [
      'Kanonische Modulidentität BIO-L2-000003 (Experimentdesign für NOXIA-Magnetobiologie, KG-Legacy LRN:SSF:BIO-MAGNETOBIOLOGY-EXPERIMENT-0001)',
      'Evidenz-Gate KG-20261102-magnetobiology-learning-evidence-gate und Evidenzgraph magnetobiology-0.1',
      'Fachliche Voraussetzung: BIO-L2-000002 (Radikalpaarmechanismus und Evidenzlogik); NOXIA-Vorstufe UNL:NOX:orientation',
    ],
    kueperCom: [],
    overtimeArchive: ['OTA-SCI-0096-2026-DE (Archivbezug laut KG)'],
    ssf: ['Evidenzgrenzen der zwei Primärquellen', 'Planungsschema für Magnetfeld-Experimente', 'Kurztests mit Erklärung'],
  },
  // Nur die Kennung aus der NOXIA-Registry; die frühere Großschreibung kennt NOXIA nicht (EXT-NOXIA-SSF-20261204-002).
  unlocks: ['UNL:NOX:research:magnetobiology-experiment-design'],
  units: [
    unit({
      id: 'UNIT:BIO-MAGEXP-NOXIA-1',
      title: 'Was die Befunde tragen – und was nicht',
      entryQuestion: 'Eine Studie meldet einen Effekt eines sehr schwachen Magnetfelds auf Fliegen. Was genau weiß man danach?',
      takeaway: 'Ein Befund gilt für den untersuchten Organismus, Genotyp, Feldzustand und Endpunkt. Menschen, Habitate oder ein gemeinsamer Wirkmechanismus sind damit nicht belegt.',
      nextUnitId: 'UNIT:BIO-MAGEXP-NOXIA-2',
      observation: ['Zwei Studien, viele Schlagzeilen', 'Reed et al. (Aging 2026, DOI 10.18632/aging.206424) hielten männliche Taufliegen – Wildtyp und Pink1-Mutante – in einem abgeschirmten Feld von etwa 5 nT, rund zehntausendmal schwächer als das Erdfeld. Rishabh et al. (PNAS Nexus 2026, DOI 10.1093/pnasnexus/pgag152) untersuchten Superoxid und Regeneration bei Planarien und verglichen die Daten mit einem Radikalpaar-Modell. Aus beidem lässt sich leicht „Magnetfeld steuert Altern“ machen – das geben die Daten nicht her.'],
      explanations: [
        ['KONTEXT', 'Befunde hängen an Genotyp und Endpunkt', 'Bei Reed et al. waren die Ergebnisse endpunkt- und genotypabhängig: Einzelne Vergleiche waren im statistischen Modell relevant, andere nicht, und Bewegungsfähigkeit und Lebensdauer liefen nicht einfach parallel. Daraus folgt keine allgemeine Lebensverlängerung, sondern eine präzise, eng umgrenzte Beobachtung an einem Modellorganismus.'],
        ['MODELL', 'Modellfit ist kein Mechanismusnachweis', 'Dass Planarien-Daten zu einem Radikalpaar-Modell passen, zeigt Vereinbarkeit. Es schließt andere Erklärungen nicht aus und überträgt sich nicht von selbst auf andere Arten oder auf Menschen. Ein Mechanismus gilt erst als etabliert, wenn Alternativen geprüft und Vorhersagen unabhängig bestätigt sind.'],
        ['GRENZE', 'Evidenzgrenze dieses Moduls', 'Gedeckt sind nur quellengebundene tierexperimentelle Beobachtungen. Nicht gedeckt sind klinischer Nutzen für Menschen, ein zwingender Bedarf an künstlichem Erdmagnetfeld in Habitaten, ein gesicherter gemeinsamer quantenbiologischer Mechanismus und jede therapeutische Anweisung. Vor weitergehenden Aussagen braucht es unabhängige Replikation und artspezifische Kontrollen.'],
      ],
      exercise: [
        'Aussagen sortieren',
        'Ordne zu, ob die Aussage durch die beiden Studien gedeckt ist: (1) „Pink1-Fliegen zeigten unter etwa 5 nT bei einzelnen Endpunkten Unterschiede.“ (2) „Ein schwaches Magnetfeld verlängert das Leben.“ (3) „Planarien-Daten sind mit einem Radikalpaar-Modell vereinbar.“ (4) „Mars-Habitate brauchen ein künstliches Erdfeld.“',
        '(1) gedeckt, eng gefasst. (2) nicht gedeckt – Befunde sind endpunkt- und genotypabhängig, nicht universell. (3) gedeckt als Vereinbarkeit, nicht als Nachweis. (4) nicht gedeckt – Habitat- und Humanextrapolation ist offen.',
      ],
      quiz: [
        {
          q: 'Eine Studie findet bei einer Fliegenmutante unter stark abgeschirmtem Feld bei einem Endpunkt einen Unterschied, beim Wildtyp nicht. Welche Aussage ist durch diesen Befund gedeckt?',
          a: ['Abgeschirmte Felder verändern die Lebensdauer von Fliegen allgemein', 'Dieser Genotyp zeigte hier bei diesem Endpunkt einen Unterschied', 'Das mutierte Gen ist der Magnetfeldsensor der Fliege', 'Der Wildtyp reagiert auch auf stärkere Felder nicht'],
          correct: 1,
          why: 'Gedeckt ist nur, was gemessen wurde: Organismus, Genotyp, Feldzustand, Endpunkt. Die anderen Antworten gehen darüber hinaus: auf alle Fliegen, auf einen Mechanismus oder auf nicht geprüfte Feldstärken.',
        },
        {
          q: 'Warum ist ein guter Fit von Messdaten an ein Radikalpaar-Modell noch kein Nachweis dieses Mechanismus?',
          a: ['Weil ein Modell nur mit Daten vom Menschen gültig wird', 'Weil Radikalpaare in lebenden Zellen nicht vorkommen', 'Weil andere Mechanismen dieselben Daten erklären könnten', 'Weil ein guter Fit meist auf Messfehler hinweist'],
          correct: 2,
          why: 'Ein Fit zeigt, dass Daten und Modell zusammenpassen. Ein Nachweis verlangt, dass konkurrierende Erklärungen geprüft und unabhängige Vorhersagen bestätigt werden.',
        },
        {
          q: 'Eine Habitat-Planerin fragt, ob ihr Habitat wegen dieser Studien ein künstliches Erdmagnetfeld braucht. Was ist die ehrliche Antwort?',
          a: ['Ja, die Befunde an Tieren gelten auch für die Besatzung', 'Nein, die Befunde schließen eine Wirkung auf Menschen aus', 'Ja, zur Vorsicht ist der Bedarf damit ausreichend belegt', 'Offen, aus diesen Tierdaten lässt sich das nicht ableiten'],
          correct: 3,
          why: 'Die Studien betreffen Taufliegen und Planarien unter bestimmten Bedingungen. Sie belegen weder einen Bedarf noch schließen sie jede Wirkung aus – die Frage bleibt offen.',
        },
      ],
    }),
    unit({
      id: 'UNIT:BIO-MAGEXP-NOXIA-2',
      title: 'Ein sauberes Magnetfeld-Experiment planen',
      entryQuestion: 'Wie baut man ein Experiment, dessen Ergebnis man auch dann glauben kann, wenn es niemand erwartet hat?',
      takeaway: 'Ein belastbares Experiment legt Organismus, Genotyp, Feldexposition, Scheinkontrolle, Endpunkte, Stichprobe und Auswertung vorab fest, wiederholt unabhängig und berichtet Nullbefunde.',
      observation: ['Die Spule wird warm', 'Eine Spule, die ein Magnetfeld erzeugt, wird auch warm, brummt leicht und steht an einem anderen Platz im Labor als die Kontrollgruppe. Zeigen die Tiere in der Spule später einen Unterschied – war es das Feld, die Wärme, die Vibration oder der Platz?'],
      explanations: [
        ['EXPOSITION', 'Die Exposition messen, nicht annehmen', 'Feldstärke, Richtung, Zeitverlauf und Dauer werden am Ort der Tiere gemessen und protokolliert. Auch Störfelder durch Geräte im Raum gehören dazu. Ohne gemessene Exposition lässt sich ein Ergebnis weder vergleichen noch wiederholen.'],
        ['KONTROLLE', 'Scheinexposition, Zufall und Verblindung', 'Die Kontrollgruppe sitzt in einem baugleichen Apparat, der alles gleich macht außer dem Feld – etwa mit gegenläufig gewickelten Spulen, die Wärme und Geräusch erzeugen, deren Felder sich aber aufheben. Tiere werden zufällig zugeteilt, und wer misst, weiß nicht, welche Gruppe vor ihm liegt.'],
        ['AUSWERTUNG', 'Endpunkte vorab, Replikation, Nullbefunde', 'Endpunkte und Auswertung werden vor dem Versuch festgelegt. Wer zehn Endpunkte mit je 5 % Irrtumswahrscheinlichkeit prüft, erhält auch ohne jeden Effekt mit rund 40 % Wahrscheinlichkeit mindestens einen „signifikanten“ Befund (1 − 0,95¹⁰ ≈ 0,40). Unabhängige Wiederholung in einem anderen Labor und das Berichten von Nullbefunden schützen davor, Zufall für Wirkung zu halten.'],
      ],
      exercise: [
        'Versuchsplan skizzieren',
        'Plane ein Experiment, das prüft, ob ein abgeschirmtes Magnetfeld die Lauffähigkeit einer Fliegenlinie verändert. Nenne Organismus und Genotyp, Feldbedingungen, Kontrollgruppe, Endpunkt, Gruppengröße und was du tust, wenn kein Effekt auftritt.',
        'Beispiel: männliche Fliegen zweier Genotypen; Feld abgeschirmt (gemessen am Käfig) gegen Scheinapparat mit gleichem Aufbau; zufällige Zuteilung, verblindete Messung; ein vorab festgelegter Hauptendpunkt (Lauftest an festen Tagen); Gruppengröße vorab begründet; zweite unabhängige Kohorte; ein Nullbefund wird mit gleicher Sorgfalt berichtet wie ein positiver.',
      ],
      quiz: [
        {
          q: 'Du prüfst zehn Endpunkte, jeden mit 5 % Irrtumswahrscheinlichkeit, und es gibt in Wahrheit keinen Effekt. Wie wahrscheinlich ist es ungefähr, trotzdem mindestens einen „signifikanten“ Befund zu erhalten?',
          a: ['5 %', '10 %', '40 %', '100 %'],
          correct: 2,
          why: 'Die Wahrscheinlichkeit, dass alle zehn Tests unauffällig bleiben, ist 0,95¹⁰ ≈ 0,60. Mindestens ein Zufallstreffer tritt also in rund 40 % der Fälle auf – deshalb Endpunkte vorab festlegen.',
        },
        {
          q: 'Warum sitzt die Kontrollgruppe in einem baugleichen Scheinapparat statt einfach ohne Gerät daneben?',
          a: ['Damit sich beide Gruppen nur im Magnetfeld unterscheiden', 'Damit beide Gruppen dieselbe Feldstärke erhalten', 'Damit die Kontrollgruppe vor dem Erdfeld geschützt ist', 'Damit für den Versuch weniger Tiere gebraucht werden'],
          correct: 0,
          why: 'Nur wenn sich die Gruppen allein im Feld unterscheiden, lässt sich ein Unterschied dem Feld zuordnen. Alle anderen Gerätewirkungen müssen in beiden Gruppen gleich sein.',
        },
        {
          q: 'Ein zweites, unabhängiges Labor wiederholt deinen Versuch und findet keinen Effekt. Was ist der richtige nächste Schritt?',
          a: ['Den eigenen Befund verwerfen, weil er nun widerlegt ist', 'Den Nullbefund berichten und die Bedingungen vergleichen', 'Den eigenen Befund behalten, weil er zuerst erhoben wurde', 'Weitere Endpunkte testen, bis einer signifikant wird'],
          correct: 1,
          why: 'Ein Nullbefund ist Information. Er kann auf Zufall im ersten Versuch, auf andere Bedingungen oder auf eine echte Kontextabhängigkeit hinweisen – das klärt man offen, nicht durch Weglassen oder Nachsuchen.',
        },
      ],
    }),
  ],
};

export const noxiaPrerequisiteLearningPaths: LearningPath[] = [
  noxiaSmeltingLearningPath,
  noxiaRobotFabricationLearningPath,
  noxiaPrecisionInstrumentationLearningPath,
  ecoCollateralLearningPath,
  ecoArbitrageLearningPath,
  ecoLandValueLearningPath,
  noxiaCurvatureLearningPath,
  noxiaMagnetobiologyExperimentDesignLearningPath,
];
