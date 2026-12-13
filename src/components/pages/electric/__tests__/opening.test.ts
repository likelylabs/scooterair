// The /electric/ opening (brief 7.7; acceptance checks 23–25): the case line, the distance snap,
// the bars' short names, and the one answer table it shares with home (SPEC-MONEY §4.3). The
// views themselves (cards, headline, dates) are tested in money-view.test.ts and model.test.ts.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { caseText, phoneText, shortModel, shortName, snapKm, statusHtml, type OpenData, type OpenText } from '../opening-view.ts';
import electric from '../../../../i18n/pages/electric.ts';
import { localize } from '../../../../i18n/pages/_copy.ts';

const D: OpenData = {
  locale: 'zh-TW',
  built: '2026-11-26',
  defaults: { county: 'new-taipei', scrap: 'yes', km: 300, charge: 'no' },
  km: [150, 300, 500, 800],
  counties: [
    { id: 'new-taipei', name: '新北市' },
    { id: 'kaohsiung', name: '高雄市' },
  ],
};

test('the hand-off line names what was chosen; distances snap to the four on the switch', () => {
  const T = localize(electric, 'zh-TW').open as unknown as OpenText;
  assert.equal(caseText(D, T, { county: 'kaohsiung', scrap: 'no', km: 500, charge: 'no' }), '高雄市‧沒有機車可報廢‧每月 500 公里');
  assert.equal(snapKm(D, 520), 500);
  assert.equal(snapKm(D, 2000), 800);
  assert.equal(shortName('EZZY（綠牌）'), 'EZZY');
  assert.equal(shortName('CoolOne swap version, green plate (EE15AA)'), 'CoolOne swap version (EE15AA)');
});

test('each bar names its scooter, maker first; the full name stays in the working', () => {
  assert.equal(shortModel('Gogoro睿能', 'EZZY（綠牌）'), 'Gogoro EZZY');
  assert.equal(shortModel('光陽Ionex', 'CoolOne 換電版，綠牌（EE15AA）'), 'Ionex CoolOne');
  assert.equal(shortModel('KYMCO Ionex', 'CoolOne swap version, green plate (EE15AA)'), 'Ionex CoolOne');
  assert.equal(shortModel('光陽', '新豪邁125 鼓煞（SZ25AE）'), '光陽新豪邁125');
  assert.equal(shortModel('山葉', 'Jog 125（2026 年式，前後鼓煞）'), '山葉 Jog 125');
  assert.equal(shortModel('KYMCO', 'New Haomai 125, drum brake (SZ25AE)'), 'KYMCO New Haomai 125');
  assert.equal(shortModel('Yamaha', 'Jog 125 (2026, drum brake)'), 'Yamaha Jog 125');
});

test('SPEC-MONEY §4.3, T1: the opening and home print one answer table, with the same periods', async () => {
  // money-answer.ts reaches model.ts and the chart cores (extensionless imports): resolver first
  const { register } = await import('node:module');
  register('data:text/javascript,' + encodeURIComponent(`export async function resolve(s, c, n) { try { return await n(s, c); } catch (e) { if (s.startsWith('.')) { for (const x of ['.ts', '/index.ts']) { try { return await n(s + x, c); } catch {} } } throw e; } }`));
  const { openingMoney } = await import('../opening-answers.ts');
  const { answerTimeline, moneyAnswer, slimCore } = await import('../../../../lib/money-answer.ts');
  const O = openingMoney('zh-TW', '2026-11-28');
  const home = answerTimeline('zh-TW', { from: '2026-11-28' });
  assert.deepEqual(O.periods.map((p) => p.from), home.map((p) => p.from));
  assert.deepEqual(O.periods.map((p) => p.from), ['2026-11-28', '2026-12-01']);
  for (const [i, p] of home.entries()) {
    const cell = O.tables[O.periods[i].t]['new-taipei'].yes[300];
    assert.deepEqual(cell, p.table.cells['new-taipei'].yes[300]);
    assert.deepEqual(cell.no, slimCore(moneyAnswer({ county: 'new-taipei', scrap: 'yes', km: 300, charge: 'no', date: p.from }, 'zh-TW')));
  }
  assert.equal(O.tables[0]['new-taipei'].yes[300].no.car, -2120);
  // -11,520 before the December 2026 re-check (the November offers had ended); the December offers
  // equal November's, so the 1 December period gives the same −2,120 (Yamaha Jog 125 at 46,700)
  assert.equal(O.tables[1]['new-taipei'].yes[300].no.car, -2120);
  // the precomputed table holds no ledger rows
  assert.equal('eLines' in O.tables[0].kaohsiung.no[150].yes, false);
});

