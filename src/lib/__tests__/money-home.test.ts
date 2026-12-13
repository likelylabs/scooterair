// Home's two money screens (SPEC-MONEY §6–§13; tests T2, T3, T9, T11, T13–T15 as they show on the
// home page): the table (src/lib/money-home.ts) and its views (src/components/pages/home/money-view.ts)
// read the one money answer, so the home headline, the /electric/ answer title and its summary
// line come from one call for every case.
// Run: npm run test:lib

import { register } from 'node:module';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

register(
  'data:text/javascript,' +
    encodeURIComponent(`export async function resolve(s, c, n) { try { return await n(s, c); } catch (e) { if (s.startsWith('.')) { for (const x of ['.ts', '/index.ts']) { try { return await n(s + x, c); } catch {} } } throw e; } }`),
);

const { homeMoneyData } = await import('../money-home.ts');
const V = await import('../../components/pages/home/money-view.ts');
const O = await import('../../components/pages/electric/opening-view.ts');
const { moneyWords } = await import('../../components/pages/electric/model.ts');
const { openingMoney } = await import('../../components/pages/electric/opening-answers.ts');
const { moneyAnswer, moneyCore, answerTimeline } = await import('../money-answer.ts');
const { econData } = await import('../../data/econ/index.ts');
const { default: home } = await import('../../i18n/pages/home.ts');
const { localize } = await import('../../i18n/pages/_copy.ts');
const { chartText } = await import('../../components/charts/strings.ts');
const { hanCount, screenCopyProblems } = await import('../../components/ui/screen-limits.ts');

