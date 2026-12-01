import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  botanicalHealthEvidence,
  botanicalHealthQuiz,
  assessBotanicalHealthQuiz,
} from '../lib/health/botanicalEvidence';
import { botanicalNpcKitchenScene, evaluateBotanicalNpcAnswer } from '../lib/health/botanicalNpc';
import { parseLearningQuiz, scoreLearningQuiz } from '../lib/learningQuiz';
import { botanicalHealthLearningPath } from '../lib/learningPaths/botanicalHealth';
import {
  getRegisteredLearningPathById,
  getRegisteredLearningPathForModule,
  registeredLearningPaths,
} from '../lib/learningPathRegistry';

const BOTANICAL_PATH_ID = 'PATH:SSF:HEALTH-BOTANICAL-0001';

function assertDeepFrozen(value: unknown, path = 'root') {
  if (value === null || typeof value !== 'object') return;
  assert.ok(Object.isFrozen(value), `${path} must be frozen`);
  if (Array.isArray(value)) {
    value.forEach((item, index) => assertDeepFrozen(item, `${path}[${index}]`));
    return;
  }
  for (const [key, nested] of Object.entries(value)) {
    assertDeepFrozen(nested, `${path}.${key}`);
  }
}

test('health packet never turns lab evidence or anecdotes into medical advice', () => {
  assert.equal(botanicalHealthEvidence.medicalAdvice, false);
  assert.equal(botanicalHealthEvidence.unlocks.length, 0);
  assert.ok(botanicalHealthEvidence.claims.every((claim) => !claim.clinicalBenefitEstablished && !claim.adviceAllowed));
  assert.ok(botanicalHealthEvidence.claims.some((claim) => claim.key.includes('four-months') && claim.kind === 'unsupported-safety-claim'));
});

test('health packet and quiz are deeply frozen at runtime, not only readonly in TypeScript', () => {
  assertDeepFrozen(botanicalHealthEvidence, 'botanicalHealthEvidence');
  assertDeepFrozen(botanicalHealthQuiz, 'botanicalHealthQuiz');
  assertDeepFrozen(assessBotanicalHealthQuiz([1, 2, 0]), 'assessment');
  assertDeepFrozen(botanicalNpcKitchenScene, 'botanicalNpcKitchenScene');
  assertDeepFrozen(evaluateBotanicalNpcAnswer('npc.evidence-comparison'), 'npcAssessment');

  assert.throws(() => {
    (botanicalHealthEvidence.unlocks as unknown as string[]).push('UNL:NOX:fake');
  }, TypeError);
  assert.throws(() => {
    const claim = botanicalHealthEvidence.claims[0] as unknown as { clinicalBenefitEstablished: boolean };
    claim.clinicalBenefitEstablished = true;
  }, TypeError);
  assert.throws(() => {
    botanicalHealthQuiz[0].correctIndex = 0;
  }, TypeError);
  assert.throws(() => {
    botanicalHealthQuiz[0].options[0] = 'Manipulierte Antwort';
  }, TypeError);
  assert.throws(() => {
    (botanicalNpcKitchenScene.options as unknown as unknown[]).push('npc.injected');
  }, TypeError);
});

test('player must distinguish evidence from clinical proof and storage claims', () => {
  assert.equal(botanicalHealthQuiz.length, 3);
  for (const question of botanicalHealthQuiz) {
    assert.equal(question.options.length, 4, `${question.prompt}: exactly four options`);
    assert.ok(Number.isInteger(question.correctIndex));
    assert.ok(question.correctIndex >= 0 && question.correctIndex < question.options.length);
    assert.equal(new Set(question.options).size, 4, `${question.prompt}: options must be unique`);
    assert.ok(question.explanation && question.explanation.length > 0);
  }
  assert.equal(scoreLearningQuiz(botanicalHealthQuiz, [1, 2, 0]), 3);
  assert.deepEqual(assessBotanicalHealthQuiz([1, 2, 0]), { correct: 3, total: 3, passed: true, medicalUnlocks: [] });
  assert.equal(assessBotanicalHealthQuiz([0, 0, 0]).passed, false);
  assert.throws(() => assessBotanicalHealthQuiz([1, 2]));
  assert.throws(() => assessBotanicalHealthQuiz([1, 2, 9]));
  assert.throws(() => assessBotanicalHealthQuiz([1, 2, -1]));
});

