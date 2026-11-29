import assert from 'node:assert/strict';
import test from 'node:test';
import { normalisePrerequisite } from '../lib/prerequisites';

test('KG-Exportformat: from/to-Kante DOCUMENT_REQUIRES_DOMAIN wird als Voraussetzung gelesen', () => {
  const result = normalisePrerequisite({
    id: 'REQ:OTA-SCI-0083-2026-DE:KD-GEO-SEISM:N2:READ',
    type: 'Prerequisite',
    from: 'OTA-SCI-0083-2026-DE',
    relation: 'DOCUMENT_REQUIRES_DOMAIN',
    to: 'KD:GEO-SEISM',
    level: 'N2',
    purpose: 'read',
  } as never);
  assert.ok(result, 'Voraussetzung darf nicht verworfen werden');
  assert.equal(result.documentId, 'OTA-SCI-0083-2026-DE');
  assert.equal(result.domainId, 'KD:GEO-SEISM');
  assert.equal(result.code, 'GEO-SEISM');
  assert.equal(result.level, 'N2');
  assert.equal(result.purpose, 'read');
});

test('ältere Felder documentId/domainId funktionieren weiter', () => {
  const result = normalisePrerequisite({ documentId: 'DOC:OTA:X', domainId: 'KD:PHYS-QM:N2' } as never);
  assert.ok(result);
  assert.equal(result.documentId, 'DOC:OTA:X');
  assert.equal(result.code, 'PHYS-QM');
  assert.equal(result.level, 'N2');
});

test('fremde Relationen werden nicht als Dokument-Voraussetzung gelesen', () => {
  assert.equal(
    normalisePrerequisite({ from: 'A', to: 'B', relation: 'SOMETHING_ELSE', level: 'N1' } as never),
    null
  );
});