type Loc = 'zh-TW' | 'en';
const LOCS: Loc[] = ['zh-TW', 'en'];
const NOV = '2026-11-28';
const DEC = '2026-12-01';
// a no-break space reads as a space; a word joiner (no break after a model's hyphen) as nothing
const sp = (x: string) => x.replace(/\u2060/g, '').replace(/\u00a0/g, ' ').replace(/ +/g, ' ');
const text = (h: string) => sp(h.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ')).trim();

const payloads = new Map<string, import('../../components/pages/home/money-view.ts').HomeMoneyPayload>();
// the dataset before the December 2026 dealer-offer re-check (the "offers not checked" state on 1 December)
const { beforeDecemberRecheck } = await import('./pre-recheck.ts');
const PRE = beforeDecemberRecheck(econData);
/** The page's payload, built as index.astro builds it (`data`: the live dataset unless a test passes PRE). */
function payload(loc: Loc, from = NOV, data = econData) {
  const key = `${loc}|${from}|${data === econData ? 'live' : 'pre'}`;
  if (payloads.has(key)) return payloads.get(key)!;
  const t = localize(home, loc);
  const { sheet: sheet13, ...s13 } = t.s13;
  const { sheet: sheet14, ...s14 } = t.s14;
  const P = {
    D: homeMoneyData(loc, from, data),
    W: V.homeWords(moneyWords(loc, econData)),
    H: {
      s13: s13 as unknown as Record<string, string>,
      sheet13: sheet13 as unknown as Record<string, string>,
      s14: s14 as unknown as Record<string, string>,
      sheet14: sheet14 as unknown as Record<string, string>,
      checked: 'checked',
      bars: { gas: chartText.month.gasOf[loc], swap: chartText.month.swapOf[loc] },
    },
    calc: loc === 'en' ? '/en/electric/' : '/electric/',
  };
  payloads.set(key, P);
  return P;
}

// SPEC-MONEY §3.1's cases that home's price screen can show (a reader who cannot charge, any plate)
const PRICE_CASES = [
  { county: 'new-taipei', scrap: 'yes', km: 300 },
  { county: 'new-taipei', scrap: 'no', km: 300 },
  { county: 'new-taipei', scrap: 'no', km: 800 },
  { county: 'taipei', scrap: 'yes', km: 300 },
  { county: 'taipei', scrap: 'no', km: 300 },
  { county: 'keelung', scrap: 'yes', km: 300 },
  { county: 'kaohsiung', scrap: 'yes', km: 300 },
  { county: 'kinmen', scrap: 'yes', km: 300 },
] as const;
// ...and those it shows as the line under the monthly bars (the same case, charged at home)
const HOME_CASES = [
  { county: 'new-taipei', scrap: 'yes', km: 300 },
  { county: 'new-taipei', scrap: 'yes', km: 150 },
  { county: 'taipei', scrap: 'yes', km: 150 },
] as const;

test('the home headline, the /electric/ answer title and the summary line come from one call (every §3.1 case home shows)', () => {
  for (const loc of LOCS) {
    const P = payload(loc);
    const t = V.tableOn(P.D, NOV);
    const W = moneyWords(loc, econData);
    for (const c of PRICE_CASES) {
      const a = moneyAnswer({ ...c, charge: 'no', date: NOV }, loc);
      const where = `${loc} ${c.county} ${c.scrap} ${c.km}`;
      // the /electric/ opening's title (ElectricOpening.astro headline()) and its summary line
      const title = O.headlineOf(loc, W, a);
      const summary = O.summaryText(loc, W, a);
      const head = V.priceHead(P, t, c);
      assert.equal(head, title, where);
      // (the Chinese summary line keeps one colon, the lead's: the headline's own colon becomes a comma there)
      const flat = (x: string) => (loc === 'en' ? x : x.replaceAll('：', '，'));
      assert.ok(summary.endsWith(flat(O.headlinePlain(loc, W, a))), where);
      assert.ok(summary.endsWith(flat(head.replaceAll('|', ''))), where);
      if (loc !== 'en') assert.ok(!summary.includes('：'), `${where}: one colon only, the lead's`);
      // and the figures behind them are the same cell
      const x = V.cellOf(P, t, c);
      assert.deepEqual([x.car, x.five, x.month, x.kind, x.cross], [a.car, a.five, a.month, a.kind, a.crossMonth], where);
      assert.deepEqual([x.dv, x.fv], [a.dayVerdict, a.fiveVerdict], where);
    }
    for (const c of HOME_CASES) {
      const a = moneyAnswer({ ...c, charge: 'yes', date: NOV }, loc);
      const o = V.cellOf(P, t, c).o;
      assert.deepEqual([o.car, o.five, o.kind, o.cross, o.dv], [a.car, a.five, a.kind, a.crossMonth, a.dayVerdict], `${loc} ${c.county} ${c.km} charged at home`);
    }
  }
});

test('the home table is the answer table: the same periods as the /electric/ opening, the same cells', () => {
  const P = payload('zh-TW');
  assert.deepEqual(P.D.periods.map((p) => p.from), openingMoney('zh-TW', NOV).periods.map((p) => p.from));
  const tl = answerTimeline('zh-TW', { from: NOV });
  for (const [i, p] of tl.entries()) {
    const t = P.D.tables[P.D.periods[i].t];
    for (const county of Object.keys(p.table.cells))
      for (const scrap of ['yes', 'no'] as const)
        for (const km of P.D.km) {
          const a = p.table.cells[county as 'taipei'][scrap][km as 300].no;
          const x = V.cellOf(P, t, { county, scrap, km });
          assert.deepEqual([x.car, x.five, x.month, x.o.car, x.o.cross ?? null], [a.car, a.five, a.month, a.otherCharge.car, a.otherCharge.crossMonth ?? null], `${p.from} ${county} ${scrap} ${km}`);
        }
  }
});

test('T2 on home: the default case, screen and sheet', () => {
  const P = payload('zh-TW');
  const t = V.tableOn(P.D, NOV);
  const c = { county: 'new-taipei', scrap: 'yes' as const, km: 300 };
  assert.equal(V.priceHead(P, t, c), '換電池的綠牌車：|車價比燃油機車便宜，|騎五年反而貴');
  assert.equal(text(V.figureHtml(P, t, c)), '扣完補助，電動機車 便宜 2,120 元');
  assert.equal(sp(V.priceBody(P, t, c)), '這輛是綠牌，比 125cc 小一級，只能換電池。和 125cc 一樣掛白牌的電動機車，車價比燃油機車貴 8,880 元。');
  assert.equal(sp(V.priceQuiet(P, t, c)), '以每月騎 300 公里算，五年下來電動機車多花約 11,482 元。');
  assert.equal(V.promoShort(P, t, c), '');
  assert.equal(sp(V.shopText(P, t, c)), '到車行要先付：電動機車 59,980 元，燃油機車 53,000 元。核准以後，電動機車再領到 15,400 元，燃油機車再領到 6,300 元。');
  // §7.2: the earliest date is on the screen, under the figure; the sheet lists the rest (Gogoro's
  // filing, the purchase deadline) and the foreign line with its link
  assert.equal(V.screenDate(P, t, c, NOV)?.kind, 'promo-end');
  assert.equal(text(V.screenDateHtml(P, t, c, NOV)), '11 月 30 日：燃油機車的車行優惠結束');
  const sheet = V.sheetDatesHtml(P, t, c, NOV);
  assert.deepEqual([...sheet.matchAll(/data-date-kind="([a-z-]+)"/g)].map((m) => m[1]), ['gogoro-filing', 'purchase']);
  assert.doesNotMatch(text(sheet), /燃油機車的車行優惠結束/);
  assert.match(text(sheet), /12 月 31 日前買車、領牌，才領得到其他補助/);
  assert.match(text(sheet), /外籍人士：經濟部補助要在 12 月 10 日前申請/);
  assert.match(sheet, /href="\/electric\/\?county=new-taipei&amp;scrap=yes&amp;km=300&amp;foreign=1#calc"/);
  assert.equal(V.fiveLine(P, t, c), '');
  // the price screen's sheet names the five-year span and how it adds up; the worst case is folded
  assert.match(V.worstFold(P, t), /^<details class="h-worst"><summary><span>有時候電動機車比較貴<\/span><\/summary><p>例如在.+白牌.+電動機車的車價比燃油機車貴 /);
  // each bar names its scooter
  const bars = V.priceBarsProps(P, t, c);
  assert.equal(bars.petrol.label, '燃油機車：山葉 Jog 125');
  assert.equal(bars.electric.label, '電動機車：Gogoro EZZY');
  assert.equal(V.moeaLine(P, t, c), '');
  // the status line and a way to ask, for New Taipei
  assert.match(text(V.statusHtml(P, t, c)), /^新北市：/);
});

test('§11 beside the price, §12.1 in the sheet: CoolOne is not in the MOEA file; Keelung has a phone', () => {
  for (const loc of LOCS) {
    const P = payload(loc);
    const t = V.tableOn(P.D, NOV);
    const cc = { county: 'new-taipei', scrap: 'no' as const, km: 300 };
    // on the screen, under the bar that names the model: one clause; in the sheet, the full sentence (no year on this year's date)
    const m = V.moeaLine(P, t, cc);
    assert.equal(m, loc === 'en' ? 'Not in the MOEA file: no MOEA or local subsidy.' : '不在經濟部認可檔案，經濟部和縣市補助沒扣');
    const full = V.moeaFull(P, t, cc);
    assert.match(full, loc === 'en' ? /^The Ionex CoolOne is not in the Ministry of Economic Affairs \(MOEA\) file of approved models dated November 6, so .+ ask the dealer to show the approval before you buy\.$/ : /^Ionex CoolOne 在經濟部 11 月 6 日的認可車款檔案裡找不到，.+買之前請車行拿出核定文件。$/);
    for (const x of [m, full]) assert.doesNotMatch(x, /沒有補助|no subsidy/i);
    assert.match(V.statusHtml(P, t, { county: 'keelung', scrap: 'yes', km: 300 }), /href="tel:0224660327"/);
  }
});

test('T13 on home: what scrapping does is in the sheet, never on the screen', () => {
  const P = payload('zh-TW');
  const t = V.tableOn(P.D, NOV);
  const c = { county: 'new-taipei', scrap: 'yes' as const, km: 300 };
  assert.match(sp(V.scrapNote(P, t, c)), /電動機車少付的錢，從 3,688 元變成 2,120 元。/);
  const screen = sp(V.priceHead(P, t, c) + V.figureHtml(P, t, c) + V.priceBody(P, t, c) + V.priceQuiet(P, t, c) + V.promoShort(P, t, c) + V.moeaLine(P, t, c));
  assert.doesNotMatch(screen, /變成|差距變小|報廢/);
  for (const county of P.D.counties.map((x) => x.id)) for (const scrap of ['yes', 'no'] as const) assert.doesNotMatch(V.scrapNote(P, t, { county, scrap, km: 300 }), /差距變小/);
});

test('T9 on home: the white-plate line says the white-plate case’s own price gap', () => {
  const P = payload('zh-TW');
  const t = V.tableOn(P.D, NOV);
  const heavy = moneyCore({ county: 'new-taipei', scrap: 'yes', km: 300, charge: 'no', plate: 'heavy', date: NOV }, 'zh-TW');
  assert.equal(heavy.car, 8880);
  assert.match(sp(V.priceBody(P, t, { county: 'new-taipei', scrap: 'yes', km: 300 })), /和 125cc 一樣掛白牌的電動機車，車價比燃油機車貴 8,880 元。$/);
});

test('the monthly screen: headline, body, bars and the line under them (§8.1)', () => {
  const P = payload('zh-TW');
  const t = V.tableOn(P.D, NOV);
  const c = { county: 'new-taipei', scrap: 'yes' as const, km: 300 };
  assert.equal(sp(V.monthHead(P, t, 300)), '能在家充電的話，|電費每月約 22 到 28 元，|油錢約 194 元');
  assert.equal(sp(V.monthBody(P, t, 300)), '只能換電池的話，換電費最便宜每月約 504 元，比油錢貴。');
  assert.equal(sp(V.monthUnder(P, t, c)), '能在家充電的車，最便宜的是 ZAU ES-1000（綠牌，最高時速 53 公里）：車價比燃油機車貴 7,900 元，第 36 個月（約 3 年）打平。車種請向車行確認。');
  const bars = V.monthlyBarsProps(P, t, 300);
  const label = (b: unknown) => (b as { label?: string }).label;
  assert.equal(label(bars.petrol), '加油（山葉 Jog 125）');
  // the cheapest swap row is the body's figure, and names its scooter and plan
  const swaps = [bars.swapPlan, bars.swapPayg] as { lo: number; label: string }[];
  const cheapest = swaps.reduce((a, b) => (b.lo < a.lo ? b : a));
  assert.equal(cheapest.lo, 504);
  assert.equal(sp(cheapest.label), 'Gogoro EZZY‧0月租（單電池）');
  // English names the scooter too (the sheet's monthNote says every swap row does), without its maker
  // (one rule per language: Chinese always with the maker, English never)
  const enBars = V.monthlyBarsProps(payload('en'), V.tableOn(payload('en').D, NOV), 300);
  assert.equal(label(enBars.petrol), 'Gasoline (Jog 125)');
  assert.deepEqual([enBars.swapPlan, enBars.swapPayg].map((b) => sp(label(b) ?? '')).sort(), ['CoolOne · single-battery plan 518', 'EZZY · zero-monthly-fee plan (single battery)']);
  assert.equal(sp(V.monthNote(P, 300)), '每月騎 300 公里，只算油錢、電費或換電費；保養、保險和燃料使用費不在這裡，新車的換電優惠也不算。換電那幾行寫著是哪一款車、幾顆電池、哪一個方案。');
  assert.equal(V.beNote(P), '打平是看五年的總帳：電費、保養、強制險和燃料使用費都算進去。');
  const en = payload('en');
  assert.equal(sp(V.monthUnder(en, V.tableOn(en.D, NOV), c)), 'The cheapest scooter you can charge at home is the ZAU ES-1000 (green plate, top speed 53 km/h): it costs NT$7,900 more to buy than the gasoline scooter and breaks even in month 36 (about 3 years). Confirm the vehicle class with the dealer.');
});

test('T3 on home: no break-even within five years is said as such, never as a month past it', () => {
  const P = payload('zh-TW');
  const t = V.tableOn(P.D, NOV);
  const u = sp(V.monthUnder(P, t, { county: 'taipei', scrap: 'yes', km: 150 }));
  assert.match(u, /五年內打不平。/);
  assert.doesNotMatch(u, /第 \d+ 個月/);
});

test('T11 on home: from 1 December the unchecked offers are said under the figure and after the line under the bars', () => {
  for (const loc of LOCS) {
    // the live data was re-checked on 2026-12-01: nothing is "not checked" on the default case
    const live = payload(loc);
    assert.equal(V.promoShort(live, V.tableOn(live.D, DEC), { county: 'new-taipei', scrap: 'yes', km: 300 }), '');
    assert.equal(V.cellOf(live, V.tableOn(live.D, DEC), { county: 'new-taipei', scrap: 'yes', km: 300 }).car, -2120);
    // the state these sentences are for: the dataset before the December re-check
    const P = payload(loc, NOV, PRE);
    const t = V.tableOn(P.D, DEC);
    const c = { county: 'new-taipei', scrap: 'yes' as const, km: 300 };
    const x = V.cellOf(P, t, c);
    assert.equal(x.car, -11520);
    assert.equal(x.five, 2406);
    assert.equal(V.priceHead(P, t, c), loc === 'en' ? 'On swapped batteries, a green-plate electric scooter costs less to buy than a gasoline scooter, but more over five years' : '換電池的綠牌車：|車價比燃油機車便宜，|騎五年反而貴');
    assert.equal(V.promoShort(P, t, c), loc === 'en' ? 'Not counted: December gasoline-scooter offers.' : '燃油機車 12 月的車行優惠還沒查，這裡先不算。');
    // the promo line takes the screen's one date line (it is the list's first item, §10.1)
    assert.equal(V.screenDateHtml(P, t, c, DEC), '');
    // the bracket qualifies the price, so it follows the price clause, not the monthly one
    assert.match(sp(V.monthUnder(P, t, c)), loc === 'en' ? /costs NT\$1,500 less to buy than the gasoline scooter \(December dealer offers not checked\), and less each month too\. Confirm the vehicle class with the dealer\.$/ : /車價比燃油機車便宜 1,500 元（燃油機車 12 月的車行優惠還沒查），每個月也比較省。車種請向車行確認。$/);
    // the full sentence, by the sign of the price gap, is in the sheet
    assert.match(text(V.sheetDatesHtml(P, t, c, DEC)), loc === 'en' ? /the electric scooter’s saving may be smaller than shown/ : /電動機車省下的錢可能比這裡少/);
  }
});

test('T14, T15: every county, answer, distance and period, both languages: no unfilled token, limits kept', () => {
  for (const loc of LOCS) {
    const P = payload(loc);
    for (const p of P.D.periods) {
      const t = P.D.tables[p.t];
      for (const { id: county } of P.D.counties)
        for (const scrap of ['yes', 'no'] as const)
          for (const km of P.D.km) {
            const c = { county, scrap, km };
            const where = `${loc} ${p.from} ${county} ${scrap} ${km}`;
            const parts = V.redraw(P, t, c, p.from).map((r) => r.html);
            const all = parts.join(' ') + V.worstFold(P, t) + JSON.stringify(V.priceBarsProps(P, t, c)) + JSON.stringify(V.monthlyBarsProps(P, t, km));
            assert.doesNotMatch(all, /\{[a-zA-Z]+\}|undefined|NaN|−0 元|−NT\$0\b|元\s*元|NT\$\s*NT\$|方案」方案|名額：名額|差距變小/, where);
            // the line under the monthly bars is never missing: every kind the table holds has its sentence
            assert.ok(V.monthUnder(P, t, c), `${where}: no line under the monthly bars (kind ${V.cellOf(P, t, c).o.kind})`);
            if (loc !== 'zh-TW') continue;
            const head = V.priceHead(P, t, c);
            const body = V.priceBody(P, t, c);
            const quiet = V.priceQuiet(P, t, c);
            assert.ok(hanCount(head) <= 22 && hanCount(body) <= 45 && hanCount(quiet) <= 30, `${where}: ${hanCount(head)} / ${hanCount(body)} / ${hanCount(quiet)}`);
            assert.deepEqual(screenCopyProblems({ headline: head, body, quiet }).filter((x) => x.level === 'error'), [], where);
            const mh = V.monthHead(P, t, km);
            const mb = V.monthBody(P, t, km);
            assert.ok(hanCount(mh) <= 22 && hanCount(mb) <= 45, `${where} monthly: ${hanCount(mh)} / ${hanCount(mb)}`);
            assert.deepEqual(screenCopyProblems({ headline: mh, body: mb }).filter((x) => x.level === 'error'), [], where);
          }
    }
  }
});

test('the payload carries only the open.* words the views read', () => {
  const P = payload('en');
  assert.deepEqual(Object.keys(P.W.T).sort(), [...V.HOME_OPEN_KEYS].sort());
  // a choice from storage or the address is made safe; foreign only as 1
  assert.deepEqual(V.cleanChoice(P.D, { county: 'nowhere', scrap: 'maybe', km: 1234, foreign: 'yes' }), { county: 'new-taipei', scrap: 'yes', km: 300 });
  assert.deepEqual(V.cleanChoice(P.D, { county: 'taipei', scrap: 'no', km: '800', foreign: '1' }), { county: 'taipei', scrap: 'no', km: 800, foreign: true });
  assert.equal(V.calcHref('/electric/', { county: 'taipei', scrap: 'no', km: 800, foreign: true }), '/electric/?county=taipei&scrap=no&km=800&foreign=1');
});

test('§7.2 on home: the earliest date stays on the screen (Kinmen’s own subsidy ends with the offers)', () => {
  for (const loc of LOCS) {
    const P = payload(loc);
    const t = V.tableOn(P.D, NOV);
    const c = { county: 'kinmen', scrap: 'no' as const, km: 300 };
    assert.equal(V.screenDate(P, t, c, NOV)?.kind, 'local-early');
    assert.equal(text(V.screenDateHtml(P, t, c, NOV)), loc === 'en' ? 'November 30: Kinmen County’s subsidy ends' : '11 月 30 日：金門縣自己的補助到這天');
    // the screen's one clause does not replace the list's sentence in the sheet
    assert.match(text(V.sheetDatesHtml(P, t, c, NOV)), loc === 'en' ? /Kinmen County’s own subsidy ends\. Buy/ : /金門縣自己的補助到這天；買車/);
    // every county, answer and distance has its date line on the build day (or the offers line), in every period
    for (const p of P.D.periods)
      for (const { id: county } of P.D.counties)
        for (const scrap of ['yes', 'no'] as const) {
          const cc = { county, scrap, km: 300 };
          const tt = P.D.tables[p.t];
          if (!V.promoShort(P, tt, cc)) assert.ok(V.screenDateHtml(P, tt, cc, p.from) || !V.datesShown(P, tt, cc, p.from).length, `${loc} ${p.from} ${county} ${scrap}: no date on the screen`);
        }
  }
});

test('the line under the monthly bars: a brief break-even is said as one, not as "never"', () => {
  for (const loc of LOCS) {
    const P = payload(loc);
    const t = V.tableOn(P.D, NOV);
    const c = { county: 'new-taipei', scrap: 'yes' as const, km: 300 };
    const x = V.cellOf(P, t, c);
    const cells = P.D.cells.map((y) => (y === x ? { ...y, o: { ...y.o, kind: 'briefly' as const, cross: 20 } } : y));
    const Q = { ...P, D: { ...P.D, cells } };
    const u = sp(V.monthUnder(Q, t, c));
    assert.match(u, loc === 'en' ? /it briefly breaks even in month 20 \(about 1 year/ : /第 20 個月（約 1 年.*曾一度打平，但五年下來還是比較貴。/);
    assert.doesNotMatch(u, /打不平|does not break even/);
  }
});

test('M39: the English bars name the model, the monthly sheet names maker and model in full in both languages', () => {
  const names = (loc: Loc, from = NOV) => {
    const P = payload(loc, from);
    return sp(V.monthNames(P, V.tableOn(P.D, from), 300));
  };
  assert.equal(names('zh-TW'), '圖上加油和換電的長條：加油的是山葉 Jog 125；換電的是 Ionex CoolOne‧單電池518方案和 Gogoro EZZY‧0月租（單電池）。');
  const en = names('en');
  assert.match(en, /^The gasoline and battery-swap bars: the gasoline one is the Yamaha Jog 125; the battery-swap ones are the /);
  for (const full of ['Ionex CoolOne on the ', 'Gogoro EZZY on the ']) assert.ok(en.includes(full), `${full} in 「${en}」`);
  // every period, both languages: the gasoline bar's model is named with its maker in the sheet
  for (const loc of LOCS)
    for (const from of [NOV, DEC]) {
      const P = payload(loc, from);
      for (const km of P.D.km) {
        const s = sp(V.monthNames(P, V.tableOn(P.D, from), km));
        assert.doesNotMatch(s, /\{|\}|undefined/, s);
        assert.match(s, loc === 'en' ? /the gasoline one is the (Yamaha|KYMCO|SYM|Kymco) / : /加油的是(山葉|光陽|三陽)/, s);
      }
    }
});

test('M38, M59: no "Work out mine" button key on screen 13; the calculator link is the sheet\'s first line, above its first heading, and its only one', () => {
  const t = localize(home, 'en');
  assert.equal('mine' in t.s14, false);
  assert.equal('mine' in t.s14.sheet, false);
  // the how-13 sheet: one link to the calculator, in the sheet's lead slot before block 1 (above the
  // heading 用了哪些數字, M59), labelled as the price sheet's button; no primary button
  const src = readFileSync(new URL('../../pages/[...lang]/index.astro', import.meta.url), 'utf8');
  const sheet = src.slice(src.indexOf('id="how-13"'), src.indexOf('</HowSheet>', src.indexOf('id="how-13"')));
  assert.ok(sheet.length > 0);
  assert.equal(sheet.match(/\bcalc\b/g)?.length, 1, sheet);
  assert.doesNotMatch(sheet.slice(0, sheet.indexOf('>')), /primary=/);
  const body = sheet.slice(sheet.indexOf('>') + 1).replace(/\{\/\*[\s\S]*?\*\/\}/g, '').trim();
  assert.match(body, /^<p slot="lead"><a href=\{calc\}>\{how\.myTerms\[locale\]\}<\/a><\/p>\s*<Fragment slot="block1">/, body);
  assert.doesNotMatch(sheet.slice(sheet.indexOf('slot="block1"')), /\bcalc\b/);
  // HowSheet prints the lead slot above the blocks (and so above the first block's heading)
  const how = readFileSync(new URL('../../components/ui/HowSheet.astro', import.meta.url), 'utf8');
  const tpl = how.slice(how.indexOf('<details'));
  assert.ok(tpl.indexOf('class="how__lead"') > 0 && tpl.indexOf('class="how__lead"') < tpl.indexOf('class="how__blocks"'));
});
