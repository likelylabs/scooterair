// node --test: the main path names neither carbon monoxide nor its guideline, and no page compares
// exhaust with a drinks can (site owner, 2026-11-28; claims-policy main-path-no-co, no-drinks-can).
// The same rule runs in scripts/check-copy.mjs over every string and in scripts/check-site.mjs over
// the built pages; this test runs it on the copy modules without a build.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { closeSync, mkdtempSync, openSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import home from '../../i18n/pages/home.ts';
import questions from '../../i18n/pages/questions.ts';
import share from '../../i18n/pages/share.ts';
import act from '../../i18n/pages/act.ts';
import { art } from '../../i18n/art.ts';
import { claimRules } from '../../data/claims-policy.ts';
import { MAIN_PATH_ALLOWED, mainPathWord, onMainPath } from '../main-path.ts';

type Leaf = { id: string; zh: string; en: string };
function leaves(value: unknown, id: string, out: Leaf[] = []): Leaf[] {
  if (!value || typeof value !== 'object') return out;
  const v = value as Record<string, unknown>;
  if (typeof v['zh-TW'] === 'string' && typeof v.en === 'string') {
    out.push({ id, zh: v['zh-TW'] as string, en: v.en as string });
    return out;
  }
  for (const [k, x] of Array.isArray(value) ? value.entries() : Object.entries(v)) leaves(x, `${id}.${k}`, out);
  return out;
}

const all = [...leaves(home, 'home'), ...leaves(questions, 'questions'), ...leaves(share, 'share'), ...leaves(act, 'act'), ...leaves(art, 'art.art')];

test('the main path carries no 一氧化碳 / carbon monoxide / CO / 指引值 / guideline / ppm', () => {
  const onPath = all.filter((l) => onMainPath(l.id));
  assert.ok(onPath.length > 300, `expected the home, question, share, print and picture strings (found ${onPath.length})`);
  const bad = onPath.filter((l) => !(MAIN_PATH_ALLOWED as readonly string[]).includes(l.id)).flatMap((l) => [mainPathWord(l.zh), mainPathWord(l.en)].filter(Boolean).map((w) => `${l.id}: 「${w}」`));
  assert.deepEqual(bad, []);
});

test('no exception: nothing on the main path may name the gas (D7)', () => {
  assert.deepEqual([...MAIN_PATH_ALLOWED], []);
});

test('the scan covers every home string, the sheets included: a planted sentence in a home sheet is caught', () => {
  const sheetIds = all.filter((l) => /^home\.s\d+\.sheet\./.test(l.id));
  assert.ok(sheetIds.length > 50, `expected the home sheet strings in the scan (found ${sheetIds.length})`);
  assert.ok(sheetIds.every((l) => onMainPath(l.id)), 'every home sheet string is on the main path');
  const planted = leaves({ s12: { sheet: { used: { 'zh-TW': '用的是一氧化碳的讀數。', en: 'We used the carbon monoxide readings.' } } } }, 'home');
  assert.equal(planted[0].id, 'home.s12.sheet.used');
  assert.ok(onMainPath(planted[0].id));
  assert.equal(mainPathWord(planted[0].zh), '一氧化碳');
  assert.equal(mainPathWord(planted[0].en), 'carbon monoxide');
  // check-copy reads the same ids: its --list names the home sheet strings
  // (written to a file: a pipe would cut the long list short)
  const dir = mkdtempSync(join(tmpdir(), 'main-path-'));
  const fd = openSync(join(dir, 'list.txt'), 'w');
  execFileSync(process.execPath, ['scripts/check-copy.mjs', '--list'], { cwd: new URL('../../../', import.meta.url), stdio: ['ignore', fd, 'inherit'] });
  closeSync(fd);
  const listed = new Set(readFileSync(join(dir, 'list.txt'), 'utf8').split('\n'));
  for (const l of sheetIds) assert.ok(listed.has(l.id), `check-copy does not scan ${l.id}`);
});

test('no drinks can anywhere in this copy', () => {
  const pats = claimRules['no-drinks-can'].patterns;
  for (const l of all) {
    for (const p of pats['zh-TW']) assert.doesNotMatch(l.zh, new RegExp(p), l.id);
    for (const p of pats.en) assert.doesNotMatch(l.en, new RegExp(p, 'i'), l.id);
  }
});

test('the guard words: CO only as a capitalised word, so "co-" and "cost" pass', () => {
  assert.equal(mainPathWord('co-operation and costs'), null);
  assert.equal(mainPathWord('CO readings'), 'CO');
  assert.equal(mainPathWord('氣體和油氣'), null);
});

test('the guard words: ppm spelled out is caught, the microgram gloss is not', () => {
  assert.notEqual(mainPathWord('一氧化碳'), null);
  assert.notEqual(mainPathWord('百萬分之五'), null);
  assert.notEqual(mainPathWord('苯要百萬分之幾才聞得到'), null);
  assert.notEqual(mainPathWord('5 parts per million'), null);
  assert.notEqual(mainPathWord('parts in a million parts of air'), null);
  assert.equal(mainPathWord('微克：一百萬分之一公克'), null);
  assert.equal(mainPathWord('a microgram is a millionth of a gram'), null);
  assert.equal(mainPathWord('acetaldehyde at about 30 parts per billion'), null);
});

test('the guard words: the singular, the hyphenated form, 百萬分率 and full-width digits are caught; a gram gloss with a decimal is not', () => {
  assert.notEqual(mainPathWord('one part per million'), null);
  assert.notEqual(mainPathWord('a few parts-per-million'), null);
  assert.notEqual(mainPathWord('以百萬分率計'), null);
  assert.notEqual(mainPathWord('百萬分之０.５'), null);
  assert.notEqual(mainPathWord('百萬分之 5'), null);
  assert.notEqual(mainPathWord('百萬分之一'), null);
  assert.equal(mainPathWord('百萬分之0.5公克'), null);
  assert.equal(mainPathWord('百萬分之十五公克'), null);
  assert.equal(mainPathWord('one part per million of a gram'), null);
});

test('the home picture strings and the menu are on the main path', () => {
  for (const id of ['art.art.plan3.altSide', 'art.art.road.alt', 'art.art.heights.alt', 'art.art.ten.alt', 'art.art.swap.alt', 'art.art.hero.altGreen', 'ui.nav.0.label']) assert.ok(onMainPath(id), id);
});
