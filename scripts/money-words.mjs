// The money-word guard (SPEC-MONEY §5.3): one word per money concept (§5.1), so a reader never
// meets two names for one thing or a word that says the wrong thing (牌照稅 for a fee that is 0 元,
// "dearer", "made back"). A separate pass of check-copy, run ONLY with these patterns, over
//   (a) the reader strings of src/i18n/pages/{electric,money,home,act}.ts and, widened in round 2,
//       of the film and the share cards ({film,share}.ts: the film's money beat and the cards read
//       the same money answer, SPEC-MONEY §2), and
//   (b) every t() / L10n string of the economics data (src/data/econ/**, walked as data) and of
//       the calculator (src/lib/calc/**, read from the source), and
//   (c) widened in round 3 (SPEC-R3A B5), every L10n leaf of src/data/facts-economics.ts,
//       src/data/series.ts and src/components/charts/strings.ts (MONEY_MODULES),
// skipping the `note` of every listPrice (a source's own words: 建議售價). It never runs the
// claims rules over econ data, and it replaces or relaxes no other rule.
//
// Reviewed exceptions live under the `glossaryMoney` key of src/i18n/copy-allowlist.json:
//   { "id": "<string id>", "word": "<the rule's word>", "reason": "…" }
// An exception that no longer matches is stale and fails, as in check-copy.
//
// PENDING below is not an exception: it names the hits that sit in another lane's files (the film
// and the share cards, owned by the media lane) on the day the guard was switched on. They are
// printed on every run, never passed silently; an entry may only name a film.* or share.* string;
// and an entry that no longer matches fails as stale, so the list can only shrink. The media lane
// empties it when it rewrites those strings (SPEC-MEDIA, Update 5 round 2). Emptied at the merge of
// the media lane; money-words.test.ts now holds it empty.

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

/** The banned words, each with what to write instead. */
export const MONEY_WORD_RULES = [
  { word: '牌照稅', locale: 'zh-TW', re: /牌照稅/, instead: '燃料使用費 (the yearly fee); 牌照稅 only where a row says it is 0 元' },
  { word: '燃料費', locale: 'zh-TW', re: /(?<!使用)燃料費/, instead: '燃料使用費' },
  { word: '電錢', locale: 'zh-TW', re: /電錢/, instead: '電費' },
  { word: '電池錢', locale: 'zh-TW', re: /電池錢/, instead: '電費 / 換電費' },
  { word: '回本', locale: 'zh-TW', re: /回本/, instead: '打平' },
  { word: '補回來', locale: 'zh-TW', re: /補回來/, instead: '打平' },
  { word: '撥回', locale: 'zh-TW', re: /撥回/, instead: '核准以後再領到' },
  { word: '建議售價', locale: 'zh-TW', re: /建議售價/, instead: '原價' },
  { word: 'petrol', locale: 'en', re: /\bpetrol\b/i, instead: 'gasoline' },
  { word: 'licence tax', locale: 'en', re: /\blicen[cs]e tax\b/i, instead: 'road-use fee (the yearly fee); license tax only where a row says it is NT$0' },
  { word: 'dearer', locale: 'en', re: /\bdearer\b/i, instead: 'costs more' },
  { word: 'evens out', locale: 'en', re: /\bevens? out\b/i, instead: 'break even' },
  { word: 'made back', locale: 'en', re: /\bmade back\b/i, instead: 'break even' },
  { word: 'subsidy places', locale: 'en', re: /\bsubsidy (places|slots)\b/i, instead: 'subsidy spots' },
  // added in Update 5 round 2 (SPEC-MONEY §1, §5.1: the price after subsidies is never "what you pay on the day")
  { word: '實付', locale: 'zh-TW', re: /實付/, instead: '扣完補助的車價 (short 車價)' },
  { word: '買的那天', locale: 'zh-TW', re: /買的那天/, instead: '扣完補助的車價 / 車價' },
  { word: 'price paid', locale: 'en', re: /\b(price paid|what you pay|the day you buy)\b/i, instead: 'price after subsidies / to buy' },
  // added in Update 5 round 3 (SPEC-R3A B5; SPEC-MONEY §5.1: swap money is 換電費 / swap fees, the plan a monthly swap plan)
  { word: '電池月租', locale: 'zh-TW', re: /電池月租/, instead: '換電費 (plan: 換電月租)' },
  { word: 'battery rental', locale: 'en', re: /\bbattery[- ]rent(al|als|ing)?\b/i, instead: 'swap fees' },
  { word: 'subscription', locale: 'en', re: /\b(swap |battery )?subscriptions?\b/i, instead: 'monthly swap plan' },
  // widened in the round 3 fix pass (review findings 2, 14): the same concepts in other words
  { word: '換電訂閱', locale: 'zh-TW', re: /換電訂閱|訂閱換電/, instead: '換電方案 / 換電費' },
  { word: '電池租用', locale: 'zh-TW', re: /電池租用|租用電池|租電池/, instead: '換電費' },
  { word: 'swap subscriber', locale: 'en', re: /\bswap subscribers?\b/i, instead: 'owners on a swap plan' },
  { word: 'battery plan', locale: 'en', re: /(?<![-\w])battery plans?\b/i, instead: 'swap plan / swap fees' },
];

