// node --test: the shared reading rules of src/lib/home-money.ts (the default scrapped scooter, the
// 1,000 元 band, the monthly bars of monthCase()), pinned to the engine. Every figure is recomputed
// here straight from evaluate() and must be equal. The old money table (homeMoney(),
// homeMoneyTimeline(), the buy cases, worst case and strip) was deleted by MERGE-RULINGS M58; the
// rules its tests held that the live money answer must keep (no stale ledger line, no subsidy in
// 2027, names in 台, the least favourable case among checked counties, the acceptance-24 dates) are
// tested on that answer in money-answer.test.ts ("moved from home-money.test.ts").
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { econData } from '../../data/econ/index.ts';
import type { JurisdictionId } from '../../data/econ/types.ts';
import { economics } from '../../data/facts-economics.ts';
import { evaluate, rankingPairs, type Situation } from '../calc/index.ts';
import { ABOUT_SAME_NTD, DEFAULTS, HOME_KM, defaultScrap, monthCase, verdictOf } from '../home-money.ts';

const NOW = '2026-11-26';
const DATES = [NOW, '2026-12-01', '2027-01-01'];

const base = (county: JurisdictionId, scrap: 'yes' | 'no', date: string, km = 300) => ({ jurisdiction: county, scrap: scrap === 'yes' ? defaultScrap(date) : null, household: {}, monthlyKm: km, date });
const gasModels = () => econData.gasModels.filter((g) => g.calculator === true).map((g) => g.id);
const firstPair = () => rankingPairs(econData)[0];

/** The cheapest 125 cc gasoline scooter by price paid, from the engine for every model. */
function engineGas(county: JurisdictionId, scrap: 'yes' | 'no', date: string) {
  const p = firstPair();
  return gasModels()
    .map((g) => ({ id: g, net: evaluate({ ...base(county, scrap, date), gasolineModel: g, electricModel: p.model.id, energyPlan: p.plan.id } as Situation).gasoline.purchase.net.value }))
    .sort((a, b) => a.net - b.net)[0];
}

test('the fact econ-no-2027-programme says: nothing confirmed; a draft pre-announced', () => {
  const f = economics['econ-no-2027-programme'];
  assert.equal(f.display.en, 'nothing confirmed for 2027');
  assert.match(f.display['zh-TW'], /還沒有確定/);
  assert.match(f.statement['zh-TW'], /草案/);
  assert.match(f.statement['zh-TW'], /預告/);
  assert.match(f.statement.en, /pre-announced/);
  assert.match(f.statement.en, /nothing was confirmed for 2027/);
  for (const s of [f.display['zh-TW'], f.statement['zh-TW']]) assert.doesNotMatch(s, /未公布|沒有公布/);
});

test('scrap "yes" is a scooter at least ten full years old all year', () => {
  assert.deepEqual(defaultScrap('2026-01-01'), { engine: 'four-stroke', builtOn: '2015-12', displacementCc: 125 });
  assert.equal(defaultScrap('2027-06-30').builtOn, '2016-12');
});

test('verdict rule: at least 1,000 cheaper / within 1,000 / dearer', () => {
  assert.equal(verdictOf(-ABOUT_SAME_NTD), 'cheaper');
  assert.equal(verdictOf(-ABOUT_SAME_NTD + 1), 'about-same');
  assert.equal(verdictOf(0), 'about-same');
  assert.equal(verdictOf(ABOUT_SAME_NTD), 'about-same');
  assert.equal(verdictOf(ABOUT_SAME_NTD + 1), 'dearer');
});

test('monthCase: gasoline, home charging, cheapest swap plan and pay-as-you-go, equal to the engine', () => {
  for (const date of DATES) {
    // the default gasoline scooter is the cheapest 125 cc by price paid in the default case
    const gas = engineGas(DEFAULTS.county, DEFAULTS.scrap, date).id;
    for (const km of HOME_KM) {
      const x = monthCase(km, { date });
      assert.equal(x.petrol.model, gas, `${date} ${km}: the default gasoline scooter`);
      const rows = rankingPairs(econData).map(({ model, plan }) => {
        const e = evaluate({ ...base(DEFAULTS.county, DEFAULTS.scrap, date, km), gasolineModel: gas, electricModel: model.id, energyPlan: plan.id } as Situation);
        const pick = (ids: string[]) => e.electric.running.items.filter((i) => ids.includes(i.id)).reduce((s, i) => s + i.monthly.typical, 0);
        return { plan, typical: pick(['energy', 'plan-fee', 'setup-fee']), petrol: e.gasoline.running.items.find((i) => i.id === 'energy')!.monthly.typical };
      });
      assert.equal(x.petrol.monthly.typical, rows[0].petrol, `${date} ${km} petrol`);
      const home = rows.filter((r) => r.plan.system === 'home').map((r) => r.typical);
      assert.deepEqual(x.home.typical, { lo: Math.min(...home), hi: Math.max(...home) });
      assert.equal(x.swapPlan.monthly.typical, Math.min(...rows.filter((r) => r.plan.system !== 'home' && r.plan.monthlyFee > 0).map((r) => r.typical)));
      assert.equal(x.swapPayg.monthly.typical, Math.min(...rows.filter((r) => r.plan.system !== 'home' && r.plan.monthlyFee === 0).map((r) => r.typical)));
      assert.ok(x.home.typical.lo > 0 && x.home.typical.lo <= x.home.typical.hi);
      // the same call with the scooter passed gives the same bars
      assert.deepEqual(monthCase(km, { date, gasolineModel: gas }), x);
      assert.doesNotMatch(JSON.stringify(x), /臺/);
    }
  }
});

test('the compatibility path of round 1 and the old money table are gone (SPEC-MONEY §0 decisions 1 and 2; MERGE-RULINGS M58)', async () => {
  const mod = await import('../home-money.ts');
  for (const k of ['LEGACY_HOME_PAYBACK_MONTHS', 'breakevenCase', 'buyCase', 'worstOf', 'stripOf', 'stripText', 'stripParts', 'slimHomeMoney', 'compactHomeMoney', 'compactTimeline', 'periodScript', 'pickPeriod', 'homeMoney', 'homeMoneyTimeline', 'plateName']) assert.equal(k in mod, false, k);
  const { readFileSync } = await import('node:fs');
  const src = readFileSync(new URL('../home-money.ts', import.meta.url), 'utf8');
  for (const k of ['HomeMoney', 'BuyCase', 'MoneySide', 'MoneyLine', 'MoneyPeriod', 'StripKind', 'figuresKey']) assert.doesNotMatch(src, new RegExp(`(interface|type|function)\\s+${k}\\b`), k);
  const money = (await import('../../i18n/pages/money.ts')).default;
  assert.deepEqual(Object.keys(money.home).sort(), ['dates'], 'money.home.plate is gone (SPEC-R3A M83)');
  const bars = await import('../../components/charts/core/priceBars.ts');
  for (const k of ['priceBarsFromCase', 'offWords']) assert.equal(k in bars, false, `${k} is gone (SPEC-R3A M83)`);
  const open = (await import('../../i18n/pages/electric.ts')).default.open as Record<string, unknown>;
  for (const k of ['headCheaperScrap', 'headDearer', 'figWho', 'barsAlt', 'worst', 'scrapSaveYes', 'monthHead', 'mPetrol', 'swapDearer', 'beCheaper', 'bePays', 'workPaid', 'barPetrolShort', 'barEvKind']) assert.equal(k in open, false, `open.${k}`);
});
