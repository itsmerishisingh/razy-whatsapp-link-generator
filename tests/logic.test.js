const test = require('node:test');
const assert = require('node:assert/strict');
const W = require('../src/logic.js');

test('normalizePhone strips symbols and 00 prefix', () => {
  assert.equal(W.normalizePhone('+91 98765-43210'), '919876543210');
  assert.equal(W.normalizePhone('0091 98765 43210'), '919876543210');
  assert.equal(W.normalizePhone('(415) 555-0132'), '4155550132');
});

test('validatePhone accepts international numbers', () => {
  assert.equal(W.validatePhone('919876543210').ok, true);
  assert.equal(W.validatePhone('+1 415 555 0132').ok, true);
});

test('validatePhone rejects short, long and leading-zero numbers', () => {
  assert.equal(W.validatePhone('12345').ok, false);
  assert.equal(W.validatePhone('1234567890123456').ok, false);
  assert.equal(W.validatePhone('09876543210').ok, false);
  assert.equal(W.validatePhone('').ok, false);
});

test('buildLink encodes the prefilled message', () => {
  const r = W.buildLink('+91 98765 43210', 'Hello! Price & details?');
  assert.equal(r.ok, true);
  assert.equal(r.url, 'https://wa.me/919876543210?text=Hello!%20Price%20%26%20details%3F');
});

test('buildLink without a message has no query string', () => {
  assert.equal(W.buildLink('919876543210', '  ').url, 'https://wa.me/919876543210');
});

test('buildLink returns an error for a bad number', () => {
  const r = W.buildLink('123', 'hi');
  assert.equal(r.ok, false);
  assert.match(r.error, /too short/);
});

test('buildButtonHtml escapes label and keeps the link', () => {
  const r = W.buildButtonHtml('919876543210', 'Hi <there>', 'Chat <now>');
  assert.equal(r.ok, true);
  assert.match(r.html, /https:\/\/wa\.me\/919876543210\?text=Hi%20%3Cthere%3E/);
  assert.match(r.html, /Chat &lt;now&gt;/);
  assert.doesNotMatch(r.html, /Chat <now>/);
});

test('templates and message stats', () => {
  assert.ok(W.TEMPLATES.general.length > 10);
  assert.deepEqual(W.messageStats('one two\nthree'), { characters: 13, words: 3, lines: 2 });
  assert.deepEqual(W.messageStats(''), { characters: 0, words: 0, lines: 0 });
});