/**
 * Data and chart modules outside the money pages that also print money words (widened in Update 5
 * round 3, SPEC-R3A B5): every L10n leaf of every export is read.
 */
export const MONEY_MODULES = ['src/data/facts-economics.ts', 'src/data/series.ts', 'src/components/charts/strings.ts'];

/**
 * Hits known on the day the guard was switched on, in files of another lane, each to be fixed by
 * that lane. Dated and named; see the header.
 */
export const PENDING = {
  since: '2026-11-28',
  owner: 'media lane (SPEC-MEDIA): the film and the share cards',
  /** string ids may only start with these */
  scope: ['film.', 'share.'],
  // emptied at the merge of the media lane (u5-v): its film.ts and share.ts no longer say "petrol"
  /** @type {{ id: string, word: string }[]} */
  entries: [],
};

/** The rules a text breaks, as [{ word, match, instead }]. */
export function moneyWordHits(text, locale) {
  const out = [];
  for (const r of MONEY_WORD_RULES) {
    if (r.locale !== locale) continue;
    const m = r.re.exec(text);
    if (m) out.push({ word: r.word, match: m[0], instead: r.instead });
  }
  return out;
}

const isL10n = (v) => v && typeof v === 'object' && !Array.isArray(v) && typeof v['zh-TW'] === 'string' && typeof v.en === 'string' && Object.keys(v).length === 2;

/** Every L10n leaf of a value, with a dotted id; `skip(path)` leaves a branch out. */
export function l10nLeaves(value, id, skip = () => false, out = [], seen = new Set()) {
  if (value === null || typeof value !== 'object' || seen.has(value)) return out;
  seen.add(value);
  if (isL10n(value)) {
    out.push({ id, text: value });
    return out;
  }
  for (const [k, v] of Array.isArray(value) ? value.entries() : Object.entries(value)) {
    const sub = `${id}.${k}`;
    if (!skip(sub, k, value)) l10nLeaves(v, sub, skip, out, seen);
  }
  return out;
}

/**
 * The two strings of every t('…', '…') call in a source file, and of every L10n object literal
 * written out in it ({ 'zh-TW': '…', en: '…' }, in either order).
 */
export function tCalls(source, file) {
  const out = [];
  const lit = String.raw`(?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\x60(?:\\.|[^\x60\\])*\x60)`;
  const re = new RegExp(String.raw`\bt\(\s*(${lit})\s*,\s*(${lit})`, 'g');
  const zhKey = String.raw`(?:'zh-TW'|"zh-TW")\s*:\s*`;
  const enKey = String.raw`(?:en|'en'|"en")\s*:\s*`;
  const zhFirst = new RegExp(String.raw`\{\s*${zhKey}(${lit})\s*,\s*${enKey}(${lit})`, 'g');
  const enFirst = new RegExp(String.raw`\{\s*${enKey}(${lit})\s*,\s*${zhKey}(${lit})`, 'g');
  const unq = (s) => s.slice(1, -1).replace(/\\(.)/g, '$1');
  const add = (zh, en) => out.push({ id: `${file}:${zh.slice(0, 24)}`, text: { 'zh-TW': zh, en } });
  for (const m of source.matchAll(re)) add(unq(m[1]), unq(m[2]));
  for (const m of source.matchAll(zhFirst)) add(unq(m[1]), unq(m[2]));
  for (const m of source.matchAll(enFirst)) add(unq(m[2]), unq(m[1]));
  return out;
}

