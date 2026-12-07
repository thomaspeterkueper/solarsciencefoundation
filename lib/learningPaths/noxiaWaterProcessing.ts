import type { LearningPath } from '../learningPaths';
import { quiz } from './quizAuthoring';

/**
 * SSF foundation path for NOXIA's canonical water-processing unlock.
 * NOXIA owns unlock semantics; the Knowledge Graph owns the canonical learning-module identity;
 * SSF owns the didactic implementation.
 */
export const noxiaWaterProcessingLearningPath: LearningPath = {
  id: 'PATH:SSF:NOX-WATER-PROCESSING-0001',
  title: 'Wie wird aus Rohwasser nutzbares Wasser?',
  subtitle: 'Erkennen, was im Wasser steckt, die passende Trennmethode wählen und eine Aufbereitungskette zusammenstellen.',
  status: 'prototype',
  sourceModuleId: 'SSF-NOX-WATER-0001',
  kxfModuleId: 'LRN:SSF:NOX-WATER-PROCESSING',
  domainsNeeded: ['KD:CHEMISTRY', 'KD:PHYSICS', 'KD:ENVIRONMENT'],
  suppliedBy: {
    knowledgeGraph: [
      'Grundlagen zu Stoffgemischen, Teilchengrößen, Lösungen und Membrantransport',
      'Fachliche Voraussetzungen und Begriffsrelationen',
      'Kanonische Lernmodul-Identität LRN:SSF:NOX-WATER-PROCESSING (KG commit 81aad150ac7b2180b00e73daa90b57a523d9490e)',
    ],
    kueperCom: [],
    overtimeArchive: [],
    ssf: [
      'Problemorientierte Lernsequenz und NOXIA-Transfer',
      'Praktischer Trial-and-Error-Pfad zur Auswahl einer Aufbereitungskette',
      'Verständnisprüfung nach Beobachtung, Erklärung und Anwendung',
    ],
  },
  unlocks: ['UNL:NOX:water-processing'],
  units: [
    {
      id: 'UNIT:NOX-WATER-1',
      title: 'Was bedeutet eigentlich sauberes Wasser?',
      entryQuestion: 'Das Wasser sieht klar aus. Würdest du es deshalb trinken?',
      takeaway: 'Klares Wasser kann gelöste Stoffe und Mikroorganismen enthalten — Aussehen allein bestimmt die Wasserqualität nicht.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:NOX-WATER-2' },
      sections: [
        {
          id: 'OBS:NOX-WATER-ROHWASSER',
          kind: 'observation',
          title: 'Drei Gläser, drei Probleme',
          summary: 'Ein Glas enthält sichtbaren Sand, eines klares Salzwasser und eines optisch klares, mikrobiell belastetes Wasser. Alle drei können ähnlich aussehen, benötigen aber unterschiedliche Behandlung.',
          depthPoints: 5,
        },
        {
          id: 'EXP:NOX-WATER-ANALYSE',
          kind: 'exercise',
          title: 'Erst untersuchen, dann behandeln',
          summary: 'Ordne mögliche Belastungen drei Gruppen zu: Schwebstoffe, gelöste Stoffe und Mikroorganismen. Entscheide anschließend, welche Informationen du vor der Wahl eines Verfahrens brauchst.',
          depthPoints: 8,
        },
        {
          id: 'EXPL:NOX-WATER-QUALITAET',
          kind: 'explanation',
          title: 'Wasserqualität ist kein einzelner Messwert',
          summary: 'Partikel können mechanisch zurückgehalten werden. Gelöste Ionen passieren gewöhnliche Filter. Mikroorganismen können unsichtbar sein. Deshalb beginnt Wasseraufbereitung mit der Frage, welche Stoffe oder Organismen entfernt werden müssen.',
          depthPoints: 8,
        },
        {
          id: 'QUIZ:NOX-WATER-1',
          kind: 'quiz',
          title: 'Kann man klares Wasser automatisch trinken?',
          summary: quiz([
            {
              q: 'Ein klares Wasser aus unbekannter Quelle soll genutzt werden. Welche Entscheidung ist fachlich sinnvoll?',
              a: ['Es trinken, weil klares Wasser keine Belastung enthält', 'Es auf gelöste Stoffe und Mikroorganismen untersuchen', 'Es durch ein feines Sieb gießen und danach trinken', 'Es einen Tag stehen lassen, bis sich alles abgesetzt hat'],
              correct: 1,
              why: 'Gelöste Stoffe und Mikroorganismen sind mit bloßem Auge nicht erkennbar. Sieb und Absetzen erfassen nur Partikel, deshalb steht die Untersuchung vor der Wahl des Verfahrens.',
            },
            {
              q: 'Warum kann optisch klares Wasser trotzdem ungeeignet sein?',
              a: ['Gelöste Stoffe und Keime trüben es oft nicht sichtbar', 'Klares Wasser enthält grundsätzlich zu wenig Sauerstoff', 'Belastetes Wasser wird erst beim Erwärmen trüb', 'Nur gefärbtes Wasser enthält gelöste Stoffe'],
              correct: 0,
              why: 'Klarheit sagt nur, dass wenig Licht gestreut wird. Gelöste Ionen und geringe Keimzahlen verändern das Aussehen nicht merklich.',
            },
            {
              q: 'Ein zweites klares Wasser enthält viel gelöstes Salz. Was folgt daraus?',
              a: ['Ein feiner Partikelfilter macht es zu Süßwasser', 'Klares Salzwasser ist durch das Salz keimfrei', 'Das Aussehen reicht zur Beurteilung nicht aus', 'Das Salz setzt sich mit der Zeit am Boden ab'],
              correct: 2,
              why: 'Gelöste Ionen sind unsichtbar, passieren Partikelfilter und setzen sich in einer ungesättigten Lösung nicht ab. Salz macht Wasser auch nicht automatisch keimfrei.',
            },
          ]),
          depthPoints: 5,
        },
      ],
    },
    {
      id: 'UNIT:NOX-WATER-2',
      title: 'Trennen, adsorbieren, desinfizieren',
      entryQuestion: 'Warum gibt es nicht einfach einen Filter, der jedes Wasserproblem löst?',
      takeaway: 'Ein Aufbereitungsverfahren wirkt nur gegen bestimmte Arten von Belastung — deshalb werden Verfahren zu Prozessketten kombiniert.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:NOX-WATER-3' },
      sections: [
        {
          id: 'EXPL:NOX-WATER-MECHANISCH',
          kind: 'explanation',
          title: 'Sedimentation und Filtration',
          summary: 'Größere und dichtere Partikel können sich absetzen; Filter halten Teilchen oberhalb ihrer wirksamen Porengröße zurück. Gelöstes Salz verschwindet dadurch jedoch nicht.',
          depthPoints: 8,
        },
        {
          id: 'EXPL:NOX-WATER-ADSORPTION',
          kind: 'explanation',
          title: 'Adsorption: Stoffe an Oberflächen binden',
          summary: 'Materialien wie Aktivkohle besitzen eine große innere Oberfläche. Bestimmte gelöste organische Stoffe können daran gebunden werden. Adsorption ist keine universelle Entsalzung.',
          depthPoints: 8,
        },
        {
          id: 'EXPL:NOX-WATER-DESINFEKTION',
          kind: 'explanation',
          title: 'Desinfektion löst ein anderes Problem',
          summary: 'Desinfektion soll Mikroorganismen inaktivieren oder ihre Zahl ausreichend reduzieren. Sie entfernt nicht automatisch Salze, Sand oder alle chemischen Verunreinigungen.',
          depthPoints: 8,
        },
        {
          id: 'EXP:NOX-WATER-FILTER',
          kind: 'experiment',
          title: 'Was kann ein Filter wirklich?',
          summary: 'Probiere mechanische Trennung an einem Stoffgemisch aus und beobachte, welche Bestandteile zurückgehalten werden. Entscheidend ist anschließend die Frage: Was ist noch im Wasser, obwohl man es nicht mehr sieht?',
          interactive: true,
          depthPoints: 10,
        },
        {
          id: 'QUIZ:NOX-WATER-2',
          kind: 'quiz',
          title: 'Verfahren passend zum Problem',
          summary: quiz([
            {
              q: 'Trübes Wasser enthält Partikel und Mikroorganismen. Welche Kombination geht beide Belastungen am direktesten an?',
              a: ['Erst Sedimentation, danach ein grobes Sieb', 'Erst Adsorption, danach Sedimentation', 'Erst Desinfektion, danach keine Filtration', 'Erst Filtration, danach Desinfektion'],
              correct: 3,
              why: 'Filtration hält Partikel zurück, Desinfektion wirkt gegen Mikroorganismen. Die Reihenfolge zählt: Trübstoffe können Keime abschirmen und die Desinfektion schwächen.',
            },
            {
              q: 'Warum werden Filtration, Adsorption und Desinfektion unterschieden?',
              a: ['Sie entfernen Salze unterschiedlich schnell', 'Sie wirken gegen verschiedene Belastungsarten', 'Sie unterscheiden sich nur im Energiebedarf', 'Sie sind drei Stufen desselben Siebprinzips'],
              correct: 1,
              why: 'Partikel, bestimmte gelöste Stoffe und Mikroorganismen brauchen unterschiedliche Wirkprinzipien. Keines der drei Verfahren ist eine allgemeine Entsalzung.',
            },
            {
              q: 'Nach Filtration und Desinfektion bleibt eine problematische organische Spur im Wasser. Welches Prinzip ergänzt die Kette sinnvoll?',
              a: ['Adsorption an einem Material wie Aktivkohle', 'Sedimentation in einem größeren Absetzbecken', 'Filtration durch ein zusätzliches Partikelsieb', 'Desinfektion mit einer längeren Einwirkzeit'],
              correct: 0,
              why: 'Viele gelöste organische Stoffe binden an die große innere Oberfläche von Aktivkohle. Absetzen und Sieben erfassen gelöste Stoffe nicht, Desinfektion zielt auf Mikroorganismen.',
            },
          ]),
          depthPoints: 5,
        },
      ],
    },
    {
      id: 'UNIT:NOX-WATER-3',
      title: 'Wenn Stoffe wirklich gelöst sind',
      entryQuestion: 'Meerwasser durch einen Kaffeefilter — wird daraus Süßwasser?',
      takeaway: 'Gelöste Salze erfordern andere Trennprinzipien als sichtbare Partikel, etwa Membranverfahren oder Phasenwechsel.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:NOX-WATER-4' },
      sections: [
        {
          id: 'EXPL:NOX-WATER-RO',
          kind: 'explanation',
          title: 'Membranen und Umkehrosmose',
          summary: 'Bei geeigneten Membranverfahren werden Wasser und gelöste Stoffe aufgrund unterschiedlicher Durchlässigkeit getrennt. Umkehrosmose benötigt Druck und damit Energie; außerdem entsteht ein konzentrierter Reststrom.',
          depthPoints: 10,
        },
        {
          id: 'EXP:NOX-WATER-DESTILLATION',
          kind: 'experiment',
          title: 'Verdampfen und wieder kondensieren',
          summary: 'Verfolge den Phasenwechsel von flüssigem Wasser zu Dampf und zurück. Nichtflüchtige gelöste Salze bleiben dabei weitgehend zurück. Beobachte zugleich, warum Destillation Energie benötigt.',
          interactive: true,
          depthPoints: 10,
        },
        {
          id: 'EXPL:NOX-WATER-RESTSTROM',
          kind: 'explanation',
          title: 'Aufbereitung lässt Stoffe nicht verschwinden',
          summary: 'Trennung erzeugt neben dem gewünschten Wasser auch Rückstände: Filterkuchen, konzentrierte Sole oder beladene Adsorber. Eine reale Anlage muss deshalb auch mit diesen Stoffströmen umgehen.',
          depthPoints: 8,
        },
        {
          id: 'QUIZ:NOX-WATER-3',
          kind: 'quiz',
          title: 'Warum reicht ein normaler Filter nicht gegen Salz?',
          summary: quiz([
            {
              q: 'Salzhaltiges Wasser soll entsalzt werden. Welches Verfahren passt zum Problem?',
              a: ['Sedimentation in einem Absetzbecken', 'Mechanische Filtration durch Sand', 'Umkehrosmose mit passender Membran', 'Desinfektion mit einem Chlormittel'],
              correct: 2,
              why: 'Eine geeignete Umkehrosmose-Membran hält gelöste Ionen weitgehend zurück, braucht dafür aber Druck und Energie. Absetzen, Sandfilter und Desinfektion lassen das Salz im Wasser.',
            },
            {
              q: 'Warum entfernt ein gewöhnlicher Partikelfilter gelöstes Salz nicht?',
              a: ['Das Salz löst das Filtermaterial nach und nach auf', 'Das Salz verbindet sich im Filter wieder zu Kristallen', 'Das Salz ist nach dem Auflösen nicht mehr vorhanden', 'Die gelösten Ionen sind viel kleiner als die Poren'],
              correct: 3,
              why: 'Beim Auflösen verteilt sich Salz als einzelne Ionen im Wasser. Sie sind weiter vorhanden, aber viel zu klein, um an den Poren eines Partikelfilters hängen zu bleiben.',
            },
            {
              q: 'Eine Marsbasis entsalzt Wasser mit Umkehrosmose. Welche Systemfrage muss sie zusätzlich klären?',
              a: ['Wie das Salz in der Membran dauerhaft gespeichert wird', 'Wohin der konzentrierte Reststrom geleitet wird', 'Wie die Membran ohne Druckunterschied weiterarbeitet', 'Wann das Salz im gewonnenen Wasser wieder entsteht'],
              correct: 1,
              why: 'Umkehrosmose erzeugt neben dem gewonnenen Wasser eine konzentrierte Sole. Das Salz verschwindet nicht, und ohne Druck trennt die Membran nicht.',
            },
          ]),
          depthPoints: 5,
        },
      ],
    },
    {
      id: 'UNIT:NOX-WATER-4',
      title: 'Baue deine Aufbereitungskette',
      entryQuestion: 'Du hast nur begrenzte Energie und Wasser ist zu wertvoll zum Wegwerfen. Welche Prozesskette wählst du?',
      takeaway: 'Die beste Wasseraufbereitung ist keine maximale Technikliste, sondern eine zum Rohwasser und zum Ziel passende Prozesskette.',
      sections: [
        {
          id: 'EXP:NOX-WATER-CHAIN',
          kind: 'exercise',
          title: 'Trial and Error: die richtige Reihenfolge',
          summary: 'Stelle für verschiedene Rohwässer eine Behandlungskette zusammen. Teste Varianten und prüfe nach jedem Schritt: Welche Belastung wurde entfernt, welche bleibt, wie viel Energie wird benötigt und welcher Reststoff entsteht?',
          interactive: true,
          depthPoints: 15,
        },
        {
          id: 'EXPL:NOX-WATER-RECYCLING',
          kind: 'explanation',
          title: 'Auf dem Mars wird Abwasser wieder Rohwasser',
          summary: 'In geschlossenen oder ressourcenarmen Systemen ist gebrauchtes Wasser eine Rohwasserquelle. Je höher die Rückgewinnung, desto weniger neues Wasser muss bereitgestellt werden — zugleich steigen Anforderungen an Überwachung, Energie und Prozesssicherheit.',
          depthPoints: 10,
        },
        {
          id: 'EXAMPLE:NOX-WATER-MARS',
          kind: 'example',
          title: 'NOXIA: Von der Quelle zum Kreislauf',
          summary: 'Eine Basis kann Eis, salzhaltiges Wasser oder Recyclingwasser nutzen. Die sinnvolle Anlage hängt von der jeweiligen Belastung ab. Mit diesem Verständnis kann NOXIA die basale Wasseraufbereitung freischalten.',
          depthPoints: 8,
        },
        {
          id: 'QUIZ:NOX-WATER-FINAL',
          kind: 'quiz',
          title: 'Kannst du eine Prozesskette begründen?',
          summary: quiz([
            {
              q: 'Ein Rohwasser enthält Partikel, gelöste Salze und mögliche Mikroorganismen. Welche Kette ist als Lernmodell am plausibelsten?',
              a: ['Vorfiltration, Entsalzung, Desinfektion', 'Sedimentation, Vorfiltration, Feinfilter', 'Desinfektion, Adsorption, Sedimentation', 'Adsorption, Vorfiltration, Desinfektion'],
              correct: 0,
              why: 'Jede Belastungsart braucht ein passendes Wirkprinzip. Nur die Kette mit Entsalzung erfasst auch das gelöste Salz; die Vorfiltration schützt zugleich die Membran.',
            },
            {
              q: 'Was ist das zentrale Prinzip beim Entwurf einer Aufbereitungskette?',
              a: ['Möglichst viele verfügbare Verfahren hintereinander schalten', 'Immer mit dem energieärmsten Verfahren allein auskommen', 'Verfahren nach Rohwasser und Zielqualität auswählen', 'So lange filtern, bis das Wasser vollkommen klar aussieht'],
              correct: 2,
              why: 'Die Kette richtet sich nach der konkreten Belastung und dem Ziel. Mehr Technik kostet Energie und Wartung, und Klarheit allein belegt keine Wasserqualität.',
            },
            {
              q: 'Eine Marsbasis kann dieselbe Zielqualität mit zwei Prozessketten erreichen. Was sollte sie zusätzlich vergleichen?',
              a: ['Anzahl, Größe und Gewicht der eingebauten Filter', 'Anschaffungspreis und Lieferzeit der beiden Anlagen', 'Leistung der jeweils größten Einzelkomponente', 'Energiebedarf, Rückgewinnung und Restströme'],
              correct: 3,
              why: 'Bei gleicher Zielqualität entscheidet im geschlossenen System vor allem der laufende Betrieb: wie viel Energie nötig ist, wie viel Wasser zurückkommt und welche Reststoffe anfallen.',
            },
          ]),
          depthPoints: 8,
        },
      ],
    },
  ],
};
