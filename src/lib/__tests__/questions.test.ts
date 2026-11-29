// Run: node --test 'src/lib/__tests__/questions.test.ts'
// What every question page shares (SPEC-PAGES §Q0.3 to §Q0.5, §K.1 #12): the share texts, the
// titles and descriptions, the "What you can do now" box, and the lines the pages copy from home.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import questions from '../../i18n/pages/questions.ts';
import home from '../../i18n/pages/home.ts';
import act from '../../i18n/pages/act.ts';
import { kSentences } from '../../i18n/ui.ts';
import * as brief from '../../../scripts/brief-rules.mjs';
import { mainPathWord } from '../main-path.ts';

const LOC = ['zh-TW', 'en'] as const;
const SLUGS = ['smell', 'one-red-light', 'my-child', 'beside-me', 'mask', 'rider', 'app'] as const;
type L = { 'zh-TW': string; en: string };
const items = questions.items as unknown as Record<string, { share: L; meta: { title: L; description: L } }>;

// the K sentences, as check-site reads them (the brief's plus src/i18n/ui.ts)
const ks = brief.kSentences.map((k) => ({ ...k, text: { 'zh-TW': [...k.text['zh-TW']], en: [...k.text.en] } }));
for (const [id, text] of Object.entries(kSentences) as [string, L][]) {
  const k = ks.find((x) => x.id === id.match(/^K\d/)?.[0]);
  if (k) for (const l of LOC) if (!k.text[l].includes(text[l])) k.text[l].push(text[l]);
}

test('every question has a share text, a title and a description in both languages', () => {
  for (const slug of SLUGS)
    for (const l of LOC) {
      const it = items[slug];
      assert.ok(it?.share?.[l]?.trim(), `${slug} ${l}: share`);
      assert.ok(it?.meta?.title?.[l]?.trim(), `${slug} ${l}: meta.title`);
      assert.ok(it?.meta?.description?.[l]?.trim(), `${slug} ${l}: meta.description`);
    }
});

test('no share text, title or description holds K wording (check 2: each description prints three times)', () => {
  for (const slug of SLUGS)
    for (const l of LOC)
      for (const [what, text] of [['share', items[slug].share[l]], ['title', items[slug].meta.title[l]], ['description', items[slug].meta.description[l]]] as const) {
        const { stray, kHits } = brief.kScan(text, l, ks);
        assert.equal(stray.length + kHits.length, 0, `${slug} ${l} ${what}: K wording in 「${text}」`);
      }
});

test('the share texts, titles and descriptions stay off the main-path words (no carbon monoxide, guideline, ppm)', () => {
  for (const slug of SLUGS)
    for (const l of LOC)
      for (const text of [items[slug].share[l], items[slug].meta.title[l], items[slug].meta.description[l]]) assert.equal(mainPathWord(text), null, `${slug} ${l}: 「${text}」`);
});

test('the titles name the scooter, the descriptions or titles the exhaust', () => {
  for (const slug of SLUGS) {
    const m = items[slug].meta;
    assert.match(m.title['zh-TW'], /機車/, `${slug} zh title`);
    assert.match(m.title.en, /scooter/i, `${slug} en title`);
    assert.match(m.title['zh-TW'] + m.description['zh-TW'], /廢氣|排氣管/, `${slug} zh`);
    assert.match(m.title.en + m.description.en, /exhaust|tailpipe/i, `${slug} en`);
  }
});

test('smell: the share text and the description carry the condition, 推估, the mix line and no-smell-not-clean', () => {
  for (const text of [items.smell.share['zh-TW'], items.smell.meta.description['zh-TW']]) {
    assert.match(text, /身旁機車的廢氣/);
    assert.match(text, /推估/);
    assert.match(text, /成分比例來自舊型機車/);
    assert.match(text, /聞不到，也不代表空氣乾淨/);
  }
  for (const text of [items.smell.share.en, items.smell.meta.description.en]) {
    assert.match(text, /exhaust of the scooters beside you/);
    assert.match(text, /estimate/);
    assert.match(text, /older scooters/);
    assert.match(text, /No smell does not mean clean air/);
  }
});

test('the stand-back line is the one wording, in the box and in the share texts that carry it', () => {
  const A = questions.page.act;
  assert.equal(A.line['zh-TW'], '等紅燈時，離機車遠一點，別站在車陣正後方。');
  assert.equal(A.line.en, 'At a red light, stand farther from the scooters, not right behind them.');
  for (const l of LOC) assert.ok(A.lineSmell[l].includes(l === 'en' ? 'farther from the scooters, not right behind them' : '離機車遠一點，別站在車陣正後方'), `lineSmell ${l}`);
  for (const slug of ['beside-me', 'mask'] as const) {
    assert.ok(items[slug].share['zh-TW'].includes('離機車遠一點，別站在車陣正後方。'), `${slug} zh`);
    assert.ok(items[slug].share.en.includes('stand farther from the scooters, not right behind them.'), `${slug} en`);
  }
  // the box renders the parents' and riders' first actions from /act/ by key; they exist
  for (const l of LOC) {
    assert.ok(act.parents.top[l].trim(), `act.parents.top ${l}`);
    assert.ok(act.ride.top[l].trim(), `act.ride.top ${l}`);
  }
});

