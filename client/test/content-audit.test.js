import assert from 'node:assert/strict';
import { test } from 'node:test';
import { collectUnverified, FORBIDDEN } from '../scripts/content-audit.mjs';

const forbidden = (text) => FORBIDDEN.some((re) => re.test(text));

test('the old demo-review wording is still caught by the production output scan', () => {
  assert.ok(forbidden('Demo review. This placeholder shows how a comment would appear.'));
});

test('superlatives and placeholders are caught', () => {
  for (const s of ["India's best lawyers", 'No. 1 firm', 'Most cases handled', 'Lorem ipsum', 'TODO: verify', 'XX cases']) {
    assert.ok(forbidden(s), s);
  }
});

test('ordinary legal citations are not false positives', () => {
  for (const s of ['Act No. 15 of 1962', 'section 129E', 'No. 10 of 2023']) assert.equal(forbidden(s), false, s);
});

test('all client content is confirmed, so the production build is not blocked', async () => {
  const { blocking } = await collectUnverified();
  assert.deepEqual(blocking.map((i) => i.path), []);
});
