/**
 * KUEPER · Solar Science Foundation (SSF)
 * Path:      lib/learningPaths.ts
 * Repo:      github.com/thomaspeterkueper/solarsciencefoundation/blob/main/lib/learningPaths.ts
 * Name:      Learning Paths registry
 * Version:   1.3.8
 * Created:   2026-07-03
 * Modified:  2026-07-15 21:00 CEST
 * Depends:   —
 */

import type { LearningEvidenceLevel } from './learningEvidence';
import { examQuiz } from './learningPaths/noxiaExamQuizzes';
export type { LearningEvidenceLevel };

export type LearningPathSection = {
  id: string;
  kind: 'observation' | 'explanation' | 'example' | 'exercise' | 'experiment' | 'quiz' | 'branch';
  title: string;
  summary: string;
  optional?: boolean;
  depthPoints?: number;
  /** True if this section contains interactive/audio elements (Web Audio API, Canvas) */
  interactive?: boolean;
  /** Interactive id resolved via getLearningInteractive() (e.g. 'gravitationsbrunnen') */
  interactiveId?: string;
  /**
   * Optional image for observation cards.
   * Path relative to /public — e.g. "/images/observations/kaffeetasse-tku.jpg"
   * Convention: suffix -tku = photo by Thomas Küper
   */
  image?: {
    src: string;
    alt: string;
    credit?: string;
  };
  /**
   * Optional worked solution for exercise sections. Rendered collapsed behind
   * a "Lösung zeigen" button so learners can try the task first.
   */
  solution?: string;
  /**
   * Evidence level for sections that make historical claims or reconstruct
   * historical practice (see docs/SSF-BELEGSTUFEN.md). Timeless subject matter
   * (mathematics, physics) carries no evidence level.
   * - 'quelle':          what a historical text, find or inscription itself attests
   * - 'forschung':       what research infers or reconstructs from the sources
   * - 'rekonstruktion':  what SSF reconstructs didactically (models, exercises, hands-on tasks)
   */
  evidence?: LearningEvidenceLevel;
};



export type LearningPathUnit = {
  id: string;
  title: string;
  /** The question displayed to the learner — no discipline label */
  entryQuestion?: string;
  /**
   * Short insight shown after the quiz is completed.
   * One sentence, written as a realisation — not a summary.
   * Example: "Dehnung ist keine Zahl — sie ist ein Verhältnis."
   */
  takeaway?: string;
  gate?: {
    type: 'quiz_all_correct';
    unlocksUnitId?: string;
  };
  sections: LearningPathSection[];
};

export type LearningPath = {
  id: string;
  title: string;
  subtitle: string;
  status: 'prototype' | 'active';
  sourceModuleId: string;
  kxfModuleId: string;
  domainsNeeded: string[];
  suppliedBy: {
    knowledgeGraph: string[];
    kueperCom: string[];
    overtimeArchive: string[];
    ssf: string[];
  };
  unlocks: string[];
  units: LearningPathUnit[];
};

export const learningPaths: LearningPath[] = [
  {
    id: 'PATH:SSF:PHY-WAVE-SPECTRUM-0001',
    title: 'Was Schwingungen erzählen',
    subtitle: 'Von der klingenden Kaffeetasse zu Sternspektren: Schwingungsstruktur als Informationsträger.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-1101',
    kxfModuleId: 'LRN:SSF:PHY-1101',
    domainsNeeded: ['KD:PHYS-WAVE', 'KD:PHYS-ACOUSTICS', 'KD:ASTRO-SPEC', 'KD:LANG-SCI'],
    suppliedBy: {
      knowledgeGraph: [
        'Knowledge Domain IDs and level scale',
        'Prerequisite links',
        'Unlock mapping to NOXIA capabilities'
      ],
      kueperCom: [
        'Published foundation document about waves, spectra or scientific observation',
        'Stable source URL and public citation metadata'
      ],
      overtimeArchive: [
        'Optional archive reference for spectroscopy / acoustic observation',
        'Epistemic marker profile if archive text is used'
      ],
      ssf: [
        'Didactic sequencing and entry questions (no discipline labels)',
        'Personal observations and photos by Thomas Kueper (Kontrakomologie, Kaffeetasse, Jalousie)',
        'Interactive experiments: Web Audio (cup resonance, wave mixer), Canvas wave viz, light spectrum slider',
        'Mini-experiment instructions for physical props (cup + spoon, marble, prism/CD)',
        'Quiz gates, optional branches, depth scoring'
      ]
    },
    unlocks: ['SENSOR:SPECTRAL', 'MISSION:OBSERVATION-DECK'],
    units: [
      {
        id: 'UNIT:KLANG',
        title: 'Klang & Resonanz',
        entryQuestion: 'Warum klingt eine Kaffeetasse anders, je nachdem wie voll sie ist?',
        takeaway: 'Der Ton einer Kaffeetasse entsteht durch eine stehende Welle in der Luftsäule über dem Wasser. Je mehr Wasser, desto kürzer die Luftsäule — desto höher der Ton. Dasselbe Prinzip steckt in Orgelpfeifen, Flöten und Stimmgabeln.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:LICHT' },
        sections: [
          {
            id: 'OBS:KAFFEETASSE',
            kind: 'observation',
            title: 'Die klingende Tasse',
            summary: 'Klopf mit einem Löffel leicht an eine halb gefüllte Kaffeetasse. Dann trink die Hälfte. Klopf nochmal. Der Ton ist jetzt tiefer — obwohl die Tasse schwerer ist, nicht leichter. Warum bestimmt die Flüssigkeit die Tonhöhe, wenn es doch die Tasse ist die schwingt?',
            image: {
              src: '/images/observations/kaffeetasse-tku.jpg',
              alt: 'Weiße Porzellanasse mit Goldverzierung, Untertasse und Löffel auf Holztisch',
              credit: 'Thomas Kueper'
            },
            depthPoints: 5
          },
          {
            id: 'EXP:KAFFEETASSE',
            kind: 'experiment',
            title: 'Experiment: Die Tasse als Resonator',
            summary: 'Verschiebe den Füllstand-Slider von 0% bis 100%. Höre wie der Ton steigt je voller die Tasse wird. Verändere auch Breite und Wanddicke: breitere Tasse klingt tiefer, dickere Wände ebenfalls. Klicke "Ton abspielen" um den echten Ton zu hören.',
            interactive: true,
            depthPoints: 8
          },
          {
            id: 'QUIZ:KLANG',
            kind: 'quiz',
            title: 'Quiz: Resonanz und Luftsäule',
            summary: 'Warum klingt eine volle Tasse höher als eine leere? Was passiert wenn man Wasser einfriert — klingt sie dann anders? Was hat eine Tasse mit einer Orgelpfeife gemeinsam?',
            depthPoints: 12
          }
        ]
      },
      {
        id: 'UNIT:LICHT',
        title: 'Licht als Informationsträger',
        entryQuestion: 'Was erzählt uns Licht — über Dinge, die wir nie berühren werden?',
        takeaway: 'Licht ist eine Welle: Es beugt sich an Spalten und Gittern und lässt sich in Farben zerlegen. Jede Farbe hat eigene Wellenlänge, Frequenz und Energie (c = λ · f, E = h · f). Jedes Element absorbiert und sendet charakteristische Linien, wie die Fraunhofer-Linien im Sonnenspektrum zeigen, und der Doppler-Effekt verschiebt sie je nach Bewegung der Quelle. So verrät Licht Zusammensetzung, Temperatur und Bewegung ferner Objekte.',
        sections: [
          {
            id: 'OBS:JALOUSIE',
            kind: 'observation',
            title: 'Beobachtung: Licht durch Jalousienritze',
            summary: 'Beugung und Farbsäume an Lichtstreifen — Licht verhält sich wie eine Welle.',
            image: {
              src: '/images/observations/rolladen-tku.jpg',
              alt: 'Rolladen-Lamellen mit Lichtstreifen — sichtbare Spektren durch Beugung und Dispersion',
              credit: 'Thomas Kueper'
            },
            depthPoints: 4
          },
          {
            id: 'OBS:CD-SPEKTRUM',
            kind: 'observation',
            title: 'Beobachtung: CD im Sonnenlicht',
            summary: 'Eine CD zerlegt weißes Sonnenlicht in alle Farben des Spektrums — nicht durch Brechung wie ein Prisma, sondern durch Interferenz an den winzigen Rillen des Beugungsgitters.',
            image: {
              src: '/images/observations/cd-spektrum-tku.jpg',
              alt: 'CD an einer Hauswand im Sonnenlicht — das gesamte sichtbare Spektrum als Interferenzmuster sichtbar',
              credit: 'Thomas Kueper'
            },
            optional: true,
            depthPoints: 4
          },
          {
            id: 'EXP:LICHTSPEKTRUM',
            kind: 'experiment',
            title: 'Experiment 3: Licht als Frequenz',
            summary: 'Wellenlängen-Slider 380–700 nm mit Farbe, Frequenz (THz) und Energie (eV) live. Fraunhofer-Linien annotiert.',
            interactive: true,
            depthPoints: 4
          },
          {
            id: 'EXP:ABSORPTIONSLINIEN',
            kind: 'explanation',
            title: 'Absorptionslinien: Fingerabdruck der Elemente',
            summary: 'Fraunhofer-Linien im Sonnenspektrum. Jedes Element absorbiert charakteristische Frequenzen.',
            depthPoints: 8
          },
          {
            id: 'OBS:DOPPLER-AUTO',
            kind: 'observation',
            title: 'Beobachtung: Doppler-Effekt im Straßenverkehr',
            summary: 'Ton eines Autos: höher beim Näherkommen, tiefer beim Entfernen. Bei Licht: blau/rot statt höher/tiefer.',
            depthPoints: 3
          },
          {
            id: 'BRANCH:LICHTPHYSIK',
            kind: 'branch',
            title: 'Seitenast: Licht physikalisch',
            summary: 'c = lambda mal f, E = h mal f, Wien-Gesetz: Farbe als Thermometer für Sterntemperatur.',
            optional: true,
            depthPoints: 10
          },
          {
            id: 'QUIZ:LICHT',
            kind: 'quiz',
            title: 'Quiz Spektren',
            summary: 'Drei Fragen: Vakuum-Ausbreitung, Lichtlaufzeit (Zeitmaschine), Fraunhofer-Linien (Fingerabdruck).',
            depthPoints: 18
          }
        ]
      }
    ]
  },
  {
    id: 'PATH:SSF:PHY-SKY-0001',
    title: 'Warum ist der Himmel blau',
    subtitle: 'Von Rayleigh-Streuung zu Sonnenuntergängen und Mondfinsternissen — dasselbe Prinzip, zwei Perspektiven.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-1103',
    kxfModuleId: 'LRN:SSF:PHY-1103',
    domainsNeeded: ['KD:PHYS-WAVE', 'KD:PHYS-OPTICS', 'KD:ASTRO-ATMO'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite link to PATH:SSF:PHY-WAVE-SPECTRUM-0001', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: ['Rayleigh-Experiment (lambda^-4 live)', 'Atmosphären-Weglängen-Slider', 'Seitenast Mie-Streuung']
    },
    unlocks: ['SENSOR:ATMOSPHERE', 'NAV:ORBITAL'],
    units: [
      {
        id: 'UNIT:HIMMEL-BLAU',
        title: 'Warum blau?',
        entryQuestion: 'Warum ist der Himmel blau — obwohl das Sonnenlicht weiß ist?',
        takeaway: 'Blaues Licht wird von Luftmolekülen ~6× stärker gestreut als rotes — deshalb kommt es von überall, und der Himmel erscheint blau.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:UNTERGANG-ROT' },
        sections: [
          { id: 'OBS:HIMMEL', kind: 'observation', title: 'Beobachtung: Der blaue Himmel', summary: 'Schau in den Himmel — blau. Die Sonne: weißlich. Dasselbe Licht, zwei Farben. Warum?', depthPoints: 4 },
          { id: 'EXP:RAYLEIGH', kind: 'experiment', title: 'Experiment: Rayleigh-Streuung', summary: 'Wellenlängen-Slider: Streuungsintensität steigt mit lambda^-4. Balkendiagramm live.', interactive: true, depthPoints: 8 },
          { id: 'BRANCH:NICHT-VIOLETT', kind: 'branch', title: 'Seitenast: Warum nicht violett?', summary: 'Drei Gründe: Sonnenspektrum, Augenempfindlichkeit, Ozonabsorption.', optional: true, depthPoints: 10 },
          { id: 'QUIZ:HIMMEL-BLAU', kind: 'quiz', title: 'Quiz Rayleigh', summary: 'Warum blau, was ist lambda^-4, warum nicht violett.', depthPoints: 15 }
        ]
      },
      {
        id: 'UNIT:UNTERGANG-ROT',
        title: 'Warum rot beim Untergang?',
        entryQuestion: 'Warum ist die Sonne beim Untergang rot — obwohl sie mittags weiß ist?',
        takeaway: 'Derselbe Mechanismus, längerer Weg — das Blau ist weggefiltert, was bleibt ist Rot. Der blaue Himmel und der rote Untergang sind zwei Seiten derselben Münze.',
        sections: [
          { id: 'OBS:UNTERGANG', kind: 'observation', title: 'Beobachtung: Sonnenuntergang', summary: 'Dieselbe Sonne, verschiedene Farben — der Weg durch die Atmosphäre entscheidet.', depthPoints: 4 },
          { id: 'EXP:WEGLAENGE', kind: 'experiment', title: 'Experiment: Sonnenwinkel und Farbe', summary: 'Winkel-Slider 2-90 Grad: Wegstrecke und Sonnenfarbe live auf Canvas.', interactive: true, depthPoints: 8 },
          { id: 'BRANCH:MIE', kind: 'branch', title: 'Seitenast: Mie-Streuung', summary: 'Größere Partikel (Staub, Asche) streuen anders — Vulkanasche und spektakuläre Untergang.', optional: true, depthPoints: 8 },
          { id: 'QUIZ:UNTERGANG-ROT', kind: 'quiz', title: 'Quiz Weglänge', summary: 'Warum längerer Weg, welche Wellenlänge bleibt, Mondfinsternis.', depthPoints: 18 }
        ]
      }
    ]
  },
  {
    id: 'PATH:SSF:MAT-ERROR-0001',
    title: 'Wie genau wissen wir was wir messen',
    subtitle: 'Fehlerfortpflanzung: Warum der Exponent entscheidet — und wie man den Engpass einer Messung findet.',
    status: 'prototype',
    sourceModuleId: 'SSF-MAT-1101',
    kxfModuleId: 'LRN:SSF:MAT-1101',
    domainsNeeded: ['KD:MAT-CALCULUS', 'KD:MAT-ANALYSIS', 'KD:PHYS-MEASURE'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: ['Kugeldichte-Experiment mit Fehler-Balken live', 'Allgemeiner Fehler-Builder (3 Variablen)', 'Seitenast: Gauß vs. lineare Addition']
    },
    unlocks: ['SENSOR:PRECISION', 'ANALYSIS:ERROR'],
    units: [
      {
        id: 'UNIT:FEHLER-FORTPFLANZUNG',
        title: 'Fehler pflanzen sich fort',
        entryQuestion: 'Wenn jede Messung ungenau ist — wie ungenau ist dann das Ergebnis?',
        takeaway: 'Messfehler addieren sich nicht einfach. Bei Potenzen wird der relative Fehler mit dem Exponenten multipliziert, deshalb zählt der Radius in ρ ∝ m / r³ dreimal so stark wie die Masse. Die Summe der Beträge liefert den ungünstigsten Fall, die quadratische Addition den statistisch typischen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:FEHLER-BUILDER' },
        sections: [
          { id: 'OBS:BACKFEHLER', kind: 'observation', title: 'Beobachtung: Backrezept', summary: 'Waage +-5g, Ofen +-10 Grad — addieren sich diese Fehler einfach?', depthPoints: 3 },
          { id: 'EXP:KUGELDICHTE', kind: 'experiment', title: 'Experiment: Kugeldichte', summary: 'Slider für m, Deltam, r, Deltar — Fehler-Balken zeigen m- und r-Beitrag live. Exponent 3 macht den Unterschied.', interactive: true, depthPoints: 6 },
          { id: 'BRANCH:BETRAEGE', kind: 'branch', title: 'Seitenast: Warum Beträge?', summary: 'Linearer vs. Gaußscher Fehler — pessimistisch vs. statistisch.', optional: true, depthPoints: 8 },
          { id: 'QUIZ:FEHLER-1', kind: 'quiz', title: 'Quiz Fehlerfortpflanzung', summary: 'Exponent multipliziert, warum Beträge, welche Größe verbessern.', depthPoints: 15 }
        ]
      },
      {
        id: 'UNIT:FEHLER-BUILDER',
        title: 'Engpass finden',
        entryQuestion: 'Wie findet man den Engpass in jeder Messung?',
        takeaway: 'Den Gesamtfehler bestimmt die Größe mit dem größten Beitrag, also relativer Fehler mal Exponent. Dort lohnt sich eine genauere Messung; Verbesserungen an kleinen Beiträgen ändern das Ergebnis kaum.',
        sections: [
          { id: 'EXP:BUILDER', kind: 'experiment', title: 'Experiment: Allgemeiner Fehler-Builder', summary: 'Bis zu 3 Größen, Exponent und relativer Fehler einstellbar — Gesamt-Fehler und dominante Quelle live.', interactive: true, depthPoints: 6 },
          { id: 'QUIZ:FEHLER-2', kind: 'quiz', title: 'Quiz Fehler-Builder', summary: 'Formel einsetzen, Auslöschung bei Differenzen, n Faktoren mit gleichem Fehler.', depthPoints: 18 }
        ]
      }
    ]
  },
  {
    id: 'PATH:SSF:EL-DIODE-0001',
    title: 'Warum darf man eine Diode nicht einfach anschließen',
    subtitle: 'Kennlinie, Schleusenspannung, Lastgerade — warum der Arbeitspunkt alles entscheidet.',
    status: 'prototype',
    sourceModuleId: 'SSF-EL-1101',
    kxfModuleId: 'LRN:SSF:EL-1101',
    domainsNeeded: ['KD:EL-BASICS', 'KD:EL-SEMICONDUCTOR'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: ['Kennlinie-Canvas live (Us, rD Slider)', 'Arbeitspunkt + Lastgerade Canvas', 'Parallelwiderstand-Experiment']
    },
    unlocks: ['CIRCUIT:DIODE', 'SENSOR:CURRENT'],
    units: [
      {
        id: 'UNIT:KENNLINIE',
        title: 'Kennlinie & Schleusenspannung',
        entryQuestion: 'Was passiert wenn man eine Diode direkt an eine Batterie hängt?',
        takeaway: 'Eine Diode leitet in Durchlassrichtung erst oberhalb der Schleusenspannung (Silizium etwa 0,7 V, LED etwa 1,8 bis 3 V) und steigt dann steil an. Ohne Vorwiderstand würde der Strom sie zerstören, deshalb gehört immer eine Strombegrenzung davor.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:ARBEITSPUNKT' },
        sections: [
          { id: 'OBS:DIODE-ALLTAG', kind: 'observation', title: 'Beobachtung: Dioden im Alltag', summary: 'Fernbedienung, Ladegerät, LED — überall Dioden. Direktes Anschließen zerstört sie.', depthPoints: 3 },
          { id: 'EXP:KENNLINIE', kind: 'experiment', title: 'Experiment: Diodenkennlinie', summary: 'Us und rD als Slider — Kennlinie zeichnet sich live. Dioden-Typ-Erkennung (Ge, Si, Schottky, LED).', interactive: true, depthPoints: 6 },
          { id: 'QUIZ:KENNLINIE', kind: 'quiz', title: 'Quiz Kennlinie', summary: 'Warum kein Direktanschluss, was ist Us, was bedeutet 1/rD.', depthPoints: 15 }
        ]
      },
      {
        id: 'UNIT:ARBEITSPUNKT',
        title: 'Arbeitspunkt & Lastgerade',
        entryQuestion: 'Wo arbeitet die Diode wirklich — und was ändert ein Parallelwiderstand?',
        takeaway: 'Der Arbeitspunkt liegt dort, wo Kennlinie und Lastgerade der Schaltung sich schneiden. Quellspannung und Vorwiderstand verschieben die Lastgerade, ein Parallelwiderstand verändert die Stromverteilung. Das einfache Schleusenmodell mit konstantem UD hat Grenzen und muss gegen die Kennlinie geprüft werden.',
        sections: [
          { id: 'EXP:ARBEITSPUNKT', kind: 'experiment', title: 'Experiment: Lastgerade & Arbeitspunkt', summary: 'Uq, Rv, Rp Slider — Lastgerade und Kennlinie, AP als goldener Punkt live. Alle Ströme berechnet.', interactive: true, depthPoints: 7 },
          { id: 'BRANCH:MODELL', kind: 'branch', title: 'Seitenast: Warum bleibt UD bei US?', summary: 'Konsistenzprüfung des Schleusenmodells — wann es bricht.', optional: true, depthPoints: 8 },
          { id: 'QUIZ:ARBEITSPUNKT', kind: 'quiz', title: 'Quiz Arbeitspunkt', summary: 'Was ist AP, was ändert Rp, wie berechnet man Lastgerade.', depthPoints: 18 }
        ]
      }
    ]
  },
  {
    id: 'PATH:SSF:MAT-SERIES-0001',
    title: 'Wann hört eine unendliche Summe auf zu wachsen',
    subtitle: 'Von Zenons Paradoxon zur Fourier-Synthese: Konvergenz, Reihen und der Klang der Mathematik.',
    status: 'prototype',
    sourceModuleId: 'SSF-MAT-1102',
    kxfModuleId: 'LRN:SSF:MAT-1102',
    domainsNeeded: ['KD:MAT-ANALYSIS', 'KD:MAT-SERIES', 'KD:PHYS-WAVE'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: ['Geometrische Reihe: q-Slider Partialsummen live', 'Fourier-Synthesizer (Sägezahn/Rechteck/Dreieck, N=1..20, Web Audio)', 'Seitenast Taylor-Approximation sin(x)']
    },
    unlocks: ['SIGNAL:FOURIER', 'SENSOR:WAVE'],
    units: [
      {
        id: 'UNIT:GEOM-REIHE',
        title: 'Geometrische Reihe',
        entryQuestion: 'Wenn du immer die Hälfte der verbleibenden Strecke gehst — kommst du je an?',
        takeaway: 'Eine geometrische Reihe mit |q| < 1 hat trotz unendlich vieler Summanden die endliche Summe 1 / (1 − q). Deshalb erreicht man im Zenon-Paradoxon das Ziel. Bei |q| ≥ 1 divergiert die Reihe.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:FOURIER' },
        sections: [
          { id: 'OBS:ZENON', kind: 'observation', title: 'Zenons Paradoxon', summary: 'Unendlich viele Schritte — trotzdem endlich. Warum Zenon Unrecht hatte.', depthPoints: 4 },
          { id: 'EXP:REIHE', kind: 'experiment', title: 'Experiment: Geometrische Reihe', summary: 'q-Slider -0.99..0.99: Balken schrumpfen live, Grenzwert 1/(1-q) als Linie.', interactive: true, depthPoints: 6 },
          { id: 'BRANCH:KRITERIEN', kind: 'branch', title: 'Seitenast: Konvergenzkriterien', summary: 'Quotient, Wurzel, Leibniz — Entscheidungsbaum.', optional: true, depthPoints: 7 },
          { id: 'QUIZ:REIHE', kind: 'quiz', title: 'Quiz Reihen', summary: 'Summe 1+1/2+..., Leibniz-Kriterium, Wurzelkriterium.', depthPoints: 15 }
        ]
      },
      {
        id: 'UNIT:FOURIER',
        title: 'Fourier-Synthesizer',
        entryQuestion: 'Wie baut man aus runden Wellen eine eckige?',
        takeaway: 'Jede periodische Schwingung lässt sich als Summe von Sinuswellen aus Grundton und Obertönen darstellen. Mit mehr Obertönen nähern sich Rechteck, Dreieck und Sägezahn immer besser an. Das ist die Grundlage jedes Klangs und jedes additiven Synthesizers.',
        sections: [
          { id: 'OBS:SYNTHESIZER', kind: 'observation', title: 'Beobachtung: Synthesizer & Klang', summary: 'Jeder Klang ist eine Fourier-Reihe. Ein Synthesizer addiert Sinuswellen.', depthPoints: 3 },
          { id: 'EXP:FOURIER', kind: 'experiment', title: 'Experiment: Fourier-Synthesizer', summary: 'Sägezahn/Rechteck/Dreieck, N=1..20 Obertöne, Web Audio, 3 Canvas-Ansichten.', interactive: true, depthPoints: 8 },
          { id: 'BRANCH:TAYLOR', kind: 'branch', title: 'Seitenast: Taylor-Approximation', summary: 'sin(x) als Polynom — Polynomgrad-Slider, Approximation live auf dunklem Canvas.', optional: true, depthPoints: 8 },
          { id: 'QUIZ:FOURIER', kind: 'quiz', title: 'Quiz Fourier', summary: 'Satz von Fourier, N=1 klingt wie Sinus, Gibbs-Phänomen.', depthPoints: 18 }
        ]
      }
    ]
  },
  {
    id: 'PATH:SSF:MAT-DIFFGEO-0001',
    title: 'Wie beschreibt man eine Kurve die sich dreht',
    subtitle: 'Polarkurven, Bogenlange und Krümmung — von Schneckenhäusen zu Schmiegekreisen.',
    status: 'prototype',
    sourceModuleId: 'SSF-MAT-1103',
    kxfModuleId: 'LRN:SSF:MAT-1103',
    domainsNeeded: ['KD:MAT-CALCULUS', 'KD:MAT-GEOMETRY', 'KD:MAT-ANALYSIS'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: ['Polarkurven-Plotter (4 Kurven, phi-Slider, Animation)', 'Schmiegekreis live (3 Parameterkurven)', 'Seitenast: Koordinatenwahl']
    },
    unlocks: ['NAV:CURVATURE', 'SENSOR:GEODESIC'],
    units: [
      {
        id: 'UNIT:POLARKURVEN',
        title: 'Polarkurven',
        entryQuestion: 'Warum haben Schnecken und Sonnenblumen dieselbe Spirale?',
        takeaway: 'In Polarkoordinaten beschreibt man eine Kurve durch den Abstand r in Abhängigkeit vom Winkel φ. Spiralen, Kardioiden, Rosen und Lemniskaten werden dadurch einfach, und ein Kreis wie r = 6 cos φ bekommt eine kurze Formel. Polar wählt man bei Drehsymmetrie, kartesisch bei geraden Bewegungen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:BOGENLANGE' },
        sections: [
          { id: 'OBS:NATUR-SPIRALE', kind: 'observation', title: 'Beobachtung: Spiralen in der Natur', summary: 'Schneckenhaus, Sonnenblume, Weißkohlwirbel — alle folgen Polarkurven.', depthPoints: 4 },
          { id: 'EXP:POLARKURVEN', kind: 'experiment', title: 'Experiment: Polarkurven-Plotter', summary: 'Kardioide, Spirale, Rose(3), Lemniskate — phi-Slider zeichnet Kurve schrittweise. Animation-Button.', interactive: true, depthPoints: 6 },
          { id: 'BRANCH:COORDS', kind: 'branch', title: 'Seitenast: Koordinatenwahl', summary: 'Wann Polar, wann kartesisch? Umrechnung r=6cos(phi) zu Kreis.', optional: true, depthPoints: 7 },
          { id: 'QUIZ:POLAR', kind: 'quiz', title: 'Quiz Polarkurven', summary: 'Spirale geometrisch, Flächenformel, warum Polar einfacher.', depthPoints: 15 }
        ]
      },
      {
        id: 'UNIT:BOGENLANGE',
        title: 'Bogenlange & Krümmung',
        entryQuestion: 'Wie misst man eine Kurve — und wie stark biegt sie sich?',
        takeaway: 'Die Bogenlänge misst, wie lang eine Kurve ist, die Krümmung κ, wie stark sie sich biegt. Der Schmiegekreis an einem Punkt hat den Krümmungsradius 1 / κ. Ingenieure begrenzen ihn nach unten, etwa bei Bahnkurven.',
        sections: [
          { id: 'OBS:SCHIENE', kind: 'observation', title: 'Beobachtung: Eisenbahnkurven', summary: 'Krümmungsradius darf nicht zu klein sein — Ingenieure brauchen kappa an jedem Punkt.', depthPoints: 3 },
          { id: 'EXP:SCHMIEGEKREIS', kind: 'experiment', title: 'Experiment: Schmiegekreis live', summary: 'Parabel, Evolvente, Spirale — Punkt-Slider, Schmiegekreis als blauer Kreis live.', interactive: true, depthPoints: 7 },
          { id: 'QUIZ:KRUEMMUNG', kind: 'quiz', title: 'Quiz Krümmung', summary: 'Großer rK bedeutet, Trick bei Evolvente, warum Polar für Spirale.', depthPoints: 18 }
        ]
      }
    ]
  },
  {
    id: 'PATH:SSF:MAT-VEC-0001',
    title: 'Warum greift man eine Tür am Rand an',
    subtitle: 'Vektoren als Pfeile mit Richtung und Betrag — Skalarprodukt, Winkel, Kreuzprodukt und Drehmoment.',
    status: 'prototype',
    sourceModuleId: 'SSF-MAT-1104',
    kxfModuleId: 'LRN:SSF:MAT-1104',
    domainsNeeded: ['KD:MAT-VECTORS', 'KD:PHYS-MECH', 'KD:ENG-STATICS'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: ['Vektor-Rechner: Addition + Parallelogramm live auf Canvas', 'Skalarprodukt: Projektion + Winkel live', 'Drehmoment: Hebelarm + Winkel + Effizienz-Balken live', 'Seitenast Statik-Anwendung (Arbeit, schiefe Ebene)', 'Seitenast Kreuzprodukt-Berechnung (Determinante, Sarrus)']
    },
    unlocks: ['MECH:WORK', 'MECH:TORQUE', 'CIRCUIT:MOMENT'],
    units: [
      {
        id: 'UNIT:VEC-GRUNDLAGEN',
        title: 'Vektoren & Grundrechenarten',
        entryQuestion: 'Was ist der Unterschied zwischen 50 km/h und 50 km/h nach Norden?',
        takeaway: 'Ein Vektor hat Betrag und Richtung: 50 km/h nach Norden ist mehr Information als 50 km/h. Vektoren addiert man komponentenweise oder als Diagonale des Parallelogramms, den Betrag berechnet man mit dem Satz des Pythagoras.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:SKALARPRODUKT' },
        sections: [
          { id: 'OBS:KRAFT-RICHTUNG', kind: 'observation', title: 'Beobachtung: Kraft braucht Richtung', summary: 'Tisch auf Rollen — schräg drücken bewegt ihn in anderer Richtung als gerade. Eine Zahl reicht nicht.', depthPoints: 3 },
          { id: 'EXP:VEC-RECHNER', kind: 'experiment', title: 'Experiment: Vektor-Rechner', summary: 'ax, ay, bx, by als Slider — Parallelogramm-Addition live auf Canvas, Betrag berechnet.', interactive: true, depthPoints: 5 },
          { id: 'QUIZ:VEC-1', kind: 'quiz', title: 'Quiz Vektoren', summary: 'Skalar vs. Vektor, Betrag von (3,4), Kräftegleichgewicht.', depthPoints: 12 }
        ]
      },
      {
        id: 'UNIT:SKALARPRODUKT',
        title: 'Skalarprodukt & Winkel',
        entryQuestion: 'Wie viel Arbeit leistet eine Kraft — wenn sie nicht in Bewegungsrichtung zeigt?',
        takeaway: 'Das Skalarprodukt a · b = |a| · |b| · cos φ misst, wie weit zwei Vektoren in dieselbe Richtung zeigen. Bei 90° ist es null. Deshalb leistet nur die Kraftkomponente in Bewegungsrichtung Arbeit (W = F · s).',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:KREUZPRODUKT' },
        sections: [
          { id: 'OBS:KOFFER', kind: 'observation', title: 'Beobachtung: Koffer ziehen', summary: 'Schräger Griff — Winkel zwischen Kraft und Bewegung bestimmt Effizienz. Bei 90 Grad: keine Arbeit.', depthPoints: 3 },
          { id: 'EXP:SKALAR', kind: 'experiment', title: 'Experiment: Skalarprodukt live', summary: 'Winkel-Slider 0-180 Grad: Projektion und Skalarprodukt live. Bei 90 Grad: springt auf 0.', interactive: true, depthPoints: 5 },
          { id: 'BRANCH:STATIK', kind: 'branch', title: 'Seitenast: Statik-Anwendung', summary: 'Arbeit W=F*s, Leistung P=F*v, schiefe Ebene: Hangabtriebskraft als Projektion.', optional: true, depthPoints: 7 },
          { id: 'QUIZ:VEC-2', kind: 'quiz', title: 'Quiz Skalarprodukt', summary: 'Orthogonalit aet, Arbeit senkrechter Kraft, Winkel (3,0)*(0,4).', depthPoints: 15 }
        ]
      },
      {
        id: 'UNIT:KREUZPRODUKT',
        title: 'Kreuzprodukt & Drehmoment',
        entryQuestion: 'Warum greift man eine Tür am Rand an — und nicht an der Angel?',
        takeaway: 'Das Drehmoment M = r × F wächst mit Hebelarm und Kraft und ist am größten, wenn die Kraft senkrecht zum Hebelarm wirkt. An der Angel ist der Hebelarm null, am Türrand maximal. Das Kreuzprodukt steht senkrecht auf beiden Vektoren und ist antikommutativ: a × b = −b × a.',
        sections: [
          { id: 'OBS:TUER', kind: 'observation', title: 'Beobachtung: Tür und Schraubenschlüssel', summary: 'Angel: kein Drehmoment. Rand: maximales Drehmoment. Längerer Schlüssel: mehr Moment.', depthPoints: 3 },
          { id: 'EXP:DREHMOMENT', kind: 'experiment', title: 'Experiment: Drehmoment M=r×F', summary: 'Hebelarm r, Kraft F, Winkel alpha als Slider — Drehmoment und Effizienz-Balken live.', interactive: true, depthPoints: 6 },
          { id: 'BRANCH:KREUZPROD', kind: 'branch', title: 'Seitenast: Kreuzprodukt berechnen', summary: 'Determinante 3x3, Sarrus-Regel, Antikommutativität a×b = -b×a.', optional: true, depthPoints: 8 },
          { id: 'QUIZ:VEC-3', kind: 'quiz', title: 'Quiz Drehmoment', summary: 'Warum kein Moment an Angel, maximales Moment bei 90 Grad, parallele Vektoren.', depthPoints: 18 }
        ]
      }
    ]
  },
  {
    id: 'PATH:SSF:ENG-EDM-0001',
    title: 'Wie schneidet man Stahl der härter ist als jedes Werkzeug',
    subtitle: 'Erodieren: Funken schneiden was Fräsen nicht kann — Draht, Bohr- und Senkerodieren.',
    status: 'prototype',
    sourceModuleId: 'SSF-ENG-1101',
    kxfModuleId: 'LRN:SSF:ENG-1101',
    domainsNeeded: ['KD:ENG-MANUFACTURING', 'KD:PHYS-PLASMA', 'KD:EL-BASICS'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: ['Funkenentladung: U/I/t_on Slider → Pulsenergie, Krater-Canvas, Schrupp/Schlicht-Vergleich', 'Draht-Schnitt-Simulator: Kontur + Konuswinkel + Fortschritt live', 'Aspektverhältnis-Rechner: d/t Slider → Verfahren + Machbarkeit + Vergleich Menschenhaar']
    },
    unlocks: ['TOOL:WIRE-EDM', 'TOOL:SINK-EDM', 'PRECISION:MIKRON'],
    units: [
      {
        id: 'UNIT:EDM-GRUNDPRINZIP',
        title: 'Grundprinzip & Funkenentladung',
        entryQuestion: 'Wie kann ein dünner Messingdraht polykristallinen Diamant schneiden — ohne ihn zu berühren?',
        takeaway: 'Beim Erodieren tragen Funkenentladungen zwischen Elektrode und Werkstück winzige Materialteilchen ab, ohne dass sich beide berühren. Die Härte des Werkstoffs spielt keine Rolle, er muss aber elektrisch leitfähig sein. Die Pulsenergie W = U · I · t bestimmt Abtrag und Oberfläche: viel Energie zum Schruppen, wenig zum Schlichten.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:DRAHTERODIEREN' },
        sections: [
          { id: 'OBS:PARADOXON', kind: 'observation', title: 'Das Paradoxon', summary: 'Diamant härter als jedes Werkzeug — und trotzdem formbar. Das Werkzeug berührt das Material nicht.', depthPoints: 4 },
          { id: 'EXP:FUNKE', kind: 'experiment', title: 'Experiment: Funkenentladung', summary: 'U/I/t_on Slider → Pulsenergie W, Krater-Canvas mit Plasma, Schrupp/Schlicht-Vergleichsbalken.', interactive: true, depthPoints: 6 },
          { id: 'QUIZ:EDM-1', kind: 'quiz', title: 'Quiz Grundprinzip', summary: 'Womit Abtrag, was bestimmt Ra, welche Materialeigenschaft nötig.', depthPoints: 13 }
        ]
      },
      {
        id: 'UNIT:DRAHTERODIEREN',
        title: 'Drahterodieren',
        entryQuestion: 'Warum kann man mit Drahterodieren keine Sacklocher machen?',
        takeaway: 'Ein dünner, ständig nachlaufender Draht schneidet berührungslos Konturen durch gehärteten Stahl, mit etwa ±0,001 mm Genauigkeit. Weil der Draht das Werkstück ganz durchläuft, sind nur durchgehende Schnitte möglich, Sacklöcher dagegen nicht.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:BOHR-SENK' },
        sections: [
          { id: 'OBS:BANDSAEGE', kind: 'observation', title: 'Prinzip Drahterodieren', summary: 'Wie eine Bandsäge — aber berührungslos, mikrometergenau, durch gehärteten Stahl.', depthPoints: 3 },
          { id: 'EXP:DRAHT', kind: 'experiment', title: 'Experiment: Draht-Schnitt-Simulator', summary: 'Kontur (Quadrat/Zahnform/Freiform), Drahtdurchmesser, Konuswinkel, Fortschritt — Draufsicht + Querschnitt live.', interactive: true, depthPoints: 6 },
          { id: 'BRANCH:WIRE-DETAIL', kind: 'branch', title: 'Seitenast: Toleranzen und Anwendungen', summary: '+/-0,001 mm Toleranz, Drahtmaterialien, Uhrenindustrie, Turbinenschaufeln.', optional: true, depthPoints: 7 },
          { id: 'QUIZ:EDM-2', kind: 'quiz', title: 'Quiz Drahterodieren', summary: 'Warum kein Sackloch, was ermöglicht Konusschnitt, warum dünne Stege möglich.', depthPoints: 15 }
        ]
      },
      {
        id: 'UNIT:BOHR-SENK',
        title: 'Bohr- und Senkerodieren',
        entryQuestion: 'Wie bohrt man ein Loch das 1000x tiefer als breit ist?',
        takeaway: 'Bohr- und Senkerodieren formen Löcher und Hohlräume mit einer Elektrode, auch bei extremen Verhältnissen von Tiefe zu Durchmesser, etwa 3 mm tief bei 0,003 mm Durchmesser. Elektrodenmaterial und Dielektrikum (Öl oder Wasser) beeinflussen Abtrag und Verschleiß.',
        sections: [
          { id: 'OBS:WELTREKORD', kind: 'observation', title: 'Weltrekord Aspektverhältnis', summary: 'Durchmesser 0,003 mm, Tiefe 3 mm — 20x dünner als ein Menschenhaar, 3 mm tief.', depthPoints: 4 },
          { id: 'EXP:ASPEKT', kind: 'experiment', title: 'Experiment: Aspektverhältnis', summary: 'Durchmesser- und Tiefe-Slider → Verfahrensempfehlung (konv./Tiefbohren/Bohrerodieren/Weltrekord), Querschnitt-Canvas.', interactive: true, depthPoints: 5 },
          { id: 'BRANCH:SINK-DETAIL', kind: 'branch', title: 'Seitenast: Elektroden und Dielektrikum', summary: 'Kupfer vs. Graphit, Öl vs. Wasser, Elektrodenverschleiß Schrupp/Schlicht.', optional: true, depthPoints: 7 },
          { id: 'QUIZ:EDM-3', kind: 'quiz', title: 'Quiz Bohr- und Senkerodieren', summary: 'Warum Dielektrikum durch Elektrode, Hauptvorteil Senkerodieren, Schrupp/Schlicht-Elektroden.', depthPoints: 18 }
        ]
      }
    ]
  },
  {
    id: 'PATH:SSF:MAT-LGS-0001',
    title: 'Wie löst man zwei Bedingungen gleichzeitig',
    subtitle: 'Lineare Gleichungssysteme — grafisch als Schnittpunkt, systematisch mit Gauß-Elimination.',
    status: 'prototype',
    sourceModuleId: 'SSF-MAT-1105',
    kxfModuleId: 'LRN:SSF:MAT-1105',
    domainsNeeded: ['KD:MAT-LINEAR-ALGEBRA','KD:MAT-ANALYSIS'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links','Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: ['Grafischer LGS-Solver: 6 Koeffizienten-Slider, zwei Geraden live, Schnittpunkt animiert','Gauß-Elimination: 4-Schritt-Walkthrough mit Zeilenoperationen','Seitenast Cramer-Regel für 2x2']
    },
    unlocks: ['MATH:LGS','ANALYSIS:MATRIX'],
    units: [
      {
        id: 'UNIT:LGS-GRAFISCH',
        title: 'Grafisch & geometrisch',
        entryQuestion: 'Zwei Rohre füllen ein Becken — wie lange braucht jedes allein?',
        takeaway: 'Zwei Bedingungen brauchen zwei Gleichungen. Grafisch sind es zwei Geraden: Schneiden sie sich, gibt es genau eine Lösung, sind sie parallel keine, sind sie identisch unendlich viele. Die Determinante zeigt, welcher Fall vorliegt.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:GAUSS' },
        sections: [
          { id: 'OBS:ROHRE', kind: 'observation', title: 'Beobachtung: Rohrproblem', summary: 'Eine Unbekannte reicht nicht — zwei Bedingungen brauchen zwei Gleichungen.', depthPoints: 3 },
          { id: 'EXP:LGS-GRAFISCH', kind: 'experiment', title: 'Experiment: Zwei Geraden', summary: '6 Slider für a1,b1,c1,a2,b2,c2 — Schnittpunkt live, Status eindeutig/parallel/identisch, Determinante.', interactive: true, depthPoints: 5 },
          { id: 'QUIZ:LGS-1', kind: 'quiz', title: 'Quiz: Grafische Lösung', summary: 'Geometrische Bedeutung, Determinante, konkretes 2x2 LGS.', depthPoints: 12 }
        ]
      },
      {
        id: 'UNIT:GAUSS',
        title: 'Gauß-Elimination',
        entryQuestion: 'Wie löst man drei Gleichungen mit drei Unbekannten — ohne zu raten?',
        takeaway: 'Das Gauß-Verfahren bringt ein Gleichungssystem durch Zeilenumformungen auf Stufenform, aus der man von unten nach oben die Unbekannten bestimmt (Rückwärtseinsetzen). Es funktioniert für beliebig viele Gleichungen, die Cramersche Regel ist nur für kleine Systeme bequem.',
        sections: [
          { id: 'EXP:GAUSS', kind: 'experiment', title: 'Experiment: Gauß-Elimination animiert', summary: '4-Schritt-Walkthrough: Ausgangsmatrix → Pivot Sp.1 → Pivot Sp.2 → Rückwärtseinsetzen.', interactive: true, depthPoints: 6 },
          { id: 'BRANCH:CRAMER', kind: 'branch', title: 'Seitenast: Cramer-Regel', summary: 'x = det(Ax)/det(A), y = det(Ay)/det(A) — elegant für 2x2.', optional: true, depthPoints: 7 },
          { id: 'QUIZ:LGS-2', kind: 'quiz', title: 'Quiz: Gauß', summary: 'Ziel der Gauß-Elimination, erlaubte Operationen, unendlich viele Lösungen.', depthPoints: 15 }
        ]
      }
    ]
  },
  {
    id: 'PATH:SSF:ENG-DMS-0001',
    title: 'Warum kann Stahl brechen',
    subtitle: 'Von der Wärmedehnung zum Dehnungsmessstreifen: Spannung, Dehnung und wie ein DMS aus Widerstandsänderung Kraft sichtbar macht.',
    status: 'prototype',
    sourceModuleId: 'SSF-ENG-1102',
    kxfModuleId: 'LRN:SSF:ENG-1102',
    domainsNeeded: ['KD:ENG-MATERIALS', 'KD:PHYS-MECHANICS', 'KD:EL-BASICS'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Kapitel 1-8 mit Takeaways',
        'Experimente: Thermische Dehnung, Hookesches Gesetz, Querkontraktions-Visualisierung, DMS-Brücke live, Rosetten-Rechner'
      ]
    },
    unlocks: ['SENSOR:STRAIN', 'SENSOR:STRESS', 'CIRCUIT:WHEATSTONE'],
    units: [
      {
        id: 'UNIT:DMS-WAERME',
        title: 'Warum werden Materialien länger?',
        entryQuestion: 'Warum legt man zwischen Schienen-Segmenten Lücken — und warum nur im Sommer?',
        takeaway: 'Jedes Material dehnt sich bei Wärme aus — der Ausdehnungskoeffizient sagt wie stark. Stahl wächst pro Grad und Meter um 12 Mikrometer.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:DMS-SPANNUNG' },
        sections: [
          {
            id: 'OBS:SCHIENEN',
            kind: 'observation',
            title: 'Beobachtung: Schienenstöße im Sommer',
            summary: 'Eisenbahnschienen haben Dehnungsfugen. Im Sommer schrumpfen sie fast auf null — im Winter klaffen sie offen. Dasselbe Metall, andere Temperatur, andere Länge. Warum?',
            depthPoints: 4
          },
          {
            id: 'EXP:DEHNUNG-WAERME',
            kind: 'experiment',
            title: 'Experiment: Thermische Dehnung',
            summary: 'Material- und Temperatur-Slider: Delta-L = alpha * L0 * Delta-T live. Vergleich Stahl / Aluminium / Beton / Invar.',
            interactive: true,
            depthPoints: 6
          },
          {
            id: 'QUIZ:DMS-1',
            kind: 'quiz',
            title: 'Quiz: Thermische Dehnung',
            summary: 'Warum Dehnungsfugen, was ist alpha, Rechenbeispiel Stahl 10m bei 30 Grad.',
            depthPoints: 12
          }
        ]
      },
      {
        id: 'UNIT:DMS-SPANNUNG',
        title: 'Was ist Spannung?',
        entryQuestion: 'Wenn zwei Kräfte an einem Stab ziehen — was passiert im Inneren des Materials?',
        takeaway: 'Spannung ist Kraft pro Fläche — nicht die Kraft selbst. Derselbe Zug auf einen dünnen Draht reißt ihn, auf einen dicken kaum spürbar.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:DMS-DEHNUNG' },
        sections: [
          {
            id: 'OBS:ZUG-DRUCK',
            kind: 'observation',
            title: 'Beobachtung: Zugversuch',
            summary: 'Ein dünner Draht und ein dicker Stab aus demselben Material. Gleiche Kraft — der Draht reißt, der Stab nicht. Der Unterschied liegt nicht in der Kraft, sondern in der Fläche.',
            depthPoints: 4
          },
          {
            id: 'EXP:SPANNUNG',
            kind: 'experiment',
            title: 'Experiment: Normalspannung sigma = F/A',
            summary: 'Kraft F und Querschnitt A als Slider — Spannung sigma live. Vergleich: Draht vs. Stab. Zugspannung (positiv) und Druckspannung (negativ) sichtbar.',
            interactive: true,
            depthPoints: 6
          },
          {
            id: 'QUIZ:DMS-2',
            kind: 'quiz',
            title: 'Quiz: Normalspannung',
            summary: 'Was ist sigma, Einheit N/mm2 = MPa, warum Querschnitt entscheidend.',
            depthPoints: 12
          }
        ]
      },
      {
        id: 'UNIT:DMS-DEHNUNG',
        title: 'Was ist Dehnung?',
        entryQuestion: 'Wenn ein Stab unter Spannung steht — wie sehr verändert er seine Länge?',
        takeaway: 'Dehnung ist dimensionslos — ein Verhältnis. epsilon = 0,001 bedeutet: ein Meter wird um einen Millimeter länger. Kleine Zahlen, große Konsequenzen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:DMS-QUERKONTRAKTION' },
        sections: [
          {
            id: 'EXP:HOOKE',
            kind: 'experiment',
            title: 'Experiment: Hookesches Gesetz sigma = E * epsilon',
            summary: 'E-Modul und epsilon als Slider — sigma live. Spannungs-Dehnungs-Diagramm mit linearem Bereich, Streckgrenze, Bruch. Material-Vergleich: Stahl / Aluminium / Gummi.',
            interactive: true,
            depthPoints: 7
          },
          {
            id: 'QUIZ:DMS-3',
            kind: 'quiz',
            title: 'Quiz: Dehnung und Hookesches Gesetz',
            summary: 'Was ist epsilon, E-Modul-Vergleich, warum linear nur bis Streckgrenze.',
            depthPoints: 12
          }
        ]
      },
      {
        id: 'UNIT:DMS-QUERKONTRAKTION',
        title: 'Warum werden Materialien dünner?',
        entryQuestion: 'Wenn ein Stab länger wird — wird er gleichzeitig dünner?',
        takeaway: 'Querkontraktion ist unvermeidlich — Volumen bleibt (näherungsweise) erhalten. Die Poisson-Zahl nu beschreibt das Verhältnis: für Stahl etwa 0,3.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:DMS-PRINZIP' },
        sections: [
          {
            id: 'OBS:RADIERGUMMI',
            kind: 'observation',
            title: 'Beobachtung: Radiergummi strecken',
            summary: 'Nimm einen Radiergummi und zieh ihn in die Länge. Er wird länger — aber auch dünner. Das ist Querkontraktion. Dasselbe passiert in Stahlträgern unter Last, nur unsichtbar klein.',
            depthPoints: 4
          },
          {
            id: 'EXP:QUERKONTRAKTION',
            kind: 'experiment',
            title: 'Experiment: Querkontraktion und Poisson-Zahl',
            summary: 'Längsdehnung-Slider — Querdehnung epsilon_q = -nu * epsilon_l live. Visualisierung: Stabquerschnitt verändert sich. Material-Vergleich mit nu-Werten.',
            interactive: true,
            depthPoints: 6
          },
          {
            id: 'QUIZ:DMS-4',
            kind: 'quiz',
            title: 'Quiz: Querkontraktion',
            summary: 'Was ist nu, warum negatives Vorzeichen, Kork nu ~ 0 warum ideal für Flaschenverschluss.',
            depthPoints: 12
          }
        ]
      },
      {
        id: 'UNIT:DMS-PRINZIP',
        title: 'Wie misst ein DMS?',
        entryQuestion: 'Wie kann man aus einer winzigen Längenänderung einen elektrischen Messwert machen?',
        takeaway: 'Der DMS klebt auf dem Bauteil und dehnt sich mit — sein Widerstand ändert sich proportional zur Dehnung. k-Faktor beschreibt die Empfindlichkeit.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:DMS-BRUECKE' },
        sections: [
          {
            id: 'OBS:DMS-FOTO',
            kind: 'observation',
            title: 'Beobachtung: DMS unter der Lupe',
            summary: 'Ein DMS ist ein mäandrierender Metallfoliengitter auf Trägerfolie — kaum grösser als ein Fingernagel. Er klebt auf dem Bauteil und verformt sich mit ihm. Die Änderung des elektrischen Widerstands verrät die Dehnung.',
            depthPoints: 4
          },
          {
            id: 'EXP:DMS-WIDERSTAND',
            kind: 'experiment',
            title: 'Experiment: DMS-Widerstandsänderung',
            summary: 'Dehnung epsilon und k-Faktor als Slider — Delta-R/R0 live. Typische Werte: epsilon = 1000 microepsilon, k = 2, Delta-R/R0 = 0,2%. Warum so klein?',
            interactive: true,
            depthPoints: 7
          },
          {
            id: 'QUIZ:DMS-5',
            kind: 'quiz',
            title: 'Quiz: DMS-Prinzip',
            summary: 'Was ist der k-Faktor, warum Delta-R/R so klein, was heißt Gauge Factor.',
            depthPoints: 12
          }
        ]
      },
      {
        id: 'UNIT:DMS-BRUECKE',
        title: 'Die Wheatstone-Brücke',
        entryQuestion: 'Eine Widerstandsänderung von 0,2% messen — wie geht das präzise?',
        takeaway: 'Die Wheatstone-Brücke macht aus einer winzigen Widerstandsänderung eine messbare Spannung — und unterdrückt dabei Temperatureinflüsse automatisch.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:DMS-ROSETTE' },
        sections: [
          {
            id: 'EXP:BRUECKE',
            kind: 'experiment',
            title: 'Experiment: Wheatstone-Brücke live',
            summary: 'Viertel-, Halb- und Vollbrücke wählbar. Dehnung-Slider — Brückenspannung Uab live. Temperaturkompensation sichtbar: Viertelbrücke driftet, Halbbrücke stabil.',
            interactive: true,
            depthPoints: 8
          },
          {
            id: 'QUIZ:DMS-6',
            kind: 'quiz',
            title: 'Quiz: Wheatstone-Brücke',
            summary: 'Warum Brücke statt direkter Messung, Viertel- vs. Halbbrücke, Temperaturkompensation.',
            depthPoints: 15
          }
        ]
      },
      {
        id: 'UNIT:DMS-ROSETTE',
        title: 'Die DMS-Rosette',
        entryQuestion: 'Wenn Spannung in mehrere Richtungen wirkt — wie misst man alle gleichzeitig?',
        takeaway: 'Drei DMS in 0°/45°/90° geben drei Messungen — daraus lassen sich Hauptspannungen und ihre Richtung berechnen. Das ist der Mohrschen Spannungskreis.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:DMS-AUSWERTUNG' },
        sections: [
          {
            id: 'EXP:ROSETTE',
            kind: 'experiment',
            title: 'Experiment: DMS-Rosetten-Rechner',
            summary: 'Drei Dehnungen epsilon_a/b/c eingeben — Hauptspannungen sigma_1/sigma_2 und Winkel alpha live berechnet. Mohrsche Kreis visualisiert.',
            interactive: true,
            depthPoints: 8
          },
          {
            id: 'QUIZ:DMS-7',
            kind: 'quiz',
            title: 'Quiz: DMS-Rosette',
            summary: 'Warum drei DMS, was sind Hauptspannungen, was zeigt der Mohrsche Kreis.',
            depthPoints: 15
          }
        ]
      },
      {
        id: 'UNIT:DMS-AUSWERTUNG',
        title: 'Vom Messwert zur Spannung',
        entryQuestion: 'Du hast eine Brückenspannung von 1,2 mV — wie groß ist die mechanische Spannung im Bauteil?',
        takeaway: 'Der Weg von Uab zu sigma ist eine Kette: Spannung → Dehnung (k-Faktor) → Spannung (E-Modul). Jeder Schritt hat eine Fehlerquelle — deshalb braucht es Kalibrierung.',
        sections: [
          {
            id: 'EXP:AUSWERTUNG',
            kind: 'experiment',
            title: 'Experiment: Vollständige Messkette',
            summary: 'Uab, Uv, k-Faktor, E-Modul als Slider — epsilon und sigma live. Fehlerfortpflanzung: welcher Parameter dominiert?',
            interactive: true,
            depthPoints: 8
          },
          {
            id: 'QUIZ:DMS-8',
            kind: 'quiz',
            title: 'Quiz: Messkette',
            summary: 'Vollständige Berechnung sigma aus Uab, warum Kalibrierung, typische Fehlerquellen.',
            depthPoints: 18
          }
        ]
      }
    ]
  },
  // ═══════════════════════════════════════════════════
  // REINIGUNG & MATERIALIEN — 10 Lernpfade
  // ═══════════════════════════════════════════════════

  {
    id: 'PATH:SSF:CHE-REINIGUNG-TENSIDE-0001',
    title: 'Warum löst Spülmittel Fett — aber Wasser allein nicht',
    subtitle: 'Tenside, Mizellen und die Grenze zwischen Wasser und Öl — warum ein Molekül mit zwei Seiten alles verändert.',
    status: 'prototype',
    sourceModuleId: 'SSF-CHE-2001',
    kxfModuleId: 'LRN:SSF:CHE-3001',
    domainsNeeded: ['KD:CHE-SURFACTANTS', 'KD:CHE-POLARITY', 'KD:PHY-SURFACES'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Molekül-Visualisierung: hydrophiler Kopf / hydrophober Schwanz animiert',
        'Mizellen-Slider: Konzentration → Mizellen-Bildung live',
        'Grenzflächenspannung: Wasser mit/ohne Tensid — Tropfenform Canvas'
      ]
    },
    unlocks: ['CHEM:SURFACTANT', 'CHEM:MICELLE', 'SENSE:POLARITY'],
    units: [
      {
        id: 'UNIT:TENSIDE-PROBLEM',
        title: 'Das Fett-Problem',
        entryQuestion: 'Warum perlt Wasser von fettigem Geschirr ab — statt es sauber zu waschen?',
        takeaway: 'Wasser und Fett mischen sich nicht weil Wasser polar ist und Fett unpolar — sie sprechen verschiedene chemische Sprachen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:TENSIDE-LOESUNG' },
        sections: [
          {
            id: 'OBS:FETT-WASSER',
            kind: 'observation',
            title: 'Beobachtung: Wasser auf fettigem Teller',
            summary: 'Du spülst einen fettigen Teller unter fließendem Wasser — das Wasser läuft ab, das Fett bleibt. Wasser und Fett wollen einfach nicht zusammen. Warum verweigern sie die Zusammenarbeit?',
            depthPoints: 4,
          },
          {
            id: 'EXP:POLARITAET',
            kind: 'experiment',
            title: 'Experiment: Polar und unpolar',
            summary: 'Zwei Molekül-Typen: polar (Wasser, dreht sich im Feld) und unpolar (Öl, gleichgültig). Slider zeigt wie sich gleiche Ladungen abstossen und ungleiche anziehen — Grundlage der Nicht-Mischbarkeit.',
            interactive: true,
            depthPoints: 6,
          },
          {
            id: 'QUIZ:TENSIDE-1',
            kind: 'quiz',
            title: 'Quiz: Polarität',
            summary: 'Warum mischen sich Wasser und Öl nicht, was bedeutet polar, welche Alltagsstoffe sind unpolar.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:TENSIDE-LOESUNG',
        title: 'Die Tensid-Lösung',
        entryQuestion: 'Wie schafft ein einziges Molekül es, Wasser und Fett zu verbinden?',
        takeaway: 'Ein Tensid-Molekül hat zwei Enden: einen wasserliebendem Kopf und einen fettliebenden Schwanz. Es stellt sich zwischen beide — und macht die Verbindung möglich.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:TENSIDE-MIZELLE' },
        sections: [
          {
            id: 'EXP:TENSID-MOLEKUEL',
            kind: 'experiment',
            title: 'Experiment: Das Tensid-Molekül',
            summary: 'Animiertes Tensid: hydrophiler Kopf dreht sich zum Wasser, hydrophober Schwanz zum Fett. Slider: Konzentration — ab kritischer Mizellenkonzentration bilden sich Mizellen automatisch.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:TENSIDE-2',
            kind: 'quiz',
            title: 'Quiz: Tenside',
            summary: 'Was ist ein Tensid, warum zwei Enden, was passiert unterhalb der CMC.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:TENSIDE-MIZELLE',
        title: 'Die Mizelle',
        entryQuestion: 'Wie wird Fett vom Teller ins Wasser transportiert — ohne dass beide sich wirklich mischen?',
        takeaway: 'Tenside umhüllen Fetttröpfchen zu Mizellen: Fett innen, Wasserköpfe außen. So kann Fett im Wasser schwimmen — und wird weggespült.',
        sections: [
          {
            id: 'EXP:MIZELLE',
            kind: 'experiment',
            title: 'Experiment: Mizellen-Bildung',
            summary: 'Canvas: Fetttröpfchen wird von Tensid-Molekülen umgeben. Slider: wie viele Tenside braucht man für eine stabile Mizelle? Größe der Mizelle variiert mit Fettmenge.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:TENSIDE-3',
            kind: 'quiz',
            title: 'Quiz: Mizellen',
            summary: 'Aufbau einer Mizelle, warum Fett jetzt wassermischbar, warum mehr Spülmittel nicht immer besser.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },



  {
    id: 'PATH:SSF:PHY-REINIGUNG-OBERFLAECHEN-0001',
    title: 'Warum funktioniert derselbe Schwamm auf Glas anders als auf Stein',
    subtitle: 'Härte, Porosität und Oberflächenstruktur: warum jedes Material anders auf Reinigung reagiert.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-2001',
    kxfModuleId: 'LRN:SSF:PHY-3001',
    domainsNeeded: ['KD:PHY-SURFACES', 'KD:MAT-HARDNESS', 'KD:MAT-POROSITY'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Mohs-Härte Vergleich: interaktive Skala mit Alltagsmaterialien',
        'Mikro-Oberflächenstruktur: Glas vs. Naturstein vs. Fliese unter Lupe animiert',
        'Kratzer-Simulator: welches Werkzeug schadet welchem Material'
      ]
    },
    unlocks: ['TOOL:SURFACE-ANALYSIS', 'MAT:HARDNESS-SCALE'],
    units: [
      {
        id: 'UNIT:OBERFLAECHE-HAERTE',
        title: 'Härte und Kratzer',
        entryQuestion: 'Warum hinterlässt ein Stahlschwamm auf Edelstahl Kratzer — aber auf Beton nicht?',
        takeaway: 'Härteres Material kratzt weicheres. Die Mohs-Skala ordnet Materialien nach Härte — wer oben steht, kratzt alle darunter.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:OBERFLAECHE-POREN' },
        sections: [
          {
            id: 'OBS:KRATZER',
            kind: 'observation',
            title: 'Beobachtung: Kratzer auf dem falschen Material',
            summary: 'Stahlschwamm auf dem Cerankochfeld — sofort Kratzer. Derselbe Schwamm auf der Betongarage — kein Problem. Nicht die Kraft macht den Unterschied, sondern das Material.',
            depthPoints: 4,
          },
          {
            id: 'EXP:MOHS',
            kind: 'experiment',
            title: 'Experiment: Mohs-Härte-Skala',
            summary: 'Interaktive Skala 1-10: Fingernagel (2.5), Münze (3.5), Glas (5.5), Stahl (6.5), Quarz (7), Korund (9), Diamant (10). Zwei Materialien wählen — wer kratzt wen? Ergebnis live.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:OBERFLAECHE-1',
            kind: 'quiz',
            title: 'Quiz: Härte und Mohs-Skala',
            summary: 'Mohs-Prinzip, welches Material kratzt welches, warum Diamant alles kratzt.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:OBERFLAECHE-POREN',
        title: 'Porosität und Schmutz',
        entryQuestion: 'Warum ist Naturstein nach dem Putzen oft dunkler als vorher?',
        takeaway: 'Poröse Materialien wie Marmor oder Sandstein saugen Reinigungsmittel und Wasser auf — Schmutz wandert tiefer statt weggespült zu werden. Versiegeln hilft mehr als schrubben.',
        sections: [
          {
            id: 'OBS:STEIN-DUNKEL',
            kind: 'observation',
            title: 'Beobachtung: Nasser Stein wird dunkler',
            summary: 'Naturstein im Bad — nach dem Putzen wirkt er dunkler und fleckiger als vorher. Kein Dreck mehr drauf, aber irgendwie schlechter. Was ist passiert?',
            depthPoints: 4,
          },
          {
            id: 'EXP:POROESITAET',
            kind: 'experiment',
            title: 'Experiment: Porosität unter der Lupe',
            summary: 'Querschnitt-Canvas: Glas (glatt, kaum Poren), Fliese (glasiert, dicht), Marmor (mittel), Sandstein (sehr porös). Flüssigkeits-Slider zeigt wie tief Wasser eindringt je nach Material.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:OBERFLAECHE-2',
            kind: 'quiz',
            title: 'Quiz: Porosität',
            summary: 'Warum Stein dunkler wird, was Imprägnierung bewirkt, welche Materialien empfindlich auf saure Reiniger reagieren.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:CHE-REINIGUNG-FENSTER-0001',
    title: 'Warum hinterlässt Fensterputzen Streifen — und wie vermeidet man sie',
    subtitle: 'Oberflächenspannung, Verdunstung und warum der perfekte Wischer-Winkel existiert.',
    status: 'prototype',
    sourceModuleId: 'SSF-CHE-2004',
    kxfModuleId: 'LRN:SSF:CHE-2004',
    domainsNeeded: ['KD:PHY-SURFACE-TENSION', 'KD:CHE-EVAPORATION', 'KD:PHY-OPTICS'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Verdunstungs-Slider: Temperatur und Luftfeuchtigkeit → Streifenbildung live',
        'Oberflächenspannungs-Canvas: Tropfen auf Glas, Kontaktwinkel',
        'Wischer-Winkel-Simulator: optimaler Winkel für streifenfreies Ergebnis'
      ]
    },
    unlocks: ['TOOL:STREAK-FREE', 'PHY:SURFACE-TENSION'],
    units: [
      {
        id: 'UNIT:FENSTER-STREIFEN',
        title: 'Warum Streifen entstehen',
        entryQuestion: 'Warum hinterlässt Zeitungspapier weniger Streifen als ein Tuch — obwohl Papier rauer ist?',
        takeaway: 'Streifen entstehen wenn Wasser zu schnell verdunstet und gelöste Stoffe zurückbleiben. Zeitungspapier nimmt Flüssigkeit schneller auf — die Oberflächenspannung bricht zusammen bevor Streifen entstehen können.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:FENSTER-LOESUNG' },
        sections: [
          {
            id: 'OBS:FENSTER-ZEITUNG',
            kind: 'observation',
            title: 'Beobachtung: Der Zeitung-Trick',
            summary: 'Großeltern putzten Fenster mit feuchter Zeitung — und sie waren streifenfrei. Modernes Mikrofasertuch, teurer Glasreiniger — und trotzdem Streifen. Irgendwas stimmt hier nicht.',
            depthPoints: 4,
          },
          {
            id: 'EXP:VERDUNSTUNG',
            kind: 'experiment',
            title: 'Experiment: Verdunstung und Rückstände',
            summary: 'Canvas: Wasserfilm auf Glas. Temperatur-Slider und Luftfeuchtigkeits-Slider — je heißer und trockener, desto schneller verdunstet Wasser und hinterlässt Minerale als weißen Schleier.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:FENSTER-1',
            kind: 'quiz',
            title: 'Quiz: Streifenbildung',
            summary: 'Warum entstehen Streifen, was löst sich im Wasser, warum ist weniger Reinigungsmittel oft besser.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:FENSTER-LOESUNG',
        title: 'Die Technik des streifenfreien Putzen',
        entryQuestion: 'Warum putzen Profis Fenster bei bewölktem Himmel — niemals in der Sonne?',
        takeaway: 'Direkte Sonne erwärmt das Glas und beschleunigt Verdunstung — Streifen entstehen bevor man fertig ist. Bewölkt, kühler Schatten: Wasser verdunstet langsam genug zum gleichmäßigen Abziehen.',
        sections: [
          {
            id: 'EXP:WISCHER-TECHNIK',
            kind: 'experiment',
            title: 'Experiment: Wischer-Winkel und Geschwindigkeit',
            summary: 'Wischer-Simulator: Winkel 30-90 Grad, Geschwindigkeit Slider. Optimaler Bereich markiert. Zu steil: Wasser schießt seitlich. Zu flach: Streifen bleiben. Canvas zeigt Wasserfilm-Verteilung.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:FENSTER-2',
            kind: 'quiz',
            title: 'Quiz: Putztechnik',
            summary: 'Warum nicht in der Sonne, optimaler Wischer-Winkel, warum destilliertes Wasser keine Streifen macht.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },


  {
    id: 'PATH:SSF:PHY-REINIGUNG-FLIESEN-HOLZ-0001',
    title: 'Warum verträgt Holz kein stehendes Wasser — aber Fliesen schon',
    subtitle: 'Zellulose, Quellung und warum das Material entscheidet welches Reinigungsmittel sicher ist.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-2002',
    kxfModuleId: 'LRN:SSF:PHY-3002',
    domainsNeeded: ['KD:MAT-WOOD', 'KD:MAT-CERAMICS', 'KD:CHE-WATER-ABSORPTION'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Quellungs-Animation: Holzfaser nimmt Wasser auf, dehnt sich, reißt',
        'Material-Vergleich: Wasser-Aufnahme Holz vs. Fliese vs. Vinyl vs. Laminat',
        'Reinigungsmittel-Kompatibilitäts-Matrix interaktiv'
      ]
    },
    unlocks: ['MAT:WOOD-CARE', 'MAT:TILE-CARE', 'TOOL:FLOOR-CLEANING'],
    units: [
      {
        id: 'UNIT:HOLZ-WASSER',
        title: 'Holz und Wasser',
        entryQuestion: 'Warum quillt Holzparkett auf wenn Wasser steht — aber ein nasses Tuch schnell drüberwischen kein Problem ist?',
        takeaway: 'Holz ist eine lebende Zellstruktur aus Zellulose — sie nimmt Wasser auf und gibt es ab. Kurz feucht: kein Problem. Stehend nass: die Fasern quellen, verformen sich, reißen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:MATERIAL-VERGLEICH' },
        sections: [
          {
            id: 'OBS:PARKETT-SCHADEN',
            kind: 'observation',
            title: 'Beobachtung: Aufgequollenes Parkett',
            summary: 'Nach einem Wasserschaden: Parkettdielen stehen wie Zelte in der Luft. Dabei ist das Parkett versiegelt. Trotzdem quillt es. Was ist in das Holz eingedrungen?',
            depthPoints: 4,
          },
          {
            id: 'EXP:QUELLUNG',
            kind: 'experiment',
            title: 'Experiment: Holzquellung',
            summary: 'Canvas: Querschnitt einer Holzfaser. Wasser-Slider: 0-100% Feuchte. Fasern dehnen sich sichtbar, Zellstruktur weitet sich. Bei 100%: Risse entstehen. Vergleich: frisches Holz vs. versiegeltes Holz.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:HOLZ-1',
            kind: 'quiz',
            title: 'Quiz: Holz und Feuchtigkeit',
            summary: 'Warum quillt Holz, was ist Zellulose, warum schadet stehend Wasser mehr als Spritzwasser.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:MATERIAL-VERGLEICH',
        title: 'Jedes Material braucht seine Pflege',
        entryQuestion: 'Warum darf man Marmor nicht mit Essigwasser wischen — obwohl das bei Fliesen funktioniert?',
        takeaway: 'Marmor ist Calciumcarbonat — Säure löst ihn auf. Keramikfliesen sind glasiert und säureresistent. Gleiches Werkzeug, verschiedene Materialien: völlig verschiedene Reaktion.',
        sections: [
          {
            id: 'EXP:MATERIAL-MATRIX',
            kind: 'experiment',
            title: 'Experiment: Reinigungsmittel-Kompatibilität',
            summary: 'Interaktive Matrix: Material (Holz, Marmor, Keramik, Vinyl, Laminat) x Reinigungsmittel (Essig, Chlor, pH-neutral, Seife). Ampel-System: grün/gelb/rot. Klick zeigt Erklärung.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:MATERIAL-2',
            kind: 'quiz',
            title: 'Quiz: Material und Reinigung',
            summary: 'Warum Essig Marmor schadet, was glasierte Fliesen schützt, warum Laminat wie Holz behandelt wird.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:CHE-REINIGUNG-EMULSION-0001',
    title: 'Warum trennt sich Salatdressing — und wie hält Mayonnaise zusammen',
    subtitle: 'Emulsionen, Emulgatoren und warum Eigelb das Geheimnis der Küchenchemie ist.',
    status: 'prototype',
    sourceModuleId: 'SSF-CHE-2006',
    kxfModuleId: 'LRN:SSF:CHE-2006',
    domainsNeeded: ['KD:CHE-EMULSION', 'KD:CHE-LECITHIN', 'KD:PHY-COLLOIDS'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Emulsions-Canvas: Öl-Tropfen in Wasser, ohne/mit Emulgator animiert',
        'Lecithin-Molekül: wie Tensid aber für Öl-in-Wasser-Systeme',
        'Mayonnaise-Simulator: Eigelb-Menge vs. Stabilität'
      ]
    },
    unlocks: ['CHEM:EMULSION', 'CHEM:LECITHIN', 'TOOL:KITCHEN-CHEMISTRY'],
    units: [
      {
        id: 'UNIT:EMULSION-TRENNUNG',
        title: 'Warum sich Öl und Wasser trennen',
        entryQuestion: 'Warum muss man Salatdressing vor jedem Gebrauch schütteln — und warum trennt es sich trotzdem wieder?',
        takeaway: 'Öl und Wasser trennen sich weil das System so weniger Energie hat — Grenzfläche minimiert sich. Schütteln erzeugt künstlich viele kleine Tropfen, aber ohne Emulgator kehrt das System zurück.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:EMULSION-STABIL' },
        sections: [
          {
            id: 'OBS:DRESSING-TRENNUNG',
            kind: 'observation',
            title: 'Beobachtung: Das Dressing trennt sich',
            summary: 'Essig und Öl im Gläser — schütteln, kurz vermischt, dann wieder getrennt. Unten Essig, oben Öl. Immer. Warum kehren sie immer zurück?',
            depthPoints: 4,
          },
          {
            id: 'EXP:OEL-WASSER',
            kind: 'experiment',
            title: 'Experiment: Öl-Wasser-Grenzfläche',
            summary: 'Canvas: Öl-Tropfen in Wasser. Energie-Balken zeigt: große Tropfen = weniger Grenzfläche = weniger Energie = stabiler. Schütteln-Button: viele kleine Tropfen entstehen, aber Energie ist höher — nicht stabil.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:EMULSION-1',
            kind: 'quiz',
            title: 'Quiz: Emulsionen',
            summary: 'Warum trennt sich Öl und Wasser, was ist eine Emulsion, warum schütteln nur temporär hilft.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:EMULSION-STABIL',
        title: 'Das Geheimnis der Mayonnaise',
        entryQuestion: 'Warum bleibt Mayonnaise wochenlang stabil — obwohl sie fast nur aus Öl und Wasser besteht?',
        takeaway: 'Lecithin im Eigelb ist ein Emulgator: ein Molekül mit wasserliebender und ölliebender Seite — wie Tenside beim Spülen. Es stabilisiert jeden Öl-Tropfen dauerhaft.',
        sections: [
          {
            id: 'OBS:MAYO-STABIL',
            kind: 'observation',
            title: 'Beobachtung: Mayonnaise fault nicht aus',
            summary: 'Mayonnaise ist fast zu 80% Öl — und trotzdem cremig, stabil, monatelang haltbar. Salatdressing trennt sich nach Sekunden. Der Unterschied: ein Eigelb.',
            depthPoints: 4,
          },
          {
            id: 'EXP:LECITHIN',
            kind: 'experiment',
            title: 'Experiment: Lecithin als Emulgator',
            summary: 'Lecithin-Molekül animiert: Phosphat-Kopf (wasserliebend) und Fettsäure-Schwanz (ölliebend). Slider: Lecithin-Konzentration → Tropfen-Stabilisierung live. Ab kritischer Konzentration: stabile Emulsion.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:EMULSION-2',
            kind: 'quiz',
            title: 'Quiz: Emulgatoren',
            summary: 'Was ist Lecithin, warum stabilisiert es Emulsionen, was haben Mayonnaise und Spülmittel gemeinsam.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:CHE-REINIGUNG-OSMOSE-0001',
    title: 'Warum wird Gurke in Salzlake weich — und Kartoffel in Salzwasser hart',
    subtitle: 'Osmose, Zellturgor und warum Wasser immer in Richtung der höheren Konzentration wandert.',
    status: 'prototype',
    sourceModuleId: 'SSF-CHE-2007',
    kxfModuleId: 'LRN:SSF:CHE-2007',
    domainsNeeded: ['KD:CHE-OSMOSIS', 'KD:BIO-CELL-MEMBRANE', 'KD:PHY-DIFFUSION'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Osmose-Animation: Wassermoleküle wandern durch semipermeable Membran',
        'Konzentrations-Slider: Salz innen vs. außen → Wasserfluss-Richtung',
        'Zell-Turgor-Visualisierung: prall vs. welk vs. plasmolyse'
      ]
    },
    unlocks: ['CHEM:OSMOSIS', 'BIO:CELL-MEMBRANE', 'TOOL:FOOD-PRESERVATION'],
    units: [
      {
        id: 'UNIT:OSMOSE-PRINZIP',
        title: 'Wasser wandert bergauf',
        entryQuestion: 'Warum zieht eine trockene Rosine in Wasser wieder auf — obwohl niemand Wasser hineingepresst hat?',
        takeaway: 'Wasser wandert von niedrigerer zu höherer Konzentration gelöster Stoffe — durch die Zellmembran hindurch. Das ist Osmose: kein Druck, nur Konzentrationsgefälle.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:OSMOSE-KUECHE' },
        sections: [
          {
            id: 'OBS:ROSINE',
            kind: 'observation',
            title: 'Beobachtung: Die quellende Rosine',
            summary: 'Rosine in Wasser legen — nach Stunden ist sie prall und groß. Wasser ist in sie hineingegangen. Aber die Rosine war nicht offen. Wie kommt das Wasser durch die Haut?',
            depthPoints: 4,
          },
          {
            id: 'EXP:OSMOSE',
            kind: 'experiment',
            title: 'Experiment: Osmose durch die Membran',
            summary: 'Canvas: semipermeable Membran, links Salzwasser (hoch konzentriert), rechts reines Wasser. Wassermoleküle wandern von rechts nach links — Pfeile zeigen Nettofluss. Konzentrationsslider: Gleichgewicht einstellen.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:OSMOSE-1',
            kind: 'quiz',
            title: 'Quiz: Osmose',
            summary: 'Richtung des Wasserflusses, was ist semipermeable Membran, warum quillt Rosine in Wasser aber schrumpft in Salzlake.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:OSMOSE-KUECHE',
        title: 'Osmose in der Küche',
        entryQuestion: 'Warum macht man Gurkensalat mit Salz — und warum wird die Gurke dann wässrig?',
        takeaway: 'Salz außen, Wasser innen: Osmose zieht Wasser aus der Gurkenzelle. Die Gurke wird weich und gibt Flüssigkeit ab. Derselbe Effekt macht eingelegte Gemüse haltbar — Bakterien verlieren ihr Zellwasser.',
        sections: [
          {
            id: 'EXP:ZELLTURGOR',
            kind: 'experiment',
            title: 'Experiment: Zellturgor',
            summary: 'Pflanzenzelle Canvas: Vakuole gefüllt mit Zellsaft. Aussen-Salzkonzentration Slider. Hoch: Wasser strömt raus, Zelle schrumpft (Plasmolyse). Niedrig: Wasser strömt rein, Zelle prall (Turgor). Gurken-Analogie.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:OSMOSE-2',
            kind: 'quiz',
            title: 'Quiz: Osmose in der Küche',
            summary: 'Warum Gurkensalat wässrig wird, wie Einlegen Gemüse haltbar macht, warum zu viel Salz Gemüse zerstört.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-REINIGUNG-SIEDEPUNKT-0001',
    title: 'Warum kocht Wasser in den Bergen bei weniger als 100 Grad',
    subtitle: 'Luftdruck, Siedepunkt und warum Hochgebirgskochen länger dauert — obwohl das Wasser heißer klingt.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-2003',
    kxfModuleId: 'LRN:SSF:PHY-3003',
    domainsNeeded: ['KD:PHY-PRESSURE', 'KD:PHY-PHASE-TRANSITION', 'KD:PHY-THERMODYNAMICS'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Höhen-Siedepunkt-Slider: Höhe → Luftdruck → Siedetemperatur live',
        'Phasendiagramm Wasser: Druck-Temperatur-Canvas mit Siedekurve',
        'Kochzeit-Rechner: Nudeln in den Alpen vs. Meeresspiegel'
      ]
    },
    unlocks: ['PHY:PHASE-DIAGRAM', 'PHY:BOILING-POINT', 'TOOL:ALTITUDE-COOKING'],
    units: [
      {
        id: 'UNIT:SIEDEPUNKT-DRUCK',
        title: 'Druck und Siedepunkt',
        entryQuestion: 'Warum sprudelt Wasser im Gebirge bei 90 Grad — obwohl es zu Hause erst bei 100 Grad kocht?',
        takeaway: 'Wasser siedet wenn sein Dampfdruck den Umgebungsdruck übersteigt. Weniger Luftdruck im Gebirge = niedrigere Temperatur nötig. Kochen bei 90 Grad, aber langsamer garen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:SIEDEPUNKT-KUECHE' },
        sections: [
          {
            id: 'OBS:BERG-KOCHEN',
            kind: 'observation',
            title: 'Beobachtung: Nudeln im Hochgebirge',
            summary: 'Berghütte auf 2500 m — Wasser kocht schnell, aber die Nudeln sind nach normaler Zeit noch hart. Das Wasser hat gekocht, also muss es heiß genug gewesen sein. War es das?',
            depthPoints: 4,
          },
          {
            id: 'EXP:SIEDEPUNKT',
            kind: 'experiment',
            title: 'Experiment: Höhe und Siedetemperatur',
            summary: 'Höhen-Slider 0-8848 m (Meeresspiegel bis Everest): Luftdruck fällt, Siedetemperatur fällt. Live: Hamburg 100 Grad, Zugspitze 95 Grad, Everest 70 Grad. Canvas zeigt Luftdruckbalken.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:SIEDEPUNKT-1',
            kind: 'quiz',
            title: 'Quiz: Siedepunkt',
            summary: 'Warum kocht Wasser im Gebirge kühler, was ist Dampfdruck, warum Schnellkochtopf das Gegenteil bewirkt.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:SIEDEPUNKT-KUECHE',
        title: 'Kochen unter Druck',
        entryQuestion: 'Warum gart ein Schnellkochtopf Lebensmittel doppelt so schnell — obwohl er nicht heißer klingt?',
        takeaway: 'Schnellkochtopf erhöht den Druck — Siedepunkt steigt auf 120 Grad. Höherer Druck = höhere Gartemperatur = schnellere chemische Reaktionen. Das Gegenteil des Gebirgs-Problems.',
        sections: [
          {
            id: 'EXP:SCHNELLKOCHTOPF',
            kind: 'experiment',
            title: 'Experiment: Druck und Garzeit',
            summary: 'Druck-Slider 0.5-3 bar: Siedetemperatur von 80 bis 133 Grad. Garzeit-Balken: Kartoffeln normal 25 min, Schnellkochtopf 8 min. Phasendiagramm-Ausschnitt zeigt Siedekurve.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:SIEDEPUNKT-2',
            kind: 'quiz',
            title: 'Quiz: Druck und Kochen',
            summary: 'Schnellkochtopf-Prinzip, warum Dampf heißer als 100 Grad sein kann, Vakuum-Destillation als Extremfall.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-REINIGUNG-WAERME-0001',
    title: 'Warum kühlst Kaffee in einer breiten Tasse schneller ab als in einer schmalen',
    subtitle: 'Wärmeabgabe, Oberfläche und warum Form Physik ist — nicht nur Ästhetik.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-2004',
    kxfModuleId: 'LRN:SSF:PHY-3004',
    domainsNeeded: ['KD:PHY-HEAT-TRANSFER', 'KD:PHY-RADIATION', 'KD:PHY-CONVECTION'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Tassen-Form-Slider: Durchmesser vs. Höhe → Oberfläche → Abkühlrate live',
        'Newton-Kurve: Temperaturverlauf verschiedener Tassenformen animiert',
        'Wärmetransfer-Visualisierung: Strahlung / Konvektion / Leitung anteile'
      ]
    },
    unlocks: ['PHY:HEAT-TRANSFER', 'PHY:SURFACE-AREA', 'TOOL:THERMAL-DESIGN'],
    units: [
      {
        id: 'UNIT:WAERME-OBERFLAECHE',
        title: 'Oberfläche und Abkühlung',
        entryQuestion: 'Warum kühlst Suppe auf einem flachen Teller schneller ab als in einer tiefen Schüssel?',
        takeaway: 'Wärme wird über die Oberfläche abgegeben. Größere Oberfläche = mehr Kontakt mit kühler Luft = schnellere Abkühlung. Flacher Teller: mehr Oberfläche pro Volumen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:WAERME-TRANSPORT' },
        sections: [
          {
            id: 'OBS:TELLER-SCHUESSEL',
            kind: 'observation',
            title: 'Beobachtung: Suppe auf Teller vs. Schüssel',
            summary: 'Dieselbe Suppe, gleiches Volumen: flacher Teller kühlst in 5 Minuten auf Trinktemperatur, tiefe Schüssel braucht 12 Minuten. Der Unterschied ist nur die Form.',
            depthPoints: 4,
          },
          {
            id: 'EXP:OBERFLAECHE-VOLUMEN',
            kind: 'experiment',
            title: 'Experiment: Oberfläche-zu-Volumen-Verhältnis',
            summary: 'Tassen-Konfigurator: Durchmesser und Höhe Slider. Canvas zeigt Tasse mit Oberfläche-Markierung. Abkühlrate-Balken passt sich an. Gleiche Füllmenge, verschiedene Formen: Ergebnis live.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:WAERME-1',
            kind: 'quiz',
            title: 'Quiz: Wärmeabgabe',
            summary: 'Warum Form die Abkühlung beeinflusst, Oberfläche-Volumen-Verhältnis berechnen, warum Thermo-Becher doppelwandig ist.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:WAERME-TRANSPORT',
        title: 'Wie Wärme entkommt',
        entryQuestion: 'Warum hält ein Porzellan-Becher Kaffee länger warm als ein Metall-Becher?',
        takeaway: 'Drei Wege der Wärmeabgabe: Strahlung, Konvektion, Leitung. Metall leitet gut (Leitung an Hände, schnell kalt). Porzellan isoliert (schlechter Leiter). Doppelwand-Vakuum blockiert alle drei.',
        sections: [
          {
            id: 'EXP:WAERMETRANSPORT',
            kind: 'experiment',
            title: 'Experiment: Drei Wärmetransportwege',
            summary: 'Canvas: Kaffeetasse mit drei animierten Transportwegen. Strahlung (rote Pfeile nach außen), Konvektion (Luftströmung um Tasse), Leitung (Wärme durch Tassenwand in Hand). Material-Slider: Metall, Porzellan, Glas, Vakuum — Anteile ändern sich.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:WAERME-2',
            kind: 'quiz',
            title: 'Quiz: Wärmetransport',
            summary: 'Drei Transportwege benennen, warum Vakuum alle blockiert, warum Umrühren schneller kühlt.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },
  // ═══════════════════════════════════════════════════
  // WASSER-CLUSTER — 7 Lernpfade
  // ═══════════════════════════════════════════════════

  {
    id: 'PATH:SSF:PHY-WASSER-MOLEKUEL-0001',
    title: 'Warum ist Wasser eigentlich so seltsam',
    subtitle: 'Das Dipol-Molekül, Wasserstoffbrücken und warum Wasser fast alle anderen Flüssigkeiten in seinen Eigenschaften übertrifft.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-3001',
    kxfModuleId: 'LRN:SSF:PHY-3001',
    domainsNeeded: ['KD:CHE-MOLECULAR', 'KD:PHY-POLARITY', 'KD:CHE-HYDROGEN-BOND'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Wasser-Molekül 3D: Bindungswinkel 104.5 Grad, Dipol-Pfeile animiert',
        'Wasserstoffbrücken: Netzwerk-Animation, Anzahl-Slider',
        'Vergleich: Wasser vs. H2S vs. CH4 — Siedepunkt-Anomalie'
      ]
    },
    unlocks: ['CHEM:WATER-MOLECULE', 'CHEM:HYDROGEN-BOND', 'CHEM:DIPOLE'],
    units: [
      {
        id: 'UNIT:WASSER-DIPOL',
        title: 'Das schiefe Molekül',
        entryQuestion: 'Warum hat Wasser einen so viel höheren Siedepunkt als andere kleine Moleküle — obwohl es so leicht ist?',
        takeaway: 'Das Wasser-Molekül ist schief — der Bindungswinkel beträgt 104,5 Grad. Dadurch ist es ein Dipol: eine Seite negativ, eine positiv. Diese Asymmetrie macht Wasser zu etwas Besonderem.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:WASSER-HBRUECKEN' },
        sections: [
          {
            id: 'OBS:WASSER-ANOMALIE',
            kind: 'observation',
            title: 'Beobachtung: Wasser tut was es nicht sollte',
            summary: 'Methan (CH4) siedet bei -161 Grad, Schwefelwasserstoff (H2S) bei -60 Grad. Nach diesem Muster müsste Wasser bei etwa -80 Grad sieden. Stattdessen: +100 Grad. Wasser bricht alle Regeln. Warum?',
            depthPoints: 4,
          },
          {
            id: 'EXP:WASSER-MOLEKUEL',
            kind: 'experiment',
            title: 'Experiment: Das Wasser-Molekül',
            summary: 'Molekül-Canvas: H2O mit Bindungswinkel-Slider (90-120 Grad). Bei 104.5 Grad: maximales Dipolmoment sichtbar. Vergleich mit linearem CO2 (kein Dipol) und gewinkeltem H2O (Dipol). Ladungsverteilung als Farbgradient.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:WASSER-MOL-1',
            kind: 'quiz',
            title: 'Quiz: Dipolmolekül',
            summary: 'Warum ist Wasser ein Dipol, was bedeutet Bindungswinkel, warum siedet Wasser so hoch.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:WASSER-HBRUECKEN',
        title: 'Das Netzwerk der Wasserstoffbrücken',
        entryQuestion: 'Warum ist flüssiges Wasser so schwer zu verdampfen — obwohl jedes einzelne Molekül so leicht ist?',
        takeaway: 'Jedes Wassermolekül bildet im Schnitt 3,4 Wasserstoffbrücken zu seinen Nachbarn. Diese Brücken sind schwach genug um zu brechen — aber stark genug um Wasser flüssig zu halten bis 100 Grad.',
        sections: [
          {
            id: 'EXP:HBRUECKEN',
            kind: 'experiment',
            title: 'Experiment: Wasserstoffbrücken-Netzwerk',
            summary: 'Canvas: 20 Wasser-Moleküle als Netzwerk. Temperatur-Slider: bei niedrig — dichtes Netzwerk, viele Brücken (blau). Bei hoch — Brücken brechen, Moleküle entweichen (rot). Energie-Balken zeigt wie viel Energie zum Brechen nötig ist.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:WASSER-MOL-2',
            kind: 'quiz',
            title: 'Quiz: Wasserstoffbrücken',
            summary: 'Was ist eine Wasserstoffbrücke, warum braucht Verdampfen so viel Energie, Vergleich mit anderen Molekülen.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-WASSER-AGGREGAT-0001',
    title: 'Warum hat Wasser genau drei Formen — und wie wechselt es zwischen ihnen',
    subtitle: 'Schmelzen, Sieden, Sublimieren: Phasenübergänge, latente Wärme und das Phasendiagramm des Wassers.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-3002',
    kxfModuleId: 'LRN:SSF:PHY-3002',
    domainsNeeded: ['KD:PHY-PHASE-TRANSITION', 'KD:PHY-LATENT-HEAT', 'KD:PHY-PRESSURE'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Phasendiagramm Wasser: Druck-Temperatur-Canvas, Phasengrenzen live',
        'Erwärmungskurve: Temperatur vs. Zeit mit Plateaus bei 0 und 100 Grad',
        'Latente-Wärme-Visualisierung: Energie geht rein aber Temperatur steigt nicht'
      ]
    },
    unlocks: ['PHY:PHASE-DIAGRAM', 'PHY:LATENT-HEAT', 'PHY:TRIPLE-POINT'],
    units: [
      {
        id: 'UNIT:AGGREGAT-KURVE',
        title: 'Die merkwürdige Erwärmungskurve',
        entryQuestion: 'Warum steigt die Temperatur von Eiswasser nicht sofort wenn man es erwärmt — obwohl Energie hineinfließt?',
        takeaway: 'Beim Schmelzen und Sieden wird Energie nicht zur Temperaturerhohung genutzt — sie bricht Bindungen. Diese latente Wärme ist unsichtbar aber real: Eis bei 0 Grad braucht 334 J/g nur zum Schmelzen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:AGGREGAT-PHASEN' },
        sections: [
          {
            id: 'OBS:EISWASSER-PLATEAU',
            kind: 'observation',
            title: 'Beobachtung: Das Eiswasser-Experiment',
            summary: 'Eis in einem Topf erwärmen. Thermometer eingetaucht — die Temperatur steigt kaum, obwohl der Herd läuft. Erst wenn alles Eis geschmolzen ist, geht es weiter. Energie fließt rein — aber die Temperatur bewegt sich nicht. Wo geht die Energie hin?',
            depthPoints: 4,
          },
          {
            id: 'EXP:ERWAERMUNGSKURVE',
            kind: 'experiment',
            title: 'Experiment: Erwärmungskurve mit Plateaus',
            summary: 'Zeit-Slider von 0-20 Minuten: Temperaturkurve zeichnet sich live. Zwei Plateaus sichtbar: bei 0 Grad (Schmelzen) und 100 Grad (Sieden). Energie-Balken läuft durch — Temperatur-Balken stoppt. Latente Wärme als Zahl sichtbar.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:AGGREGAT-1',
            kind: 'quiz',
            title: 'Quiz: Latente Wärme',
            summary: 'Was ist latente Wärme, warum Plateau bei 0 Grad, wieviel Energie braucht 1 kg Eis zum Schmelzen.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:AGGREGAT-PHASEN',
        title: 'Das Phasendiagramm',
        entryQuestion: 'Kann Eis direkt zu Dampf werden — ohne flüssig zu werden?',
        takeaway: 'Ja — Sublimation. Bei niedrigem Druck (wie im Gefrierschrank oder auf dem Everest) kann Wasser direkt von fest zu gasförmig wechseln. Das Phasendiagramm zeigt welcher Zustand bei welchem Druck und welcher Temperatur stabil ist.',
        sections: [
          {
            id: 'EXP:PHASENDIAGRAMM',
            kind: 'experiment',
            title: 'Experiment: Phasendiagramm Wasser',
            summary: 'Druck-Temperatur-Canvas: drei Phasenbereiche (Eis, Wasser, Dampf) farbig. Slider für Druck (0.001-200 bar) und Temperatur (-50 bis 200 Grad). Punkt bewegt sich durch Diagramm — aktueller Aggregatzustand live. Tripelpunkt und kritischer Punkt markiert.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:AGGREGAT-2',
            kind: 'quiz',
            title: 'Quiz: Phasenübergänge',
            summary: 'Was ist Sublimation, Tripelpunkt erklären, warum Gefrierschrank-Eis sublimiert.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-WASSER-ANOMALIE-0001',
    title: 'Warum platzen Wasserleitungen im Winter von innen',
    subtitle: 'Die Dichteanomalie des Wassers: warum Eis auf Wasser schwimmt — und was das für das Leben auf der Erde bedeutet.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-3003',
    kxfModuleId: 'LRN:SSF:PHY-3003',
    domainsNeeded: ['KD:PHY-DENSITY', 'KD:PHY-EXPANSION', 'KD:CHE-ICE-STRUCTURE'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Dichte-Temperatur-Kurve: Maximum bei 4 Grad sichtbar, interaktiver Punkt',
        'Eis-Kristallstruktur: hexagonales Gitter vs. flüssiges Wasser animiert',
        'Rohr-Spreng-Simulation: Volumenausdehnung beim Gefrieren live'
      ]
    },
    unlocks: ['PHY:DENSITY-ANOMALY', 'PHY:ICE-STRUCTURE', 'KD:LIFE-ON-EARTH'],
    units: [
      {
        id: 'UNIT:ANOMALIE-DICHTE',
        title: 'Das Maximum bei 4 Grad',
        entryQuestion: 'Warum sinkt ein Stein im Wasser — aber Eis schwimmt oben?',
        takeaway: 'Wasser ist bei 4 Grad am dichtesten — nicht bei 0 Grad. Eis hat eine offene Kristallstruktur und ist leichter als flüssiges Wasser. Deshalb schwimmt es. Das rettet das Leben in Seen im Winter.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:ANOMALIE-ROHR' },
        sections: [
          {
            id: 'OBS:EIS-SCHWIMMT',
            kind: 'observation',
            title: 'Beobachtung: Eiswürfel im Glas',
            summary: 'Eiswürfel ins Wasser — sie schwimmen. Steine sinken. Fast alles sinkt wenn es fest wird. Wasser macht das Gegenteil: Eis ist leichter als flüssiges Wasser. Das ist physikalisch außergewöhnlich.',
            depthPoints: 4,
          },
          {
            id: 'EXP:DICHTE-KURVE',
            kind: 'experiment',
            title: 'Experiment: Dichte-Temperatur-Kurve',
            summary: 'Canvas: Dichte von Wasser auf Y-Achse, Temperatur -10 bis 30 Grad auf X-Achse. Kurve mit Maximum bei 4 Grad. Temperatur-Slider: Punkt bewegt sich auf Kurve. Bei 0 Grad: Sprung auf Eis-Dichte (0.917 g/cm3). Seetiefe-Visualisierung: wie Schichten sich im Winter ordnen.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:ANOMALIE-1',
            kind: 'quiz',
            title: 'Quiz: Dichteanomalie',
            summary: 'Warum ist Eis leichter als Wasser, bei welcher Temperatur ist Wasser am dichtesten, warum gefrieren Seen von oben.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:ANOMALIE-ROHR',
        title: 'Warum platzen Rohre',
        entryQuestion: 'Wasser dehnt sich beim Gefrieren um 9% aus — was bedeutet das für ein geschlossenes Rohr?',
        takeaway: 'Wasser dehnt sich beim Gefrieren aus. In einem geschlossenen Rohr entsteht Druck von bis zu 2500 bar — genug um Stahl zu sprengen. Präventiv: Rohre entleeren oder isolieren.',
        sections: [
          {
            id: 'OBS:ROHR-WINTER',
            kind: 'observation',
            title: 'Beobachtung: Geborstene Wasserleitung',
            summary: 'Nach einem Kälteeinbruch: Wasserleitung geplatzt, obwohl das Rohr aus solidem Kupfer war. Nicht der Frost hat das Rohr zerstört — sondern das Wasser darin beim Gefrieren.',
            depthPoints: 4,
          },
          {
            id: 'EXP:ROHR-SPRENGUNG',
            kind: 'experiment',
            title: 'Experiment: Volumenausdehnung und Druck',
            summary: 'Rohr-Querschnitt Canvas. Temperatur-Slider: 10 bis -10 Grad. Wasser-Volumen wächst beim Übergang 0 Grad um 9%. Druck-Anzeige steigt: bei geschlossenem Rohr bis 2500 bar. Rohr-Material-Slider: Kupfer bricht frühzeitig, Stahl später, Kunststoff gibt nach.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:ANOMALIE-2',
            kind: 'quiz',
            title: 'Quiz: Gefrieren und Druck',
            summary: 'Wie viel Prozent dehnt Wasser aus, warum platzt Rohr und nicht Eis, wie verhindert man Rohrbruch.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-WASSER-OBERFLAECHE-0001',
    title: 'Warum kann eine Büroklamme auf Wasser schwimmen',
    subtitle: 'Oberflächenspannung, Kohäsion und Kapillarkraft — warum Wasser an sich selbst klebt.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-3004',
    kxfModuleId: 'LRN:SSF:PHY-3004',
    domainsNeeded: ['KD:PHY-SURFACE-TENSION', 'KD:PHY-COHESION', 'KD:PHY-CAPILLARY'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Oberflächenspannungs-Canvas: Molekülkräfte an Oberfläche vs. Inneres',
        'Kontaktwinkel-Simulator: Wasser auf verschiedenen Oberflächen (hydrophil/hydrophob)',
        'Kapillar-Experiment: Röhren-Durchmesser-Slider — Steighöhe live'
      ]
    },
    unlocks: ['PHY:SURFACE-TENSION', 'PHY:CAPILLARY-ACTION', 'PHY:CONTACT-ANGLE'],
    units: [
      {
        id: 'UNIT:OBERF-SPANNUNG',
        title: 'Die Haut des Wassers',
        entryQuestion: 'Warum kann eine Stecknadelspitze auf Wasser schwimmen — obwohl Stahl viel dichter ist?',
        takeaway: 'Wassermoleküle an der Oberfläche haben keine Nachbarn nach oben — sie werden stärker nach unten und zur Seite gezogen. Das erzeugt eine Spannung in der Oberfläche: eine Art elastische Haut.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:OBERF-KAPILLAR' },
        sections: [
          {
            id: 'OBS:BUEROKLAMME',
            kind: 'observation',
            title: 'Beobachtung: Büroklammer auf Wasser',
            summary: 'Vorsichtig eine Büroklamme auf Wasser legen — sie schwimmt. Nicht weil sie leicht ist (Stahl ist 8x dichter als Wasser), sondern weil die Wasseroberfläche sie trägt wie eine Haut. Wasserläufer-Insekten nutzen dasselbe Prinzip.',
            depthPoints: 4,
          },
          {
            id: 'EXP:OBERFLSPANNUNG',
            kind: 'experiment',
            title: 'Experiment: Oberflächenspannung',
            summary: 'Canvas: Querschnitt durch Wasseroberfläche. Innere Moleküle: Kräfte von allen Seiten (ausgeglichen). Oberflächen-Moleküle: Kräfte nur nach unten und zur Seite. Temperatur-Slider: je wärmer, desto schwächer die Spannung. Tensid-Slider: Spülmittel zerstört die Spannung sofort.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:OBERF-1',
            kind: 'quiz',
            title: 'Quiz: Oberflächenspannung',
            summary: 'Warum haben Oberflächen-Moleküle mehr Energie, warum zerstört Spülmittel die Spannung, warum Insekten auf Wasser laufen können.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:OBERF-KAPILLAR',
        title: 'Wasser steigt aufwärts',
        entryQuestion: 'Wie kommt Wasser vom Boden bis in die Blätter eines 30 Meter hohen Baumes?',
        takeaway: 'Kapillarkraft: Wasser klebt an engen Röhren und zieht sich selbst nach oben. Je enger die Röhre, desto höher steigt es. Bäume nutzen Millionen haarfeiner Röhren — das Holz ist ihr Transportsystem.',
        sections: [
          {
            id: 'EXP:KAPILLAR',
            kind: 'experiment',
            title: 'Experiment: Kapillarsteigung',
            summary: 'Mehrere Glasröhren verschiedener Durchmesser (0.1 bis 5 mm) im Wasserbehälter. Höhe des Wasseranstiegs live: h = 2γcosθ / (ρgr). Durchmesser-Slider: enger = höher. Flüssigkeits-Slider: Quecksilber sinkt (hydrophob), Wasser steigt (hydrophil).',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:OBERF-2',
            kind: 'quiz',
            title: 'Quiz: Kapillarkraft',
            summary: 'Warum steigt Wasser in engen Röhren, warum sinkt Quecksilber statt zu steigen, wie hoch kann Kapillarsteigung gehen.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-WASSER-DAMPF-0001',
    title: 'Warum trocknet Wäsche auch im Winter draußen',
    subtitle: 'Verdunstung, Sublimation, Dampfdruck und relative Luftfeuchtigkeit — Wasser wechselt den Aggregatzustand auch ohne zu kochen.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-3005',
    kxfModuleId: 'LRN:SSF:PHY-3005',
    domainsNeeded: ['KD:PHY-EVAPORATION', 'KD:PHY-VAPOR-PRESSURE', 'KD:PHY-HUMIDITY'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Dampfdruck-Kurve: Temperatur-Slider → Sättigungsdampfdruck live',
        'Relative-Feuchte-Canvas: Taupunkt, wann kondensiert Wasser an Scheibe',
        'Verdunstungs-Simulator: Wind, Temperatur, Feuchte → Trockenzeit Wäsche'
      ]
    },
    unlocks: ['PHY:VAPOR-PRESSURE', 'PHY:DEW-POINT', 'PHY:SUBLIMATION'],
    units: [
      {
        id: 'UNIT:DAMPF-VERDUNSTUNG',
        title: 'Wasser verdampft ohne zu kochen',
        entryQuestion: 'Warum wird eine Pfütze trocken — obwohl es nie 100 Grad warm wird?',
        takeaway: 'Nicht alle Wassermoleküle brauchen dieselbe Energie. Einige an der Oberfläche haben genug kinetische Energie um zu entweichen — auch bei 20 Grad. Das ist Verdunstung: keine Temperaturgrenze, nur Wahrscheinlichkeit.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:DAMPF-FEUCHTE' },
        sections: [
          {
            id: 'OBS:PFUETZE',
            kind: 'observation',
            title: 'Beobachtung: Die verschwindende Pfütze',
            summary: 'Nach dem Regen: Pfütze auf dem Asphalt. Keine Sonne, 15 Grad, leichter Wind. Nach zwei Stunden: weg. Das Wasser ist nicht weggeflossen — es ist in die Luft gegangen. Bei 15 Grad. Ohne zu kochen.',
            depthPoints: 4,
          },
          {
            id: 'EXP:VERDUNSTUNG-RATE',
            kind: 'experiment',
            title: 'Experiment: Was beeinflusst die Verdunstung?',
            summary: 'Drei Slider: Temperatur (0-40 Grad), Wind (0-10 m/s), relative Feuchte (0-100%). Verdunstungsrate-Balken passt sich an. Extremfall: 40 Grad, Wind 10 m/s, Feuchte 0% — maximale Verdunstung. Wäsche-Trockenzeit-Anzeige.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:DAMPF-1',
            kind: 'quiz',
            title: 'Quiz: Verdunstung',
            summary: 'Warum verdunstet Wasser unter 100 Grad, was beschleunigt Verdunstung, warum trocknet Wäsche im Wind schneller.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:DAMPF-FEUCHTE',
        title: 'Beschlagene Scheiben und Taupunkt',
        entryQuestion: 'Warum beschlägt die Fensterscheibe im Winter innen — und nicht außen?',
        takeaway: 'Luft kann nur eine begrenzte Menge Wasserdampf halten — abhängig von der Temperatur. Kühlt die warme Innenluft an der kalten Scheibe ab, unterschreitet sie den Taupunkt: Wasser kondensiert. Innen, weil die Scheibe innen kalt ist.',
        sections: [
          {
            id: 'EXP:TAUPUNKT',
            kind: 'experiment',
            title: 'Experiment: Taupunkt und Kondensation',
            summary: 'Innentemperatur-Slider (18-25 Grad) und relative Feuchte (30-90%). Scheiben-Temperatur-Slider (-10 bis +15 Grad). Live: Taupunkt berechnet. Wenn Scheibentemp < Taupunkt: Kondensation sichtbar auf Canvas. Schimmel-Risikoindikator.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:DAMPF-2',
            kind: 'quiz',
            title: 'Quiz: Luftfeuchtigkeit und Taupunkt',
            summary: 'Was ist relativer Feuchte, Taupunkt berechnen, warum Lüften im Winter gegen Schimmel hilft.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:CHE-WASSER-LOESUNG-0001',
    title: 'Warum löst Wasser fast alles — aber nicht Öl',
    subtitle: 'Hydratation, Ionen-Gitter und das Prinzip Gleiches löst Gleiches — warum der Dipol entscheidet was sich löst.',
    status: 'prototype',
    sourceModuleId: 'SSF-CHE-3001',
    kxfModuleId: 'LRN:SSF:CHE-3001',
    domainsNeeded: ['KD:CHE-SOLUBILITY', 'KD:CHE-HYDRATION', 'KD:CHE-ION-LATTICE'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Salz-Lösungs-Animation: Na+ und Cl- werden von Wassermolekülen umhüllt',
        'Löslichkeits-Slider: Temperatur vs. Löslichkeit verschiedener Stoffe',
        'Polar/Unpolar-Sortierer: welcher Stoff löst sich in Wasser, welcher in Öl'
      ]
    },
    unlocks: ['CHEM:HYDRATION', 'CHEM:ION-DISSOLUTION', 'CHEM:SOLUBILITY'],
    units: [
      {
        id: 'UNIT:LOESUNG-SALZ',
        title: 'Wie Salz verschwindet',
        entryQuestion: 'Warum verschwindet Kochsalz im Wasser — obwohl es ein fester Kristall war?',
        takeaway: 'Wasser-Moleküle sind Dipole — sie umgeben Natrium- und Chlorid-Ionen und reißen sie aus dem Kristallgitter. Das Salz löst sich nicht auf — es wird Molekül für Molekül vom Wasser umhüllt und in Lösung getragen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:LOESUNG-POLAR' },
        sections: [
          {
            id: 'OBS:SALZ-WASSER',
            kind: 'observation',
            title: 'Beobachtung: Salz im Wasser',
            summary: 'Ein Löffel Salz ins Wasser — Umrühren, das Salz verschwindet. Das Wasser sieht genauso aus wie vorher. Wo ist das Salz hin? Es ist noch da — aber unsichtbar verteilt.',
            depthPoints: 4,
          },
          {
            id: 'EXP:HYDRATATION',
            kind: 'experiment',
            title: 'Experiment: Hydratation von Ionen',
            summary: 'NaCl-Kristallgitter Canvas. Wasser-Slider: Moleküle nähern sich. Na+ wird von negativ-Ende der Wassermoleküle umgeben (Animation), Cl- vom positiv-Ende. Kristall löst sich auf. Hydratationsenergie vs. Gitterenergie als Balken.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:LOESUNG-1',
            kind: 'quiz',
            title: 'Quiz: Lösungsvorgang',
            summary: 'Was ist Hydratation, warum löst Wasser Salz aber nicht Zucker als Ion, Sättigungsgrenze erklären.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:LOESUNG-POLAR',
        title: 'Gleiches löst Gleiches',
        entryQuestion: 'Warum löst Benzin Fett — aber Wasser nicht?',
        takeaway: 'Polare Lösungsmittel (Wasser) lösen polare und ionische Stoffe. Unpolare Lösungsmittel (Benzin, Öl) lösen unpolare Stoffe. Das Prinzip heißt Similia similibus solvuntur — Gleiches löst Gleiches.',
        sections: [
          {
            id: 'EXP:POLAR-SORTIERER',
            kind: 'experiment',
            title: 'Experiment: Was löst sich wo?',
            summary: 'Zwei Behälter: Wasser und Öl. Stoffe per Klick zuordnen: Salz (Wasser), Zucker (Wasser), Fett (Öl), Farbe (je nach Typ), Alkohol (beides). Richtig: grüne Animation. Falsch: Stoff bleibt an Oberfläche. Molekül-Struktur als Hinweis.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:LOESUNG-2',
            kind: 'quiz',
            title: 'Quiz: Löslichkeit',
            summary: 'Similia similibus, warum Alkohol in beidem löslich, praktische Anwendung beim Entfernen von Flecken.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-WASSER-WAERME-0001',
    title: 'Warum braucht Wasser so lange zum Kochen — aber kühlt so langsam ab',
    subtitle: 'Spezifische Wärmekapazität, Wasser als Wärmespeicher und warum das Klima ohne Ozeane unmöglich wäre.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-3006',
    kxfModuleId: 'LRN:SSF:PHY-3006',
    domainsNeeded: ['KD:PHY-HEAT-CAPACITY', 'KD:PHY-THERMODYNAMICS', 'KD:ENV-CLIMATE'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Wärmekapazitäts-Vergleich: Wasser vs. Eisen vs. Luft vs. Sand — Slider',
        'Kochzeit-Rechner: Masse, Anfangstemperatur, Herdleistung → Zeit live',
        'Klimaeffekt-Visualisierung: Küstenklima vs. Kontinentalklima'
      ]
    },
    unlocks: ['PHY:HEAT-CAPACITY', 'PHY:THERMAL-MASS', 'ENV:OCEAN-CLIMATE'],
    units: [
      {
        id: 'UNIT:WAERME-KAPAZITAET',
        title: 'Warum Wasser so viel Energie speichert',
        entryQuestion: 'Warum wird Sand am Strand so viel heißer als das Meer daneben — obwohl beide dieselbe Sonne abbekommen?',
        takeaway: 'Wasser hat eine außergewöhnlich hohe spezifische Wärmekapazität: 4186 J/(kg·K) — 5x mehr als Sand, 10x mehr als Eisen. Es braucht viel Energie um sich zu erwärmen — und gibt sie genauso langsam wieder ab.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:WAERME-KUECHE' },
        sections: [
          {
            id: 'OBS:SAND-MEER',
            kind: 'observation',
            title: 'Beobachtung: Sand und Meer',
            summary: 'Mittags am Strand: der Sand brennt unter den Füßen — das Wasser ist angenehm kühl. Abends: der Sand ist kalt — das Wasser noch warm. Gleiche Sonne, gleiches Material? Nein.',
            depthPoints: 4,
          },
          {
            id: 'EXP:WAERMEKAPAZITAET',
            kind: 'experiment',
            title: 'Experiment: Wärmekapazität im Vergleich',
            summary: 'Vier Behälter: Wasser, Sand, Eisen, Luft. Gleiche Energie-Zufuhr-Slider. Temperatur-Anzeige: Wasser steigt am langsamsten. Formel: Q = m·c·DeltaT. Material-Slider: c-Wert live. Kochzeit-Rechner für 1 Liter Wasser.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:WAERME-1',
            kind: 'quiz',
            title: 'Quiz: Wärmekapazität',
            summary: 'Was ist spezifische Wärmekapazität, Berechnung Q=mcT, warum braucht 1L Wasser ca. 7 Minuten zum Kochen.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:WAERME-KUECHE',
        title: 'Wasser in der Küche und im Klima',
        entryQuestion: 'Warum sind Küstenstädte im Sommer kühl und im Winter mild — verglichen mit Städten im Landesinneren?',
        takeaway: 'Ozeane sind gigantische Wärmespeicher. Sie nehmen im Sommer Wärme auf und geben sie im Winter ab — das glättet das Klima. Ohne die hohe Wärmekapazität des Wassers wäre das Klima auf der Erde viel extremer.',
        sections: [
          {
            id: 'EXP:KLIMA-EFFEKT',
            kind: 'experiment',
            title: 'Experiment: Küsten- vs. Kontinentalklima',
            summary: 'Jahresverlauf-Canvas: zwei Kurven — Küstenstadt und Binnenstadt. Ozean-Abstand-Slider: je weiter vom Meer, desto extremere Temperaturschwankungen. Wasser-Anteil-Slider: mehr Wasser = glättere Kurve. Reale Beispiele: Hamburg vs. Moskau.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:WAERME-2',
            kind: 'quiz',
            title: 'Quiz: Wasser als Klimaregler',
            summary: 'Warum Küstenstädte mildes Klima, Berechnung Wärmemenge für Ozean, warum Wasser ideal als Kühlmittel.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },
  {
  id: 'PATH:SSF:PHY-AUTO-BESCHLEUNIGUNG-0001',
  title: 'Warum beschleunigt ein Auto — und was hält es am Boden',
  subtitle: 'Von Kraft und Bewegung: Entdecke wie Antriebskraft und Haftung zusammenwirken.',
  status: 'prototype',
  sourceModuleId: 'SSF-PHY-2003',
  kxfModuleId: 'LRN:SSF:PHY-3003',
  domainsNeeded: ['KD:PHY-MECHANICS', 'KD:PHY-FRICTION', 'KD:PHY-FORCES'],
  suppliedBy: {
    knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: [
      'Antriebs-Slider: Kraftübertragung von Motor zu Rad',
      'Reibungs-Slider: Haftung und Durchdrehen',
      'Gewichtsverteilung-Slider: Beschleunigung und Traktion'
    ]
  },
  unlocks: ['TOOL:ACCELERATION', 'SENSE:GRIP'],
  units: [
    {
      id: 'UNIT:AUTO-BESCHLEUNIGUNG-K1',
      title: 'Wie kommt die Kraft auf die Straße?',
      entryQuestion: 'Warum drehen die Räder durch wenn man zu viel Gas gibt — aber nicht wenn man vorsichtig fährt?',
      takeaway: 'Die Kraft vom Motor geht über die Antriebswelle auf die Räder. Die Räder drücken gegen die Straße — und die Straße drückt zurück (actio = reactio). Wenn die Kraft die Haftung übersteigt, drehen die Räder durch. Mehr Gewicht oder mehr Grip verhindern das.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:AUTO-BESCHLEUNIGUNG-K2' },
      sections: [
        {
          id: 'OBS:DURCHDREHEN',
          kind: 'observation',
          title: 'Beobachtung: Durchdrehende Räder',
          summary: 'Bei Regen oder Schnee geben viele Autofahrer zu viel Gas — die Räder drehen durch, das Auto kommt nicht vorwärts. Das gleiche Auto, gleicher Motor — aber auf trockener Straße geht es. Was macht den Unterschied?',
          depthPoints: 4,
        },
        {
          id: 'EXP:HAFTUNG-REIBUNG',
          kind: 'experiment',
          title: 'Experiment: Haftung und Reibung',
          summary: 'Reibungs-Slider zeigt verschiedene Untergründe: Eis (sehr wenig Haftung), Schnee (wenig Haftung), Regen (mittlere Haftung), trockener Asphalt (viel Haftung). Zeigt wie die Kraft übertragen wird und wann die Räder durchdrehen.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'EXP:GEWICHT-TRAKTION',
          kind: 'experiment',
          title: 'Experiment: Gewicht verteilt sich',
          summary: 'Gewichtsverteilung-Slider zeigt beim Beschleunigen: das Gewicht verlagert sich nach hinten, die Hinterräder haben mehr Haftung (deshalb haben Sportwagen Heckantrieb). Bei Frontantrieb haben die Vorderräder weniger Haftung.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:BESCHLEUNIGUNG-K1',
          kind: 'quiz',
          title: 'Quiz: Kraft und Haftung',
          summary: '3 Fragen zu Kraftübertragung, Reibung und Traktion.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:AUTO-BESCHLEUNIGUNG-K2',
      title: 'Die Physik des Beschleunigens',
      entryQuestion: 'Warum beschleunigt ein Auto schneller wenn man den Motor hochtourig dreht — aber nicht unendlich?',
      takeaway: 'Beschleunigung ist Kraft geteilt durch Masse (F = m·a). Mehr Motordrehzahl = mehr Kraft (bis zu einem bestimmten Punkt). Wenn der Motor zu hoch dreht, sinkt die Kraft wieder — deshalb schaltet man hoch.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:AUTO-BESCHLEUNIGUNG-K3' },
      sections: [
        {
          id: 'OBS:BESCHLEUNIGUNG',
          kind: 'observation',
          title: 'Beobachtung: Beschleunigen auf der Autobahn',
          summary: 'Du gibst Gas, das Auto wird schneller. Aber bei einer bestimmten Geschwindigkeit wird es nicht mehr schneller — trotz Vollgas. Was begrenzt die Beschleunigung?',
          depthPoints: 4,
        },
        {
          id: 'EXP:KRAFT-DREHZAHL',
          kind: 'experiment',
          title: 'Experiment: Drehmoment und Drehzahl',
          summary: 'Drehzahl-Slider zeigt das Drehmoment (Kraft) über der Drehzahl: bei 1500 U/min wenig Kraft, bei 3000-4000 U/min maximale Kraft, bei 6000 U/min fällt die Kraft wieder ab.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:BESCHLEUNIGUNG-K2',
          kind: 'quiz',
          title: 'Quiz: Beschleunigungsphysik',
          summary: '3 Fragen zu Drehmoment, Beschleunigung und Schaltpunkten.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:AUTO-BESCHLEUNIGUNG-K3',
      title: 'Warum sind Sportwagen schneller?',
      entryQuestion: 'Warum beschleunigt ein Sportwagen schneller von 0 auf 100 als ein Familienauto — obwohl beide vier Räder haben?',
      takeaway: 'Sportwagen haben: 1) mehr Motorleistung, 2) weniger Gewicht, 3) breitere Reifen (mehr Grip), 4) besser abgestimmtes Fahrwerk (Gewichtsverteilung). Die Kombination aus mehr Kraft, weniger Masse und besserer Haftung ergibt die bessere Beschleunigung.',
      sections: [
        {
          id: 'OBS:SPORTWAGEN-VERGLEICH',
          kind: 'observation',
          title: 'Beobachtung: 0 auf 100',
          summary: 'Ein VW Golf braucht 8 Sekunden von 0 auf 100 km/h. Ein Porsche 911 schafft das in 3 Sekunden. Was genau macht den Unterschied aus — es sind doch beides Autos?',
          depthPoints: 4,
        },
        {
          id: 'EXP:BESCHLEUNIGUNG-VERGLEICH',
          kind: 'experiment',
          title: 'Experiment: Autos im Vergleich',
          summary: 'Vergleich verschiedener Autotypen (Golf, 911, Formel 1) mit Parametern: Leistung, Gewicht, Reifenbreite, Antriebsart. Zeigt den Beschleunigungsunterschied und erklärt ihn mit den physikalischen Größen.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:BESCHLEUNIGUNG-K3',
          kind: 'quiz',
          title: 'Quiz: Sportwagen-Physik',
          summary: '3 Fragen zu Leistung, Gewicht und Beschleunigung.',
          depthPoints: 12,
        },
      ],
    },
  ],
},
  {
  id: 'PATH:SSF:PHY-KUECHE-SIEDEPUNKT-0001',
  title: 'Warum kocht Wasser in den Bergen früher',
  subtitle: 'Vom Berggipfel bis zum Schnellkochtopf: Entdecke wie Luftdruck und Temperatur zusammenwirken.',
  status: 'prototype',
  sourceModuleId: 'SSF-PHY-1002',
  kxfModuleId: 'LRN:SSF:PHY-1002',
  domainsNeeded: ['KD:PHY-THERMODYNAMICS', 'KD:PHY-FLUIDS'],
  suppliedBy: {
    knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: [
      'Höhen-Slider: Siedepunkt in Abhängigkeit von der Höhe',
      'Druck-Slider: Siedepunkt unter Überdruck und Unterdruck',
      'Schnellkochtopf-Simulation: Temperatur und Druck live'
    ]
  },
  unlocks: ['TOOL:PRESSURE_COOKER', 'SENSE:TEMP'],
  units: [
    {
      id: 'UNIT:KUECHE-SIEDEPUNKT-K1',
      title: 'Blasen im Topf',
      entryQuestion: 'Warum fängt Wasser in den Bergen an zu kochen — obwohl es noch nicht 100°C erreicht hat?',
      takeaway: 'Der Siedepunkt ist die Temperatur bei der der Dampfdruck der Flüssigkeit den Umgebungsdruck erreicht. Niedrigerer Luftdruck bedeutet niedrigeren Siedepunkt — auf dem Mount Everest kocht Wasser bei 70°C.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:KUECHE-SIEDEPUNKT-K2' },
      sections: [
        {
          id: 'OBS:KOCHEN-BERGE',
          kind: 'observation',
          title: 'Beobachtung: Kochen im Gebirge',
          summary: 'Auf dem Gipfel des Mount Everest (8848 m) kocht Wasser bereits bei 70°C. In einem Schnellkochtopf dagegen kocht es erst bei 120°C. Die gleiche Flüssigkeit, aber unterschiedliche Temperaturen zum Kochen. Was bestimmt eigentlich den Siedepunkt?',
          depthPoints: 4,
        },
        {
          id: 'EXP:SIEDEPUNKT-HOEHE',
          kind: 'experiment',
          title: 'Experiment: Höhe und Siedepunkt',
          summary: 'Höhen-Slider von 0 bis 9000 Metern zeigt den Siedepunkt von Wasser: auf Meereshöhe 100°C, auf 2000 Metern 93°C, auf 5000 Metern 83°C, auf 8848 Metern 70°C.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:SIEDEPUNKT-K1',
          kind: 'quiz',
          title: 'Quiz: Siedepunkt und Höhe',
          summary: '3 Fragen zu Siedepunkt, Höhenabhängigkeit und praktischen Konsequenzen.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:KUECHE-SIEDEPUNKT-K2',
      title: 'Dampfdruck: Die unsichtbare Kraft',
      entryQuestion: 'Warum "drückt" Wasser aus dem Topf — und was hat das mit Luftdruck zu tun?',
      takeaway: 'Die Moleküle im Wasser bewegen sich umso schneller je wärmer es wird. Irgendwann haben sie genug Energie um die Oberfläche zu durchbrechen — und erzeugen Dampf. Der Siedepunkt ist erreicht wenn dieser Dampfdruck den äußeren Luftdruck überwindet.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:KUECHE-SIEDEPUNKT-K3' },
      sections: [
        {
          id: 'OBS:DAMPFDRUCK',
          kind: 'observation',
          title: 'Beobachtung: Das Zischen der Pfanne',
          summary: 'Wenn Wasser kocht, siehst du Blasen, die von unten aufsteigen. Diese Blasen sind Dampf — Wasser im gasförmigen Zustand. Aber warum steigen sie gerade jetzt auf und nicht schon früher? Und warum gibt es bei unterschiedlichen Temperaturen unterschiedlich viele Blasen?',
          depthPoints: 4,
        },
        {
          id: 'EXP:DAMPFDRUCK-TEMP',
          kind: 'experiment',
          title: 'Experiment: Dampfdruckkurve',
          summary: 'Temperatur-Slider zeigt den Dampfdruck von Wasser: bei 20°C nur 0,02 bar, bei 100°C 1 bar (Siedepunkt bei Normaldruck), bei 120°C 2 bar (Schnellkochtopf).',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'EXP:DRUCK-BLASEN',
          kind: 'experiment',
          title: 'Experiment: Blasen-Entstehung',
          summary: 'Simulation von Wasser-Molekülen: bei niedriger Temperatur wenige schnelle Moleküle. Bei steigender Temperatur mehr Moleküle erreichen die "Fluchtenegie" und werden zu Dampf. Druck-Slider zeigt wie sich die Schwelle verschiebt.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:SIEDEPUNKT-K2',
          kind: 'quiz',
          title: 'Quiz: Dampfdruck',
          summary: '3 Fragen zu Dampfdruck, Moleküldynamik und Druckabhängigkeit.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:KUECHE-SIEDEPUNKT-K3',
      title: 'Der Schnellkochtopf',
      entryQuestion: 'Warum gart Essen im Schnellkochtopf schneller — obwohl es die gleiche Temperatur ist?',
      takeaway: 'Ein Schnellkochtopf erhöht den Druck im Inneren auf etwa 2 bar. Dadurch steigt der Siedepunkt auf 120°C. Höhere Temperatur bedeutet schnellere Kochzeit — ohne dass das Wasser verdampft.',
      sections: [
        {
          id: 'OBS:SCHNELLKOCHTOPF',
          kind: 'observation',
          title: 'Beobachtung: Schneller garen unter Druck',
          summary: 'Ein Schnellkochtopf kann Kartoffeln in 8 Minuten garen statt 20 Minuten. Bohnen in 10 Minuten statt 60 Minuten. Und das bei der gleichen Wassermenge. Wie kann das sein — und warum funktioniert das?',
          depthPoints: 4,
        },
        {
          id: 'EXP:SCHNELLKOCHTOPF',
          kind: 'experiment',
          title: 'Experiment: Druck und Kochzeit',
          summary: 'Vergleich der Kochzeiten: Normaldruck (100°C) vs. Schnellkochtopf (120°C) bei verschiedenen Lebensmitteln. Zeigt die kürzeren Garzeiten und erklärt warum.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:SIEDEPUNKT-K3',
          kind: 'quiz',
          title: 'Quiz: Der Schnellkochtopf',
          summary: '3 Fragen zu Druck, Temperatur, Garzeit und praktischer Anwendung.',
          depthPoints: 12,
        },
      ],
    },
  ],
},
  {
  id: 'PATH:SSF:PHY-AUTO-MOTOR-0001',
  title: 'Warum wird ein Motor heiß — und wie bleibt er kühl',
  subtitle: 'Von der Explosion im Zylinder zum Kühlkreislauf: Entdecke wie ein Verbrennungsmotor Wärme erzeugt und wieder loswird.',
  status: 'prototype',
  sourceModuleId: 'SSF-PHY-2001',
  kxfModuleId: 'LRN:SSF:PHY-3001',
  domainsNeeded: ['KD:PHY-THERMODYNAMICS', 'KD:PHY-MECHANICS', 'KD:CHE-COMBUSTION'],
  suppliedBy: {
    knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: [
      'Verbrennungs-Simulation: Temperatur und Druck im Zylinder',
      'Kühlkreislauf-Slider: Wie Kühlwasser die Wärme abführt',
      'Wirkungsgrad-Slider: Wie viel Energie wird zu Bewegung — wie viel zu Wärme?'
    ]
  },
  unlocks: ['TOOL:ENGINE', 'SENSE:THERMAL'],
  units: [
    {
      id: 'UNIT:AUTO-MOTOR-K1',
      title: 'Die kleine Explosion',
      entryQuestion: 'Warum wird der Motorblock eines Autos so heiß — und was hat das mit dem Antrieb zu tun?',
      takeaway: 'Im Zylinder verbrennt Benzin bei etwa 2500°C. Ein Teil der Energie drückt den Kolben nach unten (das ist die Arbeit), der größte Teil (typisch 60 bis 75 %) verlässt den Motor als Wärme über Kühlsystem und Abgas. Deshalb wird er heiß und muss gekühlt werden.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:AUTO-MOTOR-K2' },
      sections: [
        {
          id: 'OBS:MOTOR-WAERME',
          kind: 'observation',
          title: 'Beobachtung: Die Motorhaube',
          summary: 'Nach einer Fahrt ist die Motorhaube heiß. Nicht warm — richtig heiß. Man kann sie kaum anfassen. Wo kommt diese Hitze her? Das Auto hat ja keine Heizung unter der Haube — es wird einfach heiß während es fährt.',
          depthPoints: 4,
        },
        {
          id: 'EXP:VERBRENNUNG-TEMP',
          kind: 'experiment',
          title: 'Experiment: Verbrennung im Zylinder',
          summary: 'Temperatur-Slider zeigt den Verbrennungsprozess: Benzin-Luft-Gemisch wird gezündet, die Temperatur steigt auf 2500°C, der Druck steigt auf 50-100 bar. Zeigt wie viel Energie als Druck (Arbeit) und als Wärme (Verlust) anfällt.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'EXP:WIRKUNGSGRAD',
          kind: 'experiment',
          title: 'Experiment: Was bleibt übrig?',
          summary: 'Energie-Slider zeigt eine typische Verteilung bei einem Benzinmotor: etwa ein Drittel wird zu Bewegung (Kolben/Kurbelwelle), etwa ein Drittel geht als Wärme an das Kühlsystem, der Rest als Abgaswärme aus dem Auspuff. Die genaue Aufteilung hängt von Last, Drehzahl und Motorbauart ab. Nur rund ein Drittel wird tatsächlich zum Fahren genutzt.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:MOTOR-K1',
          kind: 'quiz',
          title: 'Quiz: Wärme im Motor',
          summary: '3 Fragen zur Verbrennungstemperatur, Energieverteilung und Wärmeentstehung.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:AUTO-MOTOR-K2',
      title: 'Kühlung: Wohin mit der Hitze?',
      entryQuestion: 'Warum hat ein Auto einen Kühler — und warum ist darin Wasser?',
      takeaway: 'Der Kühlkreislauf nutzt Wasser (mit Frostschutz) um die Wärme vom Motorblock zum Kühler zu transportieren. Dort wird die Wärme über die großen Kühlerlamellen an die Luft abgegeben. Ohne Kühlung würde der Motor sich selbst zerstören — Metall schmilzt bei über 1000°C nicht, aber es verformt sich und Öl verbrennt.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:AUTO-MOTOR-K3' },
      sections: [
        {
          id: 'OBS:KUEHLER-FUNKTION',
          kind: 'observation',
          title: 'Beobachtung: Der Kühler vorne',
          summary: 'Vorne im Auto ist ein großer Kühler — wie ein Heizkörper. Aber er heizt nicht, er kühlt. Wenn du warme Luft davor fühlst, ist das die Wärme die aus dem Motor kommt. Wie transportiert das Wasser die Hitze und wie wird sie los?',
          depthPoints: 4,
        },
        {
          id: 'EXP:KUEHLKREISLAUF',
          kind: 'experiment',
          title: 'Experiment: Der Kühlkreislauf',
          summary: 'Simulation des Kühlkreislaufs: Wasserpumpe, Thermostat, Kühler. Slider zeigt wie die Wassertemperatur steigt (Motorwärme), der Thermostat den Kühlkreislauf öffnet und der Kühler die Wärme abgibt.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:MOTOR-K2',
          kind: 'quiz',
          title: 'Quiz: Kühlung',
          summary: '3 Fragen zum Kühlkreislauf, Wärmeübertragung und Kühlerfunktion.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:AUTO-MOTOR-K3',
      title: 'Warum braucht ein Auto Öl?',
      entryQuestion: 'Warum muss man beim Auto Öl wechseln — und was passiert wenn man es vergisst?',
      takeaway: 'Motoröl schmiert die beweglichen Teile und verhindert dass Metall auf Metall reibt. Es kühlt auch, indem es Wärme von heißen Stellen wegführt. Mit der Zeit zersetzt sich das Öl durch die Hitze und verliert seine Schmierfähigkeit — dann verschleißen die Teile schnell.',
      sections: [
        {
          id: 'OBS:OELWECHSEL',
          kind: 'observation',
          title: 'Beobachtung: Das schwarze Öl',
          summary: 'Wenn du Motoröl wechselst, ist das alte Öl schwarz und riecht verbrannt. Frisches Öl ist goldbraun und klar. Was ist mit dem Öl passiert — und warum muss es regelmäßig gewechselt werden?',
          depthPoints: 4,
        },
        {
          id: 'EXP:OELEIGENSCHAFTEN',
          kind: 'experiment',
          title: 'Experiment: Motoröl unter Hitze',
          summary: 'Temperatur-Slider zeigt wie die Viskosität (Zähflüssigkeit) von Öl mit der Temperatur sinkt. Bei 100°C ist das Öl dünnflüssig und kann überall hinkommen. Bei 250°C beginnt es zu verbrennen und verliert seine Schmierfähigkeit.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:MOTOR-K3',
          kind: 'quiz',
          title: 'Quiz: Motoröl',
          summary: '3 Fragen zu Schmierung, Ölalterung und Wartung.',
          depthPoints: 12,
        },
      ],
    },
  ],
},
  {
  id: 'PATH:SSF:PHY-KUECHE-EMULSION-0001',
  title: 'Warum trennt sich Salatdressing',
  subtitle: 'Von Öl und Essig zu Mayonnaise: Entdecke wie Emulsionen funktionieren.',
  status: 'prototype',
  sourceModuleId: 'SSF-PHY-1004',
  kxfModuleId: 'LRN:SSF:PHY-1004',
  domainsNeeded: ['KD:PHY-INTERFACES', 'KD:CHE-SURFACE'],
  suppliedBy: {
    knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: [
      'Mischungs-Slider: Öl-Wasser-Trennung live',
      'Emulgator-Slider: Stabilisierung vs. Trennung',
      'Temperatur-Slider: Emulsions-Stabilität'
    ]
  },
  unlocks: ['TOOL:EMULSIFICATION', 'SENSE:MOUTHFEEL'],
  units: [
    {
      id: 'UNIT:KUECHE-EMULSION-K1',
      title: 'Öl und Wasser — eine schwierige Liebe',
      entryQuestion: 'Warum vermisst sich Öl nicht mit Wasser — auch wenn man kräftig schüttelt?',
      takeaway: 'Öl und Wasser sind wie zwei Nachbarn die sich nicht mögen: Wasser-Moleküle sind polar (wie kleine Magnete), Öl-Moleküle sind unpolar (wie kleine Plastikkugeln). Ohne Hilfe bleiben sie getrennt — sobald man aufhört zu schütteln, trennen sie sich wieder.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:KUECHE-EMULSION-K2' },
      sections: [
        {
          id: 'OBS:DRESSING-TRENNUNG',
          kind: 'observation',
          title: 'Beobachtung: Das Dressing im Glas',
          summary: 'Du schüttelst die Vinaigrette — aber nach ein paar Minuten trennt sie sich wieder: Öl oben, Essig unten. Was auch immer die beiden zusammenhält, es hält nicht lange. Was ist das Geheimnis einer stabilen Emulsion?',
          depthPoints: 4,
        },
        {
          id: 'EXP:EMULSION-TRENNUNG',
          kind: 'experiment',
          title: 'Experiment: Öl-Wasser-Trennung',
          summary: 'Mischungs-Slider zeigt das Verhältnis von Öl zu Wasser und wie schnell sich die Phasen trennen. Simulation der Tröpfchen-Bewegung: große Tröpfchen steigen schnell auf, kleine Tröpfchen bleiben länger verteilt.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:EMULSION-K1',
          kind: 'quiz',
          title: 'Quiz: Öl und Wasser',
          summary: '3 Fragen zu Polarität, Tröpfchengröße und Trennung.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:KUECHE-EMULSION-K2',
      title: 'Der Emulgator — der Vermittler',
      entryQuestion: 'Warum hält Mayonnaise zusammen — obwohl sie zu 80% aus Öl besteht?',
      takeaway: 'Emulgatoren sind Moleküle die sowohl mit Wasser als auch mit Öl verbinden können. Das Eigelb in der Mayonnaise enthält Lecithin — ein natürlicher Emulgator. Es umhüllt die Öltröpfchen und verhindert dass sie sich wieder zusammenschließen.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:KUECHE-EMULSION-K3' },
      sections: [
        {
          id: 'OBS:MAYONNAISE',
          kind: 'observation',
          title: 'Beobachtung: Die stabile Mayonnaise',
          summary: 'Mayonnaise besteht fast nur aus Öl, ein bisschen Essig und Eigelb — aber sie trennt sich nicht. Irgendetwas im Eigelb hält die 80% Öl in der Schwebe. Was macht das Eigelb so besonders?',
          depthPoints: 4,
        },
        {
          id: 'EXP:EMULGATOR-WIRKUNG',
          kind: 'experiment',
          title: 'Experiment: Emulgator im Einsatz',
          summary: 'Emulgator-Slider zeigt wie verschiedene Mengen Lecithin die Stabilität beeinflussen: ohne Emulgator sofortige Trennung, mit wenig Emulgator langsame Trennung, mit viel Emulgator stabile Emulsion über Stunden.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:EMULSION-K2',
          kind: 'quiz',
          title: 'Quiz: Der Emulgator',
          summary: '3 Fragen zu Emulgatoren, Stabilisierung und natürlichen Quellen.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:KUECHE-EMULSION-K3',
      title: 'Die Kunst der Mayonnaise',
      entryQuestion: 'Warum gelingt Mayonnaise manchmal — und manchmal nicht?',
      takeaway: 'Mayonnaise gelingt wenn man Öl langsam unter ständigem Rühren zu Eigelb und Essig gibt. Zu schnelles Öl gibt große Tröpfchen die sich wieder trennen. Zu viel Essig zerstört die Emulsion. Die richtige Balance und Technik ist entscheidend.',
      sections: [
        {
          id: 'OBS:MAYONNAISE-MISSERFOLG',
          kind: 'observation',
          title: 'Beobachtung: Die missglückte Mayonnaise',
          summary: 'Manchmal wird Mayonnaise flüssig und trennt sich — obwohl alle Zutaten richtig waren. Was ist da passiert? Und wie kann man es retten?',
          depthPoints: 4,
        },
        {
          id: 'EXP:MAYONNAISE-SIMULATION',
          kind: 'experiment',
          title: 'Experiment: Mayonnaise herstellen',
          summary: 'Interaktive Simulation mit Öl-Zugabe-Geschwindigkeit (langsam bis schnell), Essig-Menge (wenig bis viel), Rührgeschwindigkeit. Zeigt wie sich die Emulsion entwickelt oder bricht.',
          interactive: true,
          depthPoints: 10,
        },
        {
          id: 'QUIZ:EMULSION-K3',
          kind: 'quiz',
          title: 'Quiz: Die Mayonnaise',
          summary: '3 Fragen zu Mayonnaise, Technik und Problemlösung.',
          depthPoints: 12,
        },
      ],
    },
  ],
},
  {
  id: 'PATH:SSF:PHY-AUTO-KOLBEN-0001',
  title: 'Wie funktioniert ein Kolben — und warum bewegt er sich auf und ab',
  subtitle: 'Von der Explosion zur Drehbewegung: Entdecke die Mechanik des Motors.',
  status: 'prototype',
  sourceModuleId: 'SSF-PHY-2004',
  kxfModuleId: 'LRN:SSF:PHY-3004',
  domainsNeeded: ['KD:PHY-MECHANICS', 'KD:PHY-FORCES', 'KD:PHY-THERMODYNAMICS'],
  suppliedBy: {
    knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: [
      'Kolben-Simulation: Viertakt-Bewegung live',
      'Kraft-Slider: Druck auf Kolben und Kurbelwelle',
      'Drehzahl-Slider: Wie schnell der Kolben arbeitet'
    ]
  },
  unlocks: ['TOOL:PISTON', 'SENSE:MECHANICAL'],
  units: [
    {
      id: 'UNIT:AUTO-KOLBEN-K1',
      title: 'Auf und ab — und dann rund',
      entryQuestion: 'Warum bewegt sich der Kolben im Motor auf und ab — aber das Auto fährt vorwärts?',
      takeaway: 'Der Kolben bewegt sich auf und ab (linear). Über die Pleuelstange wird diese Bewegung auf die Kurbelwelle übertragen, die sich dann dreht (rotatorisch). Die Kurbelwelle treibt über Getriebe und Antriebswelle die Räder an.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:AUTO-KOLBEN-K2' },
      sections: [
        {
          id: 'OBS:MOTOR-BEWEGUNG',
          kind: 'observation',
          title: 'Beobachtung: Motor in Bewegung',
          summary: 'Wenn der Motor läuft, bewegt sich alles schnell. Aber wenn du genau hinschaust: der Kolben geht auf und ab, aber das Auto fährt vorwärts. Wie wird die eine Bewegung zur anderen?',
          depthPoints: 4,
        },
        {
          id: 'EXP:VIERTAKT',
          kind: 'experiment',
          title: 'Experiment: Der Viertakt-Motor',
          summary: 'Animation des Viertakt-Prüfstands: ① Ansaugen (Kolben geht nach unten), ② Verdichten (Kolben geht nach oben), ③ Arbeit (Explosion drückt Kolben nach unten), ④ Ausstoßen (Kolben geht nach oben). Zeigt die Kurbelwellen-Bewegung.',
          interactive: true,
          depthPoints: 10,
        },
        {
          id: 'EXP:KOLBEN-KURBEL',
          kind: 'experiment',
          title: 'Experiment: Hub und Drehung',
          summary: 'Slider zeigt den Zusammenhang von Kolbenhub und Kurbelwinkel. Bei 0° ist der Kolben oben, bei 180° unten, bei 360° wieder oben. Die Bewegung wird zur Drehung der Kurbelwelle.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:KOLBEN-K1',
          kind: 'quiz',
          title: 'Quiz: Kolben und Kurbelwelle',
          summary: '3 Fragen zum Viertakt-Prinzip, Bewegungsumwandlung und Kurbelwelle.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:AUTO-KOLBEN-K2',
      title: 'Die Kräfte im Zylinder',
      entryQuestion: 'Warum ist der Kolben so stark — und warum braucht er so viel Schmierung?',
      takeaway: 'Auf den Kolben wirken enorme Kräfte: der Verbrennungsdruck beträgt bis zu 100 bar (100-facher Atmosphärendruck). Das ist wie 100 kg Gewicht pro cm². Die Kolbenringe dichten ab und das Öl schmiert die Zylinderwand — sonst würde der Kolben sich festfressen.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:AUTO-KOLBEN-K3' },
      sections: [
        {
          id: 'OBS:KOLBEN-KRAEFTE',
          kind: 'observation',
          title: 'Beobachtung: Die Belastung',
          summary: 'Ein Kolben hält tausende Explosionen pro Minute aus — jede einzelne drückt mit mehreren Tonnen Kraft. Das ist ein enormer Stress für ein Metallteil. Wie hält er das aus?',
          depthPoints: 4,
        },
        {
          id: 'EXP:KOLBEN-DRUCK',
          kind: 'experiment',
          title: 'Experiment: Druck im Zylinder',
          summary: 'Druck-Slider zeigt die Kolbenkraft: bei 10 bar kaum Kraft, bei 50 bar mittlere Kraft, bei 100 bar maximale Kraft. Zeigt die Belastung der Bauteile und die Notwendigkeit der Schmierung.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:KOLBEN-K2',
          kind: 'quiz',
          title: 'Quiz: Kräfte und Schmierung',
          summary: '3 Fragen zu Druck, Kolbenringen und Ölschmierung.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:AUTO-KOLBEN-K3',
      title: 'Warum kann ein Motor nicht ewig laufen?',
      entryQuestion: 'Warum verschleißt ein Motor — und was passiert wenn er zu lange läuft?',
      takeaway: 'Jede Bewegung erzeugt Reibung. Die Kolbenringe reiben an der Zylinderwand, die Kurbelwellen-Lager reiben. Durch die Reibung entsteht Wärme und Verschleiß. Mit der Zeit werden die Toleranzen größer, der Motor verliert Leistung und verbraucht Öl — bis zum Motorschaden.',
      sections: [
        {
          id: 'OBS:VERSCHLEISS-MOTOR',
          kind: 'observation',
          title: 'Beobachtung: Der alte Motor',
          summary: 'Ein alter Motor läuft nicht mehr so rund, verbraucht mehr Öl, hat weniger Leistung. Irgendwann ist er einfach "durch". Was nutzt sich ab und warum?',
          depthPoints: 4,
        },
        {
          id: 'EXP:MOTOR-VERSCHLEISS',
          kind: 'experiment',
          title: 'Experiment: Motorverschleiß simulieren',
          summary: 'Kilometer-Slider zeigt den Verschleiß der Zylinder: nach 50.000 km kaum sichtbar, nach 100.000 km erste Abnutzung, nach 200.000 km deutlicher Verschleiß, nach 300.000 km Austausch notwendig.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:KOLBEN-K3',
          kind: 'quiz',
          title: 'Quiz: Motorverschleiß',
          summary: '3 Fragen zu Verschleiß, Wartung und Motorschaden.',
          depthPoints: 12,
        },
      ],
    },
  ],
},
  {
    id: 'PATH:SSF:PHY-AUTO-BATTERIE-0001',
    title: 'Warum wird eine Batterie beim Laden warm — und kalt beim Entladen',
    subtitle: 'Reibungswärme trifft Entropie: zwei Kräfte die gegeneinander wirken — und warum langsames Entladen wirklich kühlt.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-2006',
    kxfModuleId: 'LRN:SSF:PHY-2006',
    domainsNeeded: ['KNOW:PHY-THERMODYNAMICS', 'KNOW:CHE-ELECTROCHEMISTRY', 'KNOW:PHY-ELECTRICITY'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Temperatur-Experiment: Laden vs. Entladen, C-Rate-Slider, realistisches Thermometer',
        'Pop-up-Begriffe: C-Rate = Ladegeschwindigkeit, SOC = Füllstand, Innenwiderstand = Reibung',
        'Zwei-Quellen-Darstellung: Reibungswärme (immer heizt) vs. Entropie (kühlt beim Entladen)',
        'Überraschungs-Moment: 0,5C Entladen → Zelle kühlt auf 23°C (sichtbar, erklärbar)',
      ]
    },
    unlocks: ['SENSE:THERMAL', 'TOOL:BATTERY', 'PHY:ENTROPY-BASICS'],
    units: [
      {
        id: 'UNIT:BATTERIE-WARM-KALT',
        title: 'Warm oder kalt — was passiert gerade?',
        entryQuestion: 'Warum fühlt sich eine Batterie beim Laden warm an — aber beim langsamen Entladen manchmal kühl?',
        takeaway: 'Zwei Effekte wirken gleichzeitig: Reibungswärme (Elektronen stoßen auf Widerstand — immer Wärme) und Entropie (Ionen ordnen sich um — gibt beim Laden Wärme ab, nimmt beim Entladen Wärme auf). Bei langsamer Entladung gewinnt die Entropie — die Zelle kühlt wirklich ab.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:BATTERIE-MECHANISMUS' },
        sections: [
          {
            id: 'OBS:BATTERIE-HAND',
            kind: 'observation',
            title: 'Leg die Hand auf eine ladende Batterie',
            summary: 'Dein Handy wird beim Laden warm — das spürt jeder. Aber hier ist die Überraschung: Eine Batterie die langsam Strom abgibt, kühlt sich dabei leicht ab. Nicht wegen schlechter Isolierung — sondern wegen der Chemie im Inneren. Zwei Kräfte arbeiten gegeneinander.',
            depthPoints: 4,
          },
          {
            id: 'EXP:BATTERIE-LADEN-ENTLADEN',
            kind: 'experiment',
            title: 'Experiment: Temperatur beim Laden und Entladen',
            summary: 'Schalte zwischen Laden und Entladen. Stelle die Ladegeschwindigkeit ein. Beobachte das Thermometer: Bei 0,5C Entladen sinkt die Temperatur unter Umgebung. Bei 2C Laden steigt sie auf 42°C. Klicke auf die unterstrichenen Begriffe für Erklärungen.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:BATTERIE-1',
            kind: 'quiz',
            title: 'Denkanstoß: Was überrascht dich?',
            summary: 'Welcher Effekt kühlt eine Batterie beim Entladen? Was passiert bei sehr schnellem Entladen mit der Temperatur? Wann überwiegt die Reibungswärme?',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:BATTERIE-MECHANISMUS',
        title: 'Die zwei Wärmequellen',
        entryQuestion: 'Was genau erzeugt Wärme in einer Batterie — und was erzeugt Kälte?',
        takeaway: 'Quelle 1: Reibungswärme (I² × R) — Elektronen stoßen auf Widerstand, immer Wärme, mehr bei höherem Strom. Quelle 2: Entropiewärme (T × ΔS) — Ionen ordnen sich beim Laden und geben Wärme ab; beim Entladen lösen sie sich und nehmen Wärme aus der Umgebung auf. Die Summe bestimmt ob die Zelle heizt oder kühlt.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:BATTERIE-AUTO' },
        sections: [
          {
            id: 'OBS:BATTERIE-REIBUNG',
            kind: 'observation',
            title: 'Reibung im Inneren der Batterie',
            summary: 'Stell dir vor du rennst durch einen vollgefüllten Raum — das kostet Energie, die als Wärme entsteht. Genauso: Elektronen fließen durch das Innere der Batterie und stoßen auf Widerstand. Je mehr Strom, desto mehr Reibung, desto mehr Wärme. Das passiert immer — beim Laden und beim Entladen.',
            depthPoints: 4,
          },
          {
            id: 'EXP:IMPEDANZ',
            kind: 'experiment',
            title: 'Experiment: Reibung vs. Entropie',
            summary: 'Das Experiment zeigt beide Wärmequellen separat als Balken: Reibung (immer positiv, wächst mit Strom²) und Entropie (positiv beim Laden, negativ beim Entladen). Stelle 0,5C Entladen ein: Entropie kühlt mehr als Reibung heizt — Netto-Kühlung sichtbar.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:BATTERIE-2',
            kind: 'quiz',
            title: 'Quiz: Reibung und Entropie',
            summary: 'Welche Formel beschreibt Reibungswärme, warum kühlt Entropie beim Entladen, wann überwiegt welcher Effekt.',
            depthPoints: 15,
          },
        ],
      },
      {
        id: 'UNIT:BATTERIE-AUTO',
        title: 'Warum E-Autos im Winter weniger Reichweite haben',
        entryQuestion: 'Was hat die Batterie-Thermodynamik mit der Winterreichweite eines Elektroautos zu tun?',
        takeaway: 'Kälte erhöht den Innenwiderstand — mehr Reibungswärme, aber auch mehr Spannungsabfall. Gleichzeitig läuft die chemische Reaktion langsamer. Das BMS (Batterie-Management-System) begrenzt Lade- und Entladestrom um Schäden zu vermeiden. Ergebnis: weniger Leistung, weniger Reichweite, längere Ladezeit.',
        sections: [
          {
            id: 'OBS:BATTERIE-WINTER',
            kind: 'observation',
            title: 'Das E-Auto im Winter',
            summary: 'Viele E-Auto-Fahrer kennen das: Im Winter zeigt das Navi 280 km Reichweite, aber nach 200 km ist die Batterie leer. Kein Defekt. Die Physik der Batterie ändert sich bei Kälte — und das Thermomanagement des Autos kämpft dagegen an.',
            depthPoints: 4,
          },
          {
            id: 'EXP:BATTERIE-ALTERUNG',
            kind: 'experiment',
            title: 'Experiment: Temperatur und Leistung',
            summary: 'Temperatur-Slider von -20°C bis +40°C. Zeigt: verfügbare Kapazität (%), maximaler Lade-/Entladestrom (C-Rate), und Innenwiderstand (mΩ). Bei -20°C: nur noch 65% Kapazität nutzbar, Strom auf 0.3C begrenzt. Bei +25°C: volle Leistung.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:BATTERIE-3',
            kind: 'quiz',
            title: 'Quiz: Winter und Batterie',
            summary: 'Warum sinkt die Reichweite im Winter, was macht das BMS bei Kälte, warum hilft Vorheizen der Batterie.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },
  {
  id: 'PATH:SSF:PHY-PUMPE-WASSER-0001',
  title: 'Wie funktioniert eine Pumpe — und wie fördert sie Wasser',
  subtitle: 'Von Unterdruck bis Zentrifugalkraft: Entdecke wie Pumpen Wasser bewegen und wie du selbst eine baust.',
  status: 'prototype',
  sourceModuleId: 'SSF-PHY-3001',
  kxfModuleId: 'LRN:SSF:PHY-3001',
  domainsNeeded: ['KD:PHY-FLUIDS', 'KD:PHY-MECHANICS', 'KD:PHY-PRESSURE'],
  suppliedBy: {
    knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: [
      'Pumpen-Simulation: Kolben- und Kreiselpumpe im Vergleich',
      'Unterdruck-Slider: Wie Wasser angesaugt wird',
      'Förderhöhe-Slider: Wie hoch kann eine Pumpe fördern?',
      'Bastelanleitung: Schritt-für-Schritt zur eigenen Pumpe'
    ]
  },
  unlocks: ['TOOL:PUMP', 'SENSE:HYDRAULICS'],
  units: [
    {
      id: 'UNIT:PUMPE-KOLBEN-K1',
      title: 'Die Kolbenpumpe — einfach und genial',
      entryQuestion: 'Wie kann man mit einer Spritze Wasser fördern — und warum funktioniert das?',
      takeaway: 'Eine Kolbenpumpe nutzt Unterdruck: Wenn der Kolben zurückgezogen wird, entsteht ein Vakuum im Zylinder. Der Außendruck drückt das Wasser durch das Ventil in den Zylinder. Beim Vorschieben des Kolbens wird das Wasser durch das Auslassventil gedrückt. So fördert eine Pumpe Wasser — in beide Richtungen.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:PUMPE-KOLBEN-K2' },
      sections: [
        {
          id: 'OBS:SPRITZE-WASSER',
          kind: 'observation',
          title: 'Beobachtung: Die Spritze als Pumpe',
          summary: 'Ziehst du den Kolben einer Spritze zurück, saugt sie Wasser an. Drückst du ihn vor, spritzt das Wasser wieder heraus. Das ist die einfachste Pumpe der Welt. Aber was passiert da genau und warum fließt das Wasser in eine bestimmte Richtung?',
          depthPoints: 4,
        },
        {
          id: 'EXP:KOLBENPUMPE-SIMULATION',
          kind: 'experiment',
          title: 'Experiment: Die Kolbenpumpe in Aktion',
          summary: 'Interaktive Simulation einer Kolbenpumpe: Kolbenposition-Slider zeigt das Ansaugen (Kolben zurück, Unterdruck) und Ausstoßen (Kolben vor, Druck). Zeigt die Ventile die sich öffnen und schließen.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'EXP:UNTERDRUCK-SAUGEN',
          kind: 'experiment',
          title: 'Experiment: Wie stark saugt eine Pumpe?',
          summary: 'Unterdruck-Slider zeigt: maximal 1 bar Unterdruck möglich (Vakuum). Bei 0,5 bar Unterdruck wird Wasser bis 5 Meter hoch gesaugt (10 Meter = 1 bar). Zeigt die Grenzen der Saugkraft.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'BASTEL:KOLBENPUMPE',
          kind: 'experiment',
          title: 'Basteltipp: Deine eigene Kolbenpumpe',
          summary: 'Material: Große Spritze (20 ml), zwei Ventile (aus Fahrradschlauch oder Einwegventile), zwei Schläuche, Wasser. Bauanleitung: Ventile an Spritze anbringen — eins saugt, eins drückt. Fertig ist die erste Pumpe!',
          interactive: false,
          depthPoints: 10,
        },
        {
          id: 'QUIZ:PUMPE-K1',
          kind: 'quiz',
          title: 'Quiz: Kolbenpumpe',
          summary: '3 Fragen zu Unterdruck, Ventilen und Funktionsweise.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:PUMPE-KOLBEN-K2',
      title: 'Warum kann eine Pumpe nur bis 10 Meter saugen?',
      entryQuestion: 'Warum kann man mit einer Pumpe kein Wasser aus 15 Meter Tiefe saugen — egal wie stark man zieht?',
      takeaway: 'Die maximale Saughöhe einer Pumpe ist etwa 10 Meter. Das liegt daran, dass der atmosphärische Druck nur 1 bar beträgt. Dieser Druck kann das Wasser nur bis zu dieser Höhe nach oben drücken. Tiefer geht nicht — selbst bei perfektem Vakuum. Für größere Tiefen braucht man eine Pumpe im Wasser oder eine mehrstufige Pumpe.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:PUMPE-ZENTRIFUGAL-K1' },
      sections: [
        {
          id: 'OBS:BRUNNEN-TIEFE',
          kind: 'observation',
          title: 'Beobachtung: Die Grenze der Saugkraft',
          summary: 'Alte Handpumpen an Brunnen sind nie tiefer als 8-10 Meter. Wenn der Brunnen tiefer ist, muss eine Pumpe direkt ins Wasser oder eine Tiefbrunnenpumpe verwendet werden. Warum kann man nicht einfach stärker ziehen?',
          depthPoints: 4,
        },
        {
          id: 'EXP:SAUGHOEHE',
          kind: 'experiment',
          title: 'Experiment: Die 10-Meter-Grenze',
          summary: 'Tiefen-Slider 0-20 Meter: Zeigt das Wasser in einem Rohr. Bei 0-10 Meter steigt das Wasser, bei 10 Meter ist Schluss, darunter passiert nichts mehr. Zeigt den atmosphärischen Druck als "Wassersäule" (10 Meter = 1 bar).',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:PUMPE-K2',
          kind: 'quiz',
          title: 'Quiz: Saughöhe',
          summary: '3 Fragen zu atmosphärischem Druck, Saughöhe und praktischen Grenzen.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:PUMPE-ZENTRIFUGAL-K1',
      title: 'Die Kreiselpumpe — Wasser im Wirbel',
      entryQuestion: 'Warum sind Kreiselpumpen so weit verbreitet — und wie funktionieren sie?',
      takeaway: 'Eine Kreiselpumpe nutzt die Zentrifugalkraft: Ein rotierendes Laufrad (Flügelrad) beschleunigt das Wasser nach außen. Durch die Fliehkraft entsteht Druck, der das Wasser durch den Auslass drückt. Gleichzeitig entsteht am Einlass ein Unterdruck, der neues Wasser ansaugt. Kreiselpumpen sind einfach, robust und können große Fördermengen liefern.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:PUMPE-ZENTRIFUGAL-K2' },
      sections: [
        {
          id: 'OBS:KREISELPUMPE-ALLTAG',
          kind: 'observation',
          title: 'Beobachtung: Pumpen überall',
          summary: 'Deine Heizungspumpe, die Waschmaschine, der Geschirrspüler, die Gartenpumpe — fast überall sind Kreiselpumpen im Einsatz. Sie sind klein, leise und fördern große Wassermengen. Aber wie machen sie das?',
          depthPoints: 4,
        },
        {
          id: 'EXP:ZENTRIFUGAL-SIMULATION',
          kind: 'experiment',
          title: 'Experiment: Die Zentrifugalkraft',
          summary: 'Drehzahl-Slider zeigt das Laufrad in Aktion: Bei niedriger Drehzahl wenig Druck, bei hoher Drehzahl viel Druck. Zeigt die Wasserbewegung (Pfeile) — nach außen beschleunigt, durch den Auslass gedrückt.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'EXP:PUMPENKENNLINIE',
          kind: 'experiment',
          title: 'Experiment: Förderhöhe vs. Fördermenge',
          summary: 'Kennlinien-Slider: Zeigt den Zusammenhang zwischen Förderhöhe (Druck) und Fördermenge (Liter pro Minute). Je höher die Pumpe fördern muss, desto weniger Wasser schafft sie. Die Kurve zeigt den optimalen Arbeitspunkt.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'BASTEL:KREISELPUMPE',
          kind: 'experiment',
          title: 'Basteltipp: Mini-Kreiselpumpe',
          summary: 'Material: Kleiner Elektromotor (3-6V), CD oder Scheibe, Karton, Schlauch, Wasser. Bauanleitung: CD als Laufrad mit Schaufeln aus Karton, Motor unten befestigen, Gehäuse aus Pappe. Pumpe in Wasser stellen — Motor starten — Wasser fließt!',
          interactive: false,
          depthPoints: 10,
        },
        {
          id: 'QUIZ:PUMPE-K3',
          kind: 'quiz',
          title: 'Quiz: Kreiselpumpe',
          summary: '3 Fragen zu Zentrifugalkraft, Kennlinie und Anwendung.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:PUMPE-ZENTRIFUGAL-K2',
      title: 'Pumpen im Auto — Wasserpumpe und mehr',
      entryQuestion: 'Warum hat ein Auto eine Wasserpumpe — und was macht sie im Motor?',
      takeaway: 'Die Wasserpumpe im Auto ist eine Kreiselpumpe. Sie fördert das Kühlwasser durch den Motorblock (Wärme aufnehmen) und den Kühler (Wärme abgeben). Sie läuft immer mit der Motordrehzahl und sorgt für den ständigen Kreislauf. Ohne Wasserpumpe würde der Motor in wenigen Minuten überhitzen.',
      sections: [
        {
          id: 'OBS:WASSERPUMPE-AUTO',
          kind: 'observation',
          title: 'Beobachtung: Die Wasserpumpe im Motorraum',
          summary: 'Unter der Motorhaube sitzt die Wasserpumpe — angetrieben vom Zahnriemen oder Keilriemen. Wenn sie defekt ist, überhitzt der Motor. Die Pumpe macht manchmal Geräusche oder verliert Wasser. Aber was genau macht sie im Motor?',
          depthPoints: 4,
        },
        {
          id: 'EXP:MOTOR-KUEHLKREISLAUF',
          kind: 'experiment',
          title: 'Experiment: Kühlkreislauf im Auto',
          summary: 'Simulation des Kühlkreislaufs: Motor, Wasserpumpe, Kühler, Thermostat. Slider zeigt den Wasserfluss: Die Pumpe fördert kaltes Wasser zum Motor, warmes Wasser zum Kühler, und wieder zurück. Zeigt Temperaturen im Kreislauf.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:PUMPE-K4',
          kind: 'quiz',
          title: 'Quiz: Wasserpumpe im Auto',
          summary: '3 Fragen zur Wasserpumpe, Kühlkreislauf und Motor-Thermodynamik.',
          depthPoints: 12,
        },
      ],
    },
  ],
},
  {
  id: 'PATH:SSF:PHY-AUTO-BREMSE-0001',
  title: 'Warum quietschen Bremsen — und warum werden sie heiß',
  subtitle: 'Von Reibung und Wärme: Entdecke wie Bremsen Energie in Wärme verwandeln.',
  status: 'prototype',
  sourceModuleId: 'SSF-PHY-2002',
  kxfModuleId: 'LRN:SSF:PHY-3002',
  domainsNeeded: ['KD:PHY-MECHANICS', 'KD:PHY-THERMODYNAMICS', 'KD:PHY-FRICTION'],
  suppliedBy: {
    knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: [
      'Reibungs-Slider: Bremskraft und Wärmeentwicklung',
      'Geschwindigkeits-Slider: Bremsweg und Energie',
      'Bremsbelag-Simulation: Verschleiß und Hitze'
    ]
  },
  unlocks: ['TOOL:BRAKES', 'SENSE:FRICTION'],
  units: [
    {
      id: 'UNIT:AUTO-BREMSE-K1',
      title: 'Die Kunst zu bremsen',
      entryQuestion: 'Warum wird eine Bremsscheibe glühend heiß — und wie funktioniert das Bremsen überhaupt?',
      takeaway: 'Bremsen wandeln Bewegungsenergie in Wärme um. Wenn die Bremsbeläge auf die Scheibe drücken, entsteht Reibung — und Reibung erzeugt Wärme. Ein Auto mit 100 km/h hat so viel Energie wie 50 Tassen kochendes Wasser — die Bremse muss das in Sekunden umwandeln.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:AUTO-BREMSE-K2' },
      sections: [
        {
          id: 'OBS:BREMSE-HEISS',
          kind: 'observation',
          title: 'Beobachtung: Die glühende Bremsscheibe',
          summary: 'Nach einer scharfen Bremsung riecht es verbrannt, die Bremsscheiben sind heiß — bei Rennwagen glühen sie sogar rot. Aber wo kommt diese Hitze her? Das Auto wird ja langsamer — aber es verbrennt nichts. Was passiert da?',
          depthPoints: 4,
        },
        {
          id: 'EXP:BREMSENERGIE',
          kind: 'experiment',
          title: 'Experiment: Energieumwandlung',
          summary: 'Geschwindigkeits-Slider zeigt die kinetische Energie des Autos und wie sie beim Bremsen in Wärme umgewandelt wird. Bei 100 km/h entsteht genug Wärme um 1 Liter Wasser zum Kochen zu bringen — in wenigen Sekunden.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'EXP:REIBUNG-WAERME',
          kind: 'experiment',
          title: 'Experiment: Reibung erzeugt Hitze',
          summary: 'Reibungs-Slider zeigt wie verschiedene Bremsbelag-Materialien und Anpressdrücke die Wärmeentwicklung beeinflussen. Mehr Druck = mehr Reibung = mehr Wärme = kürzerer Bremsweg.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:BREMSE-K1',
          kind: 'quiz',
          title: 'Quiz: Bremsen und Energie',
          summary: '3 Fragen zur Energieumwandlung, Reibung und Wärmeentwicklung.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:AUTO-BREMSE-K2',
      title: 'Warum quietschen Bremsen?',
      entryQuestion: 'Warum machen Bremsen manchmal ein lautes Quietschen — und manchmal nicht?',
      takeaway: 'Bremsquietschen entsteht durch Vibrationen wenn die Bremsbeläge auf der Scheibe "rutschen" statt gleichmäßig zu gleiten. Das passiert oft bei verschlissenen Belägen oder wenn sich Staub und Schmutz zwischen Belag und Scheibe sammelt. Neue oder gute Bremsen quietschen fast nie.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:AUTO-BREMSE-K3' },
      sections: [
        {
          id: 'OBS:BREMSE-QUIETSCHEN',
          kind: 'observation',
          title: 'Beobachtung: Bremsgeräusche',
          summary: 'Du bremst, und es macht ein durchdringendes Quietschen. Anderes Auto bremst leise. Warum quietschen manche Bremsen und andere nicht? Hat das etwas mit der Qualität zu tun — oder mit dem Zustand?',
          depthPoints: 4,
        },
        {
          id: 'EXP:BREMSVIBRATION',
          kind: 'experiment',
          title: 'Experiment: Vibration und Schall',
          summary: 'Reibungs-Slider und Zustand-Slider zeigen wie glatte/verschmutzte Bremsbeläge Vibrationen erzeugen. Simulation des Quietschtons bei verschiedenen Bedingungen.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:BREMSE-K2',
          kind: 'quiz',
          title: 'Quiz: Bremsgeräusche',
          summary: '3 Fragen zu Vibration, Verschleiß und Materialeigenschaften.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:AUTO-BREMSE-K3',
      title: 'Verschleiß — warum Bremsbeläge nicht ewig halten',
      entryQuestion: 'Warum muss man Bremsbeläge wechseln — und wann sind sie verschlissen?',
      takeaway: 'Bremsbeläge sind Verschleißteile — die Reibung mit der Bremsscheibe reibt das Material ab. Wenn die Beläge zu dünn werden (unter 4 mm), wird die Bremsleistung schlechter und es quietscht. Moderne Beläge haben eine Verschleiß-Anzeige die bei Erreichen der Grenze quietscht.',
      sections: [
        {
          id: 'OBS:VERSCHLEISS',
          kind: 'observation',
          title: 'Beobachtung: Die abgenutzten Beläge',
          summary: 'Beim Bremsenwechsel siehst du: die neuen Beläge sind dick (ca. 15 mm), die alten sind dünn (unter 5 mm). Irgendwann ist einfach kein Material mehr da. Aber wie genau wird das Material weniger — und wie merkt man es rechtzeitig?',
          depthPoints: 4,
        },
        {
          id: 'EXP:VERSCHLEISS-SIMULATION',
          kind: 'experiment',
          title: 'Experiment: Verschleiß über Zeit',
          summary: 'Kilometer-Slider zeigt den Verschleiß: nach 10.000 km kaum sichtbar, nach 30.000 km erste Abnutzung, nach 60.000 km deutlicher Verschleiß, nach 80.000 km Austausch notwendig.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:BREMSE-K3',
          kind: 'quiz',
          title: 'Quiz: Verschleiß',
          summary: '3 Fragen zu Verschleiß, Wartung und Sicherheit.',
          depthPoints: 12,
        },
      ],
    },
  ],
},
  {
  id: 'PATH:SSF:CHE-AUTO-VERBRENNUNG-0001',
  title: 'Warum ist der Auspuff heiß — und was kommt da eigentlich raus',
  subtitle: 'Von Benzin zu CO₂: Entdecke die Chemie der Verbrennung.',
  status: 'prototype',
  sourceModuleId: 'SSF-CHE-2001',
  kxfModuleId: 'LRN:SSF:CHE-3001',
  domainsNeeded: ['KD:CHE-COMBUSTION', 'KD:CHE-REACTIONS', 'KD:CHE-GASES'],
  suppliedBy: {
    knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: [
      'Verbrennungs-Simulation: Benzin reagiert mit Sauerstoff',
      'Abgas-Slider: Was entsteht bei der Verbrennung',
      'Katalysator-Slider: Wie Schadstoffe umgewandelt werden'
    ]
  },
  unlocks: ['TOOL:COMBUSTION', 'SENSE:EXHAUST'],
  units: [
    {
      id: 'UNIT:AUTO-VERBRENNUNG-K1',
      title: 'Benzin + Luft = ?',
      entryQuestion: 'Warum kommt aus dem Auspuff heiße Luft — und warum ist da eigentlich Rauch?',
      takeaway: 'Benzin (C₈H₁₈) reagiert mit Sauerstoff (O₂) zu CO₂ und H₂O — das ist die chemische Reaktion die Energie liefert. Es entstehen CO₂ (Kohlendioxid), H₂O (Wasser) und Wärme (ca. 2500°C). Der Auspuff ist heiß weil die Abgase aus dem Zylinder noch 700-900°C haben.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:AUTO-VERBRENNUNG-K2' },
      sections: [
        {
          id: 'OBS:ABGAS-WAERME',
          kind: 'observation',
          title: 'Beobachtung: Heiße Abgase',
          summary: 'Hinter einem Auto kommt heiße Luft aus dem Auspuff. Im Winter sieht man den Wasserdampf, im Sommer ist es unsichtbar. Das heiße Gas war gerade im Motor und hat den Kolben nach unten gedrückt. Was ist das eigentlich für ein Gas?',
          depthPoints: 4,
        },
        {
          id: 'EXP:VERBRENNUNG-CHEMIE',
          kind: 'experiment',
          title: 'Experiment: Benzin verbrennt',
          summary: 'Chemische Reaktion-Simulation: C₈H₁₈ + 12,5 O₂ → 8 CO₂ + 9 H₂O + Wärme. Slider zeigt die Moleküle vor und nach der Reaktion, die Temperatur und die entstehenden Produkte.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:VERBRENNUNG-K1',
          kind: 'quiz',
          title: 'Quiz: Verbrennungschemie',
          summary: '3 Fragen zu Reaktionsgleichung, Produkten und Energie.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:AUTO-VERBRENNUNG-K2',
      title: 'Gute Abgase — schlechte Abgase',
      entryQuestion: 'Warum braucht ein Auto einen Katalysator — und was macht der eigentlich?',
      takeaway: 'Bei der Verbrennung entstehen nicht nur CO₂ und Wasser, sondern auch CO (Kohlenmonoxid, giftig), NOx (Stickoxide, giftig) und unverbrannte Kohlenwasserstoffe. Der Katalysator wandelt diese Schadstoffe um: CO zu CO₂, NOx zu N₂ und HC zu CO₂ und H₂O.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:AUTO-VERBRENNUNG-K3' },
      sections: [
        {
          id: 'OBS:ABGASE',
          kind: 'observation',
          title: 'Beobachtung: Der Geruch von Abgasen',
          summary: 'Ein gut gewartetes Auto riecht kaum nach Abgasen. Ein altes Auto mit defektem Katalysator riecht stechend und beißend. Was ist der Unterschied und warum der Geruch?',
          depthPoints: 4,
        },
        {
          id: 'EXP:KATALYSATOR',
          kind: 'experiment',
          title: 'Experiment: Der Katalysator wirkt',
          summary: 'Slider zeigt die Umwandlung im Katalysator: CO wird zu CO₂, NOx zu N₂, HC zu CO₂ und H₂O. Zeigt die Reduktion der Schadstoffkonzentration von 80% auf unter 1%.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:VERBRENNUNG-K2',
          kind: 'quiz',
          title: 'Quiz: Abgase und Katalysator',
          summary: '3 Fragen zu Schadstoffen, Katalysatorfunktion und Abgasreinigung.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:AUTO-VERBRENNUNG-K3',
      title: 'Der Auspuff — mehr als ein Rohr',
      entryQuestion: 'Warum ist der Auspuff so lang und gewunden — und warum klingt er wie er klingt?',
      takeaway: 'Der Auspuff hat mehrere Funktionen: 1) die heißen Abgase aus dem Motorraum leiten, 2) die Verbrennungsgeräusche dämpfen (Schalldämpfer), 3) die Abgase kühlen. Die Form und Länge beeinflusst den Klang — Sportauspuffe klingen lauter weil sie weniger dämpfen.',
      sections: [
        {
          id: 'OBS:AUSPUFF-KLANG',
          kind: 'observation',
          title: 'Beobachtung: Unterschiedliche Klänge',
          summary: 'Ein Motorrad klingt anders als ein Auto. Ein Sportwagen klingt anders als ein Familienauto. Die Abgasanlage formt den Klang — aber wie?',
          depthPoints: 4,
        },
        {
          id: 'EXP:SCHALLDAEMPFUNG',
          kind: 'experiment',
          title: 'Experiment: Klang und Dämpfung',
          summary: 'Auspuff-Slider zeigt die Schalldämpfung über die Länge und Form des Auspuffrohrs. Dämpfung durch Schalldämpfer, Resonatoren und Endrohr. Zeigt die Schallwellen und wie sie gedämpft werden.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:VERBRENNUNG-K3',
          kind: 'quiz',
          title: 'Quiz: Der Auspuff',
          summary: '3 Fragen zu Auspufffunktion, Schalldämpfung und Klang.',
          depthPoints: 12,
        },
      ],
    },
  ],
},
  {
  id: 'PATH:SSF:PHY-AUTO-DIFFERENTIAL-0001',
  title: 'Wie funktioniert ein Differential — und warum braucht man es',
  subtitle: 'Von Kurven und Drehzahlen: Entdecke die Mechanik des Ausgleichsgetriebes.',
  status: 'prototype',
  sourceModuleId: 'SSF-PHY-2005',
  kxfModuleId: 'LRN:SSF:PHY-2005',
  domainsNeeded: ['KD:PHY-MECHANICS', 'KD:PHY-FORCES', 'KD:PHY-ROTATION'],
  suppliedBy: {
    knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: [
      'Differential-Simulation: Kurvenfahrt und Drehzahlen',
      'Gang-Slider: Übersetzungsverhältnisse',
      'Sperrdifferential-Slider: Traktion und Haftung'
    ]
  },
  unlocks: ['TOOL:DIFFERENTIAL', 'SENSE:STEERING'],
  units: [
    {
      id: 'UNIT:AUTO-DIFFERENTIAL-K1',
      title: 'Warum drehen sich Räder in Kurven unterschiedlich schnell?',
      entryQuestion: 'Warum braucht ein Auto ein Differential — und was passiert wenn es kaputt ist?',
      takeaway: 'In einer Kurve legt das äußere Rad einen weiteren Weg zurück als das innere Rad. Ohne Differential würden beide Räder gleich schnell drehen und das Auto würde "kämpfen" oder die Reifen würden quietschen. Das Differential teilt die Drehzahl auf die Räder auf.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:AUTO-DIFFERENTIAL-K2' },
      sections: [
        {
          id: 'OBS:KURVENFAHRT',
          kind: 'observation',
          title: 'Beobachtung: In der Kurve',
          summary: 'Wenn du eine Kurve fährst, legt das linke und rechte Rad unterschiedliche Wege zurück. Das äußere Rad rollt weiter als das innere. Aber das Auto hat nur eine Antriebswelle von der Hinterachse — wie macht es das?',
          depthPoints: 4,
        },
        {
          id: 'EXP:DIFFERENTIAL-SIMULATION',
          kind: 'experiment',
          title: 'Experiment: Differential in Aktion',
          summary: 'Kurvenradien-Slider zeigt die Drehzahlen der Räder: In der Kurve (Radius 10 m) dreht das äußere Rad 10% schneller als das innere. Bei Geradeausfahrt sind beide gleich schnell.',
          interactive: true,
          depthPoints: 10,
        },
        {
          id: 'QUIZ:DIFFERENTIAL-K1',
          kind: 'quiz',
          title: 'Quiz: Differential-Funktion',
          summary: '3 Fragen zu Differential, Kurvenfahrt und Drehzahlunterschied.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:AUTO-DIFFERENTIAL-K2',
      title: 'Der Aufbau des Differentials',
      entryQuestion: 'Wie sieht ein Differential von innen aus — und wie funktioniert die Mechanik?',
      takeaway: 'Das Differential besteht aus einer Tellerrad- und einem Kegelrad-Antrieb. Die Planetenräder und Sonnenräder verteilen die Bewegung. Bei Geradeausfahrt drehen alle Räder gleich schnell. In der Kurve können die Planetenräder rotieren und die Drehzahlunterschiede ausgleichen.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:AUTO-DIFFERENTIAL-K3' },
      sections: [
        {
          id: 'OBS:DIFFERENTIAL-AUFBAU',
          kind: 'observation',
          title: 'Beobachtung: Der Zahnkranz',
          summary: 'Unter dem Auto sitzt das Differential — ein Gehäuse mit Zahnrädern. Wenn es kaputt geht, gibt es ein lautes Heulen oder Knacken. Wie funktioniert diese Mechanik und was macht sie?',
          depthPoints: 4,
        },
        {
          id: 'EXP:DIFFERENTIAL-MECHANIK',
          kind: 'experiment',
          title: 'Experiment: Zahnräder im Differential',
          summary: '3D-Animation des Differentials: Zeigt die Planetenräder und Sonnenräder. Slider zeigt wie sich die Drehzahlverteilung ändert: Geradeausfahrt, Rechtskurve, Linkskurve.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:DIFFERENTIAL-K2',
          kind: 'quiz',
          title: 'Quiz: Differential-Mechanik',
          summary: '3 Fragen zu Zahnrädern, Planetengetriebe und Drehzahlausgleich.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:AUTO-DIFFERENTIAL-K3',
      title: 'Offenes Differential vs. Sperrdifferential',
      entryQuestion: 'Warum haben Geländewagen und Sportwagen ein anderes Differential als normale Autos?',
      takeaway: 'Ein offenes Differential verteilt die Kraft gleichmäßig — aber wenn ein Rad durchdreht, geht die ganze Kraft ans durchdrehende Rad. Ein Sperrdifferential oder "LSD" (Limited Slip Differential) begrenzt den Drehzahlunterschied und verteilt die Kraft besser — wichtig für Traktion bei Schnee oder in Kurven.',
      sections: [
        {
          id: 'OBS:TRACTION',
          kind: 'observation',
          title: 'Beobachtung: Durchdrehende Räder',
          summary: 'Im Schnee dreht ein Rad durch, das andere steht still — und das Auto kommt nicht vorwärts. Ein Geländewagen oder Sportwagen kommt besser weg. Was macht den Unterschied?',
          depthPoints: 4,
        },
        {
          id: 'EXP:DIFFERENTIAL-VERGLEICH',
          kind: 'experiment',
          title: 'Experiment: Differential-Typen im Vergleich',
          summary: 'Vergleich der Differential-Typen: offenes Differential (Kraft geht ans durchdrehende Rad), Sperrdifferential (begrenzt Drehzahlunterschied), elektronische Differentialsperre (steuert per Sensor). Zeigt die Traktion in verschiedenen Situationen.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:DIFFERENTIAL-K3',
          kind: 'quiz',
          title: 'Quiz: Differential-Typen',
          summary: '3 Fragen zu Differentialarten, Traktion und Anwendungsfällen.',
          depthPoints: 12,
        },
      ],
    },
  ],
},
  {
  id: 'PATH:SSF:CHE-KUECHE-KOLLAGEN-0001',
  title: 'Warum wird Gulasch zart — wenn man es lange kocht',
  subtitle: 'Von zähem Fleisch zu zartem Gulasch: Entdecke wie Kollagen zu Gelatine wird.',
  status: 'prototype',
  sourceModuleId: 'SSF-CHE-1003',
  kxfModuleId: 'LRN:SSF:CHE-1003',
  domainsNeeded: ['KD:CHE-BIOCHEMISTRY', 'KD:CHE-PROTEINS', 'KD:PHY-THERMODYNAMICS'],
  suppliedBy: {
    knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
    kueperCom: [],
    overtimeArchive: [],
    ssf: [
      'Temperatur-Slider: Kollagen-Denaturierung live',
      'Zeit-Slider: Gelatine-Bildung über Zeit',
      'Fleisch-Simulation: Zähigkeit vs. Zartheit'
    ]
  },
  unlocks: ['TOOL:SLOW_COOK', 'SENSE:TEXTURE'],
  units: [
    {
      id: 'UNIT:KUECHE-KOLLAGEN-K1',
      title: 'Zähes Fleisch — zartes Gulasch',
      entryQuestion: 'Warum wird ein teures Rindersteak kurz gebraten — aber ein Gulasch stundenlang gekocht?',
      takeaway: 'Fleisch enthält Bindegewebe aus Kollagen — ein Protein das erst bei längerem Garen (über 70°C) zu Gelatine zerfällt. Dadurch wird das Fleisch zart. Kurzes Braten bei hoher Temperatur macht nur oberflächlich braun — das Bindegewebe bleibt zäh.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:KUECHE-KOLLAGEN-K2' },
      sections: [
        {
          id: 'OBS:GULASCH-STEAK',
          kind: 'observation',
          title: 'Beobachtung: Unterschiedliche Garzeiten',
          summary: 'Ein Rindersteak wird 3 Minuten pro Seite gebraten — und ist butterzart. Gulasch wird 3 Stunden geköchelt — und ist ebenfalls butterzart. Das gleiche Tier, das gleiche Fleisch — aber komplett unterschiedliche Zubereitung. Was ist der Unterschied zwischen beiden Stücken?',
          depthPoints: 4,
        },
        {
          id: 'EXP:KOLLAGEN-TEMP',
          kind: 'experiment',
          title: 'Experiment: Kollagen und Temperatur',
          summary: 'Temperatur-Slider zeigt wie Kollagen bei steigender Temperatur schrumpft und sich verändert: bei 50°C schrumpft es, bei 60°C wird es zäh, bei 70°C beginnt es zu Gelatine zu zerfallen, bei 100°C ist es vollständig aufgelöst.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:KOLLAGEN-K1',
          kind: 'quiz',
          title: 'Quiz: Kollagen und Garzeiten',
          summary: '3 Fragen zu Kollagen, Garzeiten und Fleischstruktur.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:KUECHE-KOLLAGEN-K2',
      title: 'Gelatine — das Geheimnis der Zartheit',
      entryQuestion: 'Warum wird Fleisch zart wenn man es lange kocht — und warum wird Suppe fest wenn sie kalt wird?',
      takeaway: 'Wenn Kollagen zu Gelatine zerfällt, verbindet sich die Gelatine mit Wasser — und bildet später beim Abkühlen ein Gel. Das ist der gleiche Prozess der Gulasch zart macht und Suppe zu Aspik werden lässt.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:KUECHE-KOLLAGEN-K3' },
      sections: [
        {
          id: 'OBS:SUPPE-ASPIK',
          kind: 'observation',
          title: 'Beobachtung: Von Suppe zu Gallert',
          summary: 'Eine reichhaltige Fleischsuppe wird nach dem Abkühlen manchmal fest — wie Wackelpudding. Das ist kein Fehler, das ist ein Zeichen für gutes Kollagen. Was passiert da genau und warum wird das Fleisch so zart?',
          depthPoints: 4,
        },
        {
          id: 'EXP:GELATINE-BILDUNG',
          kind: 'experiment',
          title: 'Experiment: Gelatine-Bildung',
          summary: 'Zeit-Slider zeigt die Umwandlung von Kollagen zu Gelatine: in den ersten 30 Minuten passiert wenig, nach 1 Stunde beginnt die Umwandlung, nach 2 Stunden ist viel Gelatine entstanden, nach 3 Stunden ist fast alles Kollagen aufgelöst.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:KOLLAGEN-K2',
          kind: 'quiz',
          title: 'Quiz: Gelatine',
          summary: '3 Fragen zu Gelatine, Gelbildung und praktischer Anwendung.',
          depthPoints: 12,
        },
      ],
    },
    {
      id: 'UNIT:KUECHE-KOLLAGEN-K3',
      title: 'Die richtige Fleischwahl',
      entryQuestion: 'Warum eignet sich Schulter besser für Gulasch als Filet — und umgekehrt?',
      takeaway: 'Fleischstücke mit viel Bindegewebe (Schulter, Nacken, Wade) profitieren vom langsamen Garen. Muskeln die wenig bewegt werden (Filet, Rücken) haben kaum Kollagen und werden beim kurzen Braten zart.',
      sections: [
        {
          id: 'OBS:FLEISCH-STRUKTUR',
          kind: 'observation',
          title: 'Beobachtung: Struktur und Bewegung',
          summary: 'Jeder Muskel hat eine Funktion: Das Filet ist ein Muskel der kaum bewegt wird — er besteht aus feinen Fasern ohne viel Bindegewebe. Die Schulter trägt viel Gewicht — sie ist durchzogen von Kollagen. Wie hängt das mit der Zubereitung zusammen?',
          depthPoints: 4,
        },
        {
          id: 'EXP:FLEISCH-SIMULATION',
          kind: 'experiment',
          title: 'Experiment: Fleischstruktur und Garmethode',
          summary: 'Simulation verschiedener Fleischstücke mit Kollagen-Gehalt-Slider: Zeigt wie die Garzeiten variieren und warum bestimmte Stücke bestimmte Zubereitungsarten brauchen.',
          interactive: true,
          depthPoints: 8,
        },
        {
          id: 'QUIZ:KOLLAGEN-K3',
          kind: 'quiz',
          title: 'Quiz: Fleisch und Zubereitung',
          summary: '3 Fragen zu Fleischstruktur, Garmethoden und optimaler Zubereitung.',
          depthPoints: 12,
        },
      ],
    },
  ],
},

  {
    id: 'PATH:SSF:PHY-MAGNETISMUS-0001',
    title: 'Warum zieht ein Magnet Eisen an — aber keine Holzschraube',
    subtitle: 'Vom Kühlschrankmagnet zum Elektronenspin: Warum manche Stoffe magnetisch sind und andere nicht — und was Magnetismus mit Strom zu tun hat.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-4001',
    kxfModuleId: 'LRN:SSF:PHY-4001',
    domainsNeeded: ['KD:PHY-ELECTROMAGNETISM', 'KD:PHY-SPIN', 'KD:MAT-CRYSTAL'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Spin-Visualisierung: Elektronen rotieren — Richtungs-Slider zeigt Netto-Magnetfeld',
        'Elektromagnet: Strom-Slider — Magnetfeld entsteht und verschwindet live',
        'Magnetfeld-Canvas: Feldlinien um Stabmagnet, Nord/Südpol interaktiv',
        'Material-Vergleich: Eisen vs. Holz vs. Kupfer — warum unterschiedlich',
      ]
    },
    unlocks: ['SENSOR:MAGNETIC', 'TOOL:ELECTROMAGNET', 'CHEM:ELECTRON-SPIN'],
    units: [
      {
        id: 'UNIT:MAGNETISMUS-ALLTAG',
        title: 'Warum zieht ein Magnet an?',
        entryQuestion: 'Warum zieht ein Magnet Eisennägel an — aber keine Holzschrauben?',
        takeaway: 'Magnetismus entsteht durch rotierende Elektronen. In Eisen richten sich diese Rotationen gleichgerichtet aus — das erzeugt ein messbares Magnetfeld. In Holz rotieren alle Elektronen durcheinander und heben sich gegenseitig auf.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:MAGNETISMUS-SPIN' },
        sections: [
          {
            id: 'OBS:MAGNET-ALLTAG',
            kind: 'observation',
            title: 'Beobachtung: Der Kühlschrankmagnet',
            summary: 'Ein Kühlschrankmagnet haftet an der Stahltür — aber nicht an der Holztür daneben. Beide Oberflächen sind glatt. Was macht den Unterschied? Und warum zieht ein Magnet immer einen Nordpol und einen Südpol gleichzeitig an?',
            depthPoints: 4,
          },
          {
            id: 'EXP:MATERIAL-MATRIX',
            kind: 'experiment',
            title: 'Experiment: Welche Stoffe reagieren auf Magnete?',
            summary: 'Material-Auswahl: Eisen (stark), Nickel (mittel), Kupfer (nicht), Aluminium (nicht), Holz (nicht), Wasser (fast nicht). Slider zeigt Anziehungskraft. Erklärung: Elektronenstruktur des Materials bestimmt die Reaktion.',
            interactive: true,
            depthPoints: 6,
          },
          {
            id: 'QUIZ:MAGNETISMUS-1',
            kind: 'quiz',
            title: 'Quiz: Magnetische Stoffe',
            summary: 'Warum reagiert Eisen auf Magnete, warum Kupfer nicht, was haben Eisen und Nickel gemeinsam.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:MAGNETISMUS-SPIN',
        title: 'Das Geheimnis des Elektronenspins',
        entryQuestion: 'Warum drehen sich Elektronen — und was hat das mit Magnetismus zu tun?',
        takeaway: 'Elektronen rotieren immer um die eigene Achse — das nennt man Spin. Diese Rotation erzeugt ein winziges Magnetfeld. In den meisten Stoffen heben sich die Spins gegenseitig auf. In Eisen nicht: dort richten sich Millionen Spins gleichgerichtet aus — das Ergebnis ist ein messbarer Magnet.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:MAGNETISMUS-STROM' },
        sections: [
          {
            id: 'OBS:SPIN-KONZEPT',
            kind: 'observation',
            title: 'Beobachtung: Elektrizität ohne Strom',
            summary: 'Ein Permanentmagnet erzeugt ein Magnetfeld — ohne Strom, ohne Batterie, ohne Bewegung. Wie ist das möglich? Irgendwo muss doch eine Bewegung sein, wenn Magnetismus durch Bewegung entsteht.',
            depthPoints: 4,
          },
          {
            id: 'EXP:POLARITAET',
            kind: 'experiment',
            title: 'Experiment: Elektronenspins und Netto-Magnetfeld',
            summary: 'Canvas: 16 Elektronen als rotierende Pfeile. Ausrichtungs-Slider: von "alle durcheinander" (kein Magnetfeld, Netto = 0) bis "alle gleichgerichtet" (starkes Magnetfeld). Temperatur-Slider: Wärme zerstört die Ausrichtung — Curie-Temperatur sichtbar.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:MAGNETISMUS-2',
            kind: 'quiz',
            title: 'Quiz: Elektronenspin',
            summary: 'Was ist Spin, warum heben sich Spins auf, was passiert beim Erhitzen eines Magneten.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:MAGNETISMUS-STROM',
        title: 'Magnetismus und Strom — Zwillinge',
        entryQuestion: 'Warum entsteht ein Magnetfeld wenn Strom durch einen Draht fließt — und warum hört es auf wenn der Strom stoppt?',
        takeaway: 'Elektronen im Kabel bewegen sich gerichtet — das erzeugt ein Magnetfeld. Wickelt man den Draht zur Spule, addieren sich die Felder: Elektromagnet. Schaltet man den Strom ab, stoppt die Bewegung — das Feld verschwindet. Permanentmagnet und Elektromagnet funktionieren nach demselben Grundprinzip: bewegte Elektronen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:MAGNETISMUS-POLE' },
        sections: [
          {
            id: 'OBS:ELEKTROMAGNET',
            kind: 'observation',
            title: 'Beobachtung: Der schaltbare Magnet',
            summary: 'Ein Schrottplatzkran hebt Autos mit einem Elektromagneten auf — und lässt sie fallen wenn der Strom abgeschaltet wird. Das ist kein Trick: Strom ein = Magnet an. Strom aus = Magnet weg. Wie macht der Strom das?',
            depthPoints: 4,
          },
          {
            id: 'EXP:DRAHT',
            kind: 'experiment',
            title: 'Experiment: Strom erzeugt Magnetfeld',
            summary: 'Gerader Draht auf Canvas. Strom-Slider (0–10 A): Magnetfeldlinien erscheinen kreisförmig um den Draht, Stärke wächst mit Strom. Spulen-Slider: mehr Wicklungen = stärkeres Feld. Material-Kern: Luft vs. Eisen — Eisen verstärkt das Feld dramatisch.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:MAGNETISMUS-3',
            kind: 'quiz',
            title: 'Quiz: Elektromagnetismus',
            summary: 'Warum erzeugt Strom ein Magnetfeld, warum verschwindet es beim Abschalten, warum verstärkt Eisen im Kern das Feld.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:MAGNETISMUS-POLE',
        title: 'Nord und Süd — warum immer beide?',
        entryQuestion: 'Kann man einen Magneten in zwei Hälften teilen — und dann nur den Nordpol behalten?',
        takeaway: 'Nein. Teilt man einen Magneten, entstehen zwei neue Magnete — jeder mit eigenem Nord- und Südpol. Das ist ein fundamentaler Unterschied zur Elektrizität: Elektrische Ladungen können getrennt werden, magnetische Pole nicht. Es gibt (soweit bekannt) kein magnetisches Monopol.',
        sections: [
          {
            id: 'OBS:MAGNET-TEILEN',
            kind: 'observation',
            title: 'Beobachtung: Der unzerstörbare Doppelpol',
            summary: 'Ein Stabmagnet: Nordpol oben, Südpol unten. Man sägt ihn in der Mitte durch. Ergebnis: zwei Magnete — jeder mit Nordpol und Südpol. Nochmal sägen: wieder zwei. Und immer so weiter. Es gibt kein Magnetstück ohne beide Pole.',
            depthPoints: 4,
          },
          {
            id: 'EXP:LICHTSPEKTRUM',
            kind: 'experiment',
            title: 'Experiment: Magnetfeld-Visualisierung',
            summary: 'Stabmagnet auf Canvas. Feldlinien-Animation: von Nordpol zu Südpol außen, von Südpol zu Nordpol innen. Zweiten Magneten platzieren: gleiche Pole stoßen ab (Feldlinien biegen sich weg), ungleiche ziehen an. Trenn-Slider: Magnet teilen — sofort zwei Magnete.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:MAGNETISMUS-4',
            kind: 'quiz',
            title: 'Quiz: Magnetische Pole',
            summary: 'Warum gibt es keinen isolierten Nordpol, Unterschied elektrische vs. magnetische Ladung, was ist ein magnetischer Monopol.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════
  // ASTROBIOLOGIE-CLUSTER — 3 Lernpfade
  // Quelle: Erythrulose-Fund in G+0.693-0.027, Nature Astronomy 2026
  // ═══════════════════════════════════════════════════

  {
    id: 'PATH:SSF:CHE-ZUCKER-MOLEKUEL-0001',
    title: 'Was ist Zucker eigentlich — und warum braucht Leben ihn',
    subtitle: 'Von Haushaltszucker zu DNA-Bausteinen: Monosaccharide, Ribose und warum Zucker weit mehr ist als Süße.',
    status: 'prototype',
    sourceModuleId: 'SSF-CHE-5001',
    kxfModuleId: 'LRN:SSF:CHE-5001',
    domainsNeeded: ['KD:CHE-ORGANIC', 'KD:CHE-CARBOHYDRATES', 'KD:BIO-MOLECULES'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Molekül-Baukasten: C, H, O zu Monosaccharid zusammensetzen',
        'Zucker-Vergleich: Glucose vs. Ribose vs. Erythrulose — Strukturen live',
        'DNA-Baustein-Animation: Ribose als Rückgrat der RNA'
      ]
    },
    unlocks: ['CHEM:MONOSACCHARIDE', 'CHEM:RIBOSE', 'BIO:DNA-BACKBONE'],
    units: [
      {
        id: 'UNIT:ZUCKER-WAS',
        title: 'Mehr als Süße',
        entryQuestion: 'Warum heißt Zucker Zucker — und was hat er mit unserer DNA zu tun?',
        takeaway: 'Zucker sind Moleküle aus Kohlenstoff, Wasserstoff und Sauerstoff. Glucose liefert Zellen Energie. Ribose bildet das Rückgrat der RNA. Ohne Zucker kein genetisches Material — kein Leben wie wir es kennen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:ZUCKER-TYPEN' },
        sections: [
          {
            id: 'OBS:ZUCKER-ALLTAG',
            kind: 'observation',
            title: 'Beobachtung: Zucker überall',
            summary: 'Haushaltszucker im Kaffee. Glucose in Trauben. Ribose in jeder lebenden Zelle. Erythrulose in Himbeeren — und jetzt im Weltall. Das sind alles "Zucker", aber sie sind sehr verschieden. Was haben sie gemeinsam?',
            depthPoints: 4,
          },
          {
            id: 'EXP:ZUCKERARTEN',
            kind: 'experiment',
            title: 'Experiment: Zucker-Moleküle vergleichen',
            summary: 'Strukturformel-Viewer: Glucose (C6), Ribose (C5), Erythrulose (C4), Glycolaldehyd (C2). Slider wechselt zwischen Strukturen — Kohlenstoffkette, OH-Gruppen, Ringform sichtbar. Funktion der jeweiligen Zuckerart eingeblendet.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:ZUCKER-1',
            kind: 'quiz',
            title: 'Quiz: Zucker-Moleküle',
            summary: 'Was ist ein Monosaccharid, warum ist Ribose für DNA wichtig, was unterscheidet Glucose von Saccharose.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:ZUCKER-TYPEN',
        title: 'Die vier Bausteine des Lebens',
        entryQuestion: 'Woraus besteht ein Lebewesen — auf molekularer Ebene?',
        takeaway: 'Alle bekannten Lebewesen bestehen aus vier großen Molekülklassen: Proteine (Bauen und Steuern), DNA/RNA mit Zuckerbausteinen (Informationsspeicher), Fette (Membranen), und Zucker (Energie und Struktur). Kein Leben ohne alle vier.',
        sections: [
          {
            id: 'EXP:POLAR-SORTIERER',
            kind: 'experiment',
            title: 'Experiment: Bausteine des Lebens',
            summary: 'Interaktive Zelle: vier Molekülklassen als farbige Bereiche. Klick auf Bereich zeigt Funktion, Beispiel, und ob der Baustein im Weltall gefunden wurde. Meteoriten-Treffer-Animation: was kam von außen, was entstand auf der Erde.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:ZUCKER-2',
            kind: 'quiz',
            title: 'Quiz: Bausteine des Lebens',
            summary: 'Welcher Baustein ist wofür zuständig, warum braucht RNA Ribose, was wäre ohne Zucker nicht möglich.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:CHE-ZUCKER-WELTALL-0001',
    title: 'Wie entsteht Zucker im Weltall — und warum wurde er gerade erst gefunden',
    subtitle: 'Erythrulose in der Gaswolke G+0.693-0.027: interstellare Chemie auf Staubteilchen bei fast absolutem Nullpunkt.',
    status: 'prototype',
    sourceModuleId: 'SSF-CHE-5002',
    kxfModuleId: 'LRN:SSF:CHE-5002',
    domainsNeeded: ['KD:CHE-ASTROCHEMISTRY', 'KD:PHY-SPECTROSCOPY', 'KD:PHY-INTERSTELLAR'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Staubkorn-Reaktor: Moleküle lagern sich auf Staubkorn ab — Reaktion bei -263 Grad',
        'Radioteleskop-Fingerabdruck: Spektrallinie-Vergleich Labor vs. Weltraum',
        'Gaswolken-Karte: G+0.693-0.027 im Milchstraßenzentrum verortet'
      ]
    },
    unlocks: ['SENSOR:SPECTRAL', 'CHEM:ASTROCHEMISTRY', 'KD:INTERSTELLAR-MEDIUM'],
    units: [
      {
        id: 'UNIT:WELTALL-CHEMIE',
        title: 'Chemie zwischen den Sternen',
        entryQuestion: 'Wie kann im leeren Weltraum — bei fast absolutem Nullpunkt — ein Zuckermolekül entstehen?',
        takeaway: 'Der Weltraum ist nicht leer. Interstellare Gaswolken enthalten Staub, auf dessen Oberfläche sich Moleküle anlagern. UV-Strahlung liefert Energie für Reaktionen. Bei -263°C, fast am absoluten Nullpunkt, entstehen auf diesen Staubteilchen komplexe organische Moleküle — darunter Zucker.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:WELTALL-NACHWEIS' },
        sections: [
          {
            id: 'OBS:WELTALL-LEER',
            kind: 'observation',
            title: 'Beobachtung: Der Weltraum ist nicht leer',
            summary: 'Zwischen den Sternen liegt scheinbar nichts. Aber interstellare Molekülwolken wie G+0.693-0.027 enthalten Gas und Staub — und darauf: organische Moleküle. 2026 fanden Forscher dort Erythrulose. Wie kann das sein?',
            depthPoints: 4,
          },
          {
            id: 'EXP:DAMPFDRUCK-TEMP',
            kind: 'experiment',
            title: 'Experiment: Staubkorn als chemischer Reaktor',
            summary: 'Staubkorn-Canvas: Moleküle (CO, H2O, NH3) lagern sich auf gefrorenem Staubteilchen ab. UV-Slider: Strahlung trifft Oberfläche — einfache Moleküle reagieren zu komplexeren. Temperatur bei -263°C sichtbar. Erythrulose entsteht aus zwei C2-Vorgängern.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:WELTALL-1',
            kind: 'quiz',
            title: 'Quiz: Interstellare Chemie',
            summary: 'Warum ist der Weltraum nicht leer, wie entsteht Chemie ohne Lösungsmittel, warum braucht es Staubteilchen.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:WELTALL-NACHWEIS',
        title: 'Wie man Zucker im Weltall findet',
        entryQuestion: 'Wie kann man aus 26.000 Lichtjahren Entfernung erkennen, dass dort Zucker schwebt?',
        takeaway: 'Jedes Molekül sendet und absorbiert elektromagnetische Strahlung bei charakteristischen Frequenzen — wie ein Fingerabdruck. Radioteleskope messen diese Signale aus dem Weltall. Stimmt das Muster mit Labormessungen von Erythrulose überein, ist der Nachweis erbracht.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:WELTALL-BEDEUTUNG' },
        sections: [
          {
            id: 'OBS:SPEKTRUM-FINGERABDRUCK',
            kind: 'observation',
            title: 'Beobachtung: Der Fingerabdruck eines Moleküls',
            summary: 'Jedes Element und jedes Molekül emittiert Licht bei ganz bestimmten Frequenzen — wie ein Barcode. Natrium macht Flammen gelb. Neon macht Röhren orange-rot. Dasselbe Prinzip nutzen Radioteleskope um Moleküle in Gaswolken zu identifizieren.',
            depthPoints: 4,
          },
          {
            id: 'EXP:ABSORPTIONSLINIEN',
            kind: 'experiment',
            title: 'Experiment: Spektrallinien als Molekül-Fingerabdruck',
            summary: 'Spektrum-Canvas: Radiofrequenz-Spektrum von G+0.693-0.027 oben, Labormessung Erythrulose unten. Slider verschiebt Frequenzbereich — Übereinstimmung der Linien leuchtet auf. Signal-zu-Rausch-Slider: ab welcher Qualität gilt der Nachweis als gesichert?',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:WELTALL-2',
            kind: 'quiz',
            title: 'Quiz: Spektroskopie',
            summary: 'Warum hat jedes Molekül einen eigenen Spektral-Fingerabdruck, wie funktioniert ein Radioteleskop, was bedeutet Signal-zu-Rausch.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:WELTALL-BEDEUTUNG',
        title: 'Warum dieser Fund die Wissenschaft aufgeregt hat',
        entryQuestion: 'Was bedeutet es für unser Verständnis des Lebens, dass Zucker im interstellaren Raum existiert?',
        takeaway: 'Bisher dachte man: Zucker kam über Meteoriten auf die frühe Erde. Der Fund in einer interstellaren Gaswolke zeigt: Zucker entsteht bereits vor der Entstehung von Planetensystemen — im Rohmaterial aus dem Sterne und Planeten entstehen. Leben könnte überall im Universum chemisch vorprogrammiert sein.',
        sections: [
          {
            id: 'EXP:OSMOSE',
            kind: 'experiment',
            title: 'Experiment: Vom Staubkorn zur Erde',
            summary: 'Zeitstrahl 13,8 Mrd. Jahre: Big Bang → erste Moleküle → Gaswolken → Sternenentstehung → Planetensystem → Meteoriten → frühe Erde → erstes Leben. Erythrulose-Fund markiert Schritt 3. Klick auf jeden Schritt: was war schon da, was fehlte noch.',
            interactive: true,
            depthPoints: 10,
          },
          {
            id: 'QUIZ:WELTALL-3',
            kind: 'quiz',
            title: 'Quiz: Bedeutung des Funds',
            summary: 'Warum ist der Fund außerhalb von Meteoriten besonders, was bedeutet Panspermie, warum ist Erythrulose kein lebensnotwendiger Zucker aber trotzdem wichtig.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:BIO-LEBEN-URSPRUNG-0001',
    title: 'Wie entstand das erste Leben auf der Erde',
    subtitle: 'Von Molekülwolken bis zur ersten Zelle: chemische Evolution, Panspermie und die offene Frage nach dem Beginn.',
    status: 'prototype',
    sourceModuleId: 'SSF-BIO-5001',
    kxfModuleId: 'LRN:SSF:BIO-5001',
    domainsNeeded: ['KD:BIO-ORIGIN-OF-LIFE', 'KD:CHE-PREBIOTIC', 'KD:PHY-EARLY-EARTH'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Frühe-Erde-Simulator: Atmosphäre, Temperatur, UV-Strahlung einstellbar',
        'Miller-Urey-Experiment: Animation — Blitz + Ursuppe = Aminosäuren',
        'RNA-Welt: Wie RNA sich selbst kopieren kann — Animation',
        'Meteoriten-Lieferant: welche Moleküle kamen von außen'
      ]
    },
    unlocks: ['BIO:ORIGIN-OF-LIFE', 'CHEM:PREBIOTIC-CHEMISTRY', 'MISSION:LAB-ALPHA'],
    units: [
      {
        id: 'UNIT:LEBEN-FRUEHE-ERDE',
        title: 'Die frühe Erde — eine Welt ohne Leben',
        entryQuestion: 'Wie sah die Erde vor 4 Milliarden Jahren aus — und was fehlte noch, damit Leben entstehen konnte?',
        takeaway: 'Die frühe Erde hatte keine freien Sauerstoff, eine dichte CO2-Atmosphäre, kein Ozon, intensive UV-Strahlung und heiße Ozeane. Kein Leben wie wir es kennen hätte überlebt — aber genau diese rauen Bedingungen waren die Voraussetzung für chemische Evolution.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:LEBEN-BAUSTEINE' },
        sections: [
          {
            id: 'OBS:ERDE-HEUTE-DAMALS',
            kind: 'observation',
            title: 'Beobachtung: Zwei Erden',
            summary: 'Heute: Erde hat 21% Sauerstoff, Ozonschicht, flüssiges Wasser, gemäßigte Temperaturen. Vor 4 Milliarden Jahren: fast kein Sauerstoff, kein Ozon, intensive Strahlung, Meteoritenbeschuss. Und trotzdem: irgendwann entstand Leben. Wie?',
            depthPoints: 4,
          },
          {
            id: 'EXP:KLIMA-EFFEKT',
            kind: 'experiment',
            title: 'Experiment: Frühe Erde einstellen',
            summary: 'Atmosphären-Konfigurator: CO2, N2, H2O, CH4 Slider. Temperatur (50-300°C), UV-Intensität, Meteoritenbeschuss-Rate. Canvas zeigt Ozean, Atmosphäre, Vulkane. Lebensfreundlichkeits-Balken: wo liegt die Zone in der Chemie möglich, aber nicht zu aggressiv?',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:LEBEN-1',
            kind: 'quiz',
            title: 'Quiz: Frühe Erde',
            summary: 'Warum kein Sauerstoff auf früher Erde, was ist Ursuppe, warum war UV-Strahlung gleichzeitig Problem und Energiequelle.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:LEBEN-BAUSTEINE',
        title: 'Woher kamen die Bausteine des Lebens?',
        entryQuestion: 'Entstanden die Moleküle des Lebens auf der Erde — oder kamen sie aus dem All?',
        takeaway: 'Beides. 1953 zeigte das Miller-Urey-Experiment: Aminosäuren entstehen spontan wenn man Blitz, Wasser und einfache Gase zusammenbringt. Meteoriten lieferten zusätzlich fertige organische Moleküle — darunter Zucker. Der Erythrulose-Fund 2026 zeigt: diese Bausteine sind im Universum weit verbreitet.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:LEBEN-RNA' },
        sections: [
          {
            id: 'OBS:MILLER-UREY',
            kind: 'observation',
            title: 'Beobachtung: Der Ursuppen-Versuch',
            summary: '1953, Chicago: Stanley Miller füllt einen Kolben mit Wasser, Methan, Ammoniak und Wasserstoff. Er lässt elektrische Entladungen hindurchzucken — Blitze. Nach einer Woche: im Kolben sind Aminosäuren entstanden. Die Bausteine des Lebens, aus nichts als einfachen Gasen und Energie.',
            depthPoints: 4,
          },
          {
            id: 'EXP:MILLER-UREY',
            kind: 'experiment',
            title: 'Experiment: Miller-Urey nachbauen',
            summary: 'Kolben-Simulation: Gas-Zusammensetzung wählen (CH4, NH3, H2O, H2). Blitz-Energie-Slider. Nach Reaktion: welche organischen Moleküle entstehen? Aminosäuren-Ausbeute als Balken. Vergleich: mit vs. ohne Sauerstoff (mit O2: keine Aminosäuren — O2 würde sie zerstören).',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'EXP:HYDRATATION',
            kind: 'experiment',
            title: 'Experiment: Meteoriten als Lieferdienst',
            summary: 'Meteoriten-Inventar: welche Moleküle wurden auf Meteoriten gefunden? Aminosäuren (>70 Typen), Zucker (Ribose, Glucose, Erythrulose), Nukleobasen. Zeitstrahl: wann trafen Meteoriten die frühe Erde besonders häufig (Late Heavy Bombardment ~3.9 Mrd. Jahre).',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:LEBEN-2',
            kind: 'quiz',
            title: 'Quiz: Ursprung der Bausteine',
            summary: 'Was bewies Miller-Urey, was ist Panspermie, warum ist der Erythrulose-Fund 2026 bedeutsam.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:LEBEN-RNA',
        title: 'Die RNA-Welt — das Huhn-Ei-Problem des Lebens',
        entryQuestion: 'Was war zuerst da — die DNA die Proteine baut, oder die Proteine die DNA bauen?',
        takeaway: 'Weder noch. RNA kann beides: Information speichern wie DNA und chemische Reaktionen katalysieren wie Proteine. Die RNA-Welt-Hypothese: Vor DNA und Proteinen gab es RNA-Moleküle die sich selbst kopierten. Das löst das Huhn-Ei-Problem — und RNA braucht Ribose, einen Zucker.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:LEBEN-ZELLE' },
        sections: [
          {
            id: 'OBS:HUHN-EI',
            kind: 'observation',
            title: 'Beobachtung: Das molekulare Huhn-Ei-Problem',
            summary: 'DNA enthält die Bauanleitung für Proteine. Proteine bauen DNA. Was war zuerst? Ohne DNA keine Proteine. Ohne Proteine keine DNA. Dieses Paradoxon blockierte jahrzehntelang das Verständnis des Lebensursprungs.',
            depthPoints: 4,
          },
          {
            id: 'EXP:OSMOSE',
            kind: 'experiment',
            title: 'Experiment: RNA als Alleskönner',
            summary: 'RNA-Animations-Canvas: RNA-Strang faltet sich zur 3D-Struktur. Zwei Funktionen sichtbar: als Speicher (Sequenz wird abgelesen) und als Enzym (Ribozym katalysiert eigene Verdopplung). Ribose-Hervorhebung: Zuckermolekül als Rückgrat. Warum Ribose und nicht Glucose?',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:LEBEN-3',
            kind: 'quiz',
            title: 'Quiz: RNA-Welt',
            summary: 'Was kann RNA was DNA nicht kann, warum löst RNA das Huhn-Ei-Problem, welche Rolle spielt Ribose.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:LEBEN-ZELLE',
        title: 'Der Sprung zur ersten Zelle',
        entryQuestion: 'Wie wird aus einem Haufen Moleküle eine Zelle — die sich teilt und Energie erzeugt?',
        takeaway: 'Fettsäuren bilden spontan Blasen (Vesikel) — primitive Membranen. RNA-Moleküle können sich darin einschließen. Wenn die Blase wächst und sich teilt, verteilen sich die RNA-Kopien. Das ist noch kein Leben — aber es ist der Schritt davor. Die Grenze ist fließend.',
        sections: [
          {
            id: 'OBS:ERSTE-ZELLE',
            kind: 'observation',
            title: 'Beobachtung: Was ist eine Zelle?',
            summary: 'Eine Zelle ist eine Membran die innen von außen trennt, mit Molekülen die Energie umwandeln und sich selbst kopieren können. Klingt einfach. Ist es nicht. Wie kam dieser Schritt zustande — von Molekülen zu einem selbst erhaltenden System?',
            depthPoints: 4,
          },
          {
            id: 'EXP:EMULSION-TRENNUNG',
            kind: 'experiment',
            title: 'Experiment: Vesikel und primitive Membranen',
            summary: 'Fettsäuren in Wasser: spontane Vesikel-Bildung animiert. pH-Slider: bei pH 7-8 stabile Blasen, darunter und darüber kollabieren sie. RNA-Einschluss-Animation: Moleküle gelangen durch Poren ins Innere. Teilungs-Simulation: Blase wächst, teilt sich — RNA-Kopien verteilt.',
            interactive: true,
            depthPoints: 10,
          },
          {
            id: 'QUIZ:LEBEN-4',
            kind: 'quiz',
            title: 'Quiz: Erste Zelle',
            summary: 'Wie bilden sich Vesikel, warum sind Membranen lebensnotwendig, was fehlt einem Vesikel noch zum echten Leben.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-PIEZO-0001',
    title: 'Warum leuchtet ein Fahrradhelm wenn man ihn drückt',
    subtitle: 'Piezoelektrischer Effekt: Wie mechanischer Druck direkt zu elektrischem Strom wird — und warum Straßen bald Energie erzeugen könnten.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-4002',
    kxfModuleId: 'LRN:SSF:PHY-4002',
    domainsNeeded: ['KD:PHY-PIEZOELECTRIC', 'KD:MAT-CRYSTAL', 'KD:PHY-ELECTROSTATICS'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Kristallgitter-Canvas: Druck verformt Atome — Ladungstrennung sichtbar',
        'Druck-Strom-Slider: Kraft auf Material → Spannung live',
        'Anwendungs-Simulator: Schritt → Energie → LED leuchtet',
        'Material-Vergleich: Quarz vs. Perowskit vs. bleifreie Keramik'
      ]
    },
    unlocks: ['SENSOR:PIEZO', 'TOOL:ENERGY-HARVESTING', 'PHY:DIPOLE-MOMENT'],
    units: [
      {
        id: 'UNIT:PIEZO-BEOBACHTUNG',
        title: 'Strom aus Druck',
        entryQuestion: 'Warum erzeugt ein Gasanzünder einen Funken ohne Batterie — nur durch einen Knopfdruck?',
        takeaway: 'Bestimmte Kristalle erzeugen elektrische Spannung wenn man sie verformt. Das nennt man Piezoelektrischer Effekt. Im Gasanzünder drückt ein Stift auf einen Quarzkristall — der Funke entsteht ohne Batterie, direkt aus dem Druck.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:PIEZO-MECHANISMUS' },
        sections: [
          {
            id: 'OBS:FEUERZEUG',
            kind: 'observation',
            title: 'Beobachtung: Der Funken ohne Batterie',
            summary: 'Ein piezoelektrisches Gasanzünder — kein Akku, keine Batterie. Nur ein Knopfdruck. Trotzdem entsteht ein elektrischer Funken der das Gas entzündet. Auch Ultraschallsensoren in Einparkhilfen, Mikrofone in Smartphones und Lautsprecher nutzen denselben Effekt. Was passiert im Inneren?',
            depthPoints: 4,
          },
          {
            id: 'EXP:FUNKE',
            kind: 'experiment',
            title: 'Experiment: Druck erzeugt Spannung',
            summary: 'Kraft-Slider (0-100 N) auf Quarzkristall. Canvas zeigt Kristallgitter — bei Druck verformen sich die Atome, positive und negative Ladungen trennen sich. Spannung-Anzeige steigt live. Entlastung: Spannung kehrt sich um. Frequenz-Slider: schnelles Drücken = Wechselspannung.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:PIEZO-1',
            kind: 'quiz',
            title: 'Quiz: Piezoelektrischer Effekt',
            summary: 'Was ist der piezoelektrische Effekt, warum braucht ein Gasanzünder keine Batterie, was passiert beim Loslassen.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:PIEZO-MECHANISMUS',
        title: 'Wie Druck Ladungen trennt',
        entryQuestion: 'Warum funktioniert der Effekt nur bei bestimmten Materialien — und nicht bei Stahl oder Holz?',
        takeaway: 'Piezoelektrische Materialien haben eine Kristallstruktur ohne Symmetrieachse. Wenn Druck diese Symmetrie leicht bricht, verschieben sich die Ladungsschwerpunkte — ein elektrisches Dipolmoment entsteht. Bei symmetrischen Kristallen heben sich alle Verschiebungen auf — kein Effekt.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:PIEZO-MATERIALIEN' },
        sections: [
          {
            id: 'OBS:SYMMETRIE',
            kind: 'observation',
            title: 'Beobachtung: Warum nur manche Materialien?',
            summary: 'Quarz reagiert piezoelektrisch. Silizium nicht — obwohl es chemisch ähnlich ist. Keramiken können es, wenn sie richtig hergestellt werden. Metalle nie. Der Unterschied liegt in der Kristallstruktur — genauer: ob die Struktur eine Symmetrieachse hat oder nicht.',
            depthPoints: 4,
          },
          {
            id: 'EXP:DMS-WIDERSTAND',
            kind: 'experiment',
            title: 'Experiment: Symmetrie und Dipolmoment',
            summary: 'Zwei Kristalle nebeneinander: NaCl (symmetrisch, kein Piezo) und Quarz (asymmetrisch, Piezo). Druck-Slider: bei NaCl — alle Ladungsverschiebungen heben sich auf, Netto = 0. Bei Quarz — Verschiebung in eine Richtung, Dipolmoment entsteht. Vergleichsbalken live.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:PIEZO-2',
            kind: 'quiz',
            title: 'Quiz: Kristallsymmetrie',
            summary: 'Was ist ein Dipolmoment, warum kein Piezo bei symmetrischen Kristallen, Unterschied Quarz vs. NaCl.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:PIEZO-MATERIALIEN',
        title: 'Neue Materialien — ohne giftiges Blei',
        entryQuestion: 'Warum enthalten viele Piezo-Materialien Blei — und was macht das neue RPI-Material besonders?',
        takeaway: 'PZT (Blei-Zirkonat-Titanat) ist das leistungsfähigste bekannte Piezo-Material — aber hochgiftig. Das neue Chalkogenid-Perowskit-Material vom RPI ist bleifrei, nur 0,3 mm dünn und kann aus weit verbreiteten Elementen hergestellt werden. Ein entscheidender Schritt für nachhaltige Piezo-Technologie.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:PIEZO-ANWENDUNG' },
        sections: [
          {
            id: 'OBS:BLEI-PROBLEM',
            kind: 'observation',
            title: 'Beobachtung: Das Blei-Problem',
            summary: 'Die meisten leistungsstarken Piezo-Materialien enthalten Blei — ein Schwermetall das in der EU zunehmend verboten wird. Smartphones, Ultraschall-Geräte, Sensoren: überall steckt giftiges PZT drin. Das RPI-Team hat 2024 ein bleifreies Material entwickelt das ähnlich stark reagiert.',
            depthPoints: 4,
          },
          {
            id: 'EXP:HAERTE',
            kind: 'experiment',
            title: 'Experiment: Material-Vergleich',
            summary: 'Vier Materialien: Quarz (natürlich, schwach), PZT (stark, giftig), PVDF-Polymer (flexibel, schwach), Chalkogenid-Perowskit RPI (stark, bleifrei). Druck-Slider: Ausgangsspannung pro Material vergleichen. Umwelt-Score als zweite Achse. Optimum: rechts oben (stark + sauber).',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:PIEZO-3',
            kind: 'quiz',
            title: 'Quiz: Piezo-Materialien',
            summary: 'Warum ist PZT so verbreitet trotz Toxizität, was ist ein Perowskit, warum ist bleifreies Material ein Fortschritt.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:PIEZO-ANWENDUNG',
        title: 'Energie aus dem Alltag ernten',
        entryQuestion: 'Wie viel Strom kann ein Schritt auf einer Piezo-Straße wirklich erzeugen — und reicht das für etwas Nützliches?',
        takeaway: 'Ein Schritt erzeugt je nach Material und Fläche 1-5 mW Leistung — genug für eine LED oder einen Sensor. Für eine Straßenlaterne bräuchte man Tausende Schritte. Piezo-Harvesting ist keine Lösung für das Energieproblem — aber ideal für autonome Kleinsensoren, Sicherheitsbeleuchtung und Wearables.',
        sections: [
          {
            id: 'OBS:SCHUH-LEUCHTET',
            kind: 'observation',
            title: 'Beobachtung: Der leuchtende Schuh',
            summary: 'RPI-Forscher ließen Probanden auf dem neuen Material gehen, klatschen und laufen. Das Material erzeugte genug Strom um LEDs mit der Aufschrift "RPI" zum Leuchten zu bringen. Kein Kabel, keine Batterie — nur Bewegung. Was bedeutet das für die Zukunft?',
            depthPoints: 4,
          },
          {
            id: 'EXP:WIRKUNGSGRAD',
            kind: 'experiment',
            title: 'Experiment: Energie-Ernter',
            summary: 'Anwendungs-Simulator: Schritt-Frequenz (Schritte/min), Material-Fläche (cm²), Kraft (N). Ausgabe: Leistung in mW. Verbraucher-Auswahl: LED (0.1W), Temperatursensor (1mW), GPS-Tracker (50mW), Straßenlaterne (60W). Wie viele Schritte/min brauche ich für was? Realismus-Check live.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:PIEZO-4',
            kind: 'quiz',
            title: 'Quiz: Energy Harvesting',
            summary: 'Wie viel Leistung erzeugt ein Schritt, warum ist Piezo keine Lösung für Großenergie, welche Anwendungen sind realistisch.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════
  // ROHSTOFFE & ENERGIEWENDE — 3 Lernpfade
  // Quelle: Fraunhofer ISI/IZM, DERA 2026
  // ═══════════════════════════════════════════════════

  {
    id: 'PATH:SSF:CHE-IRIDIUM-0001',
    title: 'Warum könnte ein Metall die Energiewende blockieren das kaum jemand kennt',
    subtitle: 'Iridium: 6,8 Tonnen Weltförderung, 85 Tonnen Bedarf bis 2045. Wie ein seltenes Edelmetall zum Flaschenhals der Wasserstoffwirtschaft werden könnte.',
    status: 'prototype',
    sourceModuleId: 'SSF-CHE-6001',
    kxfModuleId: 'LRN:SSF:CHE-6001',
    domainsNeeded: ['KD:CHE-PLATINUM-GROUP', 'KD:CHE-CATALYSIS', 'KD:ENV-CRITICAL-MATERIALS'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Periodensystem-Spotlight: Iridium im Kontext der Platingruppe',
        'Fördermengen-Vergleich: Iridium 6.8t vs. Gold 3000t/Jahr animiert',
        'Bedarfs-Projektor: Elektrolyseur-Ausbau 2.5 GW → 4350 GW, Iridiumbedarf live',
        'Rohstoff-Karte: 70% aus Südafrika, Beiprodukt des Platinbergbaus'
      ]
    },
    unlocks: ['CHEM:PLATINUM-GROUP', 'CHEM:IRIDIUM', 'ENV:CRITICAL-MATERIALS'],
    units: [
      {
        id: 'UNIT:IRIDIUM-WAS',
        title: 'Das unbekannteste Metall der Welt',
        entryQuestion: 'Was ist Iridium — und warum haben die meisten Menschen noch nie davon gehört?',
        takeaway: 'Iridium ist eines der seltensten Elemente der Erde. Nur 6,8 Tonnen werden weltweit pro Jahr gefördert — zum Vergleich: Gold 3000 Tonnen. Es fällt ausschließlich als Beiprodukt des Platinabbaus an. Ein eigenständiger Iridium-Bergbau existiert nicht — das Angebot kann kaum erhöht werden.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:IRIDIUM-WARUM' },
        sections: [
          {
            id: 'OBS:IRIDIUM-ALLTAG',
            kind: 'observation',
            title: 'Beobachtung: Ein Metall das überall fehlt',
            summary: 'Lithium kennt jeder — es steckt in Smartphone-Akkus. Kupfer, Stahl, Aluminium: Alltagsmetalle. Aber Iridium? Das Metall mit der höchsten Dichte und dem höchsten Schmelzpunkt aller Elemente nach Osmium ist so selten, dass die gesamte Jahresproduktion der Welt in einen einzigen PKW-Kofferraum passen würde.',
            depthPoints: 4,
          },
          {
            id: 'EXP:OXIDATION',
            kind: 'experiment',
            title: 'Experiment: Iridium im Periodensystem',
            summary: 'Periodensystem-Canvas: Platingruppenmetalle hervorgehoben (Pt, Pd, Rh, Ru, Os, Ir). Klick auf Iridium: Dichte 22.56 g/cm³, Schmelzpunkt 2446°C, Jahresproduktion 6.8t. Vergleichsbalken: Au 3000t, Ag 25000t, Cu 22 Mio.t. Logarithmische Skala zeigt den Unterschied.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:IRIDIUM-1',
            kind: 'quiz',
            title: 'Quiz: Iridium',
            summary: 'Warum gibt es kein eigenständiges Iridiumbergwerk, was ist die Platingruppe, warum ist die Förderung kaum steigerbar.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:IRIDIUM-WARUM',
        title: 'Warum braucht Wasserstoff Iridium?',
        entryQuestion: 'Warum ist Iridium unersetzbar für die Elektrolyse — und was macht diese Bedingung so schwierig?',
        takeaway: 'In PEM-Elektrolyseuren herrscht an der Anode eine extrem saure, korrosive Umgebung. Nur Iridiumoxid übersteht diese Bedingungen dauerhaft bei ausreichender Katalyseleistung. Rutheniumoxid wäre günstiger — korrodiert aber zu schnell. Kein anderes bekanntes Material erfüllt bisher beide Anforderungen gleichzeitig.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:IRIDIUM-RECHNUNG' },
        sections: [
          {
            id: 'OBS:ELEKTROLYSEUR',
            kind: 'observation',
            title: 'Beobachtung: Wasser zerlegen mit Strom',
            summary: 'Ein PEM-Elektrolyseur spaltet Wasser (H₂O) mit Strom in Wasserstoff (H₂) und Sauerstoff (O₂). Das klingt einfach. Aber an der Anode — wo der Sauerstoff entsteht — herrschen extreme Bedingungen: stark sauer, oxidierend, hohe Temperaturen. Die meisten Materialien versagen dort innerhalb von Stunden.',
            depthPoints: 4,
          },
          {
            id: 'EXP:KATALYSATOR',
            kind: 'experiment',
            title: 'Experiment: Katalysator-Überleben',
            summary: 'Vier Materialien an Anode: Iridiumoxid (IrO₂), Rutheniumoxid (RuO₂), Platin (Pt), Kohlenstoff. pH-Slider (0-14), Temperatur-Slider (20-80°C), Zeit-Slider (0-1000h). Korrosionsrate live: RuO₂ zerfällt nach 100h, Pt passiviert, Kohlenstoff sofort weg. IrO₂: stabil.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:IRIDIUM-2',
            kind: 'quiz',
            title: 'Quiz: PEM-Elektrolyse',
            summary: 'Warum ist die Anode das Problem, was macht IrO₂ besonders, warum reicht Platin nicht.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:IRIDIUM-RECHNUNG',
        title: 'Die Fraunhofer-Rechnung',
        entryQuestion: 'Wie viel Iridium braucht die Wasserstoffwende — und was bedeutet das für die Welt?',
        takeaway: '2023: Iridiumbedarf durch Elektrolyse = 0,05 Tonnen. 2045 im Nachhaltigkeitsszenario: 85 Tonnen — das 12,5-Fache der heutigen Weltproduktion. Der Preis stieg bereits von 826 $/Unze (2013) auf 4682 $/Unze (2023) — fast das Sechsfache, noch bevor der Hochlauf begann.',
        sections: [
          {
            id: 'EXP:WIRKUNGSGRAD',
            kind: 'experiment',
            title: 'Experiment: Bedarfsprojektion 2023-2045',
            summary: 'Zeitstrahl 2023-2045. Elektrolyseur-Kapazitäts-Slider: 2.5 GW → 4350 GW. Iridium-Bedarf-Kurve steigt live: 0.12 g/kW × Kapazität = Jahresbedarf. Vergleichslinie: Weltproduktion 6.8t/Jahr (konstant, da Beiprodukt). Kreuzungspunkt: wann überschreitet Bedarf Angebot? Drei Szenarien umschaltbar.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:IRIDIUM-3',
            kind: 'quiz',
            title: 'Quiz: Rohstoffengpass',
            summary: 'Iridium-Bedarf 2045 in Tonnen berechnen, warum Preis schon jetzt steigt, was Recycling und Substitution leisten können.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-ELEKTROLYSE-0001',
    title: 'Wie zerlegt ein Elektrolyseur Wasser in Wasserstoff und Sauerstoff',
    subtitle: 'PEM-Elektrolyse: Elektrochemie, Membranen und warum grüner Wasserstoff mehr ist als Strom ins Wasser halten.',
    status: 'prototype',
    sourceModuleId: 'SSF-PHY-5001',
    kxfModuleId: 'LRN:SSF:PHY-5001',
    domainsNeeded: ['KD:CHE-ELECTROCHEMISTRY', 'KD:PHY-ELECTRICITY', 'KD:CHE-PROTON-EXCHANGE'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Elektrolyse-Animation: H₂O → H₂ + O₂, Ionentransport durch Membran',
        'Wirkungsgrad-Slider: Strom → Wasserstoff-Energie, Verluste sichtbar',
        'PEM vs. alkalisch vs. Hochtemperatur: Vergleich interaktiv'
      ]
    },
    unlocks: ['CHEM:ELECTROLYSIS', 'PHY:PEM', 'ENV:GREEN-HYDROGEN'],
    units: [
      {
        id: 'UNIT:ELEKTROLYSE-PRINZIP',
        title: 'Wasser mit Strom zerlegen',
        entryQuestion: 'Wie kann man aus Wasser und Strom einen Brennstoff herstellen?',
        takeaway: 'Elektrolyse ist das Umkehrprinzip der Brennstoffzelle. Strom treibt eine chemische Reaktion: An der Kathode entstehen H₂-Moleküle, an der Anode O₂. Nötig sind mindestens 1,23 Volt. In der Praxis braucht man 1,8-2,0 V wegen Überspannungen. Wirkungsgrad: 60-80%.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:ELEKTROLYSE-PEM' },
        sections: [
          {
            id: 'OBS:WASSER-STROM',
            kind: 'observation',
            title: 'Beobachtung: Blasen am Draht',
            summary: 'Zwei Drähte in Salzwasser, Batterie angeschlossen. Am Minuspol (Kathode): Wasserstoffblasen. Am Pluspol (Anode): Sauerstoffblasen. Doppelt so viele Wasserstoffblasen wie Sauerstoff — weil H₂O aus 2 Wasserstoff- und 1 Sauerstoffatom besteht.',
            depthPoints: 4,
          },
          {
            id: 'EXP:BATTERIE-LADEN-ENTLADEN',
            kind: 'experiment',
            title: 'Experiment: Elektrolyse live',
            summary: 'Elektrolysezelle-Canvas: Kathode links (H₂-Blasen), Anode rechts (O₂-Blasen). Spannung-Slider 0-3V: unter 1.23V passiert nichts, dann Blasenproduktion. Stromstärke-Slider: mehr Strom = mehr Gas. Wirkungsgrad-Anzeige: verlustfreie Theorie vs. Realität.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:ELEKTROLYSE-1',
            kind: 'quiz',
            title: 'Quiz: Elektrolyse-Prinzip',
            summary: 'Warum doppelt so viele H₂-Blasen, Mindesstspannung 1.23V berechnen, was passiert bei zu wenig Spannung.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:ELEKTROLYSE-PEM',
        title: 'Die PEM-Membran — Herzstück des modernen Elektrolyseurs',
        entryQuestion: 'Warum braucht ein moderner Elektrolyseur eine spezielle Membran — und was macht sie so besonders?',
        takeaway: 'Die Protonen-Austauschmembran (PEM) lässt nur Protonen (H⁺) durch, keine anderen Ionen, kein Gas. Das ermöglicht hochreinen Wasserstoff, kompakten Aufbau und schnelles An- und Abfahren. Nachteil: Die saure Umgebung erfordert Iridium an der Anode — das macht PEM-Elektrolyse teuer und rohstoffkritisch.',
        sections: [
          {
            id: 'OBS:MEMBRAN-FILTER',
            kind: 'observation',
            title: 'Beobachtung: Die selektive Membran',
            summary: 'Eine Membran die nur bestimmte Teilchen durchlässt — das kennt man von Osmose. In PEM-Elektrolyseuren ist die Membran nur für Protonen durchlässig. Elektronen müssen außen herum über den Stromkreis. Das trennt Wasserstoff und Sauerstoff sauber.',
            depthPoints: 4,
          },
          {
            id: 'EXP:OSMOSE',
            kind: 'experiment',
            title: 'Experiment: PEM-Elektrolyseur Querschnitt',
            summary: 'Schematischer Querschnitt: Anode (IrO₂, O₂ entsteht) | Membran (nur H⁺ durch) | Kathode (Pt, H₂ entsteht). Animation: H₂O an Anode gespalten, O₂ bleibt, H⁺ wandert durch Membran, nimmt Elektron auf → H₂. Temperatur- und Druckslider: Einfluss auf Effizienz.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:ELEKTROLYSE-2',
            kind: 'quiz',
            title: 'Quiz: PEM-Elektrolyse',
            summary: 'Was macht die Membran, warum ist IrO₂ an der Anode nötig, Vor- und Nachteile PEM vs. alkalisch.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:ENV-ROHSTOFFE-ENERGIEWENDE-0001',
    title: 'Warum braucht die Energiewende so viele seltene Materialien',
    subtitle: 'Lithium, Iridium, Kupfer, Dysprosium: Welche Rohstoffe die Energiewende braucht — und wo sie knapp werden könnten.',
    status: 'prototype',
    sourceModuleId: 'SSF-ENV-6001',
    kxfModuleId: 'LRN:SSF:ENV-6001',
    domainsNeeded: ['KD:ENV-CRITICAL-MATERIALS', 'KD:ENV-ENERGY-TRANSITION', 'KD:CHE-ELEMENTS'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Rohstoff-Dashboard: 12 kritische Metalle, Bedarf 2045 vs. Förderung 2023',
        'Technologie-Rohstoff-Matrix: welches Gerät braucht was',
        'Knappheits-Ampel: Risikobewertung interaktiv',
        'Recycling-Potenzial-Slider: wie viel kann Kreislaufwirtschaft lösen'
      ]
    },
    unlocks: ['ENV:CRITICAL-MATERIALS', 'ENV:CIRCULAR-ECONOMY', 'KD:ENERGY-TRANSITION'],
    units: [
      {
        id: 'UNIT:ROHSTOFFE-TECHNOLOGIE',
        title: 'Was steckt in einer Windkraftanlage?',
        entryQuestion: 'Eine Windkraftanlage erzeugt sauberen Strom — aber was steckt in ihr drin?',
        takeaway: 'Eine Windkraftanlage besteht überwiegend aus Stahl und Beton, dazu kommen Kupfer, Glasfaser und Kunststoff. Anlagen mit Permanentmagnet-Generator enthalten zusätzlich Hunderte Kilogramm Neodym je Megawatt, Dysprosium und Terbium gibt es nur in kleinen Anteilen als Hitzestabilisator. Ohne diese Seltenen Erden würde der Magnet bei Betriebstemperatur an Kraft verlieren. "Sauber" bezieht sich auf den Betrieb, nicht auf die Herstellung.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:ROHSTOFFE-KNAPPHEIT' },
        sections: [
          {
            id: 'OBS:WINDRAD-INHALT',
            kind: 'observation',
            title: 'Beobachtung: Das Material einer Windkraftanlage',
            summary: 'Eine Windkraftanlage sieht aus wie Stahl und Plastik. Aber im Generator stecken Permanentmagnete aus Neodym-Eisen-Bor — mit Dysprosium und Terbium als Hochtemperatur-Stabilisatoren. Ohne diese seltenen Erden würde der Magnet bei Betriebstemperatur entmagnetisieren.',
            depthPoints: 4,
          },
          {
            id: 'EXP:MATERIAL-MATRIX',
            kind: 'experiment',
            title: 'Experiment: Technologie-Rohstoff-Matrix',
            summary: 'Interaktive Matrix: Zeilen = Rohstoffe (Li, Cu, Nd, Dy, Ir, Pt, Graphit, Sc...), Spalten = Technologien (E-Auto, Windrad, Solarpanel, Elektrolyseur, Rechenzentrum, Wärmepumpe). Klick auf Zelle: wie viel kg pro MW oder pro Stück. Gesamt-Farbe: rot = kritisch, gelb = aufmerksam, grün = unkritisch.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:ROHSTOFFE-1',
            kind: 'quiz',
            title: 'Quiz: Rohstoffe in Technologien',
            summary: 'Welches Metall in welcher Technologie, warum Seltene Erden in Windrädern, was macht Dysprosium in einem Magneten.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:ROHSTOFFE-KNAPPHEIT',
        title: 'Wann wird es knapp?',
        entryQuestion: 'Welche Rohstoffe könnten die Energiewende bremsen — und welche werden gar kein Problem?',
        takeaway: 'Laut Fraunhofer-Studie 2026: Bei 12 von 14 untersuchten Metallen könnte der Bedarf 2045 die heutige Weltproduktion überschreiten. Kritischstes Metall: Iridium (12,5-facher Bedarf). Lithium: 4,7-fach. Aber Kupfer und Titan bleiben unkritisch. Die Lösung: Recycling, Substitution, Effizienzsteigerung.',
        sections: [
          {
            id: 'EXP:WIRKUNGSGRAD',
            kind: 'experiment',
            title: 'Experiment: Fraunhofer-Dashboard 2045',
            summary: 'Dashboard: 12 Metalle als Balken. X-Achse: Bedarf 2045 / Förderung 2023 (Faktor). Iridium: 12.5×. Lithium: 4.7×. Scandium: 2.6×. Dysprosium: 2.2×. Kupfer: 0.64×. Drei Szenarien umschaltbar (Nachhaltig / Mittel / Wachstum). Klick auf Metall: Haupttreiber-Technologie.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:ROHSTOFFE-2',
            kind: 'quiz',
            title: 'Quiz: Kritische Rohstoffe',
            summary: 'Fraunhofer-Zahlen lesen, warum Iridium kritischer als Lithium, was Recycling leisten kann und was nicht.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════
  // WIRTSCHAFT — 2 Lernpfade (ECO-L0, KG-kanonisch)
  // KG-Modul-IDs: ECO-L0-000001, ECO-L0-000002
  // Request: KG-SSF-REQ-20260719-ECO-L0
  // ═══════════════════════════════════════════════════

  {
    id: 'PATH:SSF:ECO-KREDIT-0001',
    title: 'Was ist ein Kredit — und warum gibt jemand heute etwas das erst später zurückkommt',
    subtitle: 'Kreditgeber, Kreditnehmer, Laufzeit und Tilgung: wie geliehenes Geld funktioniert und was es wirklich kostet.',
    status: 'prototype',
    sourceModuleId: 'ECO-L0-000001',
    kxfModuleId: 'LRN:SSF:ECO-L0-000001',
    domainsNeeded: ['KNOW:ECO-FINANCE', 'KNOW:MAT-ARITHMETIC'],
    suppliedBy: {
      knowledgeGraph: ['ECO-L0-000001 canonical module', 'Prerequisite: MAT-L0-000001'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Kredit-Simulator: Betrag, Laufzeit, Zinssatz → Monatsrate und Gesamtkosten live',
        'Tilgungsplan-Visualisierung: wie viel geht jeden Monat an Zinsen vs. Tilgung',
        'Vergleich: Kreditbetrag vs. tatsächliche Rückzahlung'
      ]
    },
    unlocks: ['ECO:CREDIT-BASICS', 'ECO:LOAN-MECHANICS', 'NOXIA:BANK-CREDIT-TAB'],
    units: [
      {
        id: 'UNIT:KREDIT-WAS',
        title: 'Was ist ein Kredit?',
        entryQuestion: 'Warum gibt jemand heute Geld her — obwohl er es erst später zurückbekommt?',
        takeaway: 'Ein Kredit ist eine Kapitalüberlassung auf Zeit: der Kreditgeber verzichtet vorübergehend auf sein Geld und bekommt es später mit Zinsen zurück. Der Kreditnehmer kann heute mehr ausgeben als er hat — zahlt dafür aber mehr zurück als er bekommen hat.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:KREDIT-KOSTEN' },
        sections: [
          {
            id: 'OBS:KREDIT-ALLTAG',
            kind: 'observation',
            title: 'Beobachtung: Das neue Fahrrad',
            summary: 'Ein Freund kauft ein 800-Euro-Fahrrad — obwohl er nur 200 Euro gespart hat. Er zahlt 50 Euro pro Monat, 18 Monate lang. Am Ende hat er 900 Euro gezahlt. Was war das? Kein Geschenk, kein Rabatt — ein Kredit.',
            depthPoints: 4,
          },
          {
            id: 'EXP:GAUSS',
            kind: 'experiment',
            title: 'Experiment: Kredit-Grundstruktur',
            summary: 'Drei Schieberegler: Kreditbetrag (100-10.000 EUR), Laufzeit (1-60 Monate), Zinssatz (0-15%). Ausgabe: Monatsrate, Gesamtrückzahlung, Zinsanteil in Euro und Prozent. Balken zeigt Verhältnis Tilgung zu Zinsen.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:KREDIT-1',
            kind: 'quiz',
            title: 'Quiz: Kreditgrundlagen',
            summary: 'Was ist der Unterschied Kredit vs. Geschenk vs. Einkommen, wer ist Kreditgeber und wer Kreditnehmer, warum zahlt man mehr zurück als man bekommen hat.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:KREDIT-KOSTEN',
        title: 'Was ein Kredit wirklich kostet',
        entryQuestion: 'Warum zahlt man am Ende mehr zurück als man geliehen hat — und wie viel mehr?',
        takeaway: 'Die Differenz zwischen Rückzahlung und Kreditbetrag sind die Zinskosten. Je länger die Laufzeit und je höher der Zinssatz, desto teurer wird der Kredit. Ein langer Kredit mit niedrigem Zinssatz kann teurer sein als ein kurzer mit hohem.',
        sections: [
          {
            id: 'EXP:ARBEITSPUNKT',
            kind: 'experiment',
            title: 'Experiment: Tilgungsplan visualisiert',
            summary: 'Monat-für-Monat-Balken: roter Anteil = Zinsen, grüner Anteil = Tilgung. Am Anfang: viel Zinsen, wenig Tilgung. Am Ende umgekehrt. Laufzeit-Slider zeigt wie sich das Verhältnis verschiebt. Gesamtkosten-Vergleich für verschiedene Szenarien.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:KREDIT-2',
            kind: 'quiz',
            title: 'Quiz: Kreditkosten',
            summary: 'Gesamtkosten berechnen, warum längere Laufzeit mehr Zinsen bedeutet, Unterschied Sollzins vs. Effektivzins.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:ECO-ZINS-0001',
    title: 'Warum wächst ein Betrag schneller wenn auch die Zinsen verzinst werden',
    subtitle: 'Einfacher Zins und Zinseszins: lineares versus exponentielles Wachstum — und warum der Unterschied bei langen Zeiträumen dramatisch wird.',
    status: 'prototype',
    sourceModuleId: 'ECO-L0-000002',
    kxfModuleId: 'LRN:SSF:ECO-L0-000002',
    domainsNeeded: ['KNOW:ECO-FINANCE', 'KNOW:MAT-EXPONENTIAL'],
    suppliedBy: {
      knowledgeGraph: ['ECO-L0-000002 canonical module', 'Prerequisite: ECO-L0-000001'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Zinseszins-Simulator: Startkapital, Zinssatz, Jahre → Endkapital live',
        'Vergleichsgraph: linear (einfacher Zins) vs. exponentiell (Zinseszins)',
        'Verdopplungszeit: Faustregel Regel-70 interaktiv erklärt'
      ]
    },
    unlocks: ['ECO:COMPOUND-INTEREST', 'MATH:EXPONENTIAL-GROWTH', 'NOXIA:INVESTMENT-MECHANICS'],
    units: [
      {
        id: 'UNIT:ZINS-EINFACH',
        title: 'Einfacher Zins',
        entryQuestion: 'Wenn 1000 Euro 5% Zinsen pro Jahr bringen — wie viel hat man nach 10 Jahren?',
        takeaway: 'Einfacher Zins: jedes Jahr dieselbe absolute Summe. 1000 Euro × 5% = 50 Euro pro Jahr. Nach 10 Jahren: 1500 Euro. Das Wachstum ist linear — eine Gerade.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:ZINS-ESZINS' },
        sections: [
          {
            id: 'OBS:SPARBUCH-ALT',
            kind: 'observation',
            title: 'Beobachtung: Das alte Sparbuch',
            summary: 'Großmutter hat 1000 Euro auf ein Sparbuch gelegt, 3% Zinsen pro Jahr, Zinsen werden ausgezahlt. Nach 20 Jahren: 1600 Euro. Klingt gut. Aber war es gut? Das hängt davon ab was mit den ausgezahlten Zinsen passiert ist.',
            depthPoints: 4,
          },
          {
            id: 'EXP:REIHE',
            kind: 'experiment',
            title: 'Experiment: Einfacher Zins',
            summary: 'Startkapital-Slider, Zinssatz-Slider, Jahre-Slider. Balkengrafik: jedes Jahr gleich hoher Zuwachs. Formel: K_n = K_0 × (1 + n × p/100). Ergebnis als Tabelle und Linie.',
            interactive: true,
            depthPoints: 7,
          },
          {
            id: 'QUIZ:ZINS-1',
            kind: 'quiz',
            title: 'Quiz: Einfacher Zins',
            summary: 'Zinsbetrag berechnen, Unterschied Zinssatz vs. Zinsbetrag, warum lineares Wachstum.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:ZINS-ESZINS',
        title: 'Zinseszins — der Unterschied der alles verändert',
        entryQuestion: 'Was passiert wenn die Zinsen nicht ausgezahlt werden — sondern selbst wieder verzinst werden?',
        takeaway: 'Zinseszins: die Zinsen werden dem Kapital hinzugefügt und selbst verzinst. Das Wachstum ist exponentiell — am Anfang kaum sichtbar, später dramatisch. Nach 30 Jahren bei 7% Zins: 1000 Euro werden zu 7612 Euro statt 3100 Euro.',
        sections: [
          {
            id: 'OBS:EINSTEIN-ZITAT',
            kind: 'observation',
            title: 'Beobachtung: Der Unterschied nach 30 Jahren',
            summary: 'Zwei Sparer starten mit 1000 Euro, 5% Zinsen, 30 Jahre. Sparer A: Zinsen werden ausgezahlt (einfacher Zins). Sparer B: Zinsen bleiben angelegt (Zinseszins). Ergebnis: A hat 2500 Euro, B hat 4322 Euro. Fast doppelt so viel — durch denselben Zinssatz.',
            depthPoints: 4,
          },
          {
            id: 'EXP:KARAMELL-TEMP',
            kind: 'experiment',
            title: 'Experiment: Zinseszins-Simulator',
            summary: 'Startkapital, Zinssatz (1-15%), Jahre (1-50). Zwei Kurven: linear (einfacher Zins) und exponentiell (Zinseszins). Bei kurzem Zeitraum kaum Unterschied. Bei 30-50 Jahren: dramatische Schere. Verdopplungszeit live angezeigt (Regel 70: Jahre = 70 / Zinssatz).',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:ZINS-2',
            kind: 'quiz',
            title: 'Quiz: Zinseszins',
            summary: 'Zinseszins-Formel anwenden, Verdopplungszeit berechnen, warum Zeit der wichtigste Faktor ist.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },


  // ═══════════════════════════════════════════════════
  // NOXIA-BETA TIER-1 LERNPFADE
  // Direkt von NOXIA angefordert — schalten Beta-Gates frei
  // SSF-0009 / SSF-0011 / SSF-0012
  // ═══════════════════════════════════════════════════

  {
    id: 'PATH:SSF:AST-SONNENSYSTEM-0001',
    title: 'Warum fliegen Raumschiffe Kurven — und nicht den direkten Weg',
    subtitle: 'Hohmann-Transfer, Gravitationsschlingen und warum Energie im All teurer ist als Zeit.',
    status: 'prototype',
    sourceModuleId: 'AST-L1-000001',
    kxfModuleId: 'LRN:SSF:AST-L1-000001',
    domainsNeeded: ['KNOW:PHY-ORBITAL-MECHANICS', 'KNOW:PHY-GRAVITY', 'KNOW:AST-SOLAR-SYSTEM'],
    suppliedBy: {
      knowledgeGraph: ['Prerequisite links', 'Unlock mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Sonnensystem-Canvas: Planeten auf Umlaufbahnen, Transferbogen animiert',
        'Delta-v-Slider: Energie für Transferbahn, Reisezeit live',
        'Transferfenster-Rechner: wann starten für minimale Energie',
        'Vergleich direkter Weg vs. Hohmann: Energiedifferenz sichtbar',
      ]
    },
    unlocks: ['NAV:ORBITAL', 'UNL:NOX:NAV:ORBITAL', 'UNL:NOX:SHIP:SCOUT', 'AST:HOHMANN-TRANSFER'],
    units: [
      {
        id: 'UNIT:ORBITAL-WARUM-KURVEN',
        title: 'Warum keine geraden Wege im All?',
        entryQuestion: 'Warum fliegen Raumschiffe nicht einfach direkt von Planet zu Planet — sondern große Bögen?',
        takeaway: 'Im Weltall gibt es keinen Widerstand — aber es gibt Gravitation. Ein Raumschiff das "geradeaus" fliegt würde durch Gravitationsfelder abgelenkt. Effizienter ist es, Umlaufbahnen zu nutzen: Man beschleunigt einmal, die Schwerkraft erledigt den Rest. Der Hohmann-Transfer ist die energieminimale Verbindung zwischen zwei kreisförmigen Umlaufbahnen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:ORBITAL-HOHMANN' },
        sections: [
          {
            id: 'OBS:ORBITAL-ERDE-MARS',
            kind: 'observation',
            title: 'Erde zu Mars — 6 Monate, aber warum?',
            summary: 'Eine Reise von der Erde zum Mars dauert im günstigsten Fall 6-9 Monate. Die Entfernung beträgt dann rund 78 Millionen Kilometer. Aber ein Auto das mit 120 km/h fährt würde über 74 Jahre brauchen — und das wäre der direkte Weg. Raumschiffe fahren nicht direkt. Warum?',
            depthPoints: 4,
          },
          {
            id: 'EXP:ORBITAL-DEMO',
            kind: 'experiment',
            title: 'Experiment: Bogen oder fast gerade? Erde → Mars',
            summary: 'Slider Startschub Δv₁ von 2,95 bis 30 km/s. Grafik: Bahn von der Erd- zur Marsbahn, vom Hohmann-Bogen (180°) bis zur gestreckten, fast geraden Bahn. Anzeige: Reisezeit, Bremsbedarf am Mars, Gesamt-Δv. Hohmann: 5,6 km/s in 259 Tagen; 5 km/s Startschub: 129 Tage, aber 14 km/s gesamt.',
            interactive: true,
            interactiveId: 'transferbahn-vergleich',
            depthPoints: 8,
          },
          {
            id: 'QUIZ:ORBITAL-1',
            kind: 'quiz',
            title: 'Quiz: Transferbahnen',
            summary: examQuiz('QUIZ:ORBITAL-1'),
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:ORBITAL-HOHMANN',
        title: 'Der Hohmann-Transfer — elegante Physik',
        entryQuestion: 'Was ist der energieminimale Weg zwischen zwei Umlaufbahnen — und was hat das mit Ellipsen zu tun?',
        takeaway: 'Der Hohmann-Transfer nutzt eine halbelliptische Bahn: Aphelion berührt die Zielbahn, Perihelion die Startbahn. Zwei Triebwerksmanöver genügen. Die benötigte Geschwindigkeitsänderung (Δv) ist minimal. Formel: Δv₁ = √(μ/r₁) · (√(2r₂/(r₁+r₂)) - 1), wobei μ = GM. Für Erde→Mars: Δv₁ ≈ 2.94 km/s.',
        sections: [
          {
            id: 'OBS:ELLIPSE-KEPLER',
            kind: 'observation',
            title: 'Keplers Erkenntnis: Planeten fliegen Ellipsen',
            summary: 'Johannes Kepler erkannte 1609: Planeten bewegen sich nicht in Kreisen, sondern in Ellipsen — die Sonne steht in einem Brennpunkt. Das ist kein Zufall, sondern folgt direkt aus dem Gravitationsgesetz. Eine Transferbahn ist auch eine Ellipse — nur eben eine die zwei verschiedene Planetenbahnen verbindet.',
            depthPoints: 4,
          },
          {
            id: 'EXP:HOHMANN-TRANSFER',
            kind: 'experiment',
            title: 'Experiment: Hohmann-Rechner',
            summary: 'Wähle Start- und Zielplanet (Merkur bis Jupiter). Grafik: halbe Transferellipse, Sonne im Brennpunkt. Ausgabe: Δv₁, Δv₂, Δv gesamt, Reisezeit, Abstand der Startfenster, Vorlaufwinkel des Ziels. Erde → Mars: 2,95 + 2,65 = 5,6 km/s, 259 Tage, Fenster alle 26 Monate. Erde → Jupiter: 14,4 km/s, 997 Tage.',
            interactive: true,
            interactiveId: 'hohmann-rechner',
            depthPoints: 10,
          },
          {
            id: 'QUIZ:ORBITAL-2',
            kind: 'quiz',
            title: 'Quiz: Hohmann-Transfer',
            summary: examQuiz('QUIZ:ORBITAL-2'),
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-SPEKTRALANALYSE-0001',
    title: 'Warum Straßenlaternen gelb leuchten — und Sterne ihre Geheimnisse verraten',
    subtitle: 'Jedes Element hat einen Licht-Fingerabdruck. Entdecke wie man ihn liest — und warum Helium zuerst auf der Sonne entdeckt wurde.',
    status: 'prototype',
    sourceModuleId: 'PHY-L1-000001',
    kxfModuleId: 'LRN:SSF:PHY-L1-000001',
    domainsNeeded: ['KNOW:PHY-SPECTROSCOPY', 'KNOW:PHY-QUANTUM', 'KNOW:AST-STELLAR'],
    suppliedBy: {
      knowledgeGraph: ['PHY-L1-000001 canonical'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'SpectralAnalysisExperiment: 4 Modi — Natriumlampe, Fraunhofer, Helium-Geschichte, NOXIA-Scanner',
        'Helium-Zeitstrahl: 1868 Sonne → 1895 Erde → heute MRT/Supraleiter',
        'NOXIA-Gesteins-Scanner: Granit/Basalt/Erz identifizieren via Spektrallinien',
        'Was-wäre-wenn Quiz: Natrium bei 400nm, Helium nur auf Sonne, NOXIA-Präzision',
      ]
    },
    unlocks: ['SENSOR:SPECTRAL', 'UNL:NOX:SENSOR:SPECTRAL', 'PHY:QUANTUM-LEVELS'],
    units: [
      {
        id: 'UNIT:SPEKTRAL-FINGERABDRUCK',
        title: 'Der Licht-Fingerabdruck',
        entryQuestion: 'Warum leuchten Straßenlaternen gelb — und nicht weiß oder blau?',
        takeaway: 'Jedes Element hat einen einzigartigen Satz von Wellenlängen, bei denen es Licht aussendet oder absorbiert. Natrium sendet immer bei 589 nm — deshalb sind Natriumlampen gelb. Dieser Fingerabdruck ist so eindeutig wie ein Barcode: Kein anderes Element hat exakt dieselben Linien.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:SPEKTRAL-STERNE' },
        sections: [
          {
            id: 'OBS:SPEKTRAL-LAMPE',
            kind: 'observation',
            title: 'Die gelbe Straßenlaterne',
            summary: 'Schau heute Abend eine Straßenlaterne an. Das warme, gelbliche Licht kommt nicht von einem Design-Entscheid — es kommt von Natriumatomen. Wenn man Strom durch Natriumgas schickt, leuchten die Atome bei exakt 589 Nanometern. Das ist physikalisch unvermeidlich. Und diese eine Wellenlänge macht das typische Natriumgelb.',
            depthPoints: 5,
          },
          {
            id: 'EXP:ABSORPTIONSLINIEN',
            kind: 'experiment',
            title: 'Experiment: Vier Blicke auf das Licht',
            summary: 'Vier Modi: (1) Natriumlampe — Temperatur-Slider, Linie bleibt bei 589nm. (2) Fraunhofer — klicke auf Elemente, sieh ihre dunklen Linien im Sonnenlicht. (3) Helium — Zeitstrahl 1868→1895, erste extraterrestrische Elementenentdeckung. (4) NOXIA-Scanner — scanne Gestein, rate das Element per Spektrum.',
            interactive: true,
            depthPoints: 12,
          },
          {
            id: 'QUIZ:SPEKTRAL-WASWÄREWENN',
            kind: 'quiz',
            title: 'Quiz: Was wäre wenn — Spektrallinien',
            summary: '(1) Natrium leuchtete bei 400nm statt 589nm — welche Farbe hätten Straßenlaternen? Violett, weil 400nm im violetten Bereich liegt. (2) Helium gäbe es nur auf der Sonne — kein Helium für MRT, Supraleiter, Raumfahrt. (3) NOXIA misst auf 0.0001nm genau — 10.000x feiner als Regenbogenfarben, kleinste Spurenelemente erkennbar.',
            depthPoints: 15,
          },
        ],
      },
      {
        id: 'UNIT:SPEKTRAL-STERNE',
        title: 'Wie Astronomen Sterne analysieren — ohne je hinzufliegen',
        entryQuestion: 'Wie kann man aus dem Licht eines Sterns ablesen woraus er besteht?',
        takeaway: 'Sternenlicht passiert die Atmosphäre des Sterns. Dabei werden bestimmte Wellenlängen absorbiert — jedes Element hinterlässt seinen Fingerabdruck. Fraunhofer zählte 1814 über 570 dunkle Linien im Sonnenlicht. Heute kennen wir die meisten: Ca (H+K), Fe, Mg, H (Balmer), Na.',
        sections: [
          {
            id: 'OBS:SPEKTRAL-FRAUNHOFER',
            kind: 'observation',
            title: 'Fraunhofers dunkle Striche',
            summary: 'Joseph von Fraunhofer entdeckte 1814 dunkle Linien im Sonnenlicht. Er kartographierte sie mit beispielloser Präzision — ohne zu wissen was sie bedeuten. Heute wissen wir: es sind Absorptionslinien. Die Sonnenatmosphäre schluckt genau die Wellenlängen, die die enthaltenen Elemente absorbieren. Die Linien H und K bei 393/396 nm verraten: in fast jedem Stern steckt Kalzium.',
            depthPoints: 4,
          },
          {
            id: 'EXP:LICHTSPEKTRUM',
            kind: 'experiment',
            title: 'Experiment: Sterntypen im Spektralvergleich',
            summary: 'Wechsle im Experiment zu "Fraunhofer". Klicke verschiedene Elemente an und sieh ihre Positionen im Sonnenspektrum. Heißer Stern: Wasserstoff-Linien dominieren (Balmer: 656, 486, 434 nm). Kühler Stern: Kalzium, Eisen dominant. Sonnenähnlich: Mischung aus Ca, Fe, Mg, Na.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:SPEKTRAL-2',
            kind: 'quiz',
            title: 'Quiz: Sternspektroskopie',
            summary: 'Welche Linien dominieren in heißen Sternen? Wasserstoff (Balmer-Serie). Was verrät Rotverschiebung? Bewegung von der Erde weg. Welches Element wurde 1868 zuerst im Sonnenlicht entdeckt? Helium (587nm).',
            depthPoints: 12,
          },
        ],
      },
    ],
  },


  // ═══════════════════════════════════════════════════════════════
  // NOXIA-BETA-EXTENDED TIER-2: Wasser-Cluster (SSF-0013..0018)
  // + NOXIA-BETA TIER-1: Wirtschaft (SSF-0009, SSF-0010)
  // ═══════════════════════════════════════════════════════════════

  {
    id: 'PATH:SSF:ECO-KREDIT-NOXIA-0001',
    title: 'Was ist ein Kredit — und warum gibt jemand heute etwas das erst später zurückkommt',
    subtitle: 'Zins als Preis für Zeit: Kreditsumme, Laufzeit und Rückzahlung — und wann ein Kredit in NOXIA wirklich lohnt.',
    status: 'prototype',
    sourceModuleId: 'ECO-L0-000001',
    kxfModuleId: 'LRN:SSF:ECO-L0-000001',
    domainsNeeded: ['KNOW:ECO-FINANCE', 'KNOW:MAT-ARITHMETIC'],
    suppliedBy: {
      knowledgeGraph: ['ECO-L0-000001 canonical', 'Prerequisite mapping'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Kredit-Rechner: Kreditsumme x Zinssatz x Laufzeit = Gesamtrückzahlung live',
        'NOXIA-ROI-Check: Mine 1500 Cr Kredit, +200 Cr/Tick, 75 Cr Zinsen/Tick = 125 Cr Gewinn',
        'Tilgungsplan: Zinsen- vs. Tilgungsanteil Monat für Monat',
      ]
    },
    unlocks: ['ECO:CREDIT-BASICS', 'UNL:NOX:bank-credit', 'NOXIA:BANK-CREDIT-TAB'],
    units: [
      {
        id: 'UNIT:KREDIT-GRUNDPRINZIP',
        title: 'Das Grundprinzip des Kredits',
        entryQuestion: 'Warum gibt jemand heute Geld her — obwohl er es erst später zurückbekommt?',
        takeaway: 'Ein Kredit ist ein zeitlicher Tausch: Gläubigers Verzicht auf heutigen Konsum wird durch Zinsen entschädigt. Der Schuldner kann heute mehr ausgeben als er hat — zahlt aber mehr zurück als er bekam. Der Zins ist der Preis für diesen Zeitvorteil.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:KREDIT-NOXIA' },
        sections: [
          {
            id: 'OBS:KREDIT-FAHRRAD',
            kind: 'observation',
            title: 'Das Fahrrad auf Pump',
            summary: 'Ein Freund kauft ein 800-Euro-Fahrrad mit 200 Euro Erspartem. Er zahlt 50 Euro pro Monat — 18 Monate lang. Gesamtzahlung: 900 Euro. Er hat 100 Euro mehr bezahlt als das Fahrrad kostet. Diese 100 Euro sind die Zinskosten — der Preis dafür dass er heute fahren kann.',
            depthPoints: 4,
          },
          {
            id: 'EXP:GAUSS',
            kind: 'experiment',
            title: 'Experiment: Kredit-Rechner',
            summary: 'Drei Schieberegler: Kreditsumme (100-10.000), Zinssatz (1-20%), Laufzeit (1-60 Monate). Ausgabe: Monatsrate, Gesamtrückzahlung, Zinskosten in Euro und Prozent. Tilgungsplan-Balken: rot=Zinsen, grün=Tilgung. Bei kurzer Laufzeit: viel Tilgung, wenig Zinsen.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:KREDIT-1',
            kind: 'quiz',
            title: 'Quiz: Kreditgrundlagen',
            summary: 'Du nimmst 500 Credits Kredit zu 10% Zins. Nach einem Tick schuldest du: A) 500 Cr  B) 550 Cr  C) 510 Cr  D) 600 Cr — Richtig: B) 550 Cr. Zinsen = 500 x 0.10 = 50 Cr.',
            depthPoints: 12,
          },
          {
            id: 'EXP:KREDIT-RECHNER',
            kind: 'experiment',
            title: 'Experiment: Kredit-Rechner',
            summary: 'Drei Modi: Einfacher Zins (K_n = K_0*(1+n*r)), Zinseszins (K_n = K_0*(1+r)^n) mit Vergleich, NOXIA Break-Even Tabelle (Mine-Kosten, Zinssatz/Tick, Ertrag/Tick).',
            interactive: true,
            depthPoints: 10,
          }
        ],
      },
      {
        id: 'UNIT:KREDIT-NOXIA',
        title: 'Wann lohnt ein Kredit in NOXIA?',
        entryQuestion: 'Du kannst eine Mine für 1.500 Credits kaufen — hast aber nur 200. Lohnt der Kredit?',
        takeaway: 'Kredit lohnt wenn: Gewinn aus Investition > Zinszahlung pro Zeiteinheit. Mine: +200 Cr/Tick Einnahmen, Kreditkosten 75 Cr/Tick, Gewinn 125 Cr/Tick. ROI positiv — Kredit lohnt. Aber: Bei zu hoher Verschuldung steigt Tilgungslast überproportional. Immer ROI vs. Zinslast rechnen.',
        sections: [
          {
            id: 'EXP:ARBEITSPUNKT',
            kind: 'experiment',
            title: 'Experiment: ROI-Rechner für NOXIA',
            summary: 'Investitions-Rechner: Baukosten (Kredit), Ertrag pro Tick, Zinssatz, Laufzeit. Ausgabe: Break-Even-Tick, Gesamtgewinn, Empfehlung (lohnt/lohnt nicht). Beispiel voreingestellt: Mine 1500 Cr, 5%/Tick, +200 Cr/Tick = Break-Even Tick 10.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:KREDIT-2',
            kind: 'quiz',
            title: 'Quiz: Kredit und ROI',
            summary: 'Mine kostet 1.500 Cr Kredit bei 5% Zinsen/Tick. Ertrag +200 Cr/Tick. Zinslast: 75 Cr/Tick. Netto-Gewinn pro Tick: A) 275 Cr  B) 125 Cr  C) 200 Cr  D) -75 Cr — Richtig: B) 125 Cr (200 - 75 = 125).',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:ECO-ZINSESZINS-NOXIA-0001',
    title: 'Warum wächst ein Schuldenberg schneller als man denkt',
    subtitle: 'Zinseszins: Wie 10% Zinsen nach 2 Ticks nicht 1.200 sondern 1.210 Credits ergibt — und warum das im Spiel entscheidend ist.',
    status: 'prototype',
    sourceModuleId: 'ECO-L0-000002',
    kxfModuleId: 'LRN:SSF:ECO-L0-000002',
    domainsNeeded: ['KNOW:ECO-FINANCE', 'KNOW:MAT-EXPONENTIAL'],
    suppliedBy: {
      knowledgeGraph: ['ECO-L0-000002 canonical'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Zinseszins-Simulator: Startbetrag x Rate x Ticks, linear vs. exponentiell',
        'Schulden-Wachstum live: 1000 Cr bei 10%/Tick nach 5 Ticks = 1610.51 Cr',
        'Verdopplungszeit: Regel-70 interaktiv (70 / Zinssatz = Ticks bis Verdopplung)',
      ]
    },
    unlocks: ['ECO:COMPOUND-INTEREST', 'UNL:NOX:bank-compound', 'MATH:EXPONENTIAL-GROWTH'],
    units: [
      {
        id: 'UNIT:ZINSESZINS-EFFEKT',
        title: 'Der Unterschied der alles ändert',
        entryQuestion: 'Du schuldest 1.000 Credits bei 10% Zinsen pro Tick. Nach 2 Ticks — 1.200 oder 1.210?',
        takeaway: 'Zinseszins: Im zweiten Tick werden nicht 1.000, sondern 1.100 Cr verzinst (weil Tick 1 schon 100 Cr Zinsen addiert hat). Ergebnis: 1.100 x 1.10 = 1.210 Cr. Die 10 Cr Differenz klingt klein — aber bei 5 Ticks: 1.610 statt 1.500. Bei 10 Ticks: 2.594 statt 2.000. Exponentiales Wachstum ist nicht intuitiv.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:ZINSESZINS-REGEL70' },
        sections: [
          {
            id: 'OBS:ZINSESZINS-UEBERRASCHUNG',
            kind: 'observation',
            title: 'Die überraschende Rechnung',
            summary: '1.000 Credits, 10% Zinsen, 2 Ticks. Intuitiv: 1.000 + 100 + 100 = 1.200 Cr. Aber falsch — im zweiten Tick werden die Zinsen des ersten Ticks mitverzinst: 1.100 x 1.10 = 1.210 Cr. Diese 10 Cr Differenz ist der Zinseszins. Klingt wenig — ist aber der Unterschied zwischen linearem und exponentiellem Wachstum.',
            depthPoints: 4,
          },
          {
            id: 'EXP:KARAMELL-TEMP',
            kind: 'experiment',
            title: 'Experiment: Linear vs. Exponentiell',
            summary: 'Startbetrag-Slider, Zinssatz-Slider (1-20%), Ticks-Slider (1-50). Zwei Kurven: blau = einfacher Zins (linear), rot = Zinseszins (exponentiell). Bei kurzer Laufzeit kaum Unterschied. Bei 20 Ticks, 10%: linear = 3.000, exponentiell = 6.727 Cr — mehr als doppelt. Verdopplungszeit angezeigt.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:ZINS-1',
            kind: 'quiz',
            title: 'Quiz: Zinseszins berechnen',
            summary: 'Du schuldest 1.000 Cr zu 10% Zins/Tick. Nach 2 Ticks schuldest du mit Zinseszins: A) 1.200 Cr  B) 1.210 Cr  C) 1.100 Cr  D) 1.020 Cr — Richtig: B) 1.210 Cr. Formel: 1000 x (1.10)^2 = 1.210.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:ZINSESZINS-REGEL70',
        title: 'Die Regel-70 — Verdopplungszeit im Kopf',
        entryQuestion: 'Wie lange dauert es bis eine Schuld sich verdoppelt — und wie rechnet man das schnell?',
        takeaway: 'Verdopplungszeit (Ticks) ≈ 70 / Zinssatz (%). Bei 10% Zinsen: 70/10 = 7 Ticks. Bei 5%: 14 Ticks. Diese Faustregel gilt für Zinseszins und ist überraschend genau (exakte Formel: ln(2)/ln(1+r)). In NOXIA: Zinssatz vor Kreditaufnahme prüfen — bei 14%/Tick verdoppelt sich die Schuld in 5 Ticks.',
        sections: [
          {
            id: 'EXP:REIHE',
            kind: 'experiment',
            title: 'Experiment: Verdopplungszeit',
            summary: 'Zinssatz-Slider. Anzeige: Verdopplungszeit nach Regel-70 und exakter Formel ln(2)/ln(1+r). Vergleich bei verschiedenen Sätzen: 5%=14 Ticks, 10%=7 Ticks, 20%=3.8 Ticks. NOXIA-Warnung: ab 15% Zinsen verdoppelt sich Schuld in weniger als 5 Ticks — Insolvenzrisiko hoch.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:ZINS-2',
            kind: 'quiz',
            title: 'Quiz: Verdopplungszeit',
            summary: 'Bei 7% Zinsen/Tick: Wann verdoppelt sich die Schuld ungefähr? A) Nach 3 Ticks  B) Nach 7 Ticks  C) Nach 10 Ticks  D) Nach 14 Ticks — Richtig: C) Nach 10 Ticks (70/7 = 10).',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-WASSER-DIPOL-0001',
    title: 'Warum ist Wasser eigentlich so seltsam',
    subtitle: 'Vom Kochtopf zum Dipolmolekül: Warum Wasser bei 100°C siedet statt bei -80°C — und was das mit einem Winkel von 104,5° zu tun hat.',
    status: 'prototype',
    sourceModuleId: 'PHY-L1-000003',
    kxfModuleId: 'LRN:SSF:PHY-L1-000003',
    domainsNeeded: ['KNOW:CHE-MOLECULAR', 'KNOW:PHY-ELECTROSTATICS', 'KNOW:CHE-HYDROGEN-BOND'],
    suppliedBy: {
      knowledgeGraph: ['PHY-L1-000003 canonical'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'WaterMoleculeExperiment: Winkel-Slider 85-120°, Dipolpfeil live, H-Brücken-Netzwerk',
        'Pop-up Begriffe: Dipol (Wippe-Analogie), Wasserstoffbrücke (Klebe-Kraft), VSEPR, Elektronegativität',
        'Was-wäre-wenn Quiz: Welt ohne Dipol → Ozeane gefroren, Blut würde kochen',
        'Kapitel-Vorschau statt Sperren: Kapitel 2 sofort sichtbar',
      ]
    },
    unlocks: ['CHEM:WATER-MOLECULE', 'UNL:NOX:CHEM:WATER-MOLECULE', 'CHEM:HYDROGEN-BOND', 'CHEM:DIPOLE'],
    units: [
      {
        id: 'UNIT:WASSER-100GRAD',
        title: 'Die 100-Grad-Frage',
        entryQuestion: 'Warum kocht Wasser erst bei 100°C — obwohl es so ein leichtes Molekül ist?',
        takeaway: 'Wasser bricht alle Regeln: Methan (CH₄) siedet bei -161°C, Ammoniak (NH₃) bei -33°C. Nach Molekülgröße müsste Wasser bei etwa -80°C sieden. Stattdessen: +100°C. Der Grund liegt in zwei unsichtbaren Kräften — dem Dipol und den Wasserstoffbrückenbindungen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:WASSER-HBRUECKEN' },
        sections: [
          {
            id: 'OBS:WASSER-KOCHTOPF',
            kind: 'observation',
            title: 'Zwei Töpfe — eine Überraschung',
            summary: 'Füll zwei Töpfe: einen mit Wasser, einen mit Alkohol (Ethanol siedet bei 78°C). Stell beide auf den Herd. Der Alkohol kocht zuerst — obwohl Ethanol-Moleküle fast dreimal schwerer sind als Wasser. Wie kann das sein? Das Geheimnis steckt im Inneren des Wassermoleküls.',
            depthPoints: 4,
          },
          {
            id: 'EXP:POLAR-SORTIERER',
            kind: 'experiment',
            title: 'Experiment: Den Winkel des Wassermoleküls verstehen',
            summary: 'Ziehe den Winkel-Slider von 85° bis 120°. Bei 85°: H-Atome zu nah — sie stoßen sich ab (instabil). Bei 120°: stabiler, aber Dipol wird schwächer. Bei 104,5°: der goldene Mittelwinkel. Wechsle auf Wasserstoffbrücken-Ansicht: drei Moleküle ziehen sich gegenseitig an.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'EXP:COULOMB-QUIZ',
            kind: 'experiment',
            title: 'Quiz: Was bedeutet 1 Coulomb wirklich?',
            summary: 'Drei Fragen mit Alltagsvergleichen statt Exponenten: Wie viele Moleküle für 1 Coulomb? Wie viele für einen Blitz? Wie viele für dein Handy? Keine Zahl mit mehr als 6 Nullen ohne Vergleich.',
            interactive: true,
            depthPoints: 15,
          },
          {
            id: 'EXP:WASSER-MOLEKUEL',
            kind: 'experiment',
            title: 'Experiment: Dipol-Simulator',
            summary: 'Vier Modi: Wippe (Elektronegativität), Dipol (Ladungsverteilung), Dichte-Anomalie, H-Brücken-Netzwerk. Reale Werte: Dipolmoment 1.85 Debye, Winkel 104.5 Grad, VSEPR-Erklärung.',
            interactive: true,
            depthPoints: 10,
          },
          {
            id: 'QUIZ:WASSER-DIPOL-1',            kind: 'quiz',
            title: 'Quiz: Verstanden?',
            summary: 'Quiz: Warum kocht Wasser bei 100°C statt -80°C? Was wäre wenn Wasser kein Dipol wäre?',
            depthPoints: 12,
          }],
      },
      {
        id: 'UNIT:WASSER-HBRUECKEN',
        title: 'Das unsichtbare Netzwerk',
        entryQuestion: 'Warum braucht Wasser so viel Energie zum Verdampfen — und was hält die Moleküle zusammen?',
        takeaway: 'Jedes Wassermolekül bildet bis zu 4 Wasserstoffbrücken mit seinen Nachbarn (Energie: 23 kJ/mol pro Brücke). Dieses Netzwerk muss beim Kochen aufgebrochen werden — das kostet extra Energie. Deshalb der hohe Siedepunkt. Beim Gefrieren wird das Netzwerk starr und bildet ein geordnetes Gitter — dabei dehnt Wasser sich aus, Eis schwimmt.',
        sections: [
          {
            id: 'OBS:WASSER-STRAHL',
            kind: 'observation',
            title: 'Der verbogene Wasserstrahl',
            summary: 'Halte einen aufgeladenen Plastikkamm an einen dünnen Wasserstrahl vom Wasserhahn — der Strahl biegt sich ab. Kein anderes häufiges Haushaltsmittel reagiert so deutlich. Wasser ist ein elektrischer Dipol: die negative Seite (Sauerstoff) wird vom positiven Kamm angezogen.',
            depthPoints: 4,
          },
          {
            id: 'EXP:HYDRATATION',
            kind: 'experiment',
            title: 'Experiment: Wasserstoffbrücken-Netzwerk',
            summary: 'Wechsle im Experiment auf "Wasserstoffbrücken": Drei Wassermoleküle mit pulsierenden goldenen Verbindungslinien. Jede Linie: 23 kJ/mol. Zum Vergleich: eine kovalente O-H Bindung hat 460 kJ/mol — 20-mal stärker. Aber es gibt Milliarden Brücken gleichzeitig. Das macht Wasser zäh.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:WASSER-2',
            kind: 'quiz',
            title: 'Quiz: Wasserstoffbrücken',
            summary: 'Wie viele Wasserstoffbrücken bildet ein Wassermolekül maximal? Warum kühlt Schweiß die Haut? Warum braucht ein nasses Hemd Energie zum Trocknen?',
            depthPoints: 12,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-WASSER-PHASEN-0001',
    title: 'Warum hat Wasser genau drei Formen — und was passiert auf dem Mars',
    subtitle: 'Phasendiagramm: Wie Druck und Temperatur bestimmen ob Wasser fest, flüssig oder gasförmig ist – und warum es auf dem Mars kaum flüssiges Wasser gibt.',
    status: 'prototype',
    sourceModuleId: 'PHY-L1-000004',
    kxfModuleId: 'LRN:SSF:PHY-L1-000004',
    domainsNeeded: ['KNOW:PHY-THERMODYNAMICS', 'KNOW:PHY-PHASE-TRANSITIONS', 'KNOW:AST-PLANETARY'],
    suppliedBy: {
      knowledgeGraph: ['PHY-L1-000004 canonical'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Phasendiagramm-Canvas: Druck/Temperatur-Achsen, drei Phasen, Tripelpunkt, kritischer Punkt',
        'Mars-Marker: 6 mbar Atmosphärendruck, unter Tripelpunkt → Sublimation',
        'Interaktiver Cursor: Punkt im Diagramm verschieben, Phase live angezeigt',
      ]
    },
    unlocks: ['PHY:PHASE-DIAGRAM', 'UNL:NOX:PHY:PHASE-DIAGRAM', 'PHY:TRIPLE-POINT'],
    units: [
      {
        id: 'UNIT:PHASEN-GRUNDLAGEN',
        title: 'Die drei Aggregatzustände und ihre Grenzen',
        entryQuestion: 'Warum schmilzt Eis bei genau 0°C — und ändert sich das unter höherem Druck?',
        takeaway: 'Die Phasengrenzen von Wasser hängen von Druck UND Temperatur ab. Unter erhöhtem Druck schmilzt Eis bei niedrigerer Temperatur (negative Steigung der Fest/Flüssig-Grenze — Besonderheit von Wasser!). Der Tripelpunkt bei 0.006 bar / 0.01°C ist der einzige Punkt wo alle drei Phasen gleichzeitig stabil sind.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:PHASEN-MARS' },
        sections: [
          {
            id: 'OBS:PHASEN-KOCHEN-BERG',
            kind: 'observation',
            title: 'Warum kocht Wasser im Gebirge früher?',
            summary: 'Auf dem Everest (8849m, Luftdruck ~310 mbar) kocht Wasser bereits bei 69°C statt 100°C. Auf der Internationalen Raumstation (Fast-Vakuum) würde Wasser bei Zimmertemperatur sofort sieden. Druck beeinflusst den Siedepunkt direkt — Phasenübergänge sind keine festen Temperaturen sondern Kurven.',
            depthPoints: 4,
          },
          {
            id: 'EXP:SCHNELLKOCHTOPF',
            kind: 'experiment',
            title: 'Experiment: Phasendiagramm erkunden',
            summary: 'Interaktives Phasendiagramm: X-Achse Temperatur (-50 bis 400°C), Y-Achse Druck (0.001 bis 200 bar, logarithmisch). Klick/Ziehen zeigt Phase am Cursor. Fixpunkte eingeblendet: Tripelpunkt (0.006 bar, 0.01°C), krit. Punkt (220.6 bar, 374°C). Mars-Marker bei 0.006 bar — genau am Tripelpunkt.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:PHASEN-1',
            kind: 'quiz',
            title: 'Quiz: Phasendiagramm',
            summary: 'Warum verdampft Wasser auf dem Mars direkt vom Eis ohne flüssig zu werden? A) Weil der Mars zu kalt ist  B) Weil der Atmosphärendruck unter dem Tripelpunkt liegt  C) Weil Marswasser anders ist  D) Weil es kein Wasser gibt — Richtig: B (0.006 bar Tripelpunkt, Mars ~0.006 bar).',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:PHASEN-MARS',
        title: 'Warum es auf dem Mars kaum flüssiges Wasser gibt',
        entryQuestion: 'Der Mars hat Eis an den Polen — warum schmilzt es nicht einfach wenn es wärmer wird?',
        takeaway: 'Der Atmosphärendruck auf dem Mars beträgt im Mittel 6.36 mbar, je nach Jahreszeit 4 bis 9 mbar – fast genau der Tripelpunkt des Wassers (6.11 mbar). Erwärmt sich Marseis, sublimiert es meist direkt zu Wasserdampf. Flüssiges Wasser ist nur in einem schmalen Fenster möglich und dort nicht stabil: Es verdunstet oder gefriert schnell. In tiefen Becken wie Hellas ist der Druck höher und das Fenster etwas breiter.',
        sections: [
          {
            id: 'OBS:MARS-EIS',
            kind: 'observation',
            title: 'Das Eis am Marspol',
            summary: 'Mars-Sonde Phoenix landete 2008 nahe dem Nordpol und fotografierte Wassereis. Als die Sonde begraben wurde, sublimierte das Eis um sie herum — es wurde nicht nass, es verschwand direkt als Dampf. Das ist kein Fehler der Sonde — das ist Physik des Phasendiagramms.',
            depthPoints: 4,
          },
          {
            id: 'EXP:DRUCK-BLASEN',
            kind: 'experiment',
            title: 'Experiment: Mars vs. Erde im Phasendiagramm',
            summary: 'Phasendiagramm mit zwei Markern: Erde (1 bar, 20°C — flüssig) und Mars (0.006 bar, 0°C — Grenzpunkt). Erwärmungs-Animation: Erde-Marker wandert rechts (flüssig bleibend), Mars-Marker wandert rechts und springt direkt von fest zu gasförmig (Sublimation). Titan-Marker als Bonus: -180°C, 1.5 bar — flüssiges Methan statt Wasser.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:PHASEN-2',
            kind: 'quiz',
            title: 'Quiz: Mars und Phasenübergänge',
            summary: 'Welcher Druck ist der Tripelpunkt des Wassers? A) 1 bar  B) 0.006 bar  C) 0.1 bar  D) 10 bar — Richtig: B) 0.006 bar (6.11 mbar). Darunter: kein flüssiges Wasser möglich. Der Mars liegt im Mittel mit 6.36 mbar nur knapp darüber.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-WASSER-EIS-0001',
    title: 'Warum platzen Wasserleitungen im Winter von innen',
    subtitle: 'Dichteanomalie des Wassers: Warum Eis leichter ist als flüssiges Wasser — und was das für Leben auf der Erde bedeutet.',
    status: 'prototype',
    sourceModuleId: 'PHY-L1-000005',
    kxfModuleId: 'LRN:SSF:PHY-L1-000005',
    domainsNeeded: ['KNOW:PHY-DENSITY', 'KNOW:CHE-CRYSTAL-STRUCTURE', 'KNOW:PHY-THERMODYNAMICS'],
    suppliedBy: {
      knowledgeGraph: ['PHY-L1-000005 canonical'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Dichte-Temperatur-Kurve: Maximum bei 4°C sichtbar (999.97 kg/m³)',
        'Kristallgitter-Animation: Hexagonales Eis vs. flüssiges Wasser, Volumenvergleich',
        'Leitungsrohr-Simulation: Wasser gefriert, Volumen +9%, Rohr platzt',
      ]
    },
    unlocks: ['PHY:DENSITY-ANOMALY', 'UNL:NOX:PHY:DENSITY-ANOMALY', 'PHY:ICE-STRUCTURE'],
    units: [
      {
        id: 'UNIT:EIS-DICHTE',
        title: 'Die Anomalie die Leben ermöglicht',
        entryQuestion: 'Fast alle Stoffe werden beim Erstarren dichter — Wasser wird leichter. Warum?',
        takeaway: 'Beim Gefrieren ordnen sich Wassermoleküle in ein hexagonales Kristallgitter — die Wasserstoffbrücken zwingen sie auf einen festen Abstand. Dieses Gitter hat größere Abstände zwischen den Molekülen als flüssiges Wasser: Dichte Eis = 917 kg/m³, Wasser bei 0°C = 999.8 kg/m³. Eis ist 8.3% weniger dicht — deshalb schwimmt es.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:EIS-LEBEN' },
        sections: [
          {
            id: 'OBS:EIS-SCHWIMMT',
            kind: 'observation',
            title: 'Eis schwimmt — eine Besonderheit',
            summary: 'Wirf einen Eiswürfel ins Glas: er schwimmt. Das klingt selbstverständlich, ist aber physikalisch außergewöhnlich. Kupfer sinkt in geschmolzenem Kupfer. Eisen sinkt in flüssigem Eisen. Nur sehr wenige Stoffe haben diese Anomalie — Wasser ist der wichtigste.',
            depthPoints: 4,
          },
          {
            id: 'EXP:KAPILLAR',
            kind: 'experiment',
            title: 'Experiment: Dichte-Temperatur-Kurve',
            summary: 'Dichte-Temperatur-Diagramm von -10°C bis +30°C. Maximum bei 4°C (999.97 kg/m³), dann fallend. Eis bei 0°C: 917 kg/m³. Volumenexpansion beim Gefrieren: +9%. Leitungsrohr-Simulation: Rohr gefüllt mit Wasser, Temperatur sinkt unter 0°C → Eis dehnt sich aus → Rohr platzt bei ca. 25 MPa Druck.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:EIS-1',
            kind: 'quiz',
            title: 'Quiz: Dichteanomalie',
            summary: 'Warum schwimmt Eis auf Wasser? A) Weil Eis weiß ist  B) Weil flüssiges Wasser bei 4°C dichter ist als Eis  C) Weil Eis Gas enthält  D) Weil Wasser Wärme abgibt — Richtig: B. Wasser max. Dichte 999.97 kg/m³ bei 4°C, Eis nur 917 kg/m³.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:EIS-LEBEN',
        title: 'Warum diese Anomalie Leben auf der Erde ermöglicht',
        entryQuestion: 'Was wäre anders wenn Eis schwerer wäre als flüssiges Wasser — und was hätte das für Folgen?',
        takeaway: 'Wenn Eis sinkend wäre: Seen würden von unten gefrieren. Das Eis könnte nicht isolieren — der See würde komplett durchgefrieren. Fische und Wasserpflanzen hätten keine Chance zu überleben. Stattdessen: Eis schwimmt oben, bildet eine Isolierschicht, darunter bleibt flüssiges Wasser bei 4°C. Die Dichteanomalie des Wassers ist eine Voraussetzung für Leben wie wir es kennen.',
        sections: [
          {
            id: 'EXP:ROHR-GEFRIEREN',
            kind: 'experiment',
            title: 'Experiment: See im Winter',
            summary: 'See-Simulation (10m tief). Aussentemperatur-Slider: -20°C bis +20°C. Animation zeigt Temperaturschichtung im See: oben 0°C (Eis), darunter 4°C (Maximum-Dichte-Schicht). Vergleichssimulation: "Was wäre wenn Eis sinkend wäre?" — See gefriert von unten, komplett fest nach wenigen Tagen.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:EIS-2',
            kind: 'quiz',
            title: 'Quiz: Dichteanomalie und Leben',
            summary: 'Welche Temperatur hat Wasser an seinem Dichtemaximum? A) 0°C  B) 4°C  C) 10°C  D) -4°C — Richtig: B) 4°C. Darum sinkt 4°C-Wasser auf den Seegrund — und Eis schwimmt oben.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-WASSER-OBERFL-0001',
    title: 'Warum kann eine Büroklammer auf Wasser schwimmen',
    subtitle: 'Oberflächenspannung und Kapillarität: Wie Wassermoleküle an der Oberfläche ein elastisches Netz bilden — und warum Pflanzen Wasser nach oben saugen.',
    status: 'prototype',
    sourceModuleId: 'PHY-L1-000006',
    kxfModuleId: 'LRN:SSF:PHY-L1-000006',
    domainsNeeded: ['KNOW:PHY-SURFACE-TENSION', 'KNOW:PHY-CAPILLARITY', 'KNOW:CHE-HYDROGEN-BOND'],
    suppliedBy: {
      knowledgeGraph: ['PHY-L1-000006 canonical'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Oberflächenspannung-Visualisierung: Moleküle an Grenzfläche vs. Inneres',
        'Kapillar-Rechner: Rohrradius → Steigehöhe (h = 2γcosθ/ρgr)',
        'Wasserläufer-Animation: Kraft vs. Beine-Fläche',
      ]
    },
    unlocks: ['PHY:SURFACE-TENSION', 'UNL:NOX:PHY:SURFACE-TENSION', 'PHY:CAPILLARY-ACTION'],
    units: [
      {
        id: 'UNIT:OBERFL-NETZ',
        title: 'Das elastische Netz an der Wasseroberfläche',
        entryQuestion: 'Wie kann eine Büroklammer aus Stahl auf Wasser schwimmen — wenn Stahl doch viel dichter als Wasser ist?',
        takeaway: 'Moleküle im Inneren einer Flüssigkeit werden von allen Seiten gleichmäßig angezogen. Moleküle an der Oberfläche werden nur nach unten und zur Seite gezogen — nicht nach oben. Das erzeugt eine Nettokraft nach innen: die Oberflächenspannung. Wasser: γ = 72.8 mN/m bei 20°C — einer der höchsten Werte aller Flüssigkeiten (dank Wasserstoffbrücken).',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:KAPILLAR' },
        sections: [
          {
            id: 'OBS:WASSERLAEFER',
            kind: 'observation',
            title: 'Der Wasserläufer und die Büroklammer',
            summary: 'Wasserläufer laufen auf Wasser — ihre Beine verformen die Oberfläche wie eine Haut. Eine Büroklammer flach auf Wasser gelegt schwimmt. Beides funktioniert wegen Oberflächenspannung. Gibt man einen Tropfen Spülmittel ins Wasser, sinkt die Büroklammer sofort — Spülmittel reduziert die Oberflächenspannung von 72 auf ~30 mN/m.',
            depthPoints: 4,
          },
          {
            id: 'EXP:OBERFLSPANNUNG',
            kind: 'experiment',
            title: 'Experiment: Oberflächenspannung messen',
            summary: 'Molekül-Canvas: Inneres (grün, gleichmäßig angezogen) vs. Oberfläche (rot, Nettokraft nach unten). Spülmittel-Slider: Oberflächenspannung von 72 mN/m auf 25 mN/m reduzieren. Büroklammer-Simulation: bei γ > 50 mN/m schwimmt sie, darunter sinkt sie. Temperatur-Slider: heißeres Wasser = niedrigere Oberflächenspannung.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:OBERFL-1',
            kind: 'quiz',
            title: 'Quiz: Oberflächenspannung',
            summary: 'Warum steigt Wasser in einem dünnen Röhrchen nach oben? A) Wegen Vakuum im Rohr  B) Weil Adhäsion zur Rohrwand stärker ist als Schwerkraft auf die Wassersäule  C) Wegen Kapillarmagnetismus  D) Wegen Luftdruck — Richtig: B. Adhäsion (Wasser-Glas) > Gewicht der Wassersäule.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:KAPILLAR',
        title: 'Kapillarität — Wasser klettert aufwärts',
        entryQuestion: 'Wie schafft eine Eiche es Wasser 30 Meter nach oben zu transportieren — ohne Pumpe?',
        takeaway: 'Kapillarsteighöhe: h = 2γ·cos(θ) / (ρ·g·r). Für Wasser in Glas (θ≈0°, γ=72.8 mN/m): in 0.1mm Rohr steigt Wasser 15 cm, in 0.01mm Rohr 1.5 m. Bäume nutzen Kapillarkräfte in Xylem-Röhren (~0.02mm) kombiniert mit Verdunstungszug (Transpiration) um Wasser bis 100m hochzupumpen.',
        sections: [
          {
            id: 'EXP:KAPILLAR',
            kind: 'experiment',
            title: 'Experiment: Kapillarsteigehöhe',
            summary: 'Kapillarrohr-Slider: Radius 0.001 bis 1 mm. Steigehöhe live nach Formel h = 2γcosθ/ρgr. Bei r=0.1mm: h=15cm. Bei r=0.01mm: h=1.5m. Bei r=0.001mm: h=15m. Baum-Vergleich: Xylem 0.02mm → 7.5m Kapillarsteigehöhe + Transpirationsscheisenkraft bis 100m.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:OBERFL-2',
            kind: 'quiz',
            title: 'Quiz: Kapillarität',
            summary: 'In welchem Rohr steigt Wasser am höchsten? A) Weites Rohr (5mm)  B) Mittleres Rohr (1mm)  C) Enges Rohr (0.1mm)  D) Sehr enges Rohr (0.01mm) — Richtig: D. h ist proportional zu 1/r — engeres Rohr = größere Steigehöhe.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-WASSER-SUBLIM-0001',
    title: 'Warum trocknet Wäsche auch im Winter draußen',
    subtitle: 'Sublimation und Verdunstung: Wie Wasser als Festkörper direkt gasförmig werden kann — und was das auf Titan bedeutet.',
    status: 'prototype',
    sourceModuleId: 'PHY-L1-000007',
    kxfModuleId: 'LRN:SSF:PHY-L1-000007',
    domainsNeeded: ['KNOW:PHY-PHASE-TRANSITIONS', 'KNOW:PHY-VAPOR-PRESSURE', 'KNOW:AST-PLANETARY'],
    suppliedBy: {
      knowledgeGraph: ['PHY-L1-000007 canonical'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Dampfdruck-Kurve: Temperatur vs. Dampfdruck für Eis und Wasser',
        'Sublimations-Animation: Eis-Moleküle entkommen direkt in Gasphase',
        'Titan-Kontext: Methan sublimiert/kondensiert bei -180°C statt Wasser',
      ]
    },
    unlocks: ['PHY:SUBLIMATION', 'UNL:NOX:PHY:SUBLIMATION', 'PHY:VAPOR-PRESSURE'],
    units: [
      {
        id: 'UNIT:SUBLIM-PRINZIP',
        title: 'Eis trocknet ohne zu schmelzen',
        entryQuestion: 'Gefrorene Wäsche draußen im Winter wird trocken — obwohl Eis nie flüssig wird. Wie geht das?',
        takeaway: 'Sublimation: Feste Moleküle können direkt in die Gasphase übergehen wenn ihr Dampfdruck den Partialdruck in der Umgebungsluft übersteigt. Eis bei -10°C hat einen Dampfdruck von 2.6 mbar. Trockene Winterluft hat oft weniger als 2.6 mbar Wasserdampf. Also: Eismoleküle entkommen direkt als Dampf — keine Schmelze nötig.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:SUBLIM-TITAN' },
        sections: [
          {
            id: 'OBS:SUBLIM-WAESCHE',
            kind: 'observation',
            title: 'Gefrorene Wäsche wird trocken',
            summary: 'Häng im Winter nasse Wäsche raus wenn es unter 0°C ist. Sie gefriert. Aber nach ein paar Stunden ist sie trocken — obwohl sie nie aufgetaut ist. Das ist Sublimation: Eis geht direkt in Wasserdampf über. Gefriertrocknung von Lebensmitteln nutzt genau dasselbe Prinzip im Vakuum.',
            depthPoints: 4,
          },
          {
            id: 'EXP:DAMPFDRUCK-TEMP',
            kind: 'experiment',
            title: 'Experiment: Dampfdruck von Eis und Wasser',
            summary: 'Dampfdruck-Diagramm: -30°C bis +30°C. Eis-Kurve (blau) und Wasser-Kurve (grün). Luftfeuchtigkeit-Slider: relative Feuchte der Umgebung. Wenn Eisdampfdruck > Umgebungsdampfdruck → Sublimation. Typischer Wintertag: -10°C, 50% Feuchte = 1.3 mbar, Eis-Dampfdruck = 2.6 mbar → Sublimation.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:SUBLIM-1',
            kind: 'quiz',
            title: 'Quiz: Sublimation',
            summary: 'Auf dem Mars verdampft Wassereis ohne flüssig zu werden weil: A) Mars zu kalt  B) Niedriger Luftdruck verhindert flüssige Phase  C) Marswasser anders  D) Kein Wasser auf Mars — Richtig: B. Mars 6 mbar < Tripelpunkt 6.11 mbar.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:SUBLIM-TITAN',
        title: 'Sublimation auf Titan — aber mit Methan',
        entryQuestion: 'Auf Titan ist es -180°C. Dort sublimiert und kondensiert Methan statt Wasser — wie funktioniert das?',
        takeaway: 'Methan (CH4) auf Titan verhält sich wie Wasser auf der Erde: es sublimiert aus dem Eis, kondensiert als Regen, bildet Seen. Siedepunkt Methan: -161°C. Auf Titan (-180°C) ist Methan am Boden flüssig, verdampft, steigt auf, kondensiert als Methanregen. Wasser ist auf Titan felsartig gefroren — zu kalt für Phasenübergänge.',
        sections: [
          {
            id: 'EXP:VERDUNSTUNG',
            kind: 'experiment',
            title: 'Experiment: Wasser vs. Methan Phasenübergänge',
            summary: 'Zwei Systeme nebeneinander: Erde (H2O, 1 bar) und Titan (CH4, 1.5 bar). Temperatur-Slider: Siedepunkte H2O=100°C, CH4=-161°C. Dampfdruck-Kurven beider Substanzen. Titan-Animation: Methan-Seen, Methanregen, Methanwolken — alles wie Wasser auf Erde, nur bei -180°C.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:SUBLIM-2',
            kind: 'quiz',
            title: 'Quiz: Sublimation und Titan',
            summary: 'Was sublimiert auf Titan bei -180°C? A) Wasser  B) Methan  C) Stickstoff  D) CO2 — Richtig: B) Methan. Wasser ist bei -180°C fest wie Fels. Methan hat Siedepunkt -161°C und bildet flüssige Seen auf Titan.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-WASSER-WAERME-0001',
    title: 'Warum braucht Wasser so lange zum Kochen',
    subtitle: 'Spezifische Wärmekapazität und latente Wärme: Warum Wasser so viel Energie speichert — und Ozeane das Klima der Erde regulieren.',
    status: 'prototype',
    sourceModuleId: 'PHY-L1-000008',
    kxfModuleId: 'LRN:SSF:PHY-L1-000008',
    domainsNeeded: ['KNOW:PHY-HEAT-CAPACITY', 'KNOW:PHY-LATENT-HEAT', 'KNOW:ENV-CLIMATE'],
    suppliedBy: {
      knowledgeGraph: ['PHY-L1-000008 canonical'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Erwärmungskurve: 1 kg Wasser von -20 bis +120°C, Plateaus bei 0°C und 100°C sichtbar',
        'Vergleich Wärmekapazität: Wasser 4182 J/kgK vs. Eisen 450 J/kgK vs. Luft 1005 J/kgK',
        'Klimamodell: Ozean als Wärmepuffer, Tagestemperaturschwankung Küste vs. Inland',
      ]
    },
    unlocks: ['PHY:HEAT-CAPACITY', 'UNL:NOX:PHY:HEAT-CAPACITY', 'PHY:LATENT-HEAT', 'ENV:OCEAN-CLIMATE'],
    units: [
      {
        id: 'UNIT:WAERME-KAPAZITAET',
        title: 'Wasser als Energiespeicher',
        entryQuestion: 'Warum dauert es so lange bis ein Topf Wasser kocht — aber eine Eisenpfanne wird sofort heiß?',
        takeaway: 'Spezifische Wärmekapazität c gibt an wieviel Energie nötig ist um 1 kg um 1 K zu erwärmen. Wasser: c = 4182 J/(kg·K) — einer der höchsten Werte aller bekannten Stoffe. Eisen: c = 450 J/(kg·K). Um 1 kg Wasser von 20 auf 100°C zu erwärmen braucht man 335 kJ — fast zehnmal mehr als für die gleiche Menge Eisen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:LATENTE-WAERME' },
        sections: [
          {
            id: 'OBS:WAERME-TOPF',
            kind: 'observation',
            title: 'Die Eisenpfanne und der Wasserkocher',
            summary: 'Eine leere Eisenpfanne auf dem Herd wird in Sekunden kochend heiß. Ein Topf mit 1L Wasser braucht Minuten bis er kocht. Beide bekommen dieselbe Energie vom Herd. Aber Wasser speichert Energie viel effizienter als Eisen. Genau deshalb nutzen Heizkraftwerke Wasser als Wärmeträger.',
            depthPoints: 4,
          },
          {
            id: 'EXP:WAERMETRANSPORT',
            kind: 'experiment',
            title: 'Experiment: Spezifische Wärmekapazität',
            summary: 'Materialvergleich: Wasser (4182), Eis (2090), Aluminium (897), Eisen (450), Kupfer (385) J/(kg·K). Heizleistungs-Slider (W). Zeit bis 10°C Erwärmung für 1 kg je Material. Formel: Q = m·c·ΔT → t = Q/P. Bei 1000W: Wasser 41.8s/K, Eisen 4.5s/K — Wasser fast 10x träger.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:WAERME-1',
            kind: 'quiz',
            title: 'Quiz: Wärmekapazität',
            summary: 'Warum benötigt Wasser beim Kochen plötzlich sehr viel Energie ohne wärmer zu werden? A) Weil der Topf Energie aufnimmt  B) Weil die Energie für den Phasenwechsel verbraucht wird  C) Weil Wasser ineffizient ist  D) Weil der Herd nachlasst — Richtig: B. Latente Verdampfungswärme: 2260 kJ/kg — riesig.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:LATENTE-WAERME',
        title: 'Latente Wärme — Energie ohne Temperaturanstieg',
        entryQuestion: 'Was passiert mit der Energie die man in kochendes Wasser pumpt — wenn die Temperatur nicht mehr steigt?',
        takeaway: 'Latente Verdampfungswärme des Wassers: L = 2260 kJ/kg. Das ist die Energie die nötig ist um 1 kg Wasser bei 100°C von flüssig zu gasförmig umzuwandeln — ohne Temperaturerhöhung. Beim Kondensieren wird dieselbe Energie wieder frei. Das erklärt: Wasserdampf verbrühst effizienter als kochendes Wasser (trägt mehr Energie), und Ozeane regulieren Klimaextrema.',
        sections: [
          {
            id: 'EXP:ABSORPTIONSLINIEN',
            kind: 'experiment',
            title: 'Experiment: Erwärmungskurve mit Plateaus',
            summary: 'Erwärmungskurve 1 kg Wasser von -20°C bis +120°C bei konstanter Heizleistung (1000W). Zeitachse zeigt: Schmelze bei 0°C (Plateau, 334 kJ/kg latente Schmelzwärme), lineare Erwärmung 0-100°C (335 kJ gesamt), Verdampfung bei 100°C (langes Plateau, 2260 kJ/kg). Verhältnis: Verdampfen braucht 6.8x mehr Energie als Erwärmen.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:WAERME-2',
            kind: 'quiz',
            title: 'Quiz: Latente Wärme',
            summary: 'Wieviel Energie braucht man um 1 kg Wasser bei 100°C zu verdampfen? A) 334 kJ  B) 419 kJ  C) 2260 kJ  D) 4182 kJ — Richtig: C) 2260 kJ. Schmelzwärme (0°C): 334 kJ/kg. Verdampfungswärme (100°C): 2260 kJ/kg.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },
  {
    id: 'PATH:SSF:ENG-COLONY-FOUND-0001',
    title: 'Wie gründet man eine Kolonie — und warum scheitern die meisten in den ersten 90 Tagen',
    subtitle: 'Standortwahl, Lebenserhaltung, Ressourcenplanung: Was eine Siedlung auf dem Mars vom ersten Tag an braucht.',
    status: 'prototype',
    sourceModuleId: 'COLONY-L1-000001',
    kxfModuleId: 'LRN:SSF:COLONY-L1-000001',
    domainsNeeded: ['KNOW:ENG-LIFE-SUPPORT', 'KNOW:PHY-THERMODYNAMICS', 'KNOW:ENV-RESOURCES'],
    suppliedBy: {
      knowledgeGraph: ['COLONY-L1-000001 canonical'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Standort-Simulator: Ressourcen, Strahlung, Sonnenlicht abwägen',
        'Lebenserhaltungs-Rechner: O2, H2O, Kalorien, ISRU-Rate',
        'Was-wäre-wenn: kein Wassereis, Recycling unter 90%, Sonnensturm Tag 1',
      ]
    },
    unlocks: ['UNL:NOX:COLONY:FOUND', 'UNL:NOX:SHIP:PIONEER', 'ENG:COLONY-PLANNING'],
    units: [
      {
        id: 'UNIT:COLONY-STANDORT',
        title: 'Den richtigen Ort finden',
        entryQuestion: 'Warum überlebt eine Kolonie auf dem Mars nur wenn sie am richtigen Ort gegründet wird?',
        takeaway: 'Drei Faktoren entscheiden: Wasser (Eis im Untergrund), Energie (Sonnenlicht oder Geothermie), Schutz (Lavahöhlen, Kraterwände gegen Strahlung). Der Kompromiss zwischen allen dreien bestimmt den Standort.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:COLONY-LEBEN' },
        sections: [
          {
            id: 'OBS:COLONY-MARS-KARTE',
            kind: 'observation',
            title: 'Drei Orte, drei Schicksale',
            summary: 'Nordpol: Wasser vorhanden, aber 6 Monate Dunkelheit. Äquatortiefland: maximale Sonne, aber kein Wassereis, mehr Strahlung. Lavahöhlenteingang Elysium Planitia: natürlicher Schutz, Wasser in 200m Tiefe, konstantes Licht. Kein perfekter Ort — nur Kompromisse.',
            depthPoints: 5,
          },
          {
            id: 'EXP:COLONY-STANDORT',
            kind: 'experiment',
            title: 'Experiment: Standort-Optimierer',
            summary: 'Drei Schieberegler: Wasservorkommen, Sonnenstunden/Sol, Strahlungsabschirmung. Score: Überlebenschance Jahr 1. Reale Kandidaten voreingestellt: Jezero-Krater, Hellas Planitia, Tharsis-Vulkanhang.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:COLONY-WASWÄREWENN',
            kind: 'quiz',
            title: 'Quiz: Was wäre wenn — Kolonisierung',
            summary: 'Wasserrecycling bricht auf 80% ein: Verlust 4L/Person/Tag, Kolonie stirbt in 3 Wochen. Sonnensturm Tag 1: alle in Shelter. Nahrung nur bis Tag 60: 90 kg Trockennahrung/Person mitbringen. Sabatier-Reaktor aus: kein CH4-Treibstoff aus Mars-CO2.',
            depthPoints: 15,
          },
        ],
      },
      {
        id: 'UNIT:COLONY-LEBEN',
        title: 'Die ersten 90 Tage',
        entryQuestion: 'Was braucht eine Kolonie in den ersten 3 Monaten damit niemand stirbt?',
        takeaway: 'Kritische Phase: O2 (Elektrolyse + 14-Tage-Backup), H2O (Recycling >95%), Energie (Solar + Batterie 3 Nächte), Nahrung (1500 kcal/Tag aus Vorräten, Hydroponik ab Tag 30). ISRU verkürzt Abhängigkeit von Resupply-Missionen dramatisch.',
        sections: [
          {
            id: 'OBS:COLONY-ISRU',
            kind: 'observation',
            title: 'ISRU: Die Kolonie baut sich selbst',
            summary: 'ISRU = In-Situ Resource Utilization. Mars-Atmosphäre (95% CO2) + Wasser ergibt via Sabatier-Reaktion Methan (CH4) als Treibstoff. Marsboden ergibt via Schmelze + 3D-Druck Baumaterial. Jedes kg das lokal produziert wird spart rund 10.000 Dollar Transportkosten.',
            depthPoints: 5,
          },
          {
            id: 'EXP:COLONY-LEBENSERHALT',
            kind: 'experiment',
            title: 'Experiment: Lebenserhaltungs-Rechner',
            summary: 'Eingabe: Personenzahl (1-20), H2O-Recycling-Rate (%), O2-Produktionsrate. Ausgabe: O2-Vorrat in Tagen, Wasserdefizit, Energiebedarf kW. Kritische Schwellen rot. Sabatier-Reaktor-Slider zeigt CH4-Eigenproduktion.',
            interactive: true,
            depthPoints: 9,
          },
        ],
      },
    ],
  },
  {
    id: 'PATH:SSF:ENG-STATION-FOUND-0001',
    title: 'Wie bleibt eine Raumstation in der Umlaufbahn — und wie dockt man an',
    subtitle: 'LEO, MEO, GEO: Warum Stationen auf verschiedenen Höhen existieren, wie Andocken physikalisch funktioniert und warum H2O-Recycling überlebensnotwendig ist.',
    status: 'prototype',
    sourceModuleId: 'STATION-L1-000001',
    kxfModuleId: 'LRN:SSF:STATION-L1-000001',
    domainsNeeded: ['KNOW:AST-ORBITAL', 'KNOW:ENG-LIFE-SUPPORT', 'KNOW:PHY-MECHANICS'],
    suppliedBy: {
      knowledgeGraph: ['STATION-L1-000001 canonical'],
      kueperCom: [], overtimeArchive: [],
      ssf: [
        'Orbit-Höhen-Vergleich: LEO/MEO/GEO mit Umlaufzeit, Strahlung, Kosten',
        'Andock-Simulator: Geschwindigkeit, Winkel, Lateralversatz',
        'Wasserrecycling-Kreislauf: ISS 93% Effizienz, Verlustkaskade',
        'Energie-Rechner: Solarfläche vs. Energiebedarf ohne Atmosphäre',
      ]
    },
    unlocks: ['UNL:NOX:STATION:FOUND', 'UNL:NOX:SHIP:PIONEER', 'UNL:NOX:NAV:ORBITAL', 'ENG:STATION-DESIGN'],
    units: [
      {
        id: 'UNIT:STATION-ORBIT',
        title: 'Wo im All — und warum genau dort',
        entryQuestion: 'Warum kreist die ISS in 400 km Höhe und nicht in 40 km oder 4000 km?',
        takeaway: 'LEO (160-2000 km): günstig, aber Reibungsverlust braucht Reboost. MEO (2000-35786 km): GPS-Satelliten, starke Van-Allen-Strahlung. GEO (35786 km): geostationär, perfekt für Kommunikation, 3-5x teurer. ISS bei 408 km: Kompromiss aus Erreichbarkeit, Strahlung und Wartbarkeit.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:STATION-ANDOCKEN' },
        sections: [
          {
            id: 'OBS:STATION-ISS-BAHN',
            kind: 'observation',
            title: 'Die ISS als Leuchtstern',
            summary: 'Die ISS ist mit blossem Auge sichtbar — heller als die meisten Sterne. Von Horizont zu Horizont in 6 Minuten. Bei 408 km: 92 Minuten Umlaufzeit, 16 Sonnenaufgänge pro Tag. 16x täglich zwischen -120 Celsius (Schatten) und +120 Celsius (Sonne).',
            depthPoints: 5,
          },
          {
            id: 'EXP:STATION-ORBIT',
            kind: 'experiment',
            title: 'Experiment: Orbit-Höhen-Vergleich',
            summary: 'Höhen-Slider 160 bis 36000 km. Anzeigen: Umlaufzeit (min), Strahlungsintensität (mSv/Tag), Startkosten-Index, Kommunikationslatenz (ms). ISS, GPS und GEO-Sat als Marker eingeblendet.',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:STATION-ORBITS',
            kind: 'quiz',
            title: 'Quiz: Orbits und Höhen',
            summary: 'Warum kann man von GEO nicht einfach zurück? Enormes Delta-v nötig. Warum GPS in MEO statt GEO? 4 Satelliten genügen für globale Abdeckung. Was ist exakt Geostationär? 35786 km, eine Umdrehung pro Erdtag.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:STATION-ANDOCKEN',
        title: 'Andocken — Physik auf 0.05 m/s genau',
        entryQuestion: 'Warum ist Andocken an eine Raumstation so schwierig — und wie macht man es auf 5 cm/s Annäherungsgeschwindigkeit?',
        takeaway: 'Andocken = exakte Bahnmanöver: gleiche Umlaufbahn + minimale Relativgeschwindigkeit + perfekte Ausrichtung. Zu schnell = Kollision. Zu langsam = Abdriften. ISS-Wasserrecycling 93%: ohne das wäre die Station in Tagen leer. O2 aus Wasserelektrolyse: effizienter als Tankvorrat.',
        sections: [
          {
            id: 'OBS:STATION-SOJUS',
            kind: 'observation',
            title: 'Sojus: 2 Tage oder 6 Stunden',
            summary: 'Frühe Sojus brauchten 2 Tage zur ISS (34 Orbits). Heute: 6 Stunden (4 Orbits). Unterschied: präziseres Timing beim Start. Startfenster: 45 Sekunden. Danach: 2-Tage-Anflug als Backup.',
            depthPoints: 5,
          },
          {
            id: 'EXP:STATION-ANDOCK',
            kind: 'experiment',
            title: 'Experiment: Andock-Simulator',
            summary: 'Schieberegler: Annäherungsgeschwindigkeit (0-1 m/s), Winkelabweichung (0-10 Grad), Lateralversatz (0-50 cm). ISS-Zielwerte: <0.05 m/s, <2 Grad, <10 cm. Physik: bei 0.5 m/s und 10t Kapsel = 1.25 kJ Aufprallenergie (E = ½·m·v²).',
            interactive: true,
            depthPoints: 9,
          },
          {
            id: 'QUIZ:STATION-ANDOCKEN',
            kind: 'quiz',
            title: 'Quiz: Andocken und Lebenserhaltung',
            summary: 'Warum nicht zu langsam anfliegen? Abdriften durch Relativbewegung. ISS recycelt 93% Wasser für 6 Personen: nur 1.05L Frischwasser-Zufuhr/Tag nötig. Warum O2 aus Wasser statt Tanks? Gewichtseffizienz: Wasser liefert O2 plus H2.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:PHY-WASSER-VAKUUM-0001',
    title: 'Warum kann man auf dem Mars kein Wasser kochen — und was passiert stattdessen?',
    subtitle: 'Tripelpunkt, Sublimation, ISRU: Unterhalb 611 Pa gibt es keine flüssige Phase. Mars-Atmosphäre: im Mittel 636 Pa, jahreszeitlich 400 bis 870 Pa – knapp am Tripelpunkt. Wassereis sublimiert meist direkt zu Dampf.',
    status: 'prototype',
    sourceModuleId: 'PHY-WASSER-VAKUUM-0001',
    kxfModuleId: 'LRN:SSF:PHY-WASSER-VAKUUM-0001',
    domainsNeeded: ['KNOW:PHY-THERMODYNAMICS', 'KNOW:AST-MARS', 'KNOW:ENG-ISRU'],
    suppliedBy: {
      knowledgeGraph: ['PHY-WASSER-VAKUUM-0001 canonical'],
      kueperCom: [], overtimeArchive: ['OTA-TEC-0034 §3'],
      ssf: ['Phasendiagramm-Experiment: Druck-Schieberegler live', 'Wasserextraktor-Sim: Sublimationsrate bei Mars-Bodendruck (400 bis 870 Pa)']
    },
    unlocks: ['UNL:NOX:ISRU:WATER-EXTRACTION', 'ISRU:WATER-EXTRACTION', 'PHY:VACUUM-PHASE-DIAGRAM'],
    units: [
      {
        id: 'UNIT:VAKUUM-TRIPELPUNKT',
        title: 'Der Tripelpunkt — wo alle drei Phasen zusammenkommen',
        entryQuestion: 'Warum gibt es auf dem Mars kaum flüssiges Wasser – obwohl die Temperatur manchmal über 0 Grad steigt?',
        takeaway: 'Flüssiges Wasser braucht mindestens 611.7 Pa Druck. Mars: im Mittel 636 Pa, je nach Jahreszeit 400 bis 870 Pa – also oft knapp darunter, oft knapp darüber. Selbst wo Wasser flüssig sein darf, ist es nicht stabil und verdunstet oder gefriert schnell. Deshalb sublimiert freiliegendes Eis meist direkt zu Dampf. Phoenix-Lander 2008 hat das live beobachtet: weiße Klumpen verschwanden ohne zu schmelzen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:VAKUUM-ISRU' },
        sections: [
          {
            id: 'OBS:VAKUUM-PHOENIX',
            kind: 'observation',
            title: 'Phoenix 2008: Eis das verschwindet',
            summary: 'NASA Phoenix Lander beobachtete weiße Klumpen unter seinem Landegestell. Innerhalb von Tagen verschwanden sie — kein Tropfen, keine Pfütze. Direktes Sublimieren. Der Marsdruck liegt im Mittel nur knapp über dem Tripelpunkt von 611.7 Pa und im Jahreslauf oft darunter – an dieser Grenze kann flüssiges Wasser nicht dauerhaft bestehen.',
            depthPoints: 5,
          },
          {
            id: 'EXP:VAKUUM-PHASENDIAGRAMM',
            kind: 'experiment',
            title: 'Experiment: Phasendiagramm Wasser',
            summary: 'Druck-Schieberegler (1 Pa bis 200000 Pa) und Temperatur-Schieberegler (-100 bis +150 Celsius). Phasendiagramm zeigt live: fest/flüssig/gasförmig. Tripelpunkt-Marker bei 611.7 Pa. Mars-Bereich 400 bis 870 Pa (Mittel 636 Pa) – direkt am Tripelpunkt, flüssig höchstens in einem schmalen Streifen knapp über 0 Grad. Erde-Meeresniveau bei 101325 Pa.',
            interactive: true,
            depthPoints: 10,
          },
          {
            id: 'QUIZ:VAKUUM-TRIPELPUNKT',
            kind: 'quiz',
            title: 'Quiz: Was wäre wenn — Vakuum und Druck',
            summary: 'Mars-Druck steigt auf 1500 Pa: flüssiges Wasser möglich? Ja, knapp über Tripelpunkt. Raumanzug leckt auf Mond (fast Vakuum): was passiert mit Körperflüssigkeiten? Sieden bei Körpertemperatur unter 6.3 kPa Armstrong-Grenze. Warum muss der Wasserextraktor eine Kondensationsfalle haben? Dampf bei Mars-Bodendruck würde sonst entweichen.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:VAKUUM-ISRU',
        title: 'Sublimation als Werkzeug — der Wasserextraktor',
        entryQuestion: 'Wenn Eis auf dem Mars direkt sublimiert — wie gewinnt man daraus Flüssigwasser?',
        takeaway: 'Wasserextraktor: Regolith erwärmen (Sublimation auslösen) → Dampf absaugen → Kältefalle bei -80 Celsius (Rekondensation zu Frost) → aufschmelzen. Niederdruck ist Vorteil: Sublimation beginnt bei niedrigerer Temperatur als Verdampfung nötig wäre.',
        sections: [
          {
            id: 'EXP:VAKUUM-EXTRAKTOR',
            kind: 'experiment',
            title: 'Experiment: Wasserextraktor-Simulation',
            summary: 'Vier Phasen: Regolith-Erwärmung, Sublimationsrate (g/h), Kältefallen-Temperatur, Rekondensationsrate. Energiebilanz: kW Eingang vs. L/Tag Ausgang. Eisgehalt-Schieberegler (2-40 Gew.-%) zeigt Energiebedarf pro Liter.',
            interactive: true,
            depthPoints: 10,
          },
          {
            id: 'QUIZ:VAKUUM-ISRU',
            kind: 'quiz',
            title: 'Quiz: Wasserextraktion auf dem Mars',
            summary: 'Warum funktioniert atmosphärische Wassergewinnung auf dem Mars nicht? Kaum Wasserdampf in der Atmosphäre. Perchlorat im Regolith: warum gefährlich? Toxisch, muss vor Einspeisung gefiltert werden. Eisgehalt 2% vs. 20%: wie viel mehr Energie? Ca. 10x mehr bei 2%.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },
  {
    id: 'PATH:SSF:AST-MARS-REGOLITH-0001',
    title: 'Was steckt im Marsboden — und warum macht das die Kolonisierung schwierig?',
    subtitle: 'Perchlorat, Wassereis, abrasiver Staub: Marsregolith ist kein Dreck. Was darin steckt bestimmt wo eine Kolonie überleben kann.',
    status: 'prototype',
    sourceModuleId: 'AST-MARS-REGOLITH-0001',
    kxfModuleId: 'LRN:SSF:AST-MARS-REGOLITH-0001',
    domainsNeeded: ['KNOW:AST-MARS', 'KNOW:ENV-TOXICOLOGY', 'KNOW:ENG-ISRU'],
    suppliedBy: {
      knowledgeGraph: ['AST-MARS-REGOLITH-0001 canonical'],
      kueperCom: [], overtimeArchive: ['OTA-TEC-0034 §3 §6 §8 §14'],
      ssf: ['Regolith-Zusammensetzungs-Explorer', 'Perchlorat-Grenzwertrechner', 'Eis-Kartierung MRO-Daten', 'Standort-Eignungsrechner']
    },
    unlocks: ['UNL:NOX:SENSOR:SUBSURFACE', 'UNL:NOX:ISRU:REGOLITH-ANALYSIS', 'SENSOR:SUBSURFACE'],
    units: [
      {
        id: 'UNIT:REGOLITH-ZUSAMMENSETZUNG',
        title: 'Was ist Marsregolith — und warum ist er kein Dreck',
        entryQuestion: 'Warum können Astronauten den Marsboden nicht einfach als Erde benutzen — weder als Baustoff noch für Landwirtschaft?',
        takeaway: 'Marsregolith enthält Perchlorate (0.5-1 Gew.-%, hochtoxisch), keinen organischen Kohlenstoff, extrem feine abrasive Partikel und regional Wassereis. Vor jeder Nutzung muss Perchlorat entfernt werden (Filtration oder thermische Zersetzung bei >600 Celsius).',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:REGOLITH-EISGEHALT' },
        sections: [
          {
            id: 'OBS:REGOLITH-ROT',
            kind: 'observation',
            title: 'Warum ist der Mars rot — und was steckt darunter?',
            summary: 'Eisenoxid (Fe2O3, Hämatit) macht den Mars rot — Rost. Aber das ist nur die Oberfläche. Darunter: Silikate, Sulfate, Perchlorate, regional Wassereis. Curiosity-Rover hat Perchlorat in fast allen Bodenproben gefunden. Das macht Marsregolith zu einem Rohstoff der zuerst gereinigt werden muss bevor er nutzbar ist.',
            depthPoints: 5,
          },
          {
            id: 'EXP:REGOLITH-EXPLORER',
            kind: 'experiment',
            title: 'Experiment: Marsregolith-Analyse',
            summary: 'Kreisdiagramm Marsregolith: SiO2 ~45%, Fe2O3 ~18%, Al2O3 ~10%, SO3 ~9%, Perchlorate ~0.5-1%, Rest. Klick auf Perchlorat: WHO-Grenzwert 0.7 mg/L vs. Mars-Gehalt. Klick auf Wassereis: regionale Verteilungskarte. Vergleich Marsboden vs. Erdboden für Landwirtschaft.',
            interactive: true,
            depthPoints: 10,
          },
          {
            id: 'QUIZ:REGOLITH-1',
            kind: 'quiz',
            title: 'Quiz: Marsregolith',
            summary: 'Warum ist Perchlorat auf dem Mars so ein Problem? Vorkommt fast überall, schadigt Schilddrüse. Marsregolith direkt für Hydroponik? Nein, Perchlorat tötet Pflanzen. Mars-Staub vs. Mondstaub: was ist gefährlicher? Mars-Staub enthält lösliches Perchlorat, beides scharfkantig.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:REGOLITH-EISGEHALT',
        title: 'Wo steckt das Wasser — und wie findet man es von der Umlaufbahn',
        entryQuestion: 'Wie weiß eine Kolonie vor der Landung wo im Marsboden Wassereis steckt — ohne einen einzigen Bohrer?',
        takeaway: 'Neutronenspektrometer-Satelliten (MRO CRISM) messen Wasserstoff-Signatur orbital. Mehr Wasserstoff = mehr Wassereis. Diese Karten existieren für den ganzen Mars. Entscheidend: Eisgehalt > 5 Gew.-% und Overburden < 2 m für wirtschaftliche Extraktion.',
        sections: [
          {
            id: 'EXP:REGOLITH-STANDORT',
            kind: 'experiment',
            title: 'Experiment: Standort-Eignungsrechner',
            summary: 'Drei Schieberegler: Eisgehalt (2-40 Gew.-%), Overburden-Dicke (0-5 m), Perchlorat-Konzentration (0.1-2 Gew.-%). Ausgabe: Wasserertrag L/Tag, Energie kWh/L, Aufbereitungsaufwand, Eignungsscore. Reale Hotspots: Utopia Planitia (hoher Eisgehalt [R]), Arabia Terra (mittlerer Eisgehalt [H]).',
            interactive: true,
            depthPoints: 10,
          },
          {
            id: 'QUIZ:REGOLITH-2',
            kind: 'quiz',
            title: 'Quiz: Eis-Kartierung und Standortwahl',
            summary: 'Utopia Planitia: hoher Eisgehalt aber hohe Breite. Nachteil? Langer Winter, wenig Sonnenenergie. Arabia Terra: geringerer Eisgehalt, äquatorial. Vorteil? Mehr Sonnenstunden, aber mehr Energie pro Liter. Warum Overburden < 2 m kritisch? Tiefer graben = exponentiell mehr Energie und Maschinenverschleiß.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },
  {
    id: 'PATH:SSF:PHY-MONDSTAUB-VERSCHLEISS-0001',
    title: 'Warum hat Mondstaub Apollo-Astronauten fast den Einsatz gekostet?',
    subtitle: 'Scharfkantig, elektrostatisch aufgeladen, überall: Mondstaub ist das heimtückischste Ingenieursproblem der Raumfahrt.',
    status: 'prototype',
    sourceModuleId: 'PHY-MONDSTAUB-VERSCHLEISS-0001',
    kxfModuleId: 'LRN:SSF:PHY-MONDSTAUB-VERSCHLEISS-0001',
    domainsNeeded: ['KNOW:PHY-SURFACE', 'KNOW:AST-MOON', 'KNOW:ENG-MATERIALS'],
    suppliedBy: {
      knowledgeGraph: ['PHY-MONDSTAUB-VERSCHLEISS-0001 canonical'],
      kueperCom: [], overtimeArchive: ['OTA-TEC-0035 §3 §13'],
      ssf: ['Mondstaub-Mikroskop: Vergleich irdischer Staub vs. Mondstaub', 'Verschleiß-Simulator: Abrasionsrate vs. Partikelgröße', 'Elektrostatik-Demo: Aufladung im Vakuum']
    },
    unlocks: ['UNL:NOX:TOOL:DUST-MITIGATION', 'TOOL:DUST-MITIGATION'],
    units: [
      {
        id: 'UNIT:MONDSTAUB-EIGENSCHAFTEN',
        title: 'Mondstaub — das unscheinbarste Problem der Raumfahrt',
        entryQuestion: 'Warum war Mondstaub eine größere Herausforderung als Strahlung oder Vakuum bei den Apollo-Missionen?',
        takeaway: 'Mondstaub ist scharfkantig weil kein Wasser oder Wind die Kanten abrundet. Elektrostatisch aufgeladen weil Sonnenwind ihn auflädt. Klebt an allem — Raumanzüge, Gelenke, Solarzellen. Apollo-Astronauten konnten nach Mondausflug Raumanzüge kaum öffnen. Das ist das Hauptproblem für alle Mondoberflächenoperationen.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:MONDSTAUB-TECHNIK' },
        sections: [
          {
            id: 'OBS:MONDSTAUB-APOLLO',
            kind: 'observation',
            title: 'Apollo 17: der Staubproblem-Bericht',
            summary: 'Gene Cernan und Harrison Schmitt berichteten nach jedem Mondausflug: Dichtungen schwerer zu bedienen, Instrumente beeinträchtigt, Staubpartikel in der Kabine trotz bester Reinigung. Der LRV-Rover zeigte Abrieb an Reifen und Radlagerungen. Mondstaub ist nicht nur lästig — er ist abrasiv auf molekularer Ebene.',
            depthPoints: 5,
          },
          {
            id: 'EXP:MONDSTAUB-VERGLEICH',
            kind: 'experiment',
            title: 'Experiment: Mondstaub unter dem Mikroskop',
            summary: 'Vergleich: irdischer Strand-Sand (rund, glatt) vs. Mondregolith (scharfkantig, glasartig). Abrasionsrate-Slider: Partikelgröße (1-1000 Mikrometer) vs. Verschleißrate an Dichtungen. Elektrostatik-Demo: Partikel im Vakuum ohne Feuchtigkeits-Dämpfung laden sich auf und kleben.',
            interactive: true,
            depthPoints: 10,
          },
          {
            id: 'QUIZ:MONDSTAUB-1',
            kind: 'quiz',
            title: 'Quiz: Mondstaub-Eigenschaften',
            summary: 'Warum ist Mondstaub scharfkantiger als Sandstaub? Kein Wasser-Transport der Kanten abrundet. Warum klebt Mondstaub an Raumanzügen? Elektrostatische Aufladung durch Sonnenwind. Warum ist Mondstaub schlimmer als Mars-Staub für Mechanik? Mond: kein Wind räumte ihn weg, Mars: leichter Wind hilft leicht. Beide problematisch.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:MONDSTAUB-TECHNIK',
        title: 'Wie schützt man Technik vor Mondstaub?',
        entryQuestion: 'Welche Lösungen gibt es gegen das Mondstaub-Problem — und warum sind alle nur teilweise wirksam?',
        takeaway: 'Mesh-Wheel-Räder (Drahtgeflecht) statt Luftreifen reduzieren Druckverlust-Risiko aber nicht Abrasion. Elektrische Felder können Staub abschießen (noch experimentell). Regelmäßige Reinigung und Dichtungstausch unvermeidlich. Kein perfektes Verfahren bekannt.',
        sections: [
          {
            id: 'EXP:MONDSTAUB-LOESUNGEN',
            kind: 'experiment',
            title: 'Experiment: Dust-Mitigation-Vergleich',
            summary: 'Vier Strategien vergleichen: mechanische Bürsten, elektrische Felder (aktiv), passive Beschichtungen (Lotus-Effekt-analog), regelmäßiger Wechsel verschleißgefährdeter Teile. Effektivität-Balken und Energiebedarf-Anzeige. Kein Verfahren erzielt 100%.',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:MONDSTAUB-2',
            kind: 'quiz',
            title: 'Quiz: Staubschutz-Technik',
            summary: 'Mesh-Wheel-Reifen: kein Luftverlust bei Puncture — aber was ist der Nachteil? Trotzdem Abrasion, geringere Federung. Warum degradieren Solarzellen auf dem Mond? Staubbelag reduziert Transmission. Elektrostatische Reinigung: warum noch nicht Standardtechnik? Hoher Energieaufwand, noch in Erprobung.',
            depthPoints: 12,
          },
        ],
      },
    ],
  },
  {
    id: 'PATH:SSF:ENG-LIFESUPPORT-MOBIL-0001',
    title: 'Wie atmet man in einem Fahrzeug das 400 km vom nächsten Habitat entfernt ist?',
    subtitle: 'O2-Budget, CO2-Entfernung, Druckkabine: Life-Support im Kleinformat ist das kritischste System eines bemannten Rovers.',
    status: 'prototype',
    sourceModuleId: 'ENG-LIFESUPPORT-MOBIL-0001',
    kxfModuleId: 'LRN:SSF:ENG-LIFESUPPORT-MOBIL-0001',
    domainsNeeded: ['KNOW:ENG-LIFE-SUPPORT', 'KNOW:PHY-THERMODYNAMICS', 'KNOW:ENG-SAFETY'],
    suppliedBy: {
      knowledgeGraph: ['ENG-LIFESUPPORT-MOBIL-0001 canonical'],
      kueperCom: [], overtimeArchive: ['OTA-TEC-0035 §3 §5 §14'],
      ssf: ['Life-Support-Budget-Rechner', 'Druckkabinen-Simulator', 'Notfallreserve-Rechner']
    },
    unlocks: ['UNL:NOX:ENG:PRESSURE-CABIN', 'UNL:NOX:TOOL:LIFE-SUPPORT-MOBILE', 'ENG:PRESSURE-CABIN'],
    units: [
      {
        id: 'UNIT:LIFESUPPORT-BUDGET',
        title: 'Das Life-Support-Budget — jede Stunde zählt',
        entryQuestion: 'Wie viel O2 braucht eine Zweipersonen-Crew für einen 8-Stunden-Ausflug — und was passiert wenn der Rover liegen bleibt?',
        takeaway: 'O2-Bedarf: 0.84 kg/Person/Tag (NASA-Baseline). CO2 muss laufend entfernt werden — LiOH-Kartuschen (Apollo) oder CDRA-Systeme (ISS). Notfallreserve: Rückweg + 20% Sicherheitsmarge. Armstrong-Grenze bei 6.3 kPa: ab hier siedet Blut.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:LIFESUPPORT-NOTFALL' },
        sections: [
          {
            id: 'OBS:LIFESUPPORT-APOLLO13',
            kind: 'observation',
            title: 'Apollo 13: CO2-Krise',
            summary: 'Apollo 13, 1970: Explosion beschädigte die Sauerstofftanks. Die Crew flieh ins Mondlandemodul — aber dessen LiOH-CO2-Filter waren bald erschöpft. NASA und Crew mussten mit Klebeband, Plastiktüten und Socken einen Adapter bauen um die quadratischen Filter des Kommandokapsel-Systems in die runden Schränke des Mondlandemoduls zu passen. Jede Minute zählt bei CO2-Vergiftung.',
            depthPoints: 5,
          },
          {
            id: 'EXP:LIFESUPPORT-BUDGET',
            kind: 'experiment',
            title: 'Experiment: Life-Support-Rechner',
            summary: 'Eingabe: Crew-Größe (1-4), Missionsdauer (h), Kabinen-Druck (kPa), Fahrstrecke (km). Ausgabe: O2-Bedarf (kg), CO2-Produktion (kg/h), LiOH-Kartuschen-Anzahl, Notfallreserve (h). Warnung bei zu knappem Budget. Armstrong-Grenze als rote Linie.',
            interactive: true,
            depthPoints: 10,
          },
          {
            id: 'QUIZ:LIFESUPPORT-1',
            kind: 'quiz',
            title: 'Quiz: Life-Support-Budget',
            summary: 'Warum ist CO2-Entfernung wichtiger als O2-Nachlieferung? CO2 vergiftet schneller als O2-Mangel sichtbar wird. Armstrong-Grenze 6.3 kPa: was bedeutet das? Wasser im Blut siedet bei Körpertemperatur. Notfallreserve 20%: warum nicht 10%? Systemausfälle passieren an schlechten Tagen — Murphy-Gesetz.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:LIFESUPPORT-NOTFALL',
        title: 'Was tun wenn Life-Support versagt?',
        entryQuestion: 'Was ist der Plan wenn die CO2-Filterung im Rover ausfällt — 200 km von der Basis entfernt?',
        takeaway: 'Priorität 1: CO2-Level messen. Priorität 2: Rückkehr-Kurs setzen (auch beschädigter Rover kann meist fahren). Priorität 3: Notfallbake aktivieren. Redundanz-Design: zwei unabhängige Life-Support-Kreise, EVA-Raumanzüge als Backup. Zeit bis CO2-Vergiftung: ca. 2-4 Stunden bei vollständigem Filterausfall.',
        sections: [
          {
            id: 'EXP:LIFESUPPORT-NOTFALL',
            kind: 'experiment',
            title: 'Experiment: Notfall-Entscheidungsbaum',
            summary: 'Interaktives Szenario: Filter fällt aus. Entscheide: Sofort umkehren vs. Weiterfahren zum nächsten Waypoint? CO2-Level-Anzeige steigt. Energiereserve-Anzeige. Zeit-bis-Grenzwert-Countdown. Verschiedene Szenarien: 50 km, 150 km, 300 km von Basis.',
            interactive: true,
            depthPoints: 10,
          },
          {
            id: 'QUIZ:LIFESUPPORT-2',
            kind: 'quiz',
            title: 'Quiz: Notfallprotokolle',
            summary: 'CO2-Vergiftung: erste Symptome? Kopfschmerzen, Schwindel — werden oft falsch als O2-Mangel interpretiert. Warum sind EVA-Raumanzüge als Backup wichtig? Jeder Anzug hat eigenen Life-Support für mehrere Stunden. Warum zwei unabhängige Life-Support-Kreise? Single-Point-of-Failure vermeiden.',
            depthPoints: 15,
          },
        ],
      },
    ],
  },
  {
    id: 'PATH:SSF:AST-MONDNAVIGATION-0001',
    title: 'Wie findet ein Rover auf dem Mond den Weg zurück — wenn es kein GPS gibt?',
    subtitle: 'Sterne, Gyros, Bakenradio: Navigation auf dem Mond kombiniert antike und moderne Methoden — ohne Satellitenstützung.',
    status: 'prototype',
    sourceModuleId: 'AST-MONDNAVIGATION-0001',
    kxfModuleId: 'LRN:SSF:AST-MONDNAVIGATION-0001',
    domainsNeeded: ['KNOW:AST-NAVIGATION', 'KNOW:PHY-MECHANICS', 'KNOW:ENG-SYSTEMS'],
    suppliedBy: {
      knowledgeGraph: ['AST-MONDNAVIGATION-0001 canonical'],
      kueperCom: [], overtimeArchive: ['OTA-TEC-0035 §12'],
      ssf: ['Sternen-Triangulations-Experiment', 'Inertialnavigations-Drift-Simulator', 'Rover-Navigations-Spiel']
    },
    unlocks: ['UNL:NOX:NAV:SURFACE', 'UNL:NOX:SENSOR:INERTIAL', 'NAV:SURFACE', 'SENSOR:INERTIAL'],
    units: [
      {
        id: 'UNIT:MONDNAV-GRUNDLAGEN',
        title: 'Navigation ohne GPS — fünf Methoden im Vergleich',
        entryQuestion: 'Ein Rover ist 200 km von der Basis entfernt. GPS gibt es nicht. Wie findet er den Weg zurück?',
        takeaway: 'Fünf Methoden, alle fehlerbehaftet: (1) Inertialnavigation (Gyroskop-Drift), (2) Sternennavigation (sehr genau, Rechenaufwand), (3) Odometrie (Schlupf auf lockerem Boden), (4) Bakennavigation (nur in Reichweite), (5) Solarnavigation (Sonnenwinkel). Redundanz ist das Prinzip: keine Methode allein ist zuverlässig.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:MONDNAV-PRAXIS' },
        sections: [
          {
            id: 'OBS:MONDNAV-APOLL-LRV',
            kind: 'observation',
            title: 'Apollo-LRV: Navigation mit Radumdrehungen und Gyro',
            summary: 'Der Apollo Lunar Roving Vehicle hatte kein GPS. Er zahlte Radumdrehungen (Odometrie) und nutzte ein Gyroskop für die Richtung. Navigation war so genau dass Astronauten stets wussten wo sie waren — aber nur weil sie auf gut kartiertem Terrain fuhren und relativ kurze Strecken. Für Langstrecken braucht man mehr.',
            depthPoints: 5,
          },
          {
            id: 'EXP:MONDNAV-VERGLEICH',
            kind: 'experiment',
            title: 'Experiment: Navigationsmethoden-Vergleich',
            summary: 'Vier Methoden nebeneinander: Inertial (Drift-Akkumulation visualisiert), Sternen (Winkel-Messung animiert), Odometrie (Schlupf-Simulation auf verschiedenen Untergründen), Baken (Empfangsreichweite-Kreis). Fehler-Akkumulation über Zeit/Distanz für jede Methode.',
            interactive: true,
            depthPoints: 10,
          },
          {
            id: 'QUIZ:MONDNAV-1',
            kind: 'quiz',
            title: 'Quiz: Navigationsmethoden',
            summary: 'Warum ist Sternennavigation auf dem Mond besser als auf der Erde? Kein Atmosphäre, Sterne immer sichtbar, kein Szintillieren. Inertialnavigation: was ist Drift? Kleine Messfehler akkumulieren über Zeit. Horizont-Distanz Mond: wie weit sieht man bei 1.8 m Augenhöhe? ~6.7 km (kleinerer Radius als Erde).',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:MONDNAV-PRAXIS',
        title: 'Navigation in der Praxis — Fehler erkennen und korrigieren',
        entryQuestion: 'Der Gyro zeigt 47 Grad Nordwest, die Sternen-Messung zeigt 52 Grad Nordwest — welcher hat recht?',
        takeaway: 'Beide können falsch liegen. Navigations-Fusion: mehrere Methoden werden gewichtet kombiniert. Großer Unterschied = Fehlerwarnung. Referenz-Fix: bei Sichtlinie zur Basis per Laser oder Bake einmal genau einmessen, dann Inertial von dort weiter. Dead Reckoning als Basis, Sternen-Fix als Kalibrierung.',
        sections: [
          {
            id: 'EXP:MONDNAV-FUSION',
            kind: 'experiment',
            title: 'Experiment: Sensor-Fusion und Fehlerkorrektur',
            summary: 'Rover-Simulation: fahre 50 km. Verschiedene Sensor-Kombinationen wählbar. Fehler-Akkumulation als roten Kreis (Unsicherheitsbereich). Sternen-Fix reduziert Kreis. Baken-Signal eliminiert Drift komplett wenn in Reichweite. Ziel: Basis within 100m Genauigkeit erreichen.',
            interactive: true,
            depthPoints: 10,
          },
          {
            id: 'QUIZ:MONDNAV-2',
            kind: 'quiz',
            title: 'Quiz: Navigation in der Praxis',
            summary: 'Was ist Dead Reckoning? Letzter bekannter Punkt + Richtung + Geschwindigkeit + Zeit = geschätzte Position. Warum Sternen-Fix als Kalibrierung? Keine Drift, absoluter Referenzrahmen. Warum trotzdem Odometrie nutzen? Liefert schnelle Updates zwischen Sternen-Fixes.',
            depthPoints: 12,
          },
        ],
      },
    ],
  },

  {
    id: 'PATH:SSF:CHE-WASSER-AUFBEREITUNG-0001',
    title: 'Warum ist Wasser aus dem Fluss nicht trinkbar — und was macht es sauber?',
    subtitle: 'Sedimentation, Filtration, Desinfektion: die vollständige Aufbereitungskette von Rohwasser bis Trinkwasser — und wie sie auf dem Mars funktioniert.',
    status: 'prototype',
    sourceModuleId: 'NOX-WATER-PROCESSING',
    kxfModuleId: 'LRN:SSF:NOX-WATER-PROCESSING',
    domainsNeeded: ['KNOW:CHE-WATER', 'KNOW:ENG-FILTRATION', 'KNOW:ENV-WATER'],
    suppliedBy: {
      knowledgeGraph: ['CHE-L1-000015 canonical'],
      kueperCom: [], overtimeArchive: [],
      ssf: ['Aufbereitungsketten-Simulator', 'Filtrations-Experiment', 'Mars-Recycling-Rechner']
    },
    unlocks: ['UNL:NOX:water-processing', 'BLD:NOX:wasseraufbereitung-1'],
    units: [
      {
        id: 'UNIT:WASSER-ROHWASSER',
        title: 'Was steckt in Rohwasser — und warum ist es gefährlich?',
        entryQuestion: 'Warum kann man Wasser aus einem sauber aussehenden Bach nicht einfach trinken?',
        takeaway: 'Rohwasser enthält Schwebstoffe, gelöste Mineralien, organische Verbindungen und Mikroorganismen. Was gefährlich ist sieht man nicht. Aufbereitung = physikalische + chemische + biologische Prozesse in Reihe. Kein einzelner Schritt reicht allein.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:WASSER-AUFBEREITUNG' },
        sections: [
          {
            id: 'OBS:WASSER-ROHWASSER',
            kind: 'observation',
            title: 'Beobachtung: Das trübe Glas',
            summary: 'Ein Glas Flusswasser sieht nach wenigen Minuten nicht sauber aus — Schwebstoffe setzen sich ab. Aber selbst das klare Wasser darüber ist nicht sicher: Bakterien, Viren, gelöste Schwermetalle sind unsichtbar. Cholera-Epidemien entstanden aus "klar aussehenden" Brunnen. Sehen ersetzt keine Analyse.',
            depthPoints: 5,
          },
          {
            id: 'EXP:WASSER-AUFBEREITUNG',
            kind: 'experiment',
            title: 'Experiment: Aufbereitungsketten-Simulator',
            summary: 'Baue eine Aufbereitungskette: Grobfilter → Sedimentation → Feinfilter (Sand/Aktivkohle) → Desinfektion (UV/Chlor). Rohwasser-Qualitäts-Slider (Trübung, Bakterien, Chemikalien). Ergebnis: Wasserqualität nach jeder Stufe. Mars-Modus: Recycling-Rate-Slider (ISS-Referenz 93%). Membranfilter (RO) als optionale Zusatzstufe.',
            interactive: true,
            depthPoints: 12,
          },
          {
            id: 'QUIZ:WASSER-AUFBEREITUNG',
            kind: 'quiz',
            title: 'Quiz: Wasseraufbereitung',
            summary: 'Warum reicht Kochen allein nicht? Chemikalien werden nicht entfernt. Warum Aktivkohle? Adsorbiert organische Verbindungen und Geschmackstoffe. Warum Umkehrosmose auf dem Mars unverzichtbar? Höchste Recyclingrate, kein kontinuierlicher Nachschub möglich. Was ist die ISS-Recyclingrate? 93% (Urin + Kondenswasser → Trinkwasser).',
            depthPoints: 15,
          },
        ],
      },
      {
        id: 'UNIT:WASSER-AUFBEREITUNG',
        title: 'Wasseraufbereitung auf dem Mars — wenn jeder Liter zählt',
        entryQuestion: 'Wie recycelt die ISS 93% des Wassers — und warum ist das auf dem Mars noch wichtiger?',
        takeaway: 'ISS ECLSS: Urin + Kondenswasser → Destillation → Filtration → Desinfektion → Trinkwasser. Verlustrate 7%/Tag. Mars: kein Nachschub → Verlust muss auf < 2% gedrückt werden. Schlüsseltechnologie: Vakuumdestillation (niedriger Energieaufwand bei Mars-Druck) + Membranfilter.',
        sections: [
          {
            id: 'OBS:WASSER-ISS',
            kind: 'observation',
            title: 'ISS: Astronauten trinken ihren eigenen Urin',
            summary: 'Das klingt absurd — ist aber Alltag auf der ISS seit 2008. Das ECLSS-System (Environmental Control and Life Support System) recycelt Urin, Schweiß und Ausatemluft zu Trinkwasser. 93% Effizienz. Die NASA sagt: "Yesterday’s coffee is tomorrow’s coffee." Auf dem Mars muss diese Rate noch höher sein.',
            depthPoints: 4,
          },
          {
            id: 'EXP:WASSER-MARS',
            kind: 'experiment',
            title: 'Experiment: Mars-Wasserbudget',
            summary: 'Eingabe: Crew-Größe (1-10), Recycling-Rate (85-99%), Tage-Vorrat. Ausgabe: Wasserverlust L/Tag, Resupply-Frequenz, Energiebedarf Destillation. Vergleich: ISS (93%) vs. Mars-Ziel (97%) vs. Worst-Case (85%) — wie lange hält der Vorrat?',
            interactive: true,
            depthPoints: 8,
          },
          {
            id: 'QUIZ:WASSER-MARS',
            kind: 'quiz',
            title: 'Quiz: Mars-Wasseraufbereitung',
            summary: 'Warum Vakuumdestillation auf dem Mars effizienter als auf der Erde? Niedrigerer Siedepunkt bei Mars-Druck = weniger Energie. Hauptverlustquelle ISS? Atemluftfeuchtigkeit. Warum > 93% Recycling auf dem Mars nötig? Kein Nachschub, Resupply kostet 10.000 USD/kg.',
            depthPoints: 12,
          },
        ],
      },
    ],
  },
  {
    id: 'PATH:SSF:ENG-ROHSTOFFGEWINNUNG-0001',
    title: 'Wie kommt ein Mineral aus dem Boden in die Fabrik — und was geht dabei verloren?',
    subtitle: 'Deposit, Abbau, Trennung, Aufbereitung: die vollständige Prozesskette der Rohstoffgewinnung — und warum Ausbeute nie 100% ist.',
    status: 'prototype',
    sourceModuleId: 'NOX-RESOURCE-EXTRACTION',
    kxfModuleId: 'LRN:SSF:NOX-RESOURCE-EXTRACTION',
    domainsNeeded: ['KNOW:ENG-MINING', 'KNOW:CHE-SEPARATION', 'KNOW:ENV-RESOURCES'],
    suppliedBy: {
      knowledgeGraph: ['ENG-L1-000005 canonical'],
      kueperCom: [], overtimeArchive: [],
      ssf: ['Prozessketten-Simulator', 'Trennexperiment', 'Ressourcen-Effizienz-Rechner']
    },
    unlocks: ['UNL:NOX:resource-extraction', 'BLD:NOX:mine-1'],
    units: [
      {
        id: 'UNIT:ROHSTOFF-DEPOSIT',
        title: 'Was ist ein Deposit — und wie findet man es?',
        entryQuestion: 'Warum liegt Erz nicht einfach an der Oberfläche — und wie findet man es ohne zu graben?',
        takeaway: 'Ein Deposit ist eine natürliche Anreicherung eines Minerals auf abbauwürdige Konzentration. Kupfer: 0.3-1% Erz-Gehalt. Eisen: 30-60%. Detektionsmethoden: Geophysik (Magnetik, Gravimetrie), Geochemie (Bodenproben), Fernerkundung (Spektralanalyse). Auf dem Mars: Neutronenspektrometer + CRISM-Daten.',
        gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:ROHSTOFF-PROZESSKETTE' },
        sections: [
          {
            id: 'OBS:ROHSTOFF-KUPFER',
            kind: 'observation',
            title: 'Beobachtung: Wie viel Berg für ein Kilo Kupfer?',
            summary: 'Für 1 kg Kupfer muss man 100-300 kg Gestein fördern, zerkleinern und aufbereiten. Das meiste landet als Bergehalde. Für seltene Erden (Neodym für Windkraftmagnete): 1 kg Metall aus bis zu 1000 kg Gestein. Das ist kein Versagen der Technik — das ist die Natur der Deposits.',
            depthPoints: 5,
          },
          {
            id: 'EXP:ROHSTOFF-TRENNUNG',
            kind: 'experiment',
            title: 'Experiment: Trennverfahren-Simulator',
            summary: 'Rohstoff-Gemisch wählen (Eisenerz/Kupfererz/Seltene Erden). Trennverfahren in Reihe: Zerkleinerung → Dichte-Trennung (Schwimm-Sink) → Flotation (Luftblasen) → Magnetscheidung. Ausbeute-Balken nach jedem Schritt. Energiebedarf-Anzeige. Mars-Modus: Regolith als Rohmaterial, andere Zusammensetzung.',
            interactive: true,
            depthPoints: 12,
          },
          {
            id: 'QUIZ:ROHSTOFF-1',
            kind: 'quiz',
            title: 'Quiz: Deposit und Trennung',
            summary: 'Warum ist Flotation so wichtig? Trennt hydrophile von hydrophoben Mineralen — sehr selektiv. Warum kostet Bergbau so viel Energie? Zerkleinerung: exponentiell steigender Aufwand je feiner. Was ist Ausbeute? Verhältnis gewonnenes Metall zu Metall im abgebauten Erz. Nie 100%.',
            depthPoints: 12,
          },
        ],
      },
      {
        id: 'UNIT:ROHSTOFF-PROZESSKETTE',
        title: 'Von der Mine zur Hütte — die vollständige Prozesskette',
        entryQuestion: 'Was passiert zwischen "Gestein abbauen" und "nutzbares Metall haben" — und wo gehen die größten Verluste verloren?',
        takeaway: 'Prozesskette: Deposit-Erkundung → Abbau → Transport → Aufbereitung (Zerkleinerung/Trennung) → Verhüttung → Raffinierung → Handelsgut. Verluste an jedem Schritt. Gesamtausbeute Kupfer typisch 85-95%. Wasserverbrauch: 100-300 L/kg Kupfer. Auf dem Mars: ISRU schließt lokale Kreisläufe.',
        sections: [
          {
            id: 'EXP:ROHSTOFF-KETTE',
            kind: 'experiment',
            title: 'Experiment: Prozessketten-Rechner',
            summary: 'Eingabe: Deposit-Größe (t), Erzgehalt (%), Abbaurate (t/Tag). Ausgabe: Jahresproduktion (kg Metall), Bergehalde (t/Jahr), Wasserverbrauch (L/Tag), Energiebedarf (kW). Mars-Modus: Perchlorat-Filterung als Zusatzschritt, Energiekosten erhöht.',
            interactive: true,
            depthPoints: 10,
          },
          {
            id: 'QUIZ:ROHSTOFF-2',
            kind: 'quiz',
            title: 'Quiz: Prozesskette und Ressourceneffizienz',
            summary: 'Größter Energieverbraucher im Bergbau? Zerkleinerung (Crushing/Grinding) — bis zu 50% des Gesamtenergieverbrauchs. Warum ist Recycling effizienter als Bergbau? Kein Abbau, kein Transport, keine Aufbereitung von Gangart. Warum auf dem Mars ISRU besser als Erd-Import? 10.000 USD/kg Transportkosten.',
            depthPoints: 15,
          },
        ],
      },
    ],
  }
];

export function getLearningPathById(id: string) {
  return learningPaths.find((path) => path.id === id) ?? null;
}
