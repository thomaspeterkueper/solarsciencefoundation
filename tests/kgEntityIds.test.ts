import assert from 'node:assert/strict';
import test from 'node:test';
import { isKgEntityId, kgEntityIds } from '../lib/kgEntityIds';
import { registeredLearningPaths } from '../lib/learningPathRegistry';

test('KG-Kennungen werden erkannt (noxiagame #1418)', () => {
  for (const id of ['PHY-L1-000030', 'CON:L1:kraft', 'KD:PHYS:N1', 'LRN:SSF:NOX-RESOURCE-EXTRACTION', 'DOC:L1:tacitus-annalen-2-42', 'CON:MAT:L0:place-value']) {
    assert.ok(isKgEntityId(id), id);
  }
});

test('Links, Freitext und Kandidaten sind keine KG-Kennungen (noxiagame #1418)', () => {
  for (const value of [
    'https://github.com/thomaspeterkueper/kueper-knowledge-graph/issues/370 (kanonische Zuordnung ausstehend)',
    'Kanonische Chemie- und Physik-Domänen',
    'Kandidat CON:ENG:assembly-sequence',
    'KD:KON:N1 und die dafür freigegebenen kanonischen Concept-Identitäten',
    '', 42, null
  ]) {
    assert.equal(isKgEntityId(value), false, String(value));
  }
  assert.deepEqual(kgEntityIds(['CON:L1:kraft', 'Freitext', 'CON:L1:kraft', 'KD:PHYS:N1']), ['CON:L1:kraft', 'KD:PHYS:N1']);
  assert.deepEqual(kgEntityIds(undefined), []);
});

test('kein registrierter Lernpfad liefert Links als sourceEntityIds (noxiagame #1418)', () => {
  for (const path of registeredLearningPaths) {
    for (const id of kgEntityIds(path.suppliedBy?.knowledgeGraph)) {
      assert.ok(!/\s|:\/\//.test(id), `${path.id}: ${id}`);
    }
  }
  const researchMethods = registeredLearningPaths.find(p => p.id === 'PATH:SSF:RESEARCH-METHODS-0001');
  if (researchMethods) assert.deepEqual(kgEntityIds(researchMethods.suppliedBy?.knowledgeGraph), []);
});
