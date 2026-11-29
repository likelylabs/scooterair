// Run: node --test 'src/lib/__tests__/glossary.test.ts'
// SPEC-GLOSSARY (Update 5): the guards that name a British word, or a word the glossary renames,
// were widened to accept the old and the new form before any copy changes (§3.5). These tests show
// that each widened guard fires on the new wording, so nothing goes quiet when the copy turns
// American, and that the reader dates read month first (§3.6).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { flagCopy } from '../../data/claims-policy.ts';
import { claimRules } from '../../../scripts/brief-rules.mjs';
import { readerDate } from '../../i18n/ui.ts';
import { formatDate } from '../site-state.ts';
import { date as calcDate } from '../calc/text.ts';
import { simStamp } from '../../data/simulation.ts';
import { renderWorkingSum, workingPerRed, workingHoursPerYear } from '../../components/charts/core/workingSum.ts';
import { readdirSync } from 'node:fs';
import { claimRules as policy } from '../../data/claims-policy.ts';
import { kSentences as briefK, kScan } from '../../../scripts/brief-rules.mjs';
import { kSentences as uiK } from '../../i18n/ui.ts';
import { facts } from '../../data/facts.ts';
import { answers } from '../../data/answers.ts';
import { simData } from '../../data/simulation-data.ts';

type L = { 'zh-TW': string; en: string };
const LOCALES = ['zh-TW', 'en'] as const;
const root = new URL('../../../', import.meta.url);

/** Every { 'zh-TW', en } leaf under v, with a dotted id. */
function leaves(v: unknown, id: string, out: { id: string; text: L }[] = []): { id: string; text: L }[] {
  if (!v || typeof v !== 'object') return out;
  const o = v as Record<string, unknown>;
  if (typeof o['zh-TW'] === 'string' && typeof o.en === 'string') {
    out.push({ id, text: o as unknown as L });
    return out;
  }
  for (const [k, x] of Object.entries(o)) leaves(x, `${id}.${k}`, out);
  return out;
}

/** Reader strings: page copy, ui/art/chart words, facts, answers and the printed parts of the claims policy. */
async function readerStrings(): Promise<{ id: string; text: L }[]> {
  const out: { id: string; text: L }[] = [];
  const dir = new URL('src/i18n/pages/', root);
  for (const f of readdirSync(dir)) {
    if (!f.endsWith('.ts') || f.startsWith('_')) continue;
    leaves((await import(new URL(f, dir).href)).default, f.replace(/\.ts$/, ''), out);
  }
  for (const f of ['src/i18n/ui.ts', 'src/i18n/art.ts', 'src/components/charts/strings.ts']) {
    const m = await import(new URL(f, root).href);
    for (const [k, x] of Object.entries(m)) leaves(x, `${f}:${k}`, out);
  }
  for (const [id, f] of Object.entries(facts)) for (const k of ['display', 'statement', 'caveat'] as const) if (f[k]) out.push({ id: `fact ${id}.${k}`, text: f[k] as L });
  for (const [id, a] of Object.entries(answers)) for (const k of ['question', 'answer', 'basis', 'caveat'] as const) out.push({ id: `answer ${id}.${k}`, text: (a as unknown as Record<string, L>)[k] });
  for (const [id, r] of Object.entries(policy)) for (const k of ['rule', 'instead', 'why'] as const) {
    const x = (r as unknown as Record<string, L | undefined>)[k];
    if (x) out.push({ id: `claim ${id}.${k}`, text: x });
  }
  return out;
}

