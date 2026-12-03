/**
 * KUEPER · Solar Science Foundation (SSF)
 * Path:      lib/draftModules.ts
 * Repo:      github.com/thomaspeterkueper/solarsciencefoundation/blob/main/lib/draftModules.ts
 * Name:      draftModules - authored lessons excluded from the released registry
 * Version:   0.1.0
 * Created:   2026-12-03
 * Modified:  2026-12-03
 * Depends:   lib/modules (type only)
 *
 * Draft lessons are deliberately NOT part of `learningModules`. They are
 * therefore not resolvable through getModuleById()/recordCompletion()
 * (lib/progress.ts), not merged into GET /api/modules (lib/kxf.ts), and not
 * part of the research-watch module scope. A draft may only move into
 * lib/modules.ts after the release gate below is satisfied and verified in
 * this repository.
 */

import type { LearningModule } from './modules';

export type DraftLearningModule = LearningModule & {
  /** Draft content is never released through the learner-facing module registry. */
  lifecycle: 'draft';
  /** Evidence that must exist before this lesson may leave the draft state. */
  releaseGate: string;
  /**
   * Provenance is recorded for authoring. `unverified` means the document and
   * concept references must not be treated as canonical KG identities.
   */
  provenance: 'unverified';
};

export const draftLearningModules: DraftLearningModule[] = [
  {
    // Canonical KG module ID reserved in KG PR #261, which is not merged. The
    // gold intake (external-tasks/open/SSF-REQ-20261006-gold-across-scales.md)
    // records the KG concept mapping as unverified, so no provisional CON:/KD:
    // ids are asserted here and the lesson must not be released.
    lifecycle: 'draft',
    releaseGate:
      'KG PR #261 must merge and DOC:KUE:KUE-SCI-0100-2026-DE plus its concept mapping must be verified as canonical in the KG before release.',
    provenance: 'unverified',
    id: 'PHY-L1-000031',
    title: 'Kann man Gold herstellen? Kerntransmutation verstehen',
    domain: 'Physics',
    difficulty: 3,
    durationMinutes: 15,
    summary: 'Kann man aus Quecksilber wirklich Gold gewinnen – und wann wird aus einer Berechnung ein experimenteller Nachweis?',
    source: {
      // Intended document reference; not yet verified as a canonical KG record.
      authority: 'DOC:KUE:KUE-SCI-0100-2026-DE',
      // The intake forbids provisional CON:/KD: ids as canonical, so the draft
      // deliberately makes no concept claim until the mapping is verified.
      kxfEntityIds: []
    },
    // A permanent game unlock requires a registered KG/SSF mapping and
    // server-side completion validation; do not issue one prematurely.
    unlocks: [],
    exercises: [
      {
        id: 'EX:PHY-L1-000031:001',
        type: 'single_choice',
        question: 'Warum kann normale Chemie Quecksilber nicht in Gold verwandeln?',
        options: [
          'Weil bei chemischen Reaktionen die Protonenzahl des Atomkerns unverändert bleibt',
          'Weil Quecksilber keine Elektronen besitzt',
          'Weil Gold nur in Sternen vorkommt',
          'Weil alle Isotope dieselbe Ordnungszahl wie Gold haben'
        ],
        correctOption: 0
      },
      {
        id: 'EX:PHY-L1-000031:002',
        type: 'single_choice',
        question: 'Was geschieht bei der Reaktion Hg-198(n,2n)Hg-197?',
        options: [
          'Ein Neutron wird aufgenommen und zwei Neutronen verlassen den Kern',
          'Zwei Protonen werden durch Elektronen ersetzt',
          'Gold zerfällt in Quecksilber',
          'Der Kern nimmt zwei Neutronen auf, ohne eines abzugeben'
        ],
        correctOption: 0
      },
      {
        id: 'EX:PHY-L1-000031:003',
        type: 'single_choice',
        question: 'Wie ist die Angabe von ungefähr zwei Tonnen Gold je GW thermischer Fusionsleistung und Jahr einzuordnen?',
        options: [
          'Als bereits nachgewiesene kommerzielle Produktion',
          'Als Simulation unter bestimmten Annahmen',
          'Als Menge pro Kilowattstunde Netzstrom',
          'Als Messwert des CERN aus einem kommerziellen Fusionsreaktor'
        ],
        correctOption: 1
      },
      {
        id: 'EX:PHY-L1-000031:004',
        type: 'single_choice',
        question: 'Was ist zur Unternehmensmeldung über erzeugtes Gold aus Quecksilber noch erforderlich?',
        options: [
          'Nichts, jede Unternehmensmeldung ist automatisch wissenschaftlich bestätigt',
          'Nur eine höhere Marktpreisprognose',
          'Nachvollziehbare Messdaten und unabhängige Überprüfung',
          'Eine Umwandlung durch gewöhnliche chemische Reaktionen'
        ],
        correctOption: 2
      }
    ]
  }
];
