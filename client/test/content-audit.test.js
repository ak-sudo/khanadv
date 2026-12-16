import assert from 'node:assert/strict';
import { test } from 'node:test';
import { demoTestimonials } from '../src/content/testimonials.demo.js';
import { collectUnverified, FORBIDDEN } from '../scripts/content-audit.mjs';

const forbidden = (text) => FORBIDDEN.some((re) => re.test(text));

test('demo testimonials are always caught by the production output scan', () => {
  for (const t of demoTestimonials) assert.ok(forbidden(t.quote), t.id);
});

test('superlatives and placeholders are caught', () => {
  for (const s of ["India's best lawyers", 'No. 1 firm', 'Most cases handled', 'Lorem ipsum', 'TODO: verify', 'XX cases']) {
    assert.ok(forbidden(s), s);
  }
});

test('ordinary legal citations are not false positives', () => {
  for (const s of ['Act No. 15 of 1962', 'section 129E', 'No. 10 of 2023']) assert.equal(forbidden(s), false, s);
});

test('unverified content is reported, including the missing fourth advocate and stats', async () => {
  const { blocking } = await collectUnverified();
  const paths = blocking.map((i) => i.path);
  assert.ok(paths.includes('fourthAdvocate'));
  assert.ok(paths.some((p) => p.startsWith('home.stats')));
  assert.ok(paths.some((p) => p.includes('review.reviewedBy')));
});
