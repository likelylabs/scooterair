// The one money answer (SPEC-MONEY §4, §6, §10, §11, §13, §19 tests T1–T20). Expected values are
// the engine's on the data as committed (re-run by the spec's probes); if the data changes, the
// assertions follow the data, never the other way round.
//
// money-answer.ts reaches model.ts, which imports the chart cores with extensionless imports; a
// small resolver is registered first so Node can load them as they are (as model.test.ts does).

import { register } from 'node:module';
import { test } from 'node:test';
import assert from 'node:assert/strict';

register(
  'data:text/javascript,' +
    encodeURIComponent(`export async function resolve(s, c, n) { try { return await n(s, c); } catch (e) { if (s.startsWith('.')) { for (const x of ['.ts', '/index.ts']) { try { return await n(s + x, c); } catch {} } } throw e; } }`),
);

const A = await import('../money-answer.ts');
const { econData } = await import('../../data/econ/index.ts');
const { evaluate } = await import('../calc/index.ts');
const { choose, ansOf } = await import('../../components/pages/electric/model.ts');
const { PAYBACK_HORIZON_MONTHS, HOME_KM, defaultScrap } = await import('../home-money.ts');
const electric = (await import('../../i18n/pages/electric.ts')).default;
const { localize } = await import('../../i18n/pages/_copy.ts');
const { hanCount, screenCopyProblems } = await import('../../components/ui/screen-limits.ts');

type Case = Parameters<typeof A.moneyCore>[0];
const TZ = localize(electric, 'zh-TW').open as unknown as Record<string, string>;
const TE = localize(electric, 'en').open as unknown as Record<string, string>;
const NOV = '2026-11-28';
const core = (c: Partial<Case> & Pick<Case, 'county'>, date = NOV) => A.moneyCore({ scrap: 'yes', km: 300, charge: 'no', ...c, date }, 'zh-TW');
const answer = (c: Partial<Case> & Pick<Case, 'county'>, date = NOV) => A.moneyAnswer({ scrap: 'yes', km: 300, charge: 'no', ...c, date }, 'zh-TW');
// the dataset before the December 2026 dealer-offer re-check (the "offers not checked" state on 1 December)
const { beforeDecemberRecheck } = await import('./pre-recheck.ts');
const PRE = beforeDecemberRecheck(econData);
const preCore = (c: Partial<Case> & Pick<Case, 'county'>, date: string) => A.moneyCore({ scrap: 'yes', km: 300, charge: 'no', ...c, date }, 'zh-TW', PRE);
const kinds = (xs: { kind: string }[]) => xs.map((x) => x.kind);
const counties = Object.keys(econData.jurisdictions) as Case['county'][];

test('T1: the answer is the calculator’s own (choose → evaluate → ansOf, cumulative at month 60)', () => {
  const run = (c: Case) => {
    const a = A.moneyCore(c, 'zh-TW');
    const ch = choose(
      {
        jurisdiction: c.county,
        scrap: c.scrap === 'yes' ? { engine: 'four-stroke', builtOn: defaultScrap(c.date!).builtOn } : null,
        household: {},
        monthlyKm: c.km,
        plate: 'any',
        power: c.charge === 'yes' ? 'home' : 'subscription',
        ev: null,
        gas: null,
        date: c.date,
      },
      econData,
    );
    const e = evaluate(ch.situation, econData);
    const ans = ansOf(e, econData, 'zh-TW');
    const H = 60;
    const label = JSON.stringify(c);
    assert.equal(a.car, ans.car, label);
    assert.equal(a.month, Math.round(ans.avg), label);
    assert.equal(a.five, Math.round(e.comparison.cumulative.electric[H].typical - e.comparison.cumulative.gasoline[H].typical), label);
    assert.equal(a.model, `${ch.situation.electricModel}::${ch.situation.energyPlan}`, label);
    if (ans.month !== undefined && a.kind !== 'ahead') assert.equal(a.crossMonth, ans.month, label);
    assert.equal(a.horizon, 60, label);
  };
  for (const date of [NOV, '2026-12-01', '2027-01-01'])
    for (const county of counties) for (const scrap of ['yes', 'no'] as const) for (const charge of ['no', 'yes'] as const) run({ county, scrap, km: 300, charge, date });
  for (const county of ['new-taipei', 'taipei', 'keelung', 'kaohsiung', 'tainan', 'kinmen'] as const)
    for (const km of [150, 500, 800]) for (const scrap of ['yes', 'no'] as const) for (const charge of ['no', 'yes'] as const) run({ county, scrap, km, charge, date: NOV });
});

