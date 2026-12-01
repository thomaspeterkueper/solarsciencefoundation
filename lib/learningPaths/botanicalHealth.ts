import type { LearningPath, LearningPathSection } from '../learningPaths';
import { botanicalHealthEvidence, botanicalHealthQuiz } from '../health/botanicalEvidence';

/**
 * Serializes the canonical health quiz (lib/health/botanicalEvidence.ts) into
 * the governed Kurztest format read by parseLearningQuiz. This keeps one
 * single source of truth for the three questions and their answer key.
 */
function botanicalQuizSummary(): string {
  return botanicalHealthQuiz
    .map((question) => {
      const options = question.options.map((option, index) =>
        index === question.correctIndex ? `${option}*` : option,
      );
      const parts = [question.prompt, ...options];
      if (question.explanation) parts.push(`?${question.explanation}`);
      return parts.join('||');
    })
    .join('---');
}

const evidenceQuiz: LearningPathSection = {
  id: 'QUIZ:HEALTH-BOTANICAL:EVIDENCE',
  kind: 'quiz',
  title: 'Kurztest: Laborbefund, Erfahrung und Sicherheitsbehauptung',
  summary: botanicalQuizSummary(),
  depthPoints: 10,
};

/**
 * Staged prototype for the botanical health evidence draft.
 *
 * It is intentionally NOT part of the consumable learning-path registry until
 * SSF editorial review and canonical KG/OTA provenance for the EP0–EP2 claims
 * are recorded (docs/EDITORIAL.md R-05,
 * docs/health/SSF-HEALTH-BOTANICAL-0001.md). The registry's
 * PENDING_EDITORIAL_REVIEW_PATH_IDS gate keeps it off /learning-paths and out
 * of the NOXIA module index until then.
 *
 * It deliberately carries no unlocks: the module is education only and does
 * not grant medical or pharmaceutical capabilities.
 */
