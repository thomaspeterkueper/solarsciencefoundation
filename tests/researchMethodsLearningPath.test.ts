import assert from 'node:assert/strict';
import test from 'node:test';
import { getRegisteredLearningPathById, getRegisteredLearningPathForModule, learningPathRegistryIssues } from '../lib/learningPathRegistry';
import { parseLearningQuiz } from '../lib/learningQuiz';

test('research methods prototype is registered without gameplay unlocks',()=>{
  const id='PATH:SSF:RESEARCH-METHODS-0001';
  const p=getRegisteredLearningPathById(id);
  assert.ok(p);
  assert.equal(p.status,'prototype');
  assert.equal(getRegisteredLearningPathForModule('LRN:SSF:LOCAL-RESEARCH-METHODS')?.id,id);
  assert.deepEqual(p.unlocks,[]);
  assert.deepEqual(learningPathRegistryIssues.filter(i=>i.pathIds?.includes(id)),[]);
  assert.equal(p.units.length,4);
  p.units.forEach((unit,i)=>{
    const quizzes=unit.sections.filter(s=>s.kind==='quiz');
    assert.equal(quizzes.length,1);
    const questions=parseLearningQuiz(quizzes[0].summary);
    assert.ok(questions);
    assert.equal(questions.length,3);
    assert.equal(new Set(questions.map(q=>q.correctIndex)).size,3);
    assert.ok(unit.sections.some(s=>s.kind==='observation'));
    assert.ok(unit.sections.some(s=>s.kind==='exercise'&&s.solution));
    assert.equal(unit.gate?.unlocksUnitId,p.units[i+1]?.id);
  });
});