test('T2: the default case', () => {
  const a = answer({ county: 'new-taipei' });
  assert.equal(a.car, -2120);
  assert.equal(a.month, 227);
  assert.equal(a.kind, 'catch');
  assert.equal(a.crossMonth, 16);
  assert.equal(a.five, 11482);
  assert.equal(a.dayVerdict, 'less');
  assert.equal(a.fiveVerdict, 'more');
  assert.equal(A.moneyHeadline(TZ, a), '換電池的綠牌車：|車價比燃油機車便宜，|騎五年反而貴');
  assert.equal(A.moneyHeadline(TE, a), 'On swapped batteries, a green-plate electric scooter costs less to buy than a gasoline scooter, but more over five years');
  assert.deepEqual(a.shop, { ev: 59980, gas: 53000 });
  assert.deepEqual(a.later, { ev: 15400, gas: 6300 });
  assert.equal(a.fivePick, null);
  const { screen, sheet } = A.screenDates(A.datesOn(a.dates, NOV));
  assert.deepEqual(screen.map((x) => [x.kind, 'date' in x ? x.date : '']), [
    ['promo-end', '2026-11-30'],
    ['purchase', '2026-12-31'],
  ]);
  assert.ok(kinds(sheet).includes('gogoro-filing') && kinds(sheet).includes('foreign'));
});

test('T3: no crossing inside five years is never reported as a month past the horizon', () => {
  const a = core({ county: 'taipei', km: 150, charge: 'yes' });
  assert.ok(a.kind === 'never' || a.kind === 'slow', a.kind);
  assert.equal(a.crossMonth, undefined);
  assert.equal(a.fiveVerdict, 'more');
});

test('T4: charged at home in New Taipei', () => {
  const a = core({ county: 'new-taipei', charge: 'yes' });
  assert.equal(a.car, 7900);
  assert.equal(a.five, -5309);
  assert.equal(a.crossMonth, 36);
  assert.equal(A.moneyHeadline(TZ, a), '在家充的綠牌車：|車價比燃油機車貴，|騎五年反而省');
});

test('T5: Taipei with nothing to scrap: about the same over five years', () => {
  const a = core({ county: 'taipei', scrap: 'no' });
  assert.equal(a.car, -14520);
  assert.equal(a.five, -594);
  assert.equal(a.fiveVerdict, 'same');
  assert.equal(A.moneyHeadline(TZ, a), '換電池的綠牌車：|車價比燃油機車便宜，|騎五年差不多');
});

test('T6: Taipei scrapping: more over five years', () => {
  const a = core({ county: 'taipei' });
  assert.equal(a.five, 1082);
  assert.equal(a.fiveVerdict, 'more');
  assert.equal(A.moneyHeadline(TZ, a), '換電池的綠牌車：|車價比燃油機車便宜，|騎五年反而貴');
});

test('T7: Keelung: about the same to buy; its own early deadline is listed though the pick counts no Keelung money', () => {
  const a = core({ county: 'keelung' });
  assert.equal(a.car, -288);
  assert.equal(a.dayVerdict, 'same');
  assert.equal(a.five, 16278);
  assert.equal(A.moneyHeadline(TZ, a), '換電池的綠牌車：|車價和燃油機車差不多，|騎五年較貴');
  const local = a.dates.find((x) => x.kind === 'local-early');
  assert.ok(local && local.kind === 'local-early' && local.date === '2026-11-30' && local.county === 'keelung');
  assert.equal(econData.programmes.some((p) => p.jurisdiction === 'keelung' && a.eLines!.some(([label]) => label === p.name['zh-TW'])), false);
});

test('T8: the five-year pick, filtered by choose()’s own rule, can be a different scooter', () => {
  const a = core({ county: 'new-taipei', scrap: 'no', km: 800 });
  assert.equal(a.model, 'ionex-coolone::ionex-518-single');
  assert.equal(a.five, 25260);
  assert.ok(a.fivePick);
  assert.equal(a.fivePick!.model, 'gogoro-ezzy::gogoro-529-single');
  assert.equal(a.fivePick!.car, -2520);
  assert.equal(a.fivePick!.five, -10355);
  // same direction both ways: the "also" form of the line
  assert.equal(a.fivePick!.dayVerdict, 'less');
  assert.equal(a.fivePick!.fiveVerdict, 'less');
});

