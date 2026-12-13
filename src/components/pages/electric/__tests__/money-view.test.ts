// The money answer's words on /electric/ (SPEC-MONEY §9–§13, tests T2, T3, T5, T7, T8, T11, T13,
// T14, T19): the cards, the sticky bar, the dated list and the scrap note, from moneyAnswer().
// Run: node --test 'src/components/pages/electric/__tests__/*.test.ts'

import { register } from 'node:module';
import { test } from 'node:test';
import assert from 'node:assert/strict';

register(
  'data:text/javascript,' +
    encodeURIComponent(`export async function resolve(s, c, n) { try { return await n(s, c); } catch (e) { if (s.startsWith('.')) { for (const x of ['.ts', '/index.ts']) { try { return await n(s + x, c); } catch {} } } throw e; } }`),
);

const M = await import('../model.ts');
const V = await import('../opening-view.ts');
const { moneyAnswer, datesOn } = await import('../../../../lib/money-answer.ts');
const { econData } = await import('../../../../data/econ/index.ts');
const { default: electric } = await import('../../../../i18n/pages/electric.ts');
const { localize } = await import('../../../../i18n/pages/_copy.ts');

const W = { 'zh-TW': M.moneyWords('zh-TW', econData), en: M.moneyWords('en', econData) };
const R = { 'zh-TW': localize(electric, 'zh-TW').result, en: localize(electric, 'en').result };
const D = '2026-11-28';
const text = (h: string) => h.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ');
const sp = (x: string) => x.replace(/\u00a0/g, ' ');
const all = (loc: 'zh-TW' | 'en', a: ReturnType<typeof moneyAnswer>) =>
  text(V.moneyCardsHtml(loc, W[loc], a, { bars: true, working: true }) + V.underFiveHtml(loc, W[loc], a) + V.datesHtml(loc, W[loc], datesOn(a.dates, a.date), a)) + V.barText(loc, R[loc].barShort as never, a) + V.spokenText(loc, R[loc].spoken as never, a);

test('T2: the default case, card by card', () => {
  const a = moneyAnswer({ county: 'new-taipei', scrap: 'yes', km: 300, charge: 'no', date: D }, 'zh-TW');
  const t = sp(all('zh-TW', a));
  assert.match(t, /電動機車便宜 2,120 元/);
  assert.match(t, /到車行要先付：電動機車 59,980 元，燃油機車 53,000 元。核准以後，電動機車再領到 15,400 元，燃油機車再領到 6,300 元。/);
  assert.match(t, /五年加起來，電動機車多花約 11,482 元/);
  assert.match(t, /燃油機車比較省：從第 16 個月起（約 1 年 4 個月），電動機車加起來比較貴。/);
  // "Ways to pay less" leads with the home-charging line, in its opposite form
  assert.match(t, /能在家充電（或電池拆得下來、帶進屋裡充）的話：ZAU ES-1000（綠牌）比燃油機車貴 7,900 元，但騎五年少花約 5,309 元。/);
  assert.match(t, /要和 125cc 一樣掛白牌的話：/);
  assert.equal(sp(V.barText('zh-TW', R['zh-TW'].barShort as never, a)), '車價便宜 2,120 元‧五年多花約 11,482 元');
});

test('T3: no break-even in five years is said as such', () => {
  const a = moneyAnswer({ county: 'taipei', scrap: 'yes', km: 150, charge: 'yes', date: D }, 'zh-TW');
  assert.match(sp(all('zh-TW', a)), /燃油機車比較省：五年內打不平。/);
});

test('T5: card 3 follows the five-year verdict', () => {
  const a = moneyAnswer({ county: 'taipei', scrap: 'no', km: 300, charge: 'no', date: D }, 'zh-TW');
  assert.equal(a.fiveVerdict, 'same');
  assert.match(all('zh-TW', a), /兩種差不多：/);
  assert.doesNotMatch(all('zh-TW', a), /電動機車比較省：/);
});

test('T7: Keelung: the bar starts 車價差不多 and the list names Keelung’s own end', () => {
  const a = moneyAnswer({ county: 'keelung', scrap: 'yes', km: 300, charge: 'no', date: D }, 'zh-TW');
  assert.ok(V.barText('zh-TW', R['zh-TW'].barShort as never, a).startsWith('車價差不多'));
  assert.match(sp(all('zh-TW', a)), /11 月 30 日：基隆市自己的補助到這天/);
});

test('T8: the five-year pick is a lever, in its "also" form', () => {
  const a = moneyAnswer({ county: 'new-taipei', scrap: 'no', km: 800, charge: 'no', date: D }, 'zh-TW');
  assert.match(sp(all('zh-TW', a)), /電動機車裡騎五年最省的一輛：Gogoro EZZY（綠牌）比燃油機車便宜 2,520 元，騎五年也少花約 10,355 元。/);
});

