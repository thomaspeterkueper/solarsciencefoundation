import assert from 'node:assert/strict';
import test from 'node:test';
import { getRegisteredLearningPathById, getRegisteredLearningPathForModule, learningPathRegistryIssues } from '../lib/learningPathRegistry';
import { parseLearningQuiz } from '../lib/learningQuiz';

const ID='PATH:SSF:RADIOTROPHIC-FUNGI-0001';

test('radiotrophic fungi prototype is registered without gameplay unlocks',()=>{
  const p=getRegisteredLearningPathById(ID);
  assert.ok(p);
  assert.equal(p.status,'prototype');
  assert.equal(p.title,'Frisst der Tschernobyl-Pilz Strahlung? Eine Schlagzeile prüfen');
  assert.equal(getRegisteredLearningPathForModule('LRN:SSF:LOCAL-RADIOTROPHIC-FUNGI')?.id,ID);
  assert.equal(getRegisteredLearningPathForModule('SSF-LOCAL-RADIOTROPHIC-FUNGI')?.id,ID);
  assert.deepEqual(p.unlocks,[]);
  assert.deepEqual(p.domainsNeeded,['KD:MATH:N1']);
  assert.deepEqual(learningPathRegistryIssues.filter(i=>i.id===ID||i.pathIds?.includes(ID)),[]);
  assert.deepEqual(p.units.map(u=>u.id),['UNIT:RF:RADIATION','UNIT:RF:SHIELD','UNIT:RF:MELANIN','UNIT:RF:ISS','UNIT:RF:HEADLINE']);
  let questionCount=0;
  p.units.forEach((unit,i)=>{
    assert.deepEqual(unit.sections.map(s=>s.kind),['observation','explanation','exercise','quiz']);
    const quizzes=unit.sections.filter(s=>s.kind==='quiz');
    const questions=parseLearningQuiz(quizzes[0].summary);
    assert.ok(questions);
    assert.equal(questions.length,3);
    assert.equal(new Set(questions.map(q=>q.correctIndex)).size,3);
    questionCount+=questions.length;
    assert.ok(unit.sections.some(s=>s.kind==='exercise'&&s.solution));
    const next=p.units[i+1];
    if(next) assert.deepEqual(unit.gate,{type:'quiz_all_correct',unlocksUnitId:next.id});
    else assert.equal(unit.gate,undefined);
  });
  assert.equal(questionCount,15);
});

test('radiotrophic fungi prototype references exactly the four KG concepts and the three studies',()=>{
  const p=getRegisteredLearningPathById(ID);
  assert.ok(p);
  assert.deepEqual(p.suppliedBy?.knowledgeGraph,['CON:L1:ionisierende-strahlung','CON:L1:melanin','CON:L1:radiotropismus','CON:L1:radiotrophie']);
  assert.deepEqual(p.suppliedBy?.ssf,['https://doi.org/10.1371/journal.pone.0000457','https://doi.org/10.1101/2020.07.16.205534','https://doi.org/10.3389/fmicb.2022.877625','Übungswerte zur Abschwächung sind synthetisch.']);
});