test('T9: white plate', () => {
  const a = core({ county: 'new-taipei', plate: 'heavy' });
  assert.equal(a.model.split('::')[0], 'gogoro-ezzy-500');
  assert.equal(a.car, 8880);
  assert.equal(a.five, 27138);
  assert.equal(A.moneyHeadline(TZ, a), '換電池的白牌車：|車價比燃油機車貴，|騎五年也貴');
  assert.equal(answer({ county: 'new-taipei' }).white!.car, 8880);
});

test('T10: Kinmen’s own money ends on 30 November; the papers deadline is shown until it passes', () => {
  const nov = core({ county: 'kinmen' });
  assert.deepEqual(A.datesOn(nov.dates, NOV)[0], { kind: 'local-early', date: '2026-11-30', county: 'kinmen', apply: '2026-12-15' });
  const dec = core({ county: 'kinmen' }, '2026-12-01');
  assert.equal(dec.model.split('::')[0], 'ionex-coolone');
  const shown = A.datesOn(dec.dates, '2026-12-01').filter((x) => x.kind !== 'promo-unchecked');
  assert.equal(shown[0].kind, 'local-ended');
  assert.equal((shown[0] as { papers?: boolean }).papers, true);
  assert.equal((shown[0] as { apply?: string }).apply, '2026-12-15');
  const late = A.datesOn(core({ county: 'kinmen' }, '2026-12-16').dates, '2026-12-16').find((x) => x.kind === 'local-ended');
  assert.equal(late && (late as { papers?: boolean }).papers, false);
});

test('T11: from 1 December, gasoline offers not yet checked: said first, with the direction of the gap', () => {
  // on the dataset before the December re-check (the live data was re-checked on 2026-12-01: below)
  const a = preCore({ county: 'new-taipei' }, '2026-12-01');
  assert.deepEqual(a.promoUnchecked, { gas: true, ev: false, month: 12 });
  const first = A.datesOn(a.dates, '2026-12-01')[0];
  assert.deepEqual(first, { kind: 'promo-unchecked', month: 12, sign: -1 }); // car < 0: promoLess
  assert.equal(a.car, -11520);
  assert.equal(a.five, 2406);
  assert.equal(A.moneyHeadline(TZ, a), '換電池的綠牌車：|車價比燃油機車便宜，|騎五年反而貴');
  // the live data: re-checked on 2026-12-01 (offersCheckedThrough), with December offers equal to
  // November's, so the default case on 1 December is the 28 November one and nothing is "not checked"
  const live = core({ county: 'new-taipei' }, '2026-12-01');
  assert.deepEqual(live.promoUnchecked, { gas: false, ev: false, month: 12 });
  assert.ok(!live.dates.some((x) => x.kind === 'promo-unchecked'));
  assert.equal(live.car, core({ county: 'new-taipei' }).car);
  assert.equal(live.car, -2120);
  // and on 1 January 2027, when the December offers have ended and nobody re-checked them, it is said again
  assert.equal(core({ county: 'new-taipei' }, '2027-01-01').promoUnchecked.gas, true);
});

test('T12: after Gogoro’s filing cut-off the item stays with its "after" wording; the foreign-national day has gone', () => {
  const a = core({ county: 'new-taipei' }, '2026-12-11');
  const shown = A.datesOn(a.dates, '2026-12-11');
  const g = shown.find((x) => x.kind === 'gogoro-filing');
  assert.ok(g && (g as { after?: boolean }).after === true);
  assert.equal(shown.some((x) => x.kind === 'foreign'), false);
});

test('T13: what scrapping does: a before/after gap from the four engine prices, never "narrows"', () => {
  const no = core({ county: 'new-taipei', scrap: 'no' });
  const yes = core({ county: 'new-taipei' });
  assert.deepEqual(A.scrapGap(no, yes), { g0: -3688, g1: -2120, a: 3688, b: 2120, form: 'lead' });
  const noH = core({ county: 'new-taipei', scrap: 'no', charge: 'yes' });
  const yesH = core({ county: 'new-taipei', charge: 'yes' });
  assert.deepEqual(A.scrapGap(noH, yesH), { g0: 4500, g1: 7900, a: 4500, b: 7900, form: 'extra' });
  assert.equal(A.scrapGap({ ev: { net: 10 }, gas: { net: 20 } } as never, { ev: { net: 30 }, gas: { net: 20 } } as never).form, 'flip-more');
});