test('the answer names both scooters in short, maker first (the bars and the sentences)', async () => {
  const { moneyAnswer } = await import('../../../../lib/money-answer.ts');
  const a = (scrap: 'yes' | 'no') => moneyAnswer({ county: 'new-taipei', scrap, km: 300, charge: 'no', date: '2026-11-26' }, 'en');
  assert.equal(a('yes').ev.short, 'Gogoro EZZY');
  assert.equal(a('no').ev.short, 'Ionex CoolOne');
  assert.equal(a('no').gas.short, 'KYMCO New Haomai 125');
  assert.equal(a('yes').gas.short, 'Yamaha Jog 125');
});

test('§12.1: phones in English group as written locally (8 digits 4-4, 7 digits 3-4, 6 digits 3-3)', () => {
  assert.equal(phoneText('en', '02-24660327'), '(02) 2466-0327');
  assert.equal(phoneText('en', '082-336823'), '(082) 336-823');
  assert.equal(phoneText('en', '049-2222106'), '(049) 222-2106');
  assert.equal(phoneText('zh-TW', '082-336823'), '082-336823');
});

test('§12.1: once a county’s own subsidy has closed or run out, the way to ask does not ask about spots', () => {
  for (const loc of ['zh-TW', 'en'] as const) {
    const St = localize(electric, loc).status as unknown as Record<string, string>;
    const banner = { 'A-city-ended': loc === 'en' ? '{city}’s subsidy closed on {date}.' : '{city}的補助已在 {date}截止。', 'A-city-exhausted': loc === 'en' ? '{city}’s subsidy ran out on {date}.' : '{city}的補助已在 {date}用完。', 'A-city-open': loc === 'en' ? '{city}: spots left.' : '{city}：還有名額。' };
    const city = { name: { 'zh-TW': '金門縣', en: 'Kinmen County' }, asOf: '2026-11-30' };
    const phone = [{ label: loc === 'en' ? 'the Kinmen County EPB' : '金門縣環保局', phone: '082-336823' }];
    const link = { label: 'page', url: 'https://example.org/' };
    for (const id of ['A-city-ended', 'A-city-exhausted'])
      for (const [c, l] of [[phone, null], [[], link]] as const) {
        const h = statusHtml(loc, banner, St, { id, deadline: '2026-12-31', city }, [...c], l, city.name[loc]).replace(/<[^>]+>/g, '');
        assert.match(h, /截止|用完|closed|ran out/);
        assert.doesNotMatch(h, /名額|spots/, `${loc} ${id}`);
      }
    // an open programme still asks about spots
    assert.match(statusHtml(loc, banner, St, { id: 'A-city-open', deadline: '2026-12-31', city }, phone, null, city.name[loc]).replace(/<[^>]+>/g, ''), loc === 'en' ? /To ask if spots are left, call/ : /還有沒有名額，打給/);
  }
});

