const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');

const root = join(__dirname, '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const script = readFileSync(join(root, 'app.js'), 'utf8');
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));

test('the foundation lessons and partner-only serve are present without JavaScript', () => {
  for (const id of ['pickup', 'stall', 'circle', 'bag']) assert(ids.has(id));
  assert(html.indexOf('id="circle"') < html.indexOf('id="stall"'));
  assert.match(html, /Serve to yourself\./);
  assert.match(html, /Always serve to someone else\./);
  assert.match(html, /Start and restart on the ground/);
  assert.match(html, /Feet only\./);
  assert.match(html, /loose sand fill/);
  assert.match(html, /falling egg/);
  assert.match(html, /45°/);
  assert.doesNotMatch(html.split('<section')[1], /\bhands?\b/i);
});

test('printed and previous lesson destinations still resolve', () => {
  const routes = new Map([...script.matchAll(/\['([^']+)', '([^']+)'\]/g)]
    .map(([, from, to]) => [from, to]));
  for (const old of ['start', 'tricks', 'drop', 'trick-map', 'challenges', 'both', 'pop', 'together', 'pass', 'serve']) {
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

test('illustrated tricks are accessible from the guide and open at full size', () => {
  for (const [id, file] of [['stall', 'fb-toe-stall-v4.webp'], ['transfer', 'fb-transfer-v1.webp'], ['side-stall', 'fb-side-stall-v2.webp'],
    ['circle', 'fb-toe-serve-v2.webp'], ['inside-kick', 'fb-inside-kick-v1.webp'],
    ['pendulum', 'fb-pendulum-v1.webp'], ['around-the-world', 'fb-around-v1.webp']]) {
    assert(html.includes('href="#' + id + '"'));
    const lesson = html.split('id="' + id + '"')[1].split('</section>')[0];
    assert(lesson.includes('href="assets/' + file + '"'));
    assert(lesson.includes('src="assets/' + file + '"'));
    assert.match(lesson, /alt="[^"]+"/);
  }
});

test('each trick has three cues and a direct link', () => {
  const moves = html.split('<section').slice(1).filter(s => !s.includes('class="lesson bag"'));
  assert(moves.length >= 7);
  for (const section of moves) {
    const id = section.match(/id="([^"]+)"/)[1];
    assert(html.includes('href="#' + id + '"'));
    assert.equal(section.match(/<li>/g).length, 3);
    assert.equal(section.match(/<span>/g).length, 3);
  }
  assert(!html.includes('.mp4'));
});

test('the reader pairs three named poses with each three-panel image', () => {
  assert.match(html, /<dialog id="reader"/);
  for (const section of html.split('<section').slice(1).filter(s => s.includes('figcaption'))) {
    assert.equal(section.match(/<span>[^<]+<\/span>/g).length, 3);
    const [, width, height] = section.match(/width="(\d+)" height="(\d+)"/);
    assert([1, 2].includes(Number(height) * 3 / Number(width)));
    assert(section.includes('aria-label="Enlarge'));
  }
});