// The shared sentences of SPEC-GLOSSARY §6, final text.
const S61: L = {
  'zh-TW': '世界衛生組織的癌症研究機構（IARC）把苯、1,3-丁二烯、甲醛列為「確定會讓人致癌」的第1類。這是說「證據有多強」，不是說等一個紅燈會有多少風險。汽油引擎廢氣整體被列為第2B類（「可能致癌」）。',
  en: 'The World Health Organization’s cancer agency (IARC) puts benzene, 1,3-butadiene and formaldehyde in Group 1, “causes cancer in humans.” That describes how strong the evidence is, not the risk from waiting at one red light. Gasoline-engine exhaust as a whole is Group 2B, “possibly causes cancer.”',
};
const S61_OPEN: L = { 'zh-TW': '世界衛生組織的癌症研究機構（IARC）把苯', en: 'cancer agency (IARC) puts benzene' };
const S62_BODY: L = {
  'zh-TW': '風從機車吹來時，嬰兒車高度的廢氣是大人鼻子高度的一到兩倍左右；排氣管正後方又幾乎沒風時更多。換風向就不一定。',
  en: 'when the wind blows from the scooters, the air at stroller height has about as much exhaust as at an adult’s nose, or up to about twice as much, and more right behind a tailpipe in still air. It depends on the wind.',
};
const S62_OPEN: L = { 'zh-TW': '嬰兒車高度的廢氣是大人鼻子高度的', en: 'the air at stroller height has about as much exhaust' };
/** The parts the short home form (home.s8.quiet, SPEC-HOME B4) keeps: estimate, the wind, the range, the wind caveat. */
const S62_QUIET: Record<'zh-TW' | 'en', string[]> = {
  'zh-TW': ['推估', '風從機車吹來', '嬰兒車高度的廢氣是大人鼻子的 {lo} 到 {hi} 倍', '換風向不一定'],
  en: ['Estimate', 'when the wind blows from the scooters', 'the air at stroller height has about as much exhaust as at an adult’s nose, or up to about twice as much', 'It depends on the wind.'],
};
const S63: L = {
  'zh-TW': '剛好聞得到時，苯通常是這麼多，不是「至少有這麼多」。',
  en: 'When you can just smell it, this is a typical amount of benzene, not a minimum: it can be lower.',
};
// (S61_EN_PENDING, the copies SPEC-HOME rewrote in its own lane, was emptied at the merge: every
// copy of the §6.1 sentence, in both languages, is now held to the signed text.)

type Case = [id: string, locale: 'zh-TW' | 'en', text: string];

// §15 test 1: the four strings the spec names.
const NAMED: Case[] = [
  ['sim-no-children-twice-co', 'zh-TW', '嬰兒車裡的寶寶吸到的一氧化碳是大人的兩倍'],
  ['sim-no-children-twice-co', 'en', 'A baby in a stroller breathes twice as much carbon monoxide'],
  ['smell-chem-no-modern-levels', 'en', 'Scooters with a catalytic converter give off less benzene, about 2 ppb'],
  ['sim-no-workplace-ceiling', 'en', 'Workplace limits (benzene)'],
];

// Every other widening of §3.5, each on the new (American or renamed) form.
const WIDENED: Case[] = [
  ['no-taiwan-child-height-data', 'en', '60% more at stroller height'],
  ['teds-pm25-tonnage-correction', 'en', 'about 2,100 metric tons of PM2.5 a year'],
  ['teds-pm25-tonnage-correction', 'en', 'about 2,100 tons of PM2.5 a year'],
  ['brief-exposures-not-established', 'en', 'A few minutes at a red light can make you sick.'],
  ['brief-exposures-not-established', 'en', 'Breathing near idling scooters brings on sickness.'],
  ['r8-zero-only-own-exhaust', 'en', 'A zero-emission intersection'],
  ['r8-zero-only-own-exhaust', 'en', 'A zero-emission crosswalk'],
  ['jou-2011-figures-inconsistent', 'en', '1,021 liters of fuel'],
  ['no-above-guideline-at-red-light', 'en', 'At the intersection, benzene is above the guideline'],
  ['no-above-guideline-at-red-light', 'en', 'At the crosswalk, benzene is above the guideline'],
  ['no-above-guideline-at-red-light', 'en', 'At the junction, benzene is above the guideline'],
  ['no-tw-intersection-multiple', 'en', 'The air at the crosswalk is 3 times worse'],
  ['brief-no-ultrafine-number', 'en', 'ultrafine particles reach 20,000 per cubic centimeter'],
  ['brief-no-ultrafine-number', 'en', 'about 20,000 particles per cubic centimeter'],
  ['sim-pushchair-exception-qualified', 'en', 'A stroller right behind a tailpipe can pass the guideline'],
  ['sim-heights-qualified', 'en', 'At stroller height there is about as much exhaust as at an adult’s nose'],
  ['sim-heights-qualified', 'zh-TW', '嬰兒車高度的廢氣是大人鼻子高度的 {n} 倍'],
  ['sim-heights-qualified', 'zh-TW', '嬰兒車的高度，廢氣是 2 倍'],
  ['sim-no-far-below-for-bursts-stayers', 'en', 'A stroller stays far below the guideline'],
  ['sim-no-kerb-co-above-who', 'en', 'At the curb, carbon monoxide exceeds the WHO guideline'],
  ['sim-no-children-twice-co', 'zh-TW', '小學生吸到的一氧化碳是兩倍'],
  ['sim-no-children-twice-co', 'zh-TW', '孩子吸進兩倍的一氧化碳'],
  ['sim-no-children-twice-co', 'en', 'Kids breathe twice the carbon monoxide'],
  ['sim-no-children-twice-co', 'en', 'A schoolchild breathes as much as twice the carbon monoxide'],
  ['smell-chem-not-unburnt-petrol', 'en', 'The smell is unburned gasoline'],
  ['smell-chem-not-unburnt-petrol', 'en', 'Gasoline vapor is what you smell'],
  ['smell-chem-not-unburnt-petrol', 'en', 'Gasoline is a Group 1 carcinogen'],
  ['smell-chem-no-nf1-summary', 'en', 'stroller height (0.5 m)'],
  ['smell-chem-no-modern-levels', 'en', 'A catalytic converter means less benzene'],
  ['smell-chem-added-not-total', 'en', 'This is the total air at the curb'],
];

