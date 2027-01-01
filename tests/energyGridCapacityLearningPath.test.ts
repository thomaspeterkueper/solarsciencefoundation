import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { gridCapacity, type GridCapacityInput } from '../lib/gridCapacity';
import { getRegisteredLearningPathById, getRegisteredLearningPathForModule, learningPathRegistryIssues } from '../lib/learningPathRegistry';
import { parseLearningQuiz } from '../lib/learningQuiz';

const ID = 'PATH:SSF:ENERGY-GRID-CAPACITY-0001';
const base: GridCapacityInput = { availableKw: 90, connectionKw: 100, lineKw: 40, lossPercent: 0, substationKw: 60, neighboursKw: 0, demandKw: 70 };

test('Stromnetz-Lernpfad ist als Prototyp ohne Spiel-Freischaltung registriert', () => {
  const path = getRegisteredLearningPathById(ID);
  assert.ok(path);
  assert.equal(path.status, 'prototype');
  assert.deepEqual(path.unlocks, []);
  assert.equal(getRegisteredLearningPathForModule('LRN:SSF:LOCAL-ENERGY-GRID-CAPACITY')?.id, ID);
  assert.deepEqual(learningPathRegistryIssues.filter((issue) => issue.id === ID || issue.pathIds?.includes(ID)), []);
});

test('jedes Kapitel hat Beobachtung, Erklärung, gelöste Aufgabe, Kurztest und durchgehende Freischaltung', () => {
  const path = getRegisteredLearningPathById(ID);
  assert.ok(path);
  assert.equal(path.units.length, 7);
  path.units.forEach((unit, index) => {
    assert.ok(unit.entryQuestion && unit.takeaway, unit.id);
    for (const kind of ['observation', 'explanation'] as const) assert.ok(unit.sections.some((section) => section.kind === kind), `${unit.id}: ${kind}`);
    assert.ok(unit.sections.some((section) => section.kind === 'exercise' && section.solution), unit.id);
    const quizzes = unit.sections.filter((section) => section.kind === 'quiz');
    assert.equal(quizzes.length, 1);
    const questions = parseLearningQuiz(quizzes[0].summary);
    assert.ok(questions, unit.id);
    assert.ok(questions.every((question) => question.explanation), unit.id);
    assert.equal(unit.gate?.unlocksUnitId, path.units[index + 1]?.id);
  });
});

test('alle Experimente des Pfads sind im Experimentregister vorhanden', () => {
  const registry = readFileSync('components/learning/experimentRegistry.ts', 'utf8');
  const ids = getRegisteredLearningPathById(ID)!.units.flatMap((unit) => unit.sections).map((section) => section.interactiveId).filter(Boolean);
  assert.deepEqual(ids, ['EXP:POWER:HABITAT', 'EXP:GRID:BOTTLENECK', 'EXP:POWER:REDUNDANCY']);
  for (const id of ids) assert.ok(registry.includes(`'${id}': {`), `${id} fehlt`);
});

test('Engpassmodell: Ausbau verschiebt den Engpass wie in der Aufgabe', () => {
  assert.deepEqual(gridCapacity(base), { deliverableKw: 40, deliveredKw: 40, curtailedKw: 50, limit: 'leitung' });
  assert.deepEqual(gridCapacity({ ...base, lineKw: 80 }), { deliverableKw: 60, deliveredKw: 60, curtailedKw: 30, limit: 'umspannung' });
  assert.deepEqual(gridCapacity({ ...base, lineKw: 80, substationKw: 100 }), { deliverableKw: 80, deliveredKw: 70, curtailedKw: 20, limit: 'bedarf' });
});

test('Engpassmodell: Verluste und Nachbarn wie in der Aufgabe „Rechne den Weg nach“', () => {
  const result = gridCapacity({ availableKw: 80, connectionKw: 60, lineKw: 50, lossPercent: 4, substationKw: 45, neighboursKw: 15, demandKw: 100 });
  assert.equal(result.deliverableKw, 30);
  assert.equal(result.limit, 'umspannung');
  assert.equal(gridCapacity({ ...base, availableKw: 0, neighboursKw: 20 }).deliveredKw, 0);
});