test('merge ruling M66: the opening says what each phone is for, asks about spots only where there can be spots, and prints phones as phoneShown does', async () => {
  const { contactViews } = await import('../contacts.ts');
  const { econData } = await import('../../../../data/econ/index.ts');
  const { moneyState } = await import('../../../../lib/site-state.ts');
  const { snapshot } = await import('../../../../lib/site-state.data.ts');
  const money = (await import('../../../../i18n/pages/money.ts')).default;
  const { readerText } = await import('../../../../i18n/ui.ts');
  const day = '2026-11-28';
  for (const loc of ['zh-TW', 'en'] as const) {
    const St = localize(electric, loc).status as unknown as Record<string, string>;
    const banner = Object.fromEntries(Object.entries(money.banner).map(([k, v]) => [k, (v as Record<string, string>)[loc]]));
    const html = (id: 'kaohsiung' | 'chiayi-city' | 'new-taipei' | 'penghu' | 'nantou') => {
      const j = econData.jurisdictions[id];
      const l = j.officialLinks[0];
      return statusHtml(loc, banner, St, moneyState(day, id, snapshot), contactViews(loc, id), l ? { label: readerText(l.label[loc]), url: l.url } : null, readerText(j.name[loc]));
    };
    const text = (h: string) => h.replace(/<[^>]+>/g, '');
    const spots = loc === 'en' ? /spots/ : /名額/;
    // Kaohsiung: money used up; its one line is for checking an application already made, 0800 as written
    const kh = html('kaohsiung');
    assert.equal(moneyState(day, 'kaohsiung', snapshot).id, 'A-city-exhausted');
    assert.doesNotMatch(text(kh), spots, `${loc} kaohsiung`);
    assert.match(text(kh), loc === 'en' ? /Already applied\? To check on it, call the Kaohsiung EPB/ : /已經申請的，查進度打給高雄市環保局/);
    assert.match(text(kh), /0800-073-073/);
    assert.doesNotMatch(text(kh), /\(0800\)/);
    // Chiayi City: stopped on 2026-08-14; no phone line, nothing about spots
    const cy = html('chiayi-city');
    assert.match(moneyState(day, 'chiayi-city', snapshot).id, /^A-city-(ended|exhausted)$/);
    assert.doesNotMatch(text(cy), spots, `${loc} chiayi-city`);
    assert.doesNotMatch(cy, /href="tel:/);
    // New Taipei: the subsidy line asks about spots once; the switchboard is said as one, in the agency's form
    const nt = text(html('new-taipei'));
    assert.equal(nt.split(loc === 'en' ? 'To ask if spots are left' : '還有沒有名額').length - 1, 1, `${loc} new-taipei`);
    assert.match(nt, loc === 'en' ? /You can also call the New Taipei subsidy site switchboard: \(02\) 2953-2111 ext\. 1048/ : /也可以打給新北市機車汰舊換新補助網總機：（02）2953-2111 分機 1048/);
    assert.match(nt, loc === 'en' ? /\(02\) 2965-1501/ : /（02）2965-1501/);
    // Penghu: we could not check; no subsidy phone (its one number is for reports), the official page instead
    const ph = html('penghu');
    assert.equal(moneyState(day, 'penghu', snapshot).id, 'A-city-unknown');
    assert.doesNotMatch(ph, /href="tel:/);
    assert.doesNotMatch(text(ph), spots, `${loc} penghu`);
    assert.match(ph, /https:\/\/www\.phepb\.gov\.tw\//);
    // no county asks about spots more than once (review finding 1: Nantou and Taoyuan asked twice)
    for (const id of Object.keys(econData.jurisdictions) as (keyof typeof econData.jurisdictions)[]) {
      const j = econData.jurisdictions[id];
      const l = j.officialLinks[0];
      const t = text(statusHtml(loc, banner, St, moneyState(day, id, snapshot), contactViews(loc, id), l ? { label: readerText(l.label[loc]), url: l.url } : null, readerText(j.name[loc])));
      const n = t.split(loc === 'en' ? /To ask if spots are left|To check for spots/ : /還有沒有名額/).length - 1;
      assert.ok(n <= 1, `${loc} ${id}: asks about spots ${n} times`);
    }
    // Nantou: the subsidy line asks, its switchboard is said as one
    const nn = text(html('nantou'));
    assert.match(nn, loc === 'en' ? /You can also call the Nantou County Environmental Protection Bureau switchboard: \S*049\S* ?223-?7530/ : /也可以打給南投縣環保局總機：\S*049\S* ?223-?7530/);
  }
});
