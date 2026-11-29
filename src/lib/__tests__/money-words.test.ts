// The money-word guard (SPEC-MONEY §5.3, scripts/money-words.mjs): its patterns, and the pass
// failing on a banned word put into a temp copy of electric.ts.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { moneyWordHits, PENDING, scanMoneyWords, tCalls } from '../../../scripts/money-words.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
type Hit = { id: string; word: string; locale: string };

test('the banned money words, and the right words they leave alone', () => {
  const words = (t: string, l: string) => moneyWordHits(t, l).map((h: { word: string }) => h.word);
  assert.deepEqual(words('電費和燃料費', 'zh-TW'), ['燃料費']);
  assert.deepEqual(words('電費和燃料使用費', 'zh-TW'), []);
  assert.deepEqual(words('第 36 個月回本', 'zh-TW'), ['回本']);
  assert.deepEqual(words('要多少電錢', 'zh-TW'), ['電錢']);
  assert.deepEqual(words('建議售價', 'zh-TW'), ['建議售價']);
  assert.deepEqual(words('原價', 'zh-TW'), []);
  assert.deepEqual(words('It evens out in month 36', 'en'), ['evens out']);
  assert.deepEqual(words('The petrol scooter is dearer', 'en'), ['petrol', 'dearer']);
  assert.deepEqual(words('subsidy places left', 'en'), ['subsidy places']);
  assert.deepEqual(words('Licence tax', 'en'), ['licence tax']);
  assert.deepEqual(words('The gasoline scooter costs more; break even in month 36; subsidy spots', 'en'), []);
});

test('round 3 (SPEC-R3A B5): swap money words, and the pass reads facts-economics, series and the chart strings', async () => {
  const words = (t: string, l: string) => moneyWordHits(t, l).map((h: { word: string }) => h.word);
  assert.deepEqual(words('不必付電池月租', 'zh-TW'), ['電池月租']);
  assert.deepEqual(words('不必付換電費；換電月租', 'zh-TW'), []);
  assert.deepEqual(words('charging or battery rental', 'en'), ['battery rental']);
  assert.deepEqual(words('Kaohsiung battery-rental top-up', 'en'), ['battery rental']);
  assert.deepEqual(words('a swap subscription costs more', 'en'), ['subscription']);
  assert.deepEqual(words('swap fees on a monthly swap plan', 'en'), []);
  // fix pass (review findings 2, 14): other words for the same swap money
  assert.deepEqual(words('差距主要來自充電或電池租用費', 'zh-TW'), ['電池租用']);
  assert.deepEqual(words('混合了換電訂閱和插電的車主', 'zh-TW'), ['換電訂閱']);
  assert.deepEqual(words('訂閱換電與插電車主', 'zh-TW'), ['換電訂閱']);
  assert.deepEqual(words('花在充電或租電池的錢', 'zh-TW'), ['電池租用']);
  assert.deepEqual(words('mixing swap subscribers and plug-in owners', 'en'), ['swap subscriber']);
  assert.deepEqual(words('charged at home with no battery plan', 'en'), ['battery plan']);
  // a plan's own name and the company's subscriber count stay
  assert.deepEqual(words('Ionex dual-battery plan 399; 684,000 subscribers; 訂閱用戶', 'en'), []);
  assert.deepEqual(words('684,000 名訂閱用戶', 'zh-TW'), []);
  const { MONEY_MODULES } = await import('../../../scripts/money-words.mjs');
  assert.deepEqual(MONEY_MODULES, ['src/data/facts-economics.ts', 'src/data/series.ts', 'src/components/charts/strings.ts']);
  const r = await scanMoneyWords({ root, pages: [], econ: false, calc: false });
  for (const p of ['data/facts-economics.', 'data/series.', 'components/charts/strings.']) assert.ok(r.strings > 0 && (await scanMoneyWords({ root, pages: [], econ: false, calc: false, modules: [`src/${p.replace(/\.$/, '')}.ts`] })).strings > 0, p);
});

test('t() calls are read from calculator sources', () => {
  const s = tCalls("const A = t('燃料費（x）', 'Fuel-use fee'); item(t(`第${n}月`, `month ${n}`));", 'src/lib/calc/x.ts');
  assert.equal(s.length, 2);
  assert.equal(s[0].text['zh-TW'], '燃料費（x）');
  assert.equal(s[1].text.en, 'month ${n}');
});

