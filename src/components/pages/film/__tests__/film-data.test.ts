// Run: node --test 'src/components/pages/film/__tests__/*.test.ts'
// The film's words against its clock (SPEC-MEDIA B12.1): every cue readable in both languages, in every
// money period, with the English rate and the foot rule; Chinese captions break between phrases; the
// length label comes from DURATION; the health still prints the whole sentence; the signed lines are home's.
//
// film-data.ts reads the one money answer (money-answer.ts), which reaches model.ts and the chart cores
// with extensionless imports: a small resolver is registered first, as money-answer.test.ts does.
import { register } from 'node:module';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

register(
  'data:text/javascript,' +
    encodeURIComponent(`export async function resolve(s, c, n) { try { return await n(s, c); } catch (e) { if (s.startsWith('.')) { for (const x of ['.ts', '/index.ts']) { try { return await n(s + x, c); } catch {} } } throw e; } }`),
);

const { default: film } = await import('../../../../i18n/pages/film.ts');
const { default: home } = await import('../../../../i18n/pages/home.ts');
const { kSentences, money: ntd } = await import('../../../../i18n/ui.ts');
const { checkPhrases, filmCase, filmData, filmLengthLabel, filmPeriods, filmPlayLabel, stillCaption } = await import('../film-data.ts');
const { filmLengthWords } = await import('../../home/home-figures.ts');
const { moneyAnswer } = await import('../../../../lib/money-answer.ts');
const { econData } = await import('../../../../data/econ/index.ts');
const { captionHtml, enSentences, zhPhrases } = await import('../caption-html.ts');
const { BEATS, COLD, CUES, DURATION, LIMITS, T, checkTimeline, cueAt, readingUnits, signalAt } = await import('../timeline.ts');
type CueId = import('../timeline.ts').CueId;

const LOCALES = ['zh-TW', 'en'] as const;

test('(a) the timeline passes its guard in both languages, for today, the checked day and every money period', () => {
  for (const l of LOCALES) {
    assert.doesNotThrow(() => filmData(l));
    assert.doesNotThrow(() => filmData(l, { asChecked: true }));
    const periods = filmPeriods(l);
    assert.ok(periods.length >= 1);
  }
});