test('the masks: every new mask line says an everyday mask, never a mask of any kind', () => {
  for (const l of LOC)
    for (const text of [items.mask.share[l], items.mask.meta.description[l]]) {
      assert.doesNotMatch(text, /no mask of any kind|不管哪一種|respirator|貼合/i);
      assert.match(text, l === 'en' ? /An everyday mask/ : /一般口罩/);
    }
});

test('my-child: the quiet line is home screen 4\'s, word for word (they cannot drift)', () => {
  for (const l of LOC) assert.equal(questions.myChild.s1.quiet[l], home.s8.quiet[l], l);
});

test('the boxes that the "What you can do now" box replaced are gone', () => {
  assert.equal((questions.mask.s2 as Record<string, unknown>).act, undefined);
  assert.equal((questions.rider.s2 as Record<string, unknown>).act, undefined);
});

test('my-child: the headline and body are home screen 4\'s too (SPEC-PAGES §Q3)', () => {
  for (const l of LOC) {
    assert.equal(questions.myChild.s1.headline[l], home.s8.headline[l], `headline ${l}`);
    assert.equal(questions.myChild.s1.body[l], home.s8.body[l], `body ${l}`);
  }
});

test('one-red-light: the lines it shares with home screens 8 and 9 are theirs, word for word (SPEC-PAGES §Q2)', () => {
  const R = questions.oneRedLight;
  for (const l of LOC) {
    assert.equal(R.s1.quiet[l], home.s7.sheet.only[l], `s1.quiet ${l}`);
    assert.equal(R.s1.posts.years.when[l], home.s7.posts.years.when[l], `post when ${l}`);
    assert.equal(R.s1.posts.years.text[l].replace('{studies}', '{n}'), home.s7.posts.years.text[l], `post text ${l}`);
    assert.equal(R.s2.body[l].replace('{studies}', '{n}'), home.s6.body[l], `s2.body ${l}`);
    for (const pin of ['nose', 'lungs', 'blood'] as const) assert.equal(R.s2.pins[pin][l], home.s6.pins[pin][l], `pin ${pin} ${l}`);
    assert.equal(R.s2.sheet.routes[l], home.s6.sheet.routes[l], `routes ${l}`);
    assert.equal(R.s2.sheet.routesNote[l], home.s6.sheet.routesNote[l], `routesNote ${l}`);
    assert.equal(R.s1.body.lead[l], questions.items['one-red-light'].card[l], `body lead ${l}`);
  }
  // K5 is the page's first headline, rendered from its key, so the page keeps one K5 and no other K
  assert.equal((R.s1 as Record<string, unknown>).headline, undefined, 'the K5 headline is rendered from ui.ts, not retyped');
  for (const l of LOC) assert.ok(kSentences.K5[l].trim());
});

test('the new sections carry their carries (SPEC-PAGES §Q2, §Q3, §Q6)', () => {
  const O = questions.oneRedLight.older;
  assert.match(O.care['zh-TW'], /不是機車/);
  assert.match(O.care['zh-TW'], /不是等一個紅燈/);
  assert.match(O.care.en, /not scooters/);
  assert.match(O.care.en, /not one red light/);
  // the London walk was general traffic, not scooters, and the data says nothing about who fell ill (fix pass of the question-pages merge, finding 1)
  assert.doesNotMatch(O.care.en, /\balone\b|\bnobody\b/i);
  const P = questions.myChild.pregnancy;
  assert.match(P.answer['zh-TW'], /不是等一個紅燈/);
  assert.match(P.answer['zh-TW'], /可信程度低/);
  assert.match(P.answer.en, /not one red light/);
  assert.match(P.answer.en, /low confidence/);
  // no figure in view in the two health sections but the year a study came out (their figures are in their sheets)
  for (const l of LOC) for (const t of [O.q[l], O.answer[l], O.care[l], O.do[l], P.q[l], P.answer[l], P.do[l]]) assert.doesNotMatch(t.replace('{pregYear}', ''), /\d/, `a figure in view: 「${t}」`);
  const C = questions.rider.cars;
  assert.match(C.lines[1]['zh-TW'], /非甲烷/);
  assert.match(C.lines[1]['zh-TW'], /排放量占多少，不等於你在路口吸到的占多少/);
  assert.match(C.lines[1].en, /non-methane/);
  assert.match(C.lines[1].en, /A share of emissions is not a share of what you breathe/);
  for (const l of LOC) for (const t of [...C.lines.map((x) => x[l]), C.sheet.b3[l]]) assert.doesNotMatch(t, /主要來源|main source|2\.3/, `「${t}」`);
  assert.doesNotMatch(questions.rider.inspection.answer['zh-TW'], /怠速/);
  assert.doesNotMatch(questions.rider.inspection.answer.en, /idl/i);
});

