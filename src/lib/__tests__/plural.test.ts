// node --test: an English count of one takes the singular on every page (SPEC-R3A B2: "1 months from
// now" in the near-miss box of /electric/). The page fills share `singularOne` from _copy.ts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fill, singularOne } from '../../i18n/pages/_copy.ts';
import electric from '../../i18n/pages/electric.ts';

test('a count of 1 takes the singular in English; other counts and Chinese are unchanged', () => {
  const en = electric.result.nearMiss.en;
  assert.match(fill(en, { years: 10, date: 'December 5, 2026', n: 1, deadline: 'December 31, 2026' }), /, 1 month from now,/);
  assert.match(fill(en, { years: 10, date: 'February 5, 2027', n: 3, deadline: 'December 31, 2026' }), /, 3 months from now,/);
  assert.equal(singularOne('1 days left; 11 months; 21 days; 0.1 hours; 1 spots'), '1 day left; 11 months; 21 days; 0.1 hours; 1 spot');
  assert.equal(fill(electric.result.nearMiss['zh-TW'], { years: 10, date: '2026 年 12 月 5 日', n: 1, deadline: '2026 年 12 月 31 日' }).includes('還要 1 個月'), true);
});
