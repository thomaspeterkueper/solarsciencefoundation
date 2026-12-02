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

test('legacy privacy URLs resolve to the single privacy route without duplicate claims', () => {
  const legacy = readFileSync('app/de/datenschutz/page.tsx', 'utf8');
  assert.match(legacy, /permanentRedirect\('\/legal\/privacy'\)/);
  assert.doesNotMatch(legacy, /Auftragsverarbeitungsvertrag|6 Monaten|EU-Region/);
  for (const path of ['app/datenschutz/page.tsx', 'app/en/privacy/page.tsx']) {
    assert.match(readFileSync(path, 'utf8'), /redirect\('\/de\/datenschutz'\)/);
  }
});

 test('imprint aliases and footer use one local legal destination', () => {
  for (const path of ['app/de/impressum/page.tsx', 'app/impressum/page.tsx', 'app/en/impressum/page.tsx']) {
    assert.ok(readFileSync(path, 'utf8').includes("permanentRedirect('/imprint')"));
  }
  const footer = readFileSync('components/SiteFooter.tsx', 'utf8');
  for (const href of ['/imprint', '/legal/privacy', '/de/nutzungsbedingungen']) assert.ok(footer.includes('href="' + href + '"'));
  assert.ok(readFileSync('app/imprint/page.tsx', 'utf8').includes('§ 5 DDG'));
});

 test('canonical German legal routes declare language before hydration and after navigation', () => {
  for (const path of ['app/imprint/page.tsx', 'app/legal/privacy/page.tsx']) {
    assert.match(readFileSync(path, 'utf8'), /<main[^>]*lang="de"/);
  }
  const sync = readFileSync('components/LocaleDocumentSync.tsx', 'utf8');
  for (const route of ['/imprint', '/legal/privacy']) assert.ok(sync.includes("pathname === '" + route + "'"));
});
