// The share cards: every card has a picture of the card's shape, its words sit inside the
// central square and 60 px from every edge, and its headline is short and carries no number.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CARD, CARD_ART_KINDS, SQUARE, TAG_H, cardArt } from '../card-art.ts';
import { readFileSync } from 'node:fs';
import { ogText, shareCard, shareCardContent, shareCardIds } from '../../../lib/share-cards.ts';
import { filmLengthWords } from '../../pages/home/home-figures.ts';
import home from '../../../i18n/pages/home.ts';
import film from '../../../i18n/pages/film.ts';
import questions from '../../../i18n/pages/questions.ts';

const manifest = JSON.parse(readFileSync(new URL('../../../../public/share/manifest.json', import.meta.url), 'utf8')) as { cards: Record<string, string> };

const o = { inlet: { lo: 2.5, hi: 3.5 }, red: 90 };

test('every picture has the card’s shape and draws without a missing number', () => {
  for (const kind of CARD_ART_KINDS) {
    const a = cardArt(kind, o);
    assert.ok(Math.abs(a.box.w / a.box.h - CARD.w / CARD.h) < 0.001, `${kind}: frame is not 1200 × 630`);
    assert.doesNotMatch(a.svg, /NaN|undefined/, `${kind}: a coordinate is missing`);
    assert.ok(a.svg.length > 2000, `${kind}: the picture is empty`);
  }
});

test('the words sit inside the central square, 60 px from every edge', () => {
  for (const kind of CARD_ART_KINDS) {
    const { head, tag } = cardArt(kind, o).layout;
    assert.ok(head.x >= SQUARE.x0 && head.x + head.w <= SQUARE.x1, `${kind}: headline box leaves the central square`);
    assert.ok(head.y >= CARD.edge && head.y + head.h <= CARD.h - CARD.edge, `${kind}: headline box is too near the top or bottom`);
    assert.ok(tag.x >= SQUARE.x0 && tag.x <= SQUARE.x1 && tag.y >= CARD.edge && tag.y + TAG_H <= CARD.h - CARD.edge, `${kind}: the 示意圖 plate is outside the safe area`);
    // X lays the link's title over the card's bottom-left: the plate is on the right half
    assert.ok(tag.end && tag.x > CARD.w / 2, `${kind}: the 示意圖 plate is in the bottom-left corner`);
  }
});

test('headlines are short and carry no number; alt text says it is an illustration', () => {
  for (const id of shareCardIds) {
    const zh = shareCardContent(id, 'zh-TW');
    const en = shareCardContent(id, 'en');
    const han = [...zh.title].filter((c) => /\p{Script=Han}/u.test(c)).length;
    assert.ok(han <= 10, `${id}: Chinese headline has ${han} characters (max 10)`);
    const words = en.title.replaceAll('|', '').trim().split(/\s+/).length;
    assert.ok(words <= 6, `${id}: English headline has ${words} words (max 6)`);
    assert.doesNotMatch(zh.title + en.title, /\d/, `${id}: a headline with a number needs its 推估 mark; keep numbers on the page`);
    assert.match(zh.alt, /示意圖/, `${id}: zh alt`);
    assert.match(en.alt, /illustration/i, `${id}: en alt`);
    // the address carries the rendered card's version, so a chat app's cached preview refreshes
    const hash = manifest.cards[`en/${id}`];
    assert.ok(hash, `${id}: no rendered en card in public/share/manifest.json`);
    assert.match(shareCard(id, 'en').wide, new RegExp(`^/share/en/${id}\\.png\\?v=[0-9a-f]{8}$`));
    assert.equal(shareCard(id, 'en').wide.split('?v=')[1], hash.slice(0, 8));
    assert.equal(shareCard(id, 'zh-TW').wide.split('?v=')[1], manifest.cards[`zh/${id}`]?.slice(0, 8));
    // no card names a chemical: a view that names one owes the older-engines caveat
    assert.doesNotMatch(zh.title + en.title, /苯|benzene|一氧化碳|carbon monoxide|甲醛|formaldehyde|BTEX|苯系物/i, `${id}: a headline names a chemical`);
  }
});

test('og text is found by the page’s path; question pages keep their own', () => {
  assert.equal(ogText('', 'zh-TW')?.title, ogText('/', 'zh-TW')?.title);
  // the film's preview says what it is about and how long it is (from the timeline, never typed)
  assert.ok(ogText('90/', 'en')?.title.includes('red light'));
  // one length phrase on home's film button, the /90/ preview and the LINE text (「約 2 分 20 秒」 everywhere)
  for (const loc of ['zh-TW', 'en'] as const) {
    const len = filmLengthWords(loc);
    assert.ok(home.common.film[loc].includes('{length}'));   // the home button (index.astro fills it with filmLengthWords)
    assert.ok(ogText('90/', loc)?.title.includes(loc === 'en' ? `about ${len}` : `約 ${len}`), ogText('90/', loc)?.title ?? '');
    assert.ok(film.hero.playLong[loc].includes('{length}') && !film.hero.playLong[loc].includes('{min}'));
    assert.ok(film.player.lineText[loc].includes('{length}') && !film.player.lineText[loc].includes('{min}'));
  }
  assert.doesNotMatch(JSON.stringify([ogText('90/', 'en'), ogText('90/', 'zh-TW')]), /\{min\}|\{length\}/);
  assert.ok(ogText('/evidence/', 'en'));
  assert.equal(ogText('questions/smell', 'zh-TW'), null);
  for (const loc of ['zh-TW', 'en'] as const)
    for (const p of ['', 'about', 'act', 'electric', 'estimate', 'evidence', 'sources', 'questions', '90']) {
      const t = ogText(p, loc);
      assert.ok(t && t.title && t.description, `${p} ${loc}`);
      // one sentence: no full stop before the end
      assert.doesNotMatch(t!.description.slice(0, -1), loc === 'en' ? /\.\s/ : /。/, `${p} ${loc}: description is more than one sentence`);
    }
});

