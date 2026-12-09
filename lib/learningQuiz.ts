export type LearningQuizQuestion = {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  /** Optional explanation shown after answering, authored as a sixth part starting with `?`. */
  explanation?: string;
};

export type LearningQuiz = [LearningQuizQuestion, LearningQuizQuestion, LearningQuizQuestion];

/**
 * Compact authoring format used by LearningPathSection.summary:
 * question||answer||correct answer*||answer||answer---...
 *
 * An optional sixth part `?Erklärung` carries the feedback for the question:
 * question||A||B*||C||D||?Warum B stimmt
 *
 * Canonical SSF governance requires exactly three questions
 * (Anwendung → Verständnis → Transfer), each with four options and
 * exactly one option marked with a trailing `*`.
 */
export type ParseLearningQuizOptions = {
  /** Antworten in der Reihenfolge der Autorenschaft belassen (Prüfung der Rohdaten, Governance-Tests). */
  authoredOrder?: boolean;
};

/** FNV-1a über die UTF-16-Zeichen; stabil auf Server und im Browser. */
function stableHash(text: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

/**
 * Autorinnen und Autoren setzen die richtige Antwort überwiegend nach vorn
 * (im Bestand über die Hälfte an Position A). Damit sie nicht erratbar ist,
 * wird sie je Frage an eine feste, aus dem Fragetext abgeleitete Position gelegt.
 * Aus dem Text der ersten Frage ergibt sich eine der 24 Reihenfolgen der vier
 * Positionen; die drei richtigen Antworten liegen so an drei verschiedenen
 * Positionen, ohne fortlaufendes Muster (früher immer A-B-C, B-C-D, …;
 * EXT-NOXIA-SSF-20261204-002). Die falschen Antworten behalten ihre relative
 * Reihenfolge; das Ergebnis ist deterministisch und ändert sich nur, wenn sich
 * der Text der ersten Frage ändert.
 */
function placeCorrectOption(
  options: string[],
  correctIndex: number,
  target: number
): { options: [string, string, string, string]; correctIndex: number } {
  const distractors = options.filter((_, index) => index !== correctIndex);
  const placed = [...distractors.slice(0, target), options[correctIndex], ...distractors.slice(target)];
  return { options: placed as [string, string, string, string], correctIndex: target };
}

/** Drei verschiedene Positionen für die richtigen Antworten eines Quiz, abgeleitet aus dem Hash. */
function correctPositions(hash: number): number[] {
  const free = [0, 1, 2, 3];
  let rest = hash % 24;
  return [4, 3, 2].map((size) => {
    const [position] = free.splice(rest % size, 1);
    rest = Math.floor(rest / size);
    return position;
  });
}

export function parseLearningQuiz(
  summary: string | undefined,
  parseOptions: ParseLearningQuizOptions = {}
): LearningQuiz | null {
  if (!summary) return null;

  const blocks = summary.split('---').map((block) => block.trim()).filter(Boolean);
  if (blocks.length !== 3) return null;

  const questions: LearningQuizQuestion[] = [];
  const positions = correctPositions(stableHash(blocks[0].split('||')[0]?.trim() ?? ''));
  for (const [blockIndex, block] of blocks.entries()) {
    const parts = block.split('||').map((part) => part.trim());
    if ((parts.length !== 5 && parts.length !== 6) || !parts[0]) return null;

    let explanation: string | undefined;
    if (parts.length === 6) {
      if (!parts[5].startsWith('?')) return null;
      explanation = parts[5].slice(1).trim();
      if (!explanation) return null;
    }

    const rawOptions = parts.slice(1, 5);
    const marked = rawOptions
      .map((option, index) => option.endsWith('*') ? index : -1)
      .filter((index) => index >= 0);
    if (marked.length !== 1) return null;

    const options = rawOptions.map((option) => option.endsWith('*') ? option.slice(0, -1).trim() : option.trim());
    if (options.some((option) => !option)) return null;

    const placement = parseOptions.authoredOrder
      ? { options: options as [string, string, string, string], correctIndex: marked[0] }
      : placeCorrectOption(options, marked[0], positions[blockIndex]);

    questions.push({
      prompt: parts[0],
      options: placement.options,
      correctIndex: placement.correctIndex,
      ...(explanation ? { explanation } : {}),
    });
  }

  return questions as LearningQuiz;
}

export function scoreLearningQuiz(quiz: LearningQuiz, answers: readonly number[]): number {
  if (answers.length !== 3) return 0;
  return quiz.reduce((score, question, index) => score + (answers[index] === question.correctIndex ? 1 : 0), 0);
}
