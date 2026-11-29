/**
 * SSF health evidence packet: project-local educational fixture.
 * Not a clinical recommendation, not a KG/OTA identifier, and not an unlock.
 * The packet is deep-frozen at runtime so the safety invariants cannot be
 * bypassed by mutating nested arrays or claim objects.
 */
import { deepFreeze } from './deepFreeze';
import { scoreLearningQuiz, type LearningQuiz, type LearningQuizQuestion } from '../learningQuiz';

export const BOTANICAL_HEALTH_KEY = 'HEALTH:BOTANICAL:GARLIC-LEMON-GINGER' as const;

export type HealthEvidenceKind = 'biochemical-mechanism' | 'limited-clinical-evidence' | 'unsupported-safety-claim';

export type HealthEvidenceClaim = Readonly<{
  key: string;
  statement: string;
  kind: HealthEvidenceKind;
  clinicalBenefitEstablished: false;
  adviceAllowed: false;
  sourceUrls: readonly string[];
}>;

export const botanicalHealthEvidence = deepFreeze({
  contentKey: BOTANICAL_HEALTH_KEY,
  schemaVersion: '0.1-draft',
  status: 'educational-prototype',
  medicalAdvice: false,
  unlocks: [] as readonly string[],
  claims: [
    {
      key: 'garlic.allicin.enzyme',
      statement: 'Zerkleinern ermöglicht die enzymatische Bildung von Allicin; das beweist keine Heilwirkung.',
      kind: 'biochemical-mechanism',
      clinicalBenefitEstablished: false,
      adviceAllowed: false,
      sourceUrls: ['https://www.nccih.nih.gov/health/garlic'],
    },
    {
      key: 'garlic.common-cold.efficacy',
      statement: 'Die derzeitige klinische Evidenz reicht nicht für eine gesicherte Empfehlung bei Erkältungen.',
      kind: 'limited-clinical-evidence',
      clinicalBenefitEstablished: false,
      adviceAllowed: false,
      sourceUrls: ['https://www.cochrane.org/evidence/CD006206_garlic-common-cold'],
    },
    {
      key: 'mixture.refrigerated.four-months',
      statement: 'Vier Monate Haltbarkeit nach kurzem Erhitzen sind für dieses Rezept nicht validiert.',
      kind: 'unsupported-safety-claim',
      clinicalBenefitEstablished: false,
      adviceAllowed: false,
      sourceUrls: [],
    },
  ] as const satisfies readonly HealthEvidenceClaim[],
});

/** Canonical SSF quiz question shape (three questions, four options each). */
export type HealthQuestion = LearningQuizQuestion;

export const botanicalHealthQuiz: LearningQuiz = deepFreeze([
  {
    prompt: 'Im Labor zeigt ein Knoblauchstoff eine Wirkung gegen Viren. Was wissen wir damit?',
    options: [
      'Das Getränk verhindert Erkältungen.',
      'Eine Wirkung unter Laborbedingungen, nicht zwingend beim Menschen.',
      'Eine tägliche Dosis ist bewiesen.',
      'Laborergebnisse lassen sich direkt auf Menschen übertragen.',
    ],
    correctIndex: 1,
    explanation: 'Laborergebnisse sind kein Ersatz für geeignete klinische Studien.',
  },
  {
    prompt: 'Nach einem Hausmittel fühlt sich jemand besser. Was lässt sich daraus schließen?',
    options: [
      'Das Getränk hat die Krankheit geheilt.',
      'Der Effekt muss bei allen Menschen auftreten.',
      'Die Besserung kann mehrere Ursachen haben.',
      'Die Besserung beweist, dass die Mischung allein wirkt.',
    ],
    correctIndex: 2,
    explanation: 'Ohne Vergleichsgruppe ist der ursächliche Beitrag der Mischung unklar.',
  },
  {
    prompt: 'Eine Webseite verspricht vier Monate Kühlschrankhaltbarkeit. Wie gehst du vor?',
    options: [
      'Die Aussage als unbestätigt kennzeichnen und Sicherheitsdaten prüfen.',
      'Das Rezept ungeprüft weitergeben.',
      'Einmaliges Aufkochen genügt immer.',
      'Die Aussage ist unbedenklich, weil sie von einer Webseite stammt.',
    ],
    correctIndex: 0,
    explanation: 'Säuregrad, Prozess, Hygiene und Lagerbedingungen müssen validiert werden.',
  },
] satisfies LearningQuiz);

for (const question of botanicalHealthQuiz) {
  if (
    !Number.isInteger(question.correctIndex) ||
    question.correctIndex < 0 ||
    question.correctIndex >= question.options.length
  ) {
    throw new Error(`Invalid quiz correctIndex for "${question.prompt}"`);
  }
}

export function assessBotanicalHealthQuiz(answers: readonly number[]) {
  if (answers.length !== botanicalHealthQuiz.length) throw new Error('Incomplete quiz');
  const invalidIndex = answers.some((answer, index) => {
    const optionCount = botanicalHealthQuiz[index].options.length;
    return !Number.isInteger(answer) || answer < 0 || answer >= optionCount;
  });
  if (invalidIndex) throw new Error('Invalid answer index');
  const correct = scoreLearningQuiz(botanicalHealthQuiz, answers);
  return deepFreeze({
    correct,
    total: botanicalHealthQuiz.length,
    passed: correct === botanicalHealthQuiz.length,
    medicalUnlocks: [] as readonly string[],
  });
}
