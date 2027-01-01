import assert from 'node:assert/strict';
import test from 'node:test';
import { parseLearningQuiz } from '../lib/learningQuiz';
import { getRegisteredLearningPathForModule, registeredLearningPaths } from '../lib/learningPathRegistry';

test('die richtige Antwort ist im gesamten Bestand nicht an eine Position gebunden', () => {
  const counts = [0, 0, 0, 0];
  let total = 0;
  for (const path of registeredLearningPaths) {
    for (const unit of path.units) {
      for (const section of unit.sections) {
        if (section.kind !== 'quiz') continue;
        const quiz = parseLearningQuiz(section.summary);
        if (!quiz) continue;
        for (const question of quiz) {
          counts[question.correctIndex] += 1;
          total += 1;
        }
      }
    }
  }
  assert.ok(total >= 600, `unerwartet wenige Fragen: ${total}`);
  counts.forEach((count, position) => {
    const share = count / total;
    assert.ok(share > 0.18 && share < 0.32, `Position ${'ABCD'[position]} trägt ${(share * 100).toFixed(1)} % der richtigen Antworten`);
  });
});

test('die richtigen Antworten eines Kurztests folgen keinem fortlaufenden Muster', () => {
  let quizzes = 0;
  let cyclic = 0;
  for (const path of registeredLearningPaths) {
    for (const section of path.units.flatMap((unit) => unit.sections)) {
      const quiz = section.kind === 'quiz' ? parseLearningQuiz(section.summary) : null;
      if (!quiz) continue;
      const [a, b, c] = quiz.map((question) => question.correctIndex);
      assert.equal(new Set([a, b, c]).size, 3, `${section.id}: Positionen müssen verschieden sein`);
      quizzes += 1;
      if (b === (a + 1) % 4 && c === (b + 1) % 4) cyclic += 1;
    }
  }
  // Zufällig wären es 4 von 24 Reihenfolgen, also rund 17 %.
  assert.ok(cyclic / quizzes < 0.3, `${cyclic} von ${quizzes} Kurztests laufen fortlaufend`);
});

/** Nach EXT-NOXIA-SSF-20261204-002 überarbeitete Module; weitere hier ergänzen, sobald sie überarbeitet sind. */
const BALANCED_MODULES = [
  'LRN:SSF:NOX-WATER-PROCESSING',
  'LRN:SSF:ECO-L1-000001',
  'LRN:SSF:BIO-L2-000003',
  'LRN:SSF:NOX-SCIENTIFIC-OBSERVATION',
  'LRN:SSF:ENG-POWER-GENERATION-0001',
  'LRN:SSF:LOCAL-ENERGY-GRID-CAPACITY',
  'LRN:SSF:LOCAL-CONNECTEDNESS-RECOVERY',
  'LRN:SSF:NOX-SMELTING',
  'LRN:SSF:NOX-RESOURCE-EXTRACTION',
];

test('überarbeitete NOXIA-Prüfungen verraten die richtige Antwort nicht durch Länge oder Begründung', () => {
  for (const id of BALANCED_MODULES) {
    const path = getRegisteredLearningPathForModule(id);
    assert.ok(path, `${id} fehlt`);
    let longest = 0;
    let total = 0;
    for (const section of path.units.flatMap((unit) => unit.sections)) {
      const quiz = section.kind === 'quiz' ? parseLearningQuiz(section.summary) : null;
      if (!quiz) continue;
      for (const question of quiz) {
        const correct = question.options[question.correctIndex];
        const others = question.options.filter((_, index) => index !== question.correctIndex).map((option) => option.length);
        assert.ok(question.explanation, `${question.prompt}: Erklärung fehlt`);
        assert.doesNotMatch(correct, / [—–] /, `${question.prompt}: Begründung gehört in die Erklärung`);
        assert.ok(correct.length <= Math.max(...others) * 1.15, `${question.prompt}: richtige Antwort ist auffällig lang`);
        total += 1;
        if (correct.length > Math.max(...others)) longest += 1;
      }
    }
    assert.ok(longest / total <= 0.4, `${id}: richtige Antwort ist in ${longest} von ${total} Fragen die längste`);
  }
});
