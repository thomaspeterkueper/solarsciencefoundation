import assert from 'node:assert/strict';
import test from 'node:test';
import { parseLearningQuiz } from '../lib/learningQuiz';
import { registeredLearningPaths } from '../lib/learningPathRegistry';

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