test('T14: no unfilled token or bad value in a headline or a date item', () => {
  for (const date of [NOV, '2026-12-01', '2026-12-16'])
    for (const county of counties)
      for (const charge of ['no', 'yes'] as const) {
        const a = core({ county, charge }, date);
        for (const T of [TZ, TE]) assert.doesNotMatch(A.moneyHeadline(T, a), /\{\w+\}|undefined|NaN/);
        for (const x of a.dates) if ('date' in x) assert.match(x.date, /^\d{4}-\d{2}-\d{2}$/);
        assert.ok(Number.isFinite(a.car) && Number.isFinite(a.five) && Number.isFinite(a.month));
      }
});

test('T15: all 54 headline variants fit the headline limit', () => {
  let n = 0;
  for (const planKind of ['subscription', 'home'] as const)
    for (const plate of ['light', 'heavy', 'small'] as const)
      for (const dayVerdict of ['less', 'same', 'more'] as const)
        for (const fiveVerdict of ['less', 'same', 'more'] as const) {
          const h = A.moneyHeadline(TZ, { planKind, plate, dayVerdict, fiveVerdict });
          assert.ok(hanCount(h) <= 22, `${hanCount(h)}: ${h}`);
          assert.deepEqual(screenCopyProblems({ headline: h }), [], h);
          assert.doesNotMatch(A.moneyHeadline(TE, { planKind, plate, dayVerdict, fiveVerdict }), /\{\w+\}|undefined/);
          n++;
        }
  assert.equal(n, 54);
});

test('T16: one time span, five years', () => {
  assert.equal(PAYBACK_HORIZON_MONTHS, econData.meta.horizonMonths);
  assert.equal(PAYBACK_HORIZON_MONTHS, 60);
});

test('T17: for a reader who cannot charge, the five-year pick never charges at home', () => {
  for (const county of counties) for (const scrap of ['yes', 'no'] as const) for (const km of HOME_KM) assert.notEqual(core({ county, scrap, km }).fivePick?.planKind, 'home', `${county} ${scrap} ${km}`);
});

test('T18: the not-on-the-list note tells the truth per model', () => {
  const es = core({ county: 'new-taipei', charge: 'yes' });
  assert.equal(es.ev.id, 'zau-es1000');
  assert.deepEqual(es.moeaNote, { model: 'ZAU ES-1000', basis: 'not-checked' });
  const co = core({ county: 'new-taipei', scrap: 'no' });
  assert.equal(co.ev.id, 'ionex-coolone');
  assert.deepEqual(co.moeaNote, { model: 'Ionex CoolOne', basis: 'not-in-file', listDate: '2026-11-06' });
  // MOENV money is still counted for both when scrapping: neither is "no subsidy"
  const coScrap = core({ county: 'kaohsiung' });
  assert.equal(coScrap.ev.id, 'ionex-coolone');
  assert.ok(coScrap.later.ev > 0);
  assert.equal(core({ county: 'new-taipei' }).moeaNote, null);
});

test('T19: the sign of the price gap picks the "offers not checked" sentence', () => {
  // SPEC-MONEY T19 names New Taipei, charge yes; on 1 December that case is −1,500 (car < 0), so a
  // white-plate case charged at home (ZAU ES-2000) stands in for car ≥ 0
  // (on the dataset before the December re-check, the state these sentences are for)
  assert.equal(preCore({ county: 'new-taipei', charge: 'yes' }, '2026-12-01').car, -1500);
  const a = preCore({ county: 'new-taipei', charge: 'yes', plate: 'heavy' }, '2026-12-01');
  assert.ok(a.car >= 0);
  assert.deepEqual(A.datesOn(a.dates, '2026-12-01')[0], { kind: 'promo-unchecked', month: 12, sign: 1 });
});