export const botanicalHealthLearningPath: LearningPath = {
  id: 'PATH:SSF:HEALTH-BOTANICAL-0001',
  title: 'Warum zeigt ein Laborbefund noch keine Heilwirkung?',
  subtitle:
    'Knoblauch, Zitrone und Ingwer: Mechanismus, begrenzte klinische Evidenz und eine unbelegte Haltbarkeitsbehauptung auseinanderhalten.',
  status: 'prototype',
  sourceModuleId: 'SSF-HEALTH-BOTANICAL-0001',
  kxfModuleId: 'LRN:SSF:HEALTH-BOTANICAL-0001',
  domainsNeeded: [],
  suppliedBy: {
    knowledgeGraph: [],
    kueperCom: [],
    overtimeArchive: [],
    ssf: [
      'Evidenzgebundenes Lernmodul ohne medizinische Empfehlung',
      'Kanonischer Kurztest: drei Fragen mit je vier Optionen',
      'Deterministische NPC-Küchendialogscheibe',
      botanicalHealthEvidence.contentKey,
    ],
  },
  unlocks: [],
  units: [
    {
      id: 'UNIT:HEALTH-BOTANICAL:EVIDENCE',
      title: 'Vom Laborbefund zur belastbaren Aussage',
      entryQuestion:
        'Warum kann ein Stoff im Labor aktiv wirken, ohne dass ein Hausmittel dadurch nachweislich Erkältungen verhindert?',
      takeaway:
        'Mechanismus, begrenzte klinische Evidenz und unbelegte Sicherheitsbehauptungen sind drei verschiedene Aussagen — nur eine belastbare Vergleichsstudie trägt eine allgemeine Wirksamkeitsempfehlung.',
      gate: { type: 'quiz_all_correct', unlocksUnitId: 'UNIT:HEALTH-BOTANICAL:TRANSFER' },
      sections: [
        {
          id: 'OBS:HEALTH-BOTANICAL:GARLIC',
          kind: 'observation',
          title: 'Was beim Zerkleinern passiert',
          summary:
            'Wird eine Knoblauchzehe zerkleinert, kommen Alliin und Alliinase zusammen und es kann Allicin entstehen. Das zeigt einen biochemischen Mechanismus – nicht, dass ein Getränk daraus Menschen heilt.',
          depthPoints: 4,
        },
        {
          id: 'EXPL:HEALTH-BOTANICAL:MECHANISM',
          kind: 'explanation',
          title: 'Mechanismus ist nicht Wirksamkeit',
          summary:
            'Hitze kann Enzyme inaktivieren und die Stoffzusammensetzung verändern. Ein plausibler Mechanismus macht eine Wirkung möglich, ersetzt aber keine klinische Prüfung am Menschen.',
          depthPoints: 8,
        },
        {
          id: 'EXPL:HEALTH-BOTANICAL:EVIDENCE-LADDER',
          kind: 'explanation',
          title: 'Die Evidenzstufen unterscheiden',
          summary:
            'Molekülmechanismus, Zell- oder Tierversuch, einzelne Beobachtung, randomisierte Studie und systematischer Review beantworten unterschiedliche Fragen. Aus einer Stufe folgt nicht automatisch die nächste.',
          depthPoints: 8,
        },
        {
          id: 'EXERCISE:HEALTH-BOTANICAL:CLAIMS',
          kind: 'exercise',
          title: 'Drei Aussagen einordnen',
          summary:
            'Ordne die Aussagen „Allicinbildung ist ein Mechanismus“, „die klinische Evidenz bei Erkältungen reicht nicht“ und „vier Monate Kühlschrankhaltbarkeit sind validiert“ den Kategorien Mechanismus, begrenzte klinische Evidenz und unbelegte Sicherheitsbehauptung zu.',
          solution:
            'Allicinbildung = biochemischer Mechanismus. Erkältungsprävention = begrenzte klinische Evidenz, keine gesicherte Empfehlung. Vier Monate Haltbarkeit = unbelegte Sicherheitsbehauptung, die vor einer Rezeptfreigabe geprüft werden muss.',
          depthPoints: 8,
        },
        evidenceQuiz,
      ],
    },
    {
      id: 'UNIT:HEALTH-BOTANICAL:TRANSFER',
      title: 'Erfahrung, Erzählung und Sicherheitsversprechen',
      entryQuestion:
        'Wie erklärst du einer Nachbarin, warum „mir hat es geholfen“ und „es verhindert Erkältungen“ nicht dasselbe sind?',
      takeaway:
        'Persönliche Erfahrung bleibt bedeutsam, belegt aber keinen allgemeinen Ursache-Wirkungs-Zusammenhang; eine Sicherheitsbehauptung braucht belastbare Prüfung, keine Webseitenzeile.',
      sections: [
        {
          id: 'OBS:HEALTH-BOTANICAL:KITCHEN',
          kind: 'observation',
          title: 'Eine Erzählung in der Küche',
          summary:
            'Jemand berichtet, ein Hausmittel habe letzte Woche geholfen. Ohne Vergleichsgruppe bleibt offen, ob die Besserung von der Mischung, vom natürlichen Verlauf oder von anderen Umständen kam.',
          depthPoints: 4,
        },
        {
          id: 'EXPL:HEALTH-BOTANICAL:ANECDOTE',
          kind: 'explanation',
          title: 'Anekdote und Kausalität',
          summary:
            'Eine einzelne Besserung kann viele Ursachen haben. Erst ein geeignetes Vergleichsdesign kann den Beitrag der Mischung von spontaner Besserung und Erwartungseffekten trennen.',
          depthPoints: 8,
        },
        {
          id: 'EXERCISE:HEALTH-BOTANICAL:NPC-TRANSFER',
          kind: 'exercise',
          title: 'Transfer: Der Nachbarin antworten',
          summary:
            'Wähle im deterministischen Küchendialog die Antwort, die persönliche Erfahrung respektiert und trotzdem klar zwischen Erfahrung und belastbarer Wirksamkeitsprüfung unterscheidet.',
          interactive: true,
          interactiveId: 'EXP:HEALTH:BOTANICAL-NPC',
          depthPoints: 10,
        },
        {
          id: 'EXERCISE:HEALTH-BOTANICAL:STORAGE',
          kind: 'exercise',
          title: 'Sicherheitsentscheidung: Haltbarkeit',
          summary:
            'Eine Webseite verspricht vier Monate Kühlschrankhaltbarkeit nach kurzem Erhitzen. Begründe, warum diese Aussage vor einer Rezeptfreigabe zurückgewiesen werden muss.',
          solution:
            'Säuregrad, Erhitzungsprofil, Hygiene und tatsächliche Lagertemperatur sind nicht validiert. Eine Haltbarkeitsgarantie ohne lebensmitteltechnische Prüfung wäre ein Sicherheitsrisiko und darf nicht als Empfehlung weitergegeben werden.',
          depthPoints: 8,
        },
      ],
    },
  ],
};
