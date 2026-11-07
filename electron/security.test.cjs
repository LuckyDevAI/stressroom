const { test } = require('node:test');
const assert = require('node:assert/strict');
const { isAppUrl, isExternalUrl } = require('./security.cjs');
test('Desktop navigates only within the canonical HTTPS origin', () => {
  assert.equal(isAppUrl('https://stressroom.app/auth'), true);
  assert.equal(isAppUrl('https://stressroom.app.attacker.test'), false);
  assert.equal(isAppUrl('http://stressroom.app'), false);
  assert.equal(isAppUrl('file:///etc/passwd'), false);
});
test('External links cannot launch arbitrary local protocols', () => {
  assert.equal(isExternalUrl('https://accounts.google.com'), true);
  assert.equal(isExternalUrl('mailto:stressroom@mailcripty.com'), true);
  assert.equal(isExternalUrl('javascript:alert(1)'), false);
  assert.equal(isExternalUrl('file:///etc/passwd'), false);
  assert.equal(isExternalUrl('custom:run'), false);
});