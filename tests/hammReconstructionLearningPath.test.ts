import assert from 'node:assert/strict';
import test from 'node:test';
import { getRegisteredLearningPathById, getRegisteredLearningPathForModule, learningPathRegistryIssues } from '../lib/learningPathRegistry';
import { parseLearningQuiz, scoreLearningQuiz } from '../lib/learningQuiz';

test('Hamm reconstruction resolves via canonical KG module and never grants gameplay unlocks', () => {
  const id = 'PATH:SSF:HIS-HAMM-REKONSTRUKTION-0001';
  const p = getRegisteredLearningPathById(id);
  assert.ok(p);
  assert.equal(p.status, 'prototype');
  assert.equal(p.sourceModuleId, 'HIS-L1-000002');
  assert.equal(p.kxfModuleId, 'HIS-L1-000002');
  assert.equal(getRegisteredLearningPathForModule('HIS-L1-000002')?.id, id);
  assert.deepEqual(p.domainsNeeded, ['KD:MATH:N1']);
  assert.deepEqual(p.unlocks, []);
  assert.deepEqual(learningPathRegistryIssues.filter(i => i.pathIds?.includes(id)), []);
  assert.equal(p.units.length, 4);
  p.units.forEach((unit, i) => {
    const quizzes = unit.sections.filter(s => s.kind === 'quiz');
    assert.equal(quizzes.length, 1);
    const questions = parseLearningQuiz(quizzes[0].summary);
    assert.ok(questions);
    assert.equal(questions.length, 3);
    assert.equal(new Set(questions.map(q => q.correctIndex)).size, 3);
    assert.equal(scoreLearningQuiz(questions, questions.map(q => q.correctIndex)), 3);
    assert.ok(unit.sections.some(s => s.kind === 'observation'));
    assert.ok(unit.sections.some(s => s.kind === 'exercise' && s.solution && s.evidence === 'rekonstruktion'));
    assert.equal(unit.gate?.unlocksUnitId, p.units[i+1]?.id);
    assert.ok(unit.sections.every(s => !s.image && !s.interactiveId), 'no historical images or unregistered interactives');
  });
  const observation = p.units[1].sections.find(s => s.id === 'OBS:HIS-HAMM-CUBOIDS');
  assert.equal(observation?.evidence, 'rekonstruktion');
  assert.match(observation?.summary ?? '', /synthetische Quader/);
});
