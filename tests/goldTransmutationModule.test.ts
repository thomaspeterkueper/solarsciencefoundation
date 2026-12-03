import test from 'node:test';
import assert from 'node:assert/strict';
import { getModuleById, learningModules } from '../lib/modules';
import { draftLearningModules } from '../lib/draftModules';

const ID = 'PHY-L1-000031';

function findDraft() {
  return draftLearningModules.find((module) => module.id === ID);
}

test('gold lesson stays out of the released module registry until its KG gate is met', () => {
  assert.equal(getModuleById(ID), null, 'draft lesson must not resolve through getModuleById');
  assert.equal(
    learningModules.filter((module) => module.id === ID).length,
    0,
    'draft lesson must not be part of the released learningModules registry'
  );

  const module = findDraft();
  assert.ok(module);
  assert.equal(module.lifecycle, 'draft');
  assert.match(module.releaseGate, /KG PR #261/);
});

test('gold draft makes no canonical KG concept claim before the mapping is verified', () => {
  const module = findDraft();
  assert.ok(module);
  assert.equal(module.provenance, 'unverified');
  assert.equal(module.source.authority, 'DOC:KUE:KUE-SCI-0100-2026-DE');
  assert.deepEqual(module.source.kxfEntityIds, []);
});

test('gold draft provides four well-formed science questions', () => {
  const module = findDraft();
  assert.ok(module);
  assert.equal(module.exercises.length, 4);
  for (const item of module.exercises) {
    assert.equal(item.type, 'single_choice');
    assert.equal(item.options.length, 4);
    assert.ok(Number.isInteger(item.correctOption));
    assert.ok(item.correctOption >= 0 && item.correctOption < item.options.length);
    assert.ok(item.options[item.correctOption].length > 0);
  }
  assert.deepEqual(module.exercises.map((x) => x.correctOption), [0, 0, 1, 2]);
});

test('draft gold lesson cannot grant a game unlock', () => {
  const module = findDraft();
  assert.ok(module);
  assert.deepEqual(module.unlocks, []);
});
