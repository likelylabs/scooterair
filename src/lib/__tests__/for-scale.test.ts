// The English "for scale" line (SPEC-FACTS §2): NT$1,000 at the Central Bank rate of the data,
// rounded to the dollar, dated with the rate's own day, which is the watched fact's read day.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { forScale, SCALE_NTD } from '../for-scale.ts';
import { facts } from '../../data/facts.ts';

test('for-scale: NT$1,000 at the data rate, rounded to the nearest dollar', () => {
  const s = forScale();
  const rate = (facts['econ-usd-rate-2026-11-27'].data as Record<string, { value: number }>).ntdPerUsd.value;
  assert.equal(s.ntd, SCALE_NTD);
  assert.equal(s.usd, Math.round(SCALE_NTD / rate));
  assert.equal(s.usd, 30); // 1,000 / 32.935 = 30.36 on the data as committed
  assert.equal(s.day, '2026-11-27');
});