for (const [id, locale, text] of [...NAMED, ...WIDENED]) {
  test(`widened guard ${id} (${locale}) fires on: ${text}`, () => {
    const ids: string[] = flagCopy(text, locale).map((f) => f.id);
    assert.ok(ids.includes(id), `${id} did not fire; fired: ${ids.join(', ') || 'none'}`);
  });
}

test('the old forms still fire (the guards only widen)', () => {
  const OLD: Case[] = [
    ['sim-heights-qualified', 'en', 'At pushchair height there is twice as much'],
    ['sim-no-children-twice-co', 'en', 'children breathe twice the carbon monoxide'],
    ['sim-no-children-twice-co', 'zh-TW', '小孩吸到的一氧化碳是兩倍'],
    ['smell-chem-not-unburnt-petrol', 'en', 'The smell is unburnt petrol'],
    ['sim-no-kerb-co-above-who', 'en', 'At the kerb, carbon monoxide exceeds the WHO guideline'],
    ['jou-2011-figures-inconsistent', 'en', '1,021 litres of fuel'],
  ];
  for (const [id, locale, text] of OLD) {
    assert.ok(flagCopy(text, locale).some((f) => f.id === id), `${id} stopped firing on: ${text}`);
  }
});

test('brief-no-ultrafine-number (brief-rules.mjs) accepts centimeter as well as centimetre', () => {
  const rules = claimRules.filter((r: { id: string; locale: string }) => r.id === 'brief-no-ultrafine-number' && r.locale === 'en');
  assert.equal(rules.length, 1);
  const re: RegExp = rules[0].re;
  for (const s of [
    'ultrafine particles: 20,000 per cubic centimeter',
    'ultrafine particles: 20,000 per cubic centimetre',
    'about 20,000 particles per cubic centimeter',
  ]) assert.match(s, re);
});

// §15 test 7: dates read month first in English.
test('readerDate: month first in English, unchanged in Chinese', () => {
  assert.equal(readerDate('2026-11-27', 'en'), 'November 27, 2026');
  assert.equal(readerDate('2026-11', 'en'), 'November 2026');
  assert.equal(readerDate('2026-11-27', 'zh-TW'), '2026 年 11 月 27 日');
  assert.equal(readerDate('2026-11', 'zh-TW'), '2026 年 11 月');
});

test('formatDate: month first in English', () => {
  assert.equal(formatDate('2026-11-30', 'en', false), 'November 30');
  assert.equal(formatDate('2027-12-31', 'en', true), 'December 31, 2027');
});

test('calc text date(): month first in English', () => {
  assert.equal(calcDate('2026-12-31').en, 'December 31, 2026');
  assert.equal(calcDate('2026-12-31')['zh-TW'], '2026 年 12 月 31 日');
});

test('the simulation stamp prints a reader date, never the ISO date', () => {
  assert.match(simStamp.en, /November 27, 2026$/);
  assert.match(simStamp['zh-TW'], /2026 年 11 月 27 日$/);
  for (const s of Object.values(simStamp)) assert.doesNotMatch(s, /\d{4}-\d{2}-\d{2}/);
});