const listFiles = (dir) => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? (f.name === '__tests__' ? [] : listFiles(join(dir, f.name))) : f.name.endsWith('.ts') ? [join(dir, f.name)] : [])) : []);

/**
 * Run the pass. `pages`: page copy modules (default the four money pages, the film and the share
 * cards); `econ` and `calc`: include the economics data and the calculator sources (default true).
 * Returns the strings read, the hits not excused by `allow` or `pending`, the stale exceptions,
 * the pending hits still there (`pending`), and the pending entries that are stale or out of scope
 * (`pendingBad`, which fail).
 * @param {{ root: string, pages?: string[], econ?: boolean, calc?: boolean, modules?: string[], allow?: { id: string, word: string, reason?: string }[], pending?: typeof PENDING }} opts
 */
export async function scanMoneyWords({ root, pages = ['electric', 'money', 'home', 'act', 'film', 'share'], econ = true, calc = true, modules = MONEY_MODULES, allow = [], pending = PENDING }) {
  const load = (p) => import(pathToFileURL(resolve(root, p)).href);
  const strings = [];
  for (const name of pages) {
    const file = `src/i18n/pages/${name}.ts`;
    if (!existsSync(join(root, file))) continue;
    const mod = await load(file);
    strings.push(...l10nLeaves(mod.default, name));
  }
  for (const file of modules) {
    if (!existsSync(join(root, file))) continue;
    const mod = await load(file);
    const name = file.replace(/^src\//, '').replace(/\.ts$/, '');
    for (const [k, v] of Object.entries(mod)) strings.push(...l10nLeaves(v, `${name}.${k}`));
  }
  if (econ) {
    const { econData } = await load('src/data/econ/index.ts');
    // a listPrice note is the source's own description of the price (「不是印出的建議售價」)
    strings.push(...l10nLeaves(econData, 'econ', (path, k, holder) => k === 'note' && holder && typeof holder.value === 'number' && /\.listPrice$/.test(path.slice(0, -'.note'.length))));
  }
  if (calc) for (const f of listFiles(join(root, 'src/lib/calc'))) strings.push(...tCalls(readFileSync(f, 'utf8'), relative(root, f).replaceAll('\\', '/')));
  const hits = [];
  const waiting = [];
  const used = new Set();
  const usedPending = new Set();
  const inScope = (id) => pending.scope.some((p) => id.startsWith(p));
  for (const s of strings)
    for (const locale of ['zh-TW', 'en'])
      for (const h of moneyWordHits(s.text[locale], locale)) {
        const i = allow.findIndex((e) => e.id === s.id && e.word === h.word);
        if (i >= 0) {
          used.add(i);
          continue;
        }
        const j = pending.entries.findIndex((e) => e.id === s.id && e.word === h.word);
        if (j >= 0 && inScope(s.id)) {
          usedPending.add(j);
          waiting.push({ id: s.id, locale, ...h, text: s.text[locale] });
          continue;
        }
        hits.push({ id: s.id, locale, ...h, text: s.text[locale] });
      }
  const stale = allow.filter((_, i) => !used.has(i));
  const pendingBad = pending.entries.filter((e, j) => !usedPending.has(j) || !inScope(e.id)).map((e) => ({ ...e, why: inScope(e.id) ? 'stale: nothing matches any more; remove it' : `out of scope: only ${pending.scope.join(' / ')} strings may wait here` }));
  return { strings: strings.length, hits, stale, pending: waiting, pendingBad };
}
