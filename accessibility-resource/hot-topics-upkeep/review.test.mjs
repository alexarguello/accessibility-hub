// Run with: npm run test:hot-topics
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CONFIG_PATH, parseDate, ageInDays, validate, dueCards, issueBody } from './review.mjs';

const card = (over = {}) => ({ label: 'ARIA Roles', type: 'concept', link: '/docs/x', lastReviewed: '2026-12-30', ...over });
const config = (topics) => ({ reviewAfterDays: 90, topics });

test('parseDate accepts real dates only', () => {
  assert.ok(!Number.isNaN(parseDate('2026-12-30')));
  for (const bad of ['2026-02-31', '30/12/2026', '2026-1-5', '', undefined, 20261230]) {
    assert.ok(Number.isNaN(parseDate(bad)), `${bad} should be rejected`);
  }
});

test('ageInDays counts whole days', () => {
  assert.equal(ageInDays('2026-12-30', '2026-12-30'), 0);
  assert.equal(ageInDays('2026-12-30', '2027-03-30'), 90);
});

test('a well-formed config has no errors', () => {
  assert.deepEqual(validate(config([card()]), '2026-12-30'), []);
});

test('missing, malformed and future dates are errors', () => {
  assert.match(validate(config([card({ lastReviewed: undefined })]), '2026-12-30')[0], /missing/);
  assert.match(validate(config([card({ lastReviewed: 'Dec 2026' })]), '2026-12-30')[0], /not a date/);
  assert.match(validate(config([card({ lastReviewed: '2027-01-01' })]), '2026-12-30')[0], /future/);
});

test('unknown type and duplicate cards are errors', () => {
  assert.match(validate(config([card({ type: 'event' })]), '2026-12-30')[0], /type/);
  assert.match(validate(config([card(), card()]), '2026-12-30')[0], /more than once/);
});

test('a card is due only after reviewAfterDays, oldest first', () => {
  const c = config([
    card({ label: 'Day 90', lastReviewed: '2026-12-30' }),
    card({ label: 'Day 91', lastReviewed: '2026-12-29' }),
    card({ label: 'Day 200', lastReviewed: '2026-09-11' }),
  ]);
  assert.deepEqual(dueCards(c, '2027-03-30').map((t) => t.label), ['Day 200', 'Day 91']);
});

test('the issue text lists every due card', () => {
  const c = config([card({ lastReviewed: '2026-01-01' })]);
  const body = issueBody(dueCards(c, '2026-12-30'), c, 'https://example.org/site');
  assert.match(body, /\| ARIA Roles \| 2026-01-01 \| 363 \| https:\/\/example\.org\/site\/docs\/x \|/);
  assert.match(body, /<!-- due-cards: ARIA Roles -->/);
});

test('the real card file is valid', () => {
  const real = JSON.parse(readFileSync(CONFIG_PATH, 'utf8'));
  assert.deepEqual(validate(real, new Date().toISOString().slice(0, 10)), []);
});