test('every question-page string stays off the main-path words (no carbon monoxide, guideline, ppm, drinks can)', () => {
  const leaves = (o: unknown, at: string, out: [string, string][] = []): [string, string][] => {
    if (o && typeof o === 'object') {
      const r = o as Record<string, unknown>;
      if (typeof r['zh-TW'] === 'string' && typeof r.en === 'string') out.push([`${at} zh`, r['zh-TW'] as string], [`${at} en`, r.en as string]);
      else for (const [k, v] of Object.entries(r)) leaves(v, `${at}.${k}`, out);
    }
    return out;
  };
  for (const key of ['smell', 'oneRedLight', 'myChild', 'besideMe', 'mask', 'rider', 'app', 'page', 'items'] as const)
    for (const [id, text] of leaves((questions as Record<string, unknown>)[key], `questions.${key}`)) {
      assert.equal(mainPathWord(text), null, `${id}: 「${text}」`);
      assert.doesNotMatch(text, /一氧化碳|carbon monoxide|\bCO\b|指引值|guideline|\bppm\b|百萬分之|parts per million|drinks? can|易開罐/i, `${id}: 「${text}」`);
      assert.doesNotMatch(text, /respirator|the pack|貼合|No mask of any kind|不管哪一種，都擋不住/i, `${id}: 「${text}」`);
    }
});

test('M48: the mask table\'s display name changes " respirator" at the end of a name into " mask", and nothing else', async () => {
  const { readFileSync } = await import('node:fs');
  const src = readFileSync(new URL('../../components/pages/questions/MaskTable.astro', import.meta.url), 'utf8');
  const defs = src.split('\n').filter((line) => /\bmaskName\s*=/.test(line));
  assert.equal(defs.length, 1, 'MaskTable.astro: the mapping is one line');
  assert.equal(defs[0].trim(), "const maskName = (name: string): string => name.replace(/ respirator$/, ' mask');");
  assert.match(src, /MERGE-RULINGS M48/);
  const maskName = (name: string): string => name.replace(/ respirator$/, ' mask');
  // what the mapping does to other names: nothing
  for (const s of ['Cloth mask', 'Respirator', 'respirator fit', 'A respirator mask', 'N95 respirators', 'N95  respirator ']) assert.equal(maskName(s), s);
  assert.equal(maskName('Fitted N95 / FFP2 respirator'), 'Fitted N95 / FFP2 mask');
  // on the signed file: only the N95 row changes, by that one word, and the copy prints exactly the mapped names
  const verified = JSON.parse(readFileSync(new URL('../../../research/masks/VERIFIED.json', import.meta.url), 'utf8')) as { tableRows: { maskEn: string }[] };
  const rows = questions.mask.s2.table.rows as unknown as { name: L }[];
  assert.equal(rows.length, verified.tableRows.length);
  const changed = verified.tableRows.filter((r) => maskName(r.maskEn) !== r.maskEn);
  assert.deepEqual(changed.map((r) => r.maskEn), ['Fitted N95 / FFP2 respirator']);
  verified.tableRows.forEach((r, i) => assert.equal(rows[i].name.en, maskName(r.maskEn), `row ${i + 1}`));
});

test('round 3 American English: the mask table\'s cells print "vapor(s)" for the file\'s "vapour(s)", and nothing else changes', async () => {
  const { readFileSync } = await import('node:fs');
  const src = readFileSync(new URL('../../components/pages/questions/MaskTable.astro', import.meta.url), 'utf8');
  const defs = src.split('\n').filter((line) => /\bcellText\s*=/.test(line));
  assert.equal(defs.length, 1, 'MaskTable.astro: the mapping is one line');
  assert.equal(defs[0].trim(), "const cellText = (cell: string): string => cell.replace(/\\bvapour(s?)\\b/g, 'vapor$1');");
  const cellText = (cell: string): string => cell.replace(/\bvapour(s?)\b/g, 'vapor$1');
  for (const s of ['Particles: some', 'vapourish', 'Vapour', 'PM2.5: a lot']) assert.equal(cellText(s), s);
  assert.equal(cellText('Benzene and other vapours: a little'), 'Benzene and other vapors: a little');
  // on the signed file: only the vapour words change; the copy equals the mapped cells
  const verified = JSON.parse(readFileSync(new URL('../../../research/masks/VERIFIED.json', import.meta.url), 'utf8')) as { tableRows: Record<string, string>[] };
  const rows = questions.mask.s2.table.rows as unknown as Record<string, L>[];
  for (const r of verified.tableRows) for (const c of ['gases', 'ultrafine', 'pm25']) assert.equal(cellText(r[c]).replace(/vapor/g, 'vapour'), r[c]);
  rows.forEach((row, i) => { for (const c of ['ultrafine', 'pm25']) assert.equal(row[c].en, cellText(verified.tableRows[i][c]), `row ${i + 1} ${c}`); });
});
