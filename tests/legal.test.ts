import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fetchLegalContent, getLegalProjectInfo, buildConfirmSignupEmailText } from '../lib/legal';

test('legal contact and signup content are available without network', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => { throw new Error('network disabled'); };
  try {
    const legal = await fetchLegalContent();
    const info = await getLegalProjectInfo();
    assert.ok(legal.impressum.name);
    assert.ok(legal.impressum.address);
    assert.match(legal.impressum.email, /@/);
    assert.equal(info.contactEmail, legal.impressum.email);
    assert.equal(info.postalAddress, legal.impressum.address);
    assert.match(buildConfirmSignupEmailText(info, 'de'), /Registrierung/);
    assert.ok(buildConfirmSignupEmailText(info, 'en').includes(info.contactEmail));
  } finally { globalThis.fetch = original; }
});

test('public privacy route does not render legacy cross-project snapshot or approval status', () => {
  const route = readFileSync('app/legal/privacy/page.tsx', 'utf8');
  assert.match(route, /export const metadata/);
  assert.doesNotMatch(route, /fetchLegalContent|legalSnapshot\.privacy|draft_productive|nicht juristisch freigegeben|Rechtlicher Inhalt konnte/i);
});