test('round 3 typed dates: the estimate stamp and the citations print reader dates, by the readerDate rule', async () => {
  const { estimateMeta } = await import('../../data/estimate.ts');
  const { citeDate, formatCitation, sources } = await import('../../data/sources.ts');
  assert.equal(estimateMeta.stamp.en, `Estimate v1 · ${readerDate(estimateMeta.date, 'en')}`);
  assert.equal(estimateMeta.stamp['zh-TW'], `推估 v1‧${readerDate(estimateMeta.date, 'zh-TW')}`);
  for (const d of ['2026-11-25', '2027-01-10', '2026-11', '2005-07-26'])
    for (const l of ['en', 'zh-TW'] as const) assert.equal(citeDate(d, l), readerDate(d, l), `${d} ${l}`);
  assert.equal(citeDate('n.d.', 'en'), 'n.d.');
  for (const id of Object.keys(sources).slice(0, 60))
    for (const l of ['en', 'zh-TW'] as const) assert.doesNotMatch(formatCitation(id as never, l).replace(/https?:\/\/\S+/g, ''), /\b20\d\d-\d\d-\d\d\b/, id);
});

test('working sums: ASCII + and = and a true minus in English, full-width signs in Chinese', () => {
  const en = renderWorkingSum(workingPerRed('en')) + renderWorkingSum(workingHoursPerYear(4, 'en'));
  const zh = renderWorkingSum(workingPerRed('zh-TW')) + renderWorkingSum(workingHoursPerYear(4, 'zh-TW'));
  assert.doesNotMatch(en, /[＋－＝]/);
  assert.match(en, /<span aria-hidden="true">=<\/span>/);
  assert.match(zh, /<span aria-hidden="true">＝<\/span>/);
});

// ---- G3: the stamp's name, the shared sentences, the K sentences, the runs ----------------------

test('the simulation has one name: 電腦模擬的一個紅燈 / one simulated red light', () => {
  assert.match(simStamp['zh-TW'], /^推估‧電腦模擬的一個紅燈‧/);
  assert.match(simStamp.en, /^Estimate · one simulated red light · /);
});

// §15 test 2: one cancer-label sentence, as signed.
test('§6.1 the IARC hazard sentence: every copy is the same text', async () => {
  const found: Record<string, string[]> = { 'zh-TW': [], en: [] };
  for (const s of await readerStrings())
    for (const l of LOCALES) {
      if (!s.text[l].includes(S61_OPEN[l])) continue;
      found[l].push(s.id);
      assert.equal(s.text[l], S61[l], `${s.id} (${l})`);
    }
  for (const l of LOCALES) {
    assert.ok(found[l].includes('estimate.smell.hazard'), `${l}: /estimate/ copy missing`);
    // the question-page copy is /questions/smell/#labels since Update 5's question pages (SPEC-PAGES §Q1)
    assert.ok(found[l].includes('questions.smell.labels.body'), `${l}: question-page copy missing`);
    assert.ok(found[l].length >= 5, `${l}: only ${found[l].join(', ')}`);
  }
});

// §15 test 3: one stroller-height sentence, and the qualifier guard still fires on it.
test('§6.2 the stroller-height sentence: every copy carries the whole sentence and stays checked', async () => {
  const found: Record<string, string[]> = { 'zh-TW': [], en: [] };
  for (const s of await readerStrings())
    for (const l of LOCALES) {
      if (!s.text[l].includes(S62_OPEN[l])) continue;
      found[l].push(s.id);
      // §6.2: "SPEC-HOME's s8 quiet line (30/30) carries the short home form under its own count and
      // puts the tailpipe clause in the sheet". That one line carries the rest of the sentence.
      // The my-child page's quiet line (questions.myChild.s1.quiet) is the same short form (merge).
      if (s.id === 'home.s8.quiet' || s.id === 'questions.myChild.s1.quiet') {
        for (const part of S62_QUIET[l]) assert.ok(s.text[l].includes(part), `${s.id} (${l}): the short home form lost 「${part}」`);
        assert.ok(flagCopy(s.text[l], l).some((f) => f.id === 'sim-heights-qualified'), `${s.id} (${l}): sim-heights-qualified no longer fires`);
        continue;
      }
      assert.ok(s.text[l].includes(S62_BODY[l]), `${s.id} (${l}): not the §6.2 sentence`);
      assert.match(s.text[l], l === 'en' ? /\b(Estimate|estimate)\b/ : /推估/, `${s.id} (${l}): no 推估 / Estimate`);
      assert.ok(flagCopy(s.text[l], l).some((f) => f.id === 'sim-heights-qualified'), `${s.id} (${l}): sim-heights-qualified no longer fires`);
    }
  for (const l of LOCALES) {
    for (const id of ['fact sim-pushchair-height.statement', 'fact sim-pushchair-height.display', 'estimate.simulation.height.0', 'estimate.limits.height', 'claim sim-no-children-twice-co.instead', 'answer answer-tw-child-height.answer'])
      assert.ok(found[l].includes(id), `${l}: ${id} is not the §6.2 sentence`);
    assert.ok(found[l].some((id) => id.startsWith('about.')), `${l}: /about/ copy missing`);
    assert.ok(found[l].some((id) => id.startsWith('evidence.')), `${l}: /evidence/ copy missing`);
  }
  // with the opener of §6.7 on the fact
  assert.ok(facts['sim-pushchair-height'].statement['zh-TW'].startsWith(`推估（本站電腦模擬）：${S62_BODY['zh-TW']}`));
  assert.ok(facts['sim-pushchair-height'].statement.en.startsWith(`Estimate (our simulation): ${S62_BODY.en}`));
});