test('the /estimate/ link preview names no chemical and is the page’s own description (M41)', async () => {
  const estimate = (await import('../../../i18n/pages/estimate.ts')).default;
  for (const loc of ['zh-TW', 'en'] as const) {
    const og = ogText('estimate', loc)!;
    assert.doesNotMatch(og.title + og.description, /苯|benzene|一氧化碳|carbon monoxide|甲醛|formaldehyde|丁二烯|butadiene|BTEX|苯系物|PM2\.5|微粒|particle/i, `estimate ${loc}: the og text names a chemical`);
    assert.equal(og.description, estimate.meta.description[loc], `estimate ${loc}: og description and meta description differ`);
  }
});

test('no og title repeats its card’s headline', () => {
  const norm = (s: string) => s.replaceAll('|', '').replace(/[\p{P}\s]/gu, '').toLowerCase();
  // the pages with a card and an og text of their own, by path → card
  const pages: [string, Parameters<typeof shareCard>[0]][] = [
    ['', 'home'],
    ['act', 'act'],
    ['electric', 'money'],
    ['estimate', 'estimate'],
    ['90', 'film'],
    ['evidence', 'brief'],
    ['sources', 'brief'],
    ['questions', 'smell'],
    ['about', 'home'],
  ];
  for (const loc of ['zh-TW', 'en'] as const)
    for (const [p, id] of pages) {
      const og = ogText(p, loc)!;
      assert.notEqual(norm(og.title), norm(shareCardContent(id, loc).title), `${p || '/'} ${loc}: the og title repeats the card`);
    }
  // the question pages: their og title is the page's own title (questions.items.<slug>.meta.title,
  // questionMeta in components/pages/questions/q.ts) and their card is the slug's (MERGE-RULINGS M42).
  // The same sentence with only 機車 / "scooter" added is still the same sentence.
  const core = (s: string) => norm(s).replace(/機車|scooter/g, '');
  for (const loc of ['zh-TW', 'en'] as const)
    for (const slug of ['smell', 'one-red-light', 'my-child', 'beside-me', 'mask', 'rider', 'app'] as const) {
      const og = questions.items[slug].meta.title[loc];
      const card = shareCardContent(slug, loc).title;
      assert.notEqual(core(og), core(card), `/questions/${slug}/ ${loc}: the og title repeats the card (“${og}” / “${card}”)`);
    }
});

test('a Chinese card headline that asks a question ends its alt-text sentence as a question', () => {
  assert.ok(shareCardContent('estimate', 'zh-TW').alt.startsWith('聞得到多久？怎麼算的？示意圖'), shareCardContent('estimate', 'zh-TW').alt);
  // the home card's alt says its headline and its turn line as two sentences, then the picture
  assert.ok(shareCardContent('home', 'zh-TW').alt.startsWith('民主的味道。要繼續聞，還是換掉，我們自己選。示意圖'), shareCardContent('home', 'zh-TW').alt);
  assert.ok(shareCardContent('home', 'en').alt.startsWith('The smell of democracy. Keep breathing it, or trade it in? Our call. Illustration'), shareCardContent('home', 'en').alt);
});

test('the home card never carries the joke alone: its turn line is inside the card, and the billboard is drawn (SPEC-HERO §2.2)', () => {
  for (const loc of ['zh-TW', 'en'] as const) {
    const c = shareCardContent('home', loc);
    assert.equal(c.art, 'billboard');
    assert.match(c.line ?? '', loc === 'en' ? /Our call/ : /我們自己選/, `${loc}: the home card has no turn line`);
    // the turn line is not the og title, and the og title does not repeat the headline (test above)
    assert.notEqual(c.line, ogText('', loc)?.title);
  }
  const a = cardArt('billboard', o);
  assert.ok(a.board, 'the billboard card gives the places of its words');
  // the board's words sit left of the headline's box, so the headline and its line are never covered
  for (const p of [a.board!.bottle, a.board!.name, a.board!.swap]) assert.ok(p.x < a.layout.head.x, `a billboard word at x ${p.x} reaches the headline box`);
  // the liquid is the exhaust's colour class, as on the home page
  assert.match(a.svg, /class="bb-liquid"/);
});