test('calculator sources: L10n object literals are read too, in either key order', () => {
  const s = tCalls("const A = { 'zh-TW': '電池錢', en: 'battery money' }; const B = { en: 'It evens out', 'zh-TW': '打平' }; const F = { en: new Intl.NumberFormat('en-US'), 'zh-TW': x };", 'src/lib/calc/x.ts');
  assert.equal(s.length, 2);
  assert.deepEqual(s[0].text, { 'zh-TW': '電池錢', en: 'battery money' });
  assert.deepEqual(s[1].text, { 'zh-TW': '打平', en: 'It evens out' });
  assert.deepEqual(moneyWordHits(s[1].text.en, 'en').map((h: { word: string }) => h.word), ['evens out']);
});

test('the pass fails on 「電費和燃料費」 in a temp copy of electric.ts', async () => {
  const tmp = mkdtempSync(join(tmpdir(), 'money-words-'));
  try {
    mkdirSync(join(tmp, 'src/i18n/pages'), { recursive: true });
    copyFileSync(join(root, 'src/i18n/pages/_copy.ts'), join(tmp, 'src/i18n/pages/_copy.ts'));
    const src = readFileSync(join(root, 'src/i18n/pages/electric.ts'), 'utf8');
    const before = await scanMoneyWords({ root: tmp, pages: [], econ: false, calc: false });
    assert.equal(before.hits.length, 0);
    writeFileSync(join(tmp, 'src/i18n/pages/electric.ts'), src.replace(/\n  open: \{\n/, "\n  open: {\n    probe: { 'zh-TW': '電費和燃料費', en: 'Electricity and the road-use fee' },\n"));
    const r = await scanMoneyWords({ root: tmp, pages: ['electric'], econ: false, calc: false });
    assert.ok(r.hits.some((h: Hit) => h.id === 'electric.open.probe' && h.word === '燃料費' && h.locale === 'zh-TW'));
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('a glossaryMoney exception that no longer matches is stale', async () => {
  const r = await scanMoneyWords({ root, pages: [], econ: false, calc: true, allow: [{ id: 'src/lib/calc/nowhere.ts:x', word: '牌照稅', reason: 'test' }] });
  assert.equal(r.stale.length, 1);
});

test('the pass is switched on in check-copy, and the tree has no banned money word', async () => {
  assert.match(readFileSync(join(root, 'scripts/check-copy.mjs'), 'utf8'), /^const MONEY_GLOSSARY_ENFORCED = true;$/m);
  const allow = JSON.parse(readFileSync(join(root, 'src/i18n/copy-allowlist.json'), 'utf8')).glossaryMoney ?? [];
  const r = await scanMoneyWords({ root, allow });
  assert.deepEqual(r.hits.map((h: Hit) => `${h.id} ${h.word}`), []);
  assert.deepEqual(r.stale, []);
  assert.deepEqual(r.pendingBad, []);
  // what waits is only the media lane's (film and share cards), and every pending entry still matches
  for (const h of r.pending as Hit[]) assert.match(h.id, /^(film|share)\./);
  assert.equal(new Set((r.pending as Hit[]).map((h) => `${h.id} ${h.word}`)).size, PENDING.entries.length);
  // the media lane is merged and rewrote its strings: nothing waits any more, and nothing may be added
  assert.deepEqual(PENDING.entries, []);
  assert.deepEqual(r.pending, []);
});

test('a pending entry outside the film and the share cards, or one that no longer matches, fails', async () => {
  const pending = { ...PENDING, entries: [{ id: 'electric.open.title', word: 'petrol' }, { id: 'film.nowhere', word: 'petrol' }] };
  const r = await scanMoneyWords({ root, pages: ['electric', 'film'], econ: false, calc: false, pending });
  assert.deepEqual(r.pendingBad.map((e: { id: string }) => e.id).sort(), ['electric.open.title', 'film.nowhere']);
  assert.match(r.pendingBad.find((e: { id: string }) => e.id === 'electric.open.title')?.why ?? '', /out of scope/);
});

test('round 2 patterns: the price after subsidies is never "what you pay on the day"', () => {
  const words = (t: string, l: string) => moneyWordHits(t, l).map((h: { word: string }) => h.word);
  assert.deepEqual(words('電動機車實付價格', 'zh-TW'), ['實付']);
  assert.deepEqual(words('買的那天差多少', 'zh-TW'), ['買的那天']);
  assert.deepEqual(words('Price paid', 'en'), ['price paid']);
  assert.deepEqual(words('What you pay on the day you buy', 'en'), ['price paid']);
  assert.deepEqual(words('扣完補助的車價', 'zh-TW'), []);
  assert.deepEqual(words('Price after subsidies; costs less to buy; pay up front at the dealer', 'en'), []);
});