test('botanical learning module stays staged outside the consumable registry until KG/OTA review', () => {
  assert.equal(getRegisteredLearningPathById(BOTANICAL_PATH_ID), null, 'unreviewed health path must not be learner-facing');
  assert.equal(
    getRegisteredLearningPathForModule('LRN:SSF:HEALTH-BOTANICAL-0001'),
    null,
    'unreviewed health path must not resolve through the NOXIA module index',
  );
  assert.equal(
    getRegisteredLearningPathForModule('SSF-HEALTH-BOTANICAL-0001'),
    null,
    'legacy module id must not resolve either',
  );
  assert.ok(!registeredLearningPaths.some((candidate) => candidate.id === BOTANICAL_PATH_ID));

  const path = botanicalHealthLearningPath;
  assert.equal(path.status, 'prototype');
  assert.equal(path.unlocks.length, 0, 'health education must not unlock game capabilities');
  assert.equal(path.sourceModuleId, 'SSF-HEALTH-BOTANICAL-0001');
  assert.equal(path.kxfModuleId, 'LRN:SSF:HEALTH-BOTANICAL-0001');
  assert.ok(path.suppliedBy.ssf.includes(botanicalHealthEvidence.contentKey));

  const quizSections = path.units.flatMap((unit) => unit.sections.filter((section) => section.kind === 'quiz'));
  assert.equal(quizSections.length, 1);
  const parsed = parseLearningQuiz(quizSections[0].summary);
  assert.ok(parsed, 'learning-path quiz must satisfy parseLearningQuiz');
  assert.deepEqual(
    parsed.map((question) => ({
      prompt: question.prompt,
      options: [...question.options],
      correctIndex: question.correctIndex,
      explanation: question.explanation,
    })),
    botanicalHealthQuiz.map((question) => ({
      prompt: question.prompt,
      options: [...question.options],
      correctIndex: question.correctIndex,
      explanation: question.explanation,
    })),
  );
  assert.ok(parsed.every((question) => question.options.length === 4));
  assert.equal(scoreLearningQuiz(parsed, [1, 2, 0]), 3);

  const npcSection = path.units.flatMap((unit) => unit.sections).find(
    (section) => section.interactiveId === 'EXP:HEALTH:BOTANICAL-NPC',
  );
  assert.ok(npcSection, 'claimed NPC kitchen transfer must be wired into the learning path');
  assert.equal(npcSection.kind, 'exercise');
});

test('documented export contract cannot drift from the runtime health evidence packet', () => {
  const document = readFileSync('docs/health/SSF-HEALTH-BOTANICAL-0001.md', 'utf8');
  const contractBlock = document.match(/```json\s*\n([\s\S]*?)\n```/);
  assert.ok(contractBlock, 'health doc must embed the machine-readable contract as a JSON block');
  assert.deepEqual(
    JSON.parse(contractBlock[1]),
    JSON.parse(JSON.stringify(botanicalHealthEvidence)),
    'docs/health/SSF-HEALTH-BOTANICAL-0001.md must mirror lib/health/botanicalEvidence.ts',
  );
});

test('NPC kitchen scene is deterministic and separates testimony from evidence', () => {
  assert.equal(botanicalNpcKitchenScene.options.length, 4);
  const evidenceBased = botanicalNpcKitchenScene.options.filter((option) => option.evidenceBased);
  assert.equal(evidenceBased.length, 1, 'exactly one evidence-based answer');

  const first = evaluateBotanicalNpcAnswer(evidenceBased[0].id);
  const second = evaluateBotanicalNpcAnswer(evidenceBased[0].id);
  assert.equal(first.evidenceBased, true);
  assert.ok(first.feedback.length > 40);
  assert.deepEqual(first, second, 'same answer must always produce the same feedback');

  for (const option of botanicalNpcKitchenScene.options.filter((candidate) => !candidate.evidenceBased)) {
    assert.equal(evaluateBotanicalNpcAnswer(option.id).evidenceBased, false);
  }
  assert.throws(() => evaluateBotanicalNpcAnswer('npc.unknown-answer'));
});
