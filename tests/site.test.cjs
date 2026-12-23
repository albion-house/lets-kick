const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');

const root = join(__dirname, '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const script = readFileSync(join(root, 'app.js'), 'utf8');
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));

test('the foundation lessons and partner-only serve are present without JavaScript', () => {
  for (const id of ['pickup', 'stall', 'circle']) assert(ids.has(id));
  assert.match(html, /Always serve it to the other person, never to yourself\./);
  assert.match(html, /falling egg/);
  assert.match(html, /45°/);
  assert.doesNotMatch(html, /\b(hand|hands|hand-drop|hand-toss)\b/i);
});

test('printed and previous lesson destinations still resolve', () => {
  const routes = new Map([...script.matchAll(/\['([^']+)', '([^']+)'\]/g)]
    .map(([, from, to]) => [from, to]));
  for (const old of ['start', 'tricks', 'drop', 'trick-map', 'challenges', 'both', 'pop', 'together', 'pass']) {
    assert(ids.has(routes.get(old)), old);
  }
});

test('all local links and image references exist', () => {
  for (const [, attribute] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    if (attribute.startsWith('#')) assert(ids.has(attribute.slice(1)), attribute);
    else assert(existsSync(join(root, attribute.split('?')[0])), attribute);
  }
  const proof = readFileSync(join(root, 'guides', 'lets-kick-foundations.pdf'));
  assert.equal(proof.subarray(0, 4).toString(), '%PDF');
});
