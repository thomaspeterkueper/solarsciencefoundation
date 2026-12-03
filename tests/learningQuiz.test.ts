import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLearningQuiz, scoreLearningQuiz } from '../lib/learningQuiz';

const valid = [
  'Welche Prozesskette behandelt salzhaltiges Rohwasser sinnvoll?||Nur Sedimentation||Filtration und Desinfektion||Filtration und Umkehrosmose*||Nur Aktivkohle',
  'Warum entfernt ein mechanischer Filter gelöste Salze nicht zuverlässig?||Weil gelöste Ionen den Filter mit dem Wasser passieren*||Weil Salz immer verdampft||Weil Filter nur Mikroorganismen entfernen||Weil Salz unpolar ist',
  'Ein Recyclingstrom enthält organische Spuren, Mikroorganismen und Salze. Was folgt daraus?||Ein einzelner Behandlungsschritt genügt immer||Die Prozesskette muss mehrere passende Barrieren kombinieren*||Nur die sichtbare Trübung ist relevant||Desinfektion entfernt automatisch alle Salze',
].join('---');

test('parses exactly three governed quiz questions', () => {
  const quiz = parseLearningQuiz(valid, { authoredOrder: true });
  assert.ok(quiz);
  assert.equal(quiz.length, 3);
  assert.equal(quiz[0].options.length, 4);
  assert.equal(quiz[0].correctIndex, 2);
});

test('rejects self-check or incomplete quiz structures', () => {
  assert.equal(parseLearningQuiz('Kannst du es erklären?'), null);
  assert.equal(parseLearningQuiz('Frage||A*||B||C||D'), null);
  assert.equal(parseLearningQuiz('Q||A*||B*||C||D---Q||A*||B||C||D---Q||A*||B||C||D'), null);
});

test('scores only explicit answers against the governed key', () => {
  const quiz = parseLearningQuiz(valid)!;
  const key = quiz.map((question) => question.correctIndex);
  const wrong = (index: number) => (key[index] + 1) % 4;
  assert.equal(scoreLearningQuiz(quiz, key), 3);
  assert.equal(scoreLearningQuiz(quiz, [key[0], wrong(1), wrong(2)]), 1);
  assert.equal(scoreLearningQuiz(quiz, [wrong(0), wrong(1), wrong(2)]), 0);
});

test('richtige Antwort wird deterministisch umplatziert, Inhalt und falsche Antworten bleiben erhalten', () => {
  const authored = parseLearningQuiz(valid, { authoredOrder: true })!;
  const first = parseLearningQuiz(valid)!;
  const second = parseLearningQuiz(valid)!;
  assert.deepEqual(first, second, 'gleiche Eingabe, gleiche Anordnung');
  first.forEach((question, index) => {
    const original = authored[index];
    assert.equal(question.options[question.correctIndex], original.options[original.correctIndex]);
    assert.deepEqual([...question.options].sort(), [...original.options].sort());
    const distractors = question.options.filter((_, position) => position !== question.correctIndex);
    const originalDistractors = original.options.filter((_, position) => position !== original.correctIndex);
    assert.deepEqual(distractors, originalDistractors, 'falsche Antworten behalten ihre Reihenfolge');
    assert.equal(question.prompt, original.prompt);
  });
});

test('die drei richtigen Antworten eines Quiz liegen an verschiedenen Positionen', () => {
  const quiz = parseLearningQuiz(valid)!;
  assert.equal(new Set(quiz.map((question) => question.correctIndex)).size, 3);
});