test('T20: every contact phone is a number the place’s own text already holds', () => {
  const norm = (s: string) => s.replace(/(?<=\d)[\s\-()]+(?=\d)/g, '').replace(/\((?=\d)/g, '');
  let n = 0;
  for (const j of Object.values(econData.jurisdictions)) {
    const own = econData.programmes.filter((p) => p.jurisdiction === j.id);
    const texts = [j.statusNote, ...own.flatMap((p) => [p.conditionText, p.quota.text])].flatMap((x) => [x['zh-TW'], x.en]).map(norm);
    for (const c of j.contact ?? []) {
      assert.ok(texts.some((t) => t.includes(c.phone.replace(/\D/g, ''))), `${j.id} ${c.phone}`);
      if (c.ext) assert.ok(texts.some((t) => t.includes(c.ext!)), `${j.id} ext ${c.ext}`);
      n++;
    }
  }
  // 8 held before Update 5; the checked county-phones and small-counties research (2026-11-28) adds
  // New Taipei (2), Taoyuan (2), Tainan, Kaohsiung, Hsinchu City and Yilan. Penghu's 06-9221778 is
  // not a contact: report-smoky-5 gives it only as the line for reporting smoky vehicles (fix pass).
  assert.equal(n, 16);
  const g = econData.groups['moenv-carbon-and-air'];
  for (const c of g.platformContacts ?? []) assert.ok(norm(g.ambiguity!['zh-TW']).includes(c.phone.replace(/\D/g, '')), c.phone);
  assert.equal(g.platformContacts?.length, 2);
});

test('data: top speeds are stated in each model’s performance text', () => {
  for (const m of econData.evModels) if (m.topSpeedKmh !== undefined) assert.ok(m.performance.text['zh-TW'].includes(`${m.topSpeedKmh} km/h`) && m.performance.text.en.includes(`${m.topSpeedKmh} km/h`), m.id);
  assert.deepEqual(
    Object.fromEntries(econData.evModels.filter((m) => m.topSpeedKmh).map((m) => [m.id, m.topSpeedKmh])),
    { 'gogoro-ezzy': 68, 'ionex-coolone': 52, 'ionex-ione-air': 47, 'zau-es1000': 53, 'ionex-ione-fly-techno': 74, 'zau-es2000': 80 },
  );
});

test('the answer: other charging answer, white plate, scrapping, all through the same path', () => {
  const a = answer({ county: 'new-taipei', scrap: 'no' });
  assert.equal(a.otherCharge.model, core({ county: 'new-taipei', scrap: 'no', charge: 'yes' }).model);
  assert.equal(a.scrapFlip!.car, core({ county: 'new-taipei' }).car);
  assert.equal(answer({ county: 'new-taipei', plate: 'heavy' }).white, null);
  // verdictOf()'s band as it stands: −1,000 is already "less", +1,000 still "about the same"
  assert.equal(A.bandOf(-999), 'same');
  assert.equal(A.bandOf(-1000), 'less');
  assert.equal(A.bandOf(1000), 'same');
  assert.equal(A.bandOf(1001), 'more');
});

// ---- moved from home-money.test.ts (MERGE-RULINGS M58) -------------------------------------
// The old money table and its tests were deleted; the rules they held that the live answer must
// keep are tested here on the answer itself (choose → evaluate, as every page reads it).

/** The engine's evaluation of the very pair the answer picked. */
const evalOf = (c: Case) => {
  const a = A.moneyCore(c, 'zh-TW');
  const [electricModel, energyPlan] = a.model.split('::');
  const s = { jurisdiction: c.county, scrap: c.scrap === 'yes' ? defaultScrap(c.date!) : null, household: {}, monthlyKm: c.km, date: c.date, gasolineModel: a.gas.id, electricModel, energyPlan };
  return { a, e: evaluate(s as Parameters<typeof evaluate>[0], econData) };
};

test('moved from home-money.test.ts: no stale line; from 2027-01-01 no electric subsidy is counted; names in 台', () => {
  for (const date of ['2026-11-26', '2026-12-01', '2027-01-01'])
    for (const county of counties)
      for (const scrap of ['yes', 'no'] as const)
        for (const plate of ['any', 'heavy'] as const)
          for (const charge of ['no', 'yes'] as const) {
            const c = { county, scrap, km: 300, charge, plate, date };
            const { e } = evalOf(c);
            const label = JSON.stringify(c);
            for (const side of ['electric', 'gasoline'] as const)
              for (const l of e[side].purchase.lines) assert.ok((l.deadline?.date ?? l.validTo) >= date, `${label} ${side} ${l.id} ends ${l.deadline?.date ?? l.validTo}`);
            if (date === '2027-01-01') assert.equal(e.electric.purchase.lines.filter((l) => l.kind === 'subsidy').length, 0, `${label}: an electric subsidy in 2027`);
            assert.doesNotMatch(JSON.stringify(A.moneyAnswer(c, 'zh-TW')), /臺/, label);
          }
});

test('moved from home-money.test.ts: the least favourable case is the largest white-plate gap among checked counties', () => {
  for (const date of ['2026-11-26', '2026-12-01', '2027-01-01']) {
    const w = A.worstCore(date, 'zh-TW');
    assert.notEqual(econData.jurisdictions[w.county].status, 'not-verified', date);
    const gaps = counties
      .filter((county) => econData.jurisdictions[county].status !== 'not-verified')
      .flatMap((county) => (['yes', 'no'] as const).map((scrap) => core({ county, scrap, plate: 'heavy' }, date).car));
    assert.equal(w.car, Math.max(...gaps), date);
  }
});

test('moved from home-money.test.ts (acceptance 24): the default case on 26 November and 1 December, and nothing confirmed from 2027', () => {
  const at = (d: string) => A.datesOn(answer({ county: 'new-taipei' }, d).dates, d);
  const nov = at('2026-11-26');
  assert.deepEqual(nov.filter((x) => x.kind === 'promo-end' || x.kind === 'purchase').map((x) => [x.kind, 'date' in x ? x.date : '']), [
    ['promo-end', '2026-11-30'],
    ['purchase', '2026-12-31'],
  ]);
  // before the December 2026 re-check the November offers were gone on 1 December; the re-check found
  // December offers ending on 31 December, so the live data lists their end instead
  const pre = A.datesOn(A.moneyAnswer({ county: 'new-taipei', scrap: 'yes', km: 300, charge: 'no', date: '2026-12-01' }, 'zh-TW', PRE).dates, '2026-12-01');
  assert.ok(!pre.some((x) => x.kind === 'promo-end'), 'the November gasoline offers are gone on 1 December');
  const dec = at('2026-12-01');
  assert.deepEqual(dec.filter((x) => x.kind === 'promo-end' || x.kind === 'purchase').map((x) => [x.kind, 'date' in x ? x.date : '']), [
    ['promo-end', '2026-12-31'],
    ['purchase', '2026-12-31'],
  ]);
  assert.ok(dec.some((x) => x.kind === 'purchase' && x.date === '2026-12-31'), 'the subsidies stay');
  assert.ok(!at('2027-01-01').some((x) => x.kind === 'purchase'), 'no purchase deadline once nothing is confirmed');
});

// Review fix of the December 2026 re-check: the November offers stay in the data as history, but on
// 1 December their December successors are counted, so no November offer may be shown as "ended"
// and the "offers have ended, the list price is used" note must not appear. From 2027-01-01 (no
// January offers checked) the note is back and names the December offers.
test('a dealer offer replaced by next month’s is not shown as ended; the "list price used" note only when nothing newer exists', () => {
  const gasIds = econData.gasModels.filter((m) => m.calculator === true && m.promos.length).map((m) => m.id);
  for (const county of ['new-taipei', 'taipei', 'kinmen', 'penghu'] as Case['county'][])
    for (const scrap of ['yes', 'no'] as const)
      for (const gasolineModel of gasIds) {
        const run = (date: string) => {
          const c = { county, scrap, km: 300, charge: 'no' as const, plate: 'any' as const, date };
          const a = A.moneyCore(c, 'zh-TW');
          const [electricModel, energyPlan] = a.model.split('::');
          const s = { jurisdiction: county, scrap: scrap === 'yes' ? defaultScrap(date) : null, household: {}, monthlyKm: 300, date, gasolineModel, electricModel, energyPlan };
          return evaluate(s as Parameters<typeof evaluate>[0], econData);
        };
        const label = `${county} ${scrap} ${gasolineModel}`;
        const dec = run('2026-12-01');
        assert.ok(!dec.messages.some((m) => m.code === 'dealer-promo-expired' && /2026-1[12]/.test(JSON.stringify((m as { about?: string[] }).about ?? []))), `${label}: an "offers have ended" note on 1 December`);
        assert.ok(!dec.gasoline.purchase.excluded.some((x) => x.id.endsWith('-2026-11')), `${label}: a November offer listed as not counted on 1 December`);
        const jan = run('2027-01-01');
        assert.ok(!jan.gasoline.purchase.excluded.some((x) => x.id.endsWith('-2026-11')), `${label}: a November offer listed on 1 January`);
        if (county === 'new-taipei') {
          const note = jan.messages.find((m) => m.code === 'dealer-promo-expired');
          assert.ok(note, `${label}: the "offers have ended" note is back on 1 January`);
          const about = (note as { about?: string[] }).about ?? [];
          assert.ok(about.length > 0 && about.every((id) => id.endsWith('-2026-12')), `${label}: the note names the December offers (${about.join(', ')})`);
        }
      }
});