test('(a) the guard reads English at 0.4 s a word and adds 1.0 s for a foot line', () => {
  assert.deepEqual(LIMITS.perUnit, { zh: 0.3, en: 0.4 });
  assert.equal(LIMITS.footExtra, 1.0);
  assert.deepEqual(LIMITS.foot, { zh: 20, en: 14 });
  for (const l of LOCALES) {
    const L = l === 'en' ? 'en' : 'zh';
    for (const c of filmData(l).captions) {
      const units = readingUnits(c.main, l) + (c.note ? readingUnits(c.note, l) : 0);
      const floor = Math.max(LIMITS.floor, LIMITS.perUnit[L] * units) + (c.foot ? LIMITS.footExtra : 0);
      assert.ok(c.dur + 1e-9 >= floor, `${l} ${c.id}: ${c.dur} s on screen, floor ${floor.toFixed(1)} s`);
      if (c.foot) assert.ok(readingUnits(c.foot, l) <= LIMITS.foot[L], `${l} ${c.id}: foot line too long`);
    }
  }
  // a cue whose foot line takes away its extra second fails
  const base = Object.fromEntries(filmData('en').captions.map((c) => [c.id, { main: c.main, note: c.note, foot: c.foot }])) as Record<CueId, { main: string; note?: string; foot?: string }>;
  const tight = { ...base, nose: { ...base.nose, foot: 'One more line' } };
  assert.throws(() => checkTimeline(tight, 'en'), /cue nose: on screen/);
  const long = { ...base, howMuch: { ...base.howMuch, foot: 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen' } };
  assert.throws(() => checkTimeline(long, 'en'), /foot line is 15 words/);
});

test('the clock: 139.0 s, the cold open, red at 90, the new hour beat', () => {
  assert.equal(DURATION, 139);
  assert.equal(COLD, 2.4);
  assert.equal(T.red, 3.6);
  assert.equal(signalAt(1).led, null);
  assert.equal(signalAt(T.red).led, 90);
  assert.equal(CUES.find((c) => c.id === 'hour')?.t, 65.8);
  assert.equal(BEATS.flatMap((b) => b.stills).length, 17);
});

test('(b) the money beat on 2026-11-28 is moneyAnswer()’s: two tags, their verdicts, the caption by rule', () => {
  const day = '2026-11-28';
  for (const l of LOCALES) {
    const a = moneyAnswer(filmCase(day), l);
    const b = a.otherCharge;
    const m = filmData(l, { date: day }).money;
    const [A, B] = m.money.tags;
    // tag A: the price screen's figure (car) and its five-year figure; tag B: the monthly screen's gap (car of the home case)
    assert.ok(A.day.text.includes(ntd(Math.abs(a.car), l)), `${l} tag A day: ${A.day.text}`);
    assert.ok(A.five.text.includes(ntd(Math.abs(a.five), l)), `${l} tag A five: ${A.five.text}`);
    assert.ok(B.day.text.includes(ntd(Math.abs(b.car), l)), `${l} tag B day: ${B.day.text}`);
    assert.ok(B.five.text.includes(ntd(Math.abs(b.five), l)), `${l} tag B five: ${B.five.text}`);
    assert.deepEqual([A.day.tone, A.five.tone, B.day.tone, B.five.tone], [a.dayVerdict, a.fiveVerdict, b.dayVerdict, b.fiveVerdict]);
    // the case of SPEC-MEDIA B5 on that day: green plate on swaps only (less to buy, more over five years); ZAU ES-1000 at home
    assert.deepEqual([a.car, a.five, b.car, b.five], [-2120, 11482, 7900, -5309]);
    assert.equal(m.tagCaption, 'homeLess');
    assert.equal(m.cues.tags.main, film.cues.tags.homeLess[l]);
    assert.ok(B.head.includes(b.short));
    // every price line says "after subsidies"; no tag says "on the day"
    for (const g of [A, B]) assert.match(g.day.text, l === 'en' ? /after subsidies/ : /扣完補助/);
    assert.doesNotMatch(JSON.stringify(m.money), /買的那天|on the day/);
    // the footer: whose sum, and the home scooter's class to confirm (not verified on this day)
    assert.equal(b.plateSure, false);
    assert.ok(m.money.footer.some((f) => f.includes(b.short)));
    // three bars, in order: gasoline, battery swaps, charging at home
    assert.equal(m.money.bars.length, 3);
  }
  // (the site prints 元 after a no-break space)
  assert.equal(filmData('zh-TW', { date: day }).money.transcript.tags.join('').replace(/ /g, ' '), '綠牌（普通輕型）‧只能換電池：扣完補助，車價少 2,120 元；五年下來多花約 11,482 元。綠牌（普通輕型）‧能在家充電，ZAU ES-1000，最高時速 53 公里：扣完補助，車價多 7,900 元；五年下來少花約 5,309 元。車種請向車行確認。');
  assert.equal(filmData('en', { date: day }).money.transcript.tags.join(' ').replace(/ /g, ' '), 'Green plate (light class), battery swaps only: NT$2,120 less to buy, after subsidies; about NT$11,482 more over five years. Green plate (light class), can charge at home, ZAU ES-1000, top speed 53 km/h: NT$7,900 more to buy, after subsidies; about NT$5,309 less over five years. Confirm the vehicle class with the dealer.');
});

test('the money beat reads only the one money answer, never home’s money screens', () => {
  const src = readFileSync(new URL('../film-data.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /homeMoney\s*\(|homeMoneyTimeline|buyCase|components\/pages\/home\//);
  assert.match(src, /from '..\/..\/..\/lib\/money-answer\.ts'/);
  // from home-money.ts only the shared table's inputs (the default case, the distances, the monthly running costs):
  // money part 2 keeps these three names; anything more from there is a new dependency to agree first
  const fromHome = [...src.matchAll(/import \{([^}]*)\} from '..\/..\/..\/lib\/home-money\.ts'/g)].flatMap((m) => m[1].split(',').map((x) => x.trim()).filter(Boolean));
  assert.deepEqual(fromHome.sort(), ['DEFAULTS', 'HOME_KM', 'monthCase']);
});

// December 2026 re-check: the prices (econ meta.pricesCheckedOn) and the subsidies (checkedOn) now carry
// their own days, so the footer names both; the MP4 is worked out for the prices day. Review fix: only
// the scooter prices were re-checked, so the second day covers "the rest" (subsidies, fuel, electricity
// and swap fees), not only the subsidies, and English says "scooter prices" as zh says 車價.
test('the MP4’s footer dates its scooter prices and the rest with the year; the page’s only when not this year', () => {
  const checkedOn = filmData('en', { asChecked: true }).money.checkedOn;
  const y = checkedOn.slice(0, 4);
  assert.equal(filmData('en', { asChecked: true }).money.date, econData.meta.pricesCheckedOn);
  assert.match(filmData('en', { asChecked: true }).money.money.footer[0], new RegExp(`scooter prices checked [A-Z][a-z]+ \\d+, ${y}, the rest [A-Z][a-z]+ \\d+, ${y}$`));
  assert.match(filmData('zh-TW', { asChecked: true }).money.money.footer[0], new RegExp(`車價 ${y} 年 \\d+ 月 \\d+ 日、其他 ${y} 年 \\d+ 月 \\d+ 日查過$`));
  assert.doesNotMatch(filmData('en', { date: `${y}-12-01` }).money.money.footer[0], new RegExp(`, ${y}`));
});

test('the cold open says home screen 1’s headline with its turn in the same frame, never the joke alone (SPEC-HERO §2.2, §4)', () => {
  for (const l of LOCALES) {
    const c = filmData(l).captions.find((x) => x.id === 'smell')!;
    const said = [c.main, c.note, c.foot].join(' ').replace(/\s+/g, ' ');
    // the headline, word for word (the English across caption and quiet line)
    assert.ok(said.includes(home.s1.headline[l].replaceAll('|', '').replace(/。$/, '')), `${l}: ${said}`);
    // and the turn: keep it or change it, our choice
    assert.match(l === 'en' ? c.foot ?? '' : c.note ?? '', l === 'en' ? /Our call/ : /我們自己選/, `${l}: the cold open has no turn line`);
    assert.doesNotMatch(said, /那個味道，你也聞過|You know that smell/);
  }
});

test('the beat of the people at the curb states no duration (SPEC-MEDIA §A.4, N2)', () => {
  for (const l of LOCALES) assert.doesNotMatch(film.beats.hour[l] + film.cues.hour.main[l] + film.transcript.drawn.guard[l], /小時|一整天|整天|hours?\b|all day/i);
});

test('(c) every Chinese caption of more than 9 characters can break between phrases', () => {
  for (const d of [filmData('zh-TW'), filmData('zh-TW', { asChecked: true })]) assert.doesNotThrow(() => checkPhrases(Object.fromEntries(d.captions.map((c) => [c.id, c]))));
  for (const p of filmPeriods('zh-TW')) assert.doesNotThrow(() => checkPhrases({ tags: p.part.cues.tags, monthly: p.part.cues.monthly }));
  assert.throws(() => checkPhrases({ knee: { main: '廢氣就排在膝蓋的高度。' } }), /no place to break/);
});

test('captions break between phrases and sentences, and keep a number with its unit', () => {
  assert.deepEqual(zhPhrases('廢氣排出來，就在膝蓋高度。'), ['廢氣排出來，', '就在膝蓋高度。']);
  assert.equal((captionHtml('廢氣排出來，就在膝蓋高度。', 'zh-TW').match(/class="ph"/g) ?? []).length, 2);
  assert.match(captionHtml('一天 4 個紅燈，一年 24–⁠36 小時', 'zh-TW'), /<span class="nobr">24–⁠36 小時<\/span>/);
  assert.deepEqual(enSentences('Exhaust smell isn’t benzene. Benzene comes with it.'), ['Exhaust smell isn’t benzene.', 'Benzene comes with it.']);
  // a one-word part never stands alone
  assert.deepEqual(enSentences('Estimate. No smell does not mean clean air.'), ['Estimate. No smell does not mean clean air.']);
  assert.doesNotMatch(captionHtml('a < b & c', 'en'), /<\s|&\s/);
});

test('(d) the length label is read from DURATION', () => {
  assert.match(filmLengthLabel('zh-TW'), /^全片 2 分 19 秒[・‧]沒有聲音[・‧]有字幕$/);
  assert.equal(filmLengthLabel('en'), '2 min 19 s · no sound · captioned');
  assert.ok(filmLengthLabel('zh-TW').startsWith(`全片 ${Math.floor(DURATION / 60)} 分 ${Math.floor(DURATION % 60)} 秒`));
  // the play label says the length in home's words (「約 2 分 20 秒」), as the /90/ preview and the LINE text do
  assert.equal(filmPlayLabel('zh-TW'), `看短片（約 ${filmLengthWords('zh-TW')}）`);
  assert.equal(filmPlayLabel('en'), `Watch the film (about ${filmLengthWords('en')})`);
  assert.equal(filmLengthWords('zh-TW'), '2 分 20 秒');
  assert.equal(filmLengthWords('en'), '2 min 20 s');
});

test('(e) still 12 is the health sentence, whole; its lead keeps the subject on screen in the player', () => {
  for (const l of LOCALES) {
    const d = filmData(l);
    const times = BEATS.flatMap((b) => b.stills);
    const c = d.captions.find((x) => x.id === cueAt(times[11]).id)!;
    assert.equal(c.id, 'linked');
    assert.equal(stillCaption(c).main, film.cues.linked.full[l]);
    assert.equal(stillCaption(c).note, kSentences.K5film[l]);
    assert.equal(c.lead, film.cues.years.main[l]);
  }
});

test('the signed lines on the frame: the wind cue carries its simulation and confidence, the benzene cue home’s mix line', () => {
  for (const l of LOCALES) {
    const d = filmData(l);
    const by = (id: CueId) => d.captions.find((c) => c.id === id)!;
    assert.equal(by('fuel').foot, home.s6.hazardFoot[l]);
    assert.match(by('howMuch').foot!, l === 'en' ? /simulated red light.*low to low-moderate/ : /電腦模擬的一個紅燈.*可信程度：低到中低/);
    assert.match(by('howMuch').note!, l === 'en' ? /^Estimate\./ : /^推估。/);
    // the frame never names the hazard (D6)
    for (const c of d.captions) assert.doesNotMatch([c.lead, c.main, c.note, c.foot].join(' '), /致癌|IARC|carcinogen|causes cancer/i, `${l} ${c.id}`);
    // the monthly cue has no quiet line and no chip
    assert.equal(by('monthly').note, undefined);
    assert.equal(by('monthly').chip, undefined);
  }
});

test('(f) the MP4 end card prints the live home address, built by absUrl() and stripped of its scheme', async () => {
  const { bareAddress } = await import('../film-data.ts');
  const src = readFileSync(new URL('../Film.astro', import.meta.url), 'utf8');
  // built, never typed: the page reads absUrl(href('/', locale), Astro.site) and only strips it
  assert.match(src, /const endAddress = bareAddress\(absUrl\(href\('\/', locale\), Astro\.site\)\);/);
  assert.match(src, /data-endcard-url>\{endAddress\}</);
  assert.doesNotMatch(src.replace(/^\s*\/\/.*$/gm, ''), /likelylabs\.com/);
  // a build with no SITE_URL: absUrl() puts PUBLIC_PREFIX (/scooterair) before the path on https://likelylabs.com
  const live = (path: string) => new URL(`/scooterair${path}`, 'https://likelylabs.com').href;
  assert.equal(bareAddress(live('/')), 'likelylabs.com/scooterair');
  assert.equal(bareAddress(live('/en/')), 'likelylabs.com/scooterair/en');
  assert.equal(bareAddress('http://example.org/a/b/'), 'example.org/a/b');
  // the export script refuses a page whose end card prints anything else
  const exp = readFileSync(new URL('../../../../../scripts/film-export.mjs', import.meta.url), 'utf8');
  assert.match(exp, /END_ADDRESS = \{ 'zh-TW': 'likelylabs\.com\/scooterair', en: 'likelylabs\.com\/scooterair\/en' \}/);
  assert.match(exp, /address !== END_ADDRESS\[locale\]/);
  // the end card's own words: the slogan, the ask, the credit with the owner's handle and nothing else
  assert.equal(film.endcard.credit['zh-TW'].replace('{name}', '').replace('{handle}', '').replace(/[・‧]/, '').trim(), 'made by');
  assert.equal(film.endcard.credit.en.replace('{name}', '').replace('{handle}', '').replace('·', '').trim(), 'made by');
});