test('T11, T19: from 1 December the unchecked offers are said, by the sign of the price gap', async () => {
  // on the dataset before the December 2026 dealer-offer re-check: the live data was re-checked on
  // 2026-12-01, so it says nothing about unchecked offers that day
  const { beforeDecemberRecheck } = await import('../../../../lib/__tests__/pre-recheck.ts');
  const PRE = beforeDecemberRecheck(econData);
  const live = moneyAnswer({ county: 'new-taipei', scrap: 'yes', km: 300, charge: 'no', date: '2026-12-01' }, 'zh-TW');
  assert.doesNotMatch(all('zh-TW', live), /還沒查|可能比這裡/);
  const less = moneyAnswer({ county: 'new-taipei', scrap: 'yes', km: 300, charge: 'no', date: '2026-12-01' }, 'zh-TW', PRE);
  assert.match(all('zh-TW', less), /電動機車省下的錢可能比這裡少/);
  // T19 named the home-charged case; on the data as it stands its gap turns negative on 12-01, so the white-plate home-charged case stands in
  const more = moneyAnswer({ county: 'new-taipei', scrap: 'yes', km: 300, charge: 'yes', plate: 'heavy', date: '2026-12-01' }, 'zh-TW', PRE);
  assert.ok(more.car >= 0, String(more.car));
  assert.match(all('zh-TW', more), /電動機車多付的錢可能比這裡多/);
});

test('T13: what scrapping does', () => {
  const yes = moneyAnswer({ county: 'new-taipei', scrap: 'yes', km: 300, charge: 'no', date: D }, 'zh-TW');
  const no = moneyAnswer({ county: 'new-taipei', scrap: 'no', km: 300, charge: 'no', date: D }, 'zh-TW');
  assert.match(sp(V.scrapText('zh-TW', W['zh-TW'], 'yes', no, yes)), /電動機車少付的錢，從 3,688 元變成 2,120 元。/);
  const yesH = moneyAnswer({ county: 'new-taipei', scrap: 'yes', km: 300, charge: 'yes', date: D }, 'zh-TW');
  const noH = moneyAnswer({ county: 'new-taipei', scrap: 'no', km: 300, charge: 'yes', date: D }, 'zh-TW');
  assert.match(sp(V.scrapText('zh-TW', W['zh-TW'], 'yes', noH, yesH)), /電動機車多付的錢，從 4,500 元變成 7,900 元。/);
});

test('T14: no unfilled token, −0, doubled unit or known defect in any county, either language', () => {
  for (const county of Object.keys(econData.jurisdictions) as (keyof typeof econData.jurisdictions)[])
    for (const scrap of ['yes', 'no'] as const)
      for (const charge of ['no', 'yes'] as const)
        for (const loc of ['zh-TW', 'en'] as const) {
          const t = all(loc, moneyAnswer({ county, scrap, km: 300, charge, date: D }, loc));
          assert.doesNotMatch(t, /\{[a-zA-Z]+\}|undefined|NaN|−0 元|元\s*元|NT\$\s*NT\$|方案」方案|名額：名額|差距變小/, `${county} ${scrap} ${charge} ${loc}`);
        }
});

test('card 3 and the lines under it never contradict each other', () => {
  for (const county of Object.keys(econData.jurisdictions) as (keyof typeof econData.jurisdictions)[])
    for (const scrap of ['yes', 'no'] as const)
      for (const charge of ['no', 'yes'] as const)
        for (const km of [150, 300, 800]) {
          const a = moneyAnswer({ county, scrap, km, charge, date: D }, 'zh-TW');
          const t = sp(all('zh-TW', a));
          const where = `${county} ${scrap} ${charge} ${km}`;
          // "about the same" is never followed by a plain less / more about nobody in particular
          assert.doesNotMatch(t, /兩種差不多：(?![^。]*電動機車)[^。]*比較(少|貴)/, where);
          if (a.fiveVerdict === 'same') assert.doesNotMatch(t, /兩種差不多：[^。]*比較(少|貴)/, where);
          // "at any distance the gasoline scooter costs less" never stands beside an electric scooter that costs less over five years
          if (/不管每個月騎多少公里/.test(t)) assert.doesNotMatch(t, /騎五年(也)?少花約/, where);
          // the distance line names the scooter it was worked out for
          if (/五年總花費/.test(t)) assert.ok(t.includes(`用 ${a.short}`), where);
          // the slow-break-even distance is said once
          if (a.kind === 'slow') assert.doesNotMatch(t, /五年總花費電動比較少/, where);
        }
});