// §15 test 4: "typical, not a minimum" in plain words, verbatim in every copy this spec owns.
test('§6.3 the typical-not-a-minimum clause is verbatim in the fact, the question page and /estimate/', async () => {
  for (const l of LOCALES) {
    const ids = (await readerStrings()).filter((s) => s.text[l].includes(S63[l])).map((s) => s.id);
    assert.ok(ids.includes('fact smell-benzene-just-smellable.caveat'), `${l}: ${ids.join(', ')}`);
    assert.ok(ids.some((id) => id.startsWith('questions.')), `${l}: question page`);
    assert.ok(ids.some((id) => id.startsWith('estimate.smell.just')), `${l}: /estimate/`);
  }
});

// §15 test 5: the K sentences of ui.ts are the brief's, word for word.
test('K sentences: ui.ts K3, K5 and K5film are in brief-rules.mjs, and say "sick" and "the waiting scooters"', () => {
  for (const id of ['K3', 'K5', 'K5film'] as const) {
    const k = briefK.find((x: { id: string }) => x.id === (id === 'K5film' ? 'K5' : id));
    assert.ok(k, id);
    for (const l of LOCALES) {
      assert.ok(k.text[l].includes(uiK[id][l]), `${id} (${l}) is not in the brief's list: ${uiK[id][l]}`);
      assert.deepEqual(kScan(uiK[id][l], l).stray, [], `${id} (${l}) holds a stray trigger`);
    }
  }
  assert.match(uiK.K5.en, /make you sick\?/);
  assert.match(uiK.K5film.en, /making you sick\?/);
  assert.match(uiK.K3.en, /the waiting scooters add/);
});

// §15 test 6: every "{draws}" copy says "every one" / 每次都有, so the count must be every run.
test('smellable seconds in every one of the runs, at both thresholds', () => {
  const C = simData.smellChemicals;
  assert.equal(C.share800.drawsAny, C.seconds.n);
  assert.equal(C.share6800.drawsAny, C.seconds.n);
  assert.equal(C.seconds.n, 1000, 'the run count changed: re-check every "every one of the {draws}" / 「每次都有」 sentence');
});

test('fixed labels by key (§5)', async () => {
  const ui = await import('../../i18n/ui.ts');
  assert.deepEqual([ui.how.heads.estimate[0]['zh-TW'], ui.how.heads.estimate[0].en], ['怎麼推估的', 'How we estimated it']);
  for (const h of Object.values(ui.how.heads)) assert.deepEqual([h[2]['zh-TW'], h[2].en], ['要注意的地方', 'Keep in mind']);
  assert.deepEqual([ui.how.toMeasure['zh-TW'], ui.how.toMeasure.en], ['爭取實際量測', 'Ask for real measurements']);
  assert.equal(ui.how.fullMethod.en, 'The full method');
  assert.deepEqual([ui.words.label['zh-TW'], ui.words.label.en], ['這頁用到的詞', 'Words used on this page']);
  assert.match(ui.illustration.tag['zh-TW'], /^示意圖｜廢氣大多看不見，街上原本就有的污染沒有畫$/);
});
