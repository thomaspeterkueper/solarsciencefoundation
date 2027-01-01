import assert from 'node:assert/strict';
import test from 'node:test';
import { getRegisteredLearningPathById, getRegisteredLearningPathForModule, learningPathRegistryIssues } from '../lib/learningPathRegistry';
import { isKgEntityId } from '../lib/kgEntityIds';
import { parseLearningQuiz } from '../lib/learningQuiz';

const ID = 'PATH:SSF:MED-CONNECTEDNESS-RECOVERY-0001';
const path = () => {
  const found = getRegisteredLearningPathById(ID);
  assert.ok(found);
  return found;
};

test('Lernpfad Verbundenheit ist als Prototyp ohne Spiel-Freischaltung registriert', () => {
  assert.equal(path().status, 'prototype');
  assert.deepEqual(path().unlocks, []);
  assert.equal(getRegisteredLearningPathForModule('LRN:SSF:LOCAL-CONNECTEDNESS-RECOVERY')?.id, ID);
  assert.deepEqual(learningPathRegistryIssues.filter((issue) => issue.id === ID || issue.pathIds?.includes(ID)), []);
  for (const id of path().suppliedBy.knowledgeGraph) assert.ok(isKgEntityId(id), id);
});

test('fünf Kapitel mit Beobachtung, Erklärung, gelöster Aufgabe, Kurztest und durchgehender Freischaltung', () => {
  assert.equal(path().units.length, 5);
  path().units.forEach((unit, index, units) => {
    assert.ok(unit.entryQuestion && unit.takeaway, unit.id);
    for (const kind of ['observation', 'explanation'] as const) assert.ok(unit.sections.some((section) => section.kind === kind), `${unit.id}: ${kind}`);
    assert.ok(unit.sections.some((section) => section.kind === 'exercise' && section.solution), unit.id);
    const quizzes = unit.sections.filter((section) => section.kind === 'quiz');
    assert.equal(quizzes.length, 1);
    assert.ok(parseLearningQuiz(quizzes[0].summary)?.every((question) => question.explanation), unit.id);
    assert.equal(unit.gate?.unlocksUnitId, units[index + 1]?.id);
  });
});

test('Sicherheitsgrenzen: keine Beratung, kein eigenmächtiges Absetzen, erfundene Person, Quellen mit Stand', () => {
  const text = JSON.stringify(path());
  for (const phrase of ['keine medizinische Beratung', 'nie eigenmächtig absetzen', 'Person M. (frei erfunden)', 'Quellenstand: 01.01.2027']) assert.ok(text.includes(phrase), phrase);
  assert.ok((path().suppliedBy.ssf ?? []).filter((entry) => entry.startsWith('https://doi.org/')).length >= 10);
  assert.doesNotMatch(text, /\d\s?mg\b/, 'keine Dosisangaben');
});
