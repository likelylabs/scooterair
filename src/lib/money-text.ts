// The money answer's words that need no data (SPEC-MONEY §6, §13): the headline rule, the
// horizon in words and what scrapping does. Pure TypeScript with no imports, so the page's light
// scripts (opening.client.ts) use the same functions as the build (src/lib/money-answer.ts
// re-exports them).

import type { Locale } from '../i18n/pages/_copy.ts';
import type { DateItem } from './money-answer.ts';

const cmp = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

type Band = 'less' | 'same' | 'more';
type PlateClass = 'heavy' | 'light' | 'small';

// ---------------------------------------------------------------------------------------------
// ministry names in a ledger list (§5.1): data keeps the short form ("MOEA new electric scooter
// subsidy"); in English the first MOEA line and the first MOENV line of each list are written in
// full ("Ministry of Economic Affairs (MOEA): new electric scooter subsidy"). zh unchanged.

const MINISTRY_LONG: Record<string, string> = { MOEA: 'Ministry of Economic Affairs (MOEA)', MOENV: 'Ministry of Environment (MOENV)' };

export function ministryLong(labels: string[], loc: Locale): string[] {
  if (loc !== 'en') return labels;
  const seen = new Set<string>();
  return labels.map((l) => {
    const m = /^(MOEA|MOENV) (.+)$/.exec(l);
    if (!m || seen.has(m[1])) return l;
    seen.add(m[1]);
    return `${MINISTRY_LONG[m[1]]}: ${m[2]}`;
  });
}

// ---------------------------------------------------------------------------------------------
// what scrapping does (§13): a before/after gap from four engine prices

export type ScrapForm = 'flip-less' | 'flip-more' | 'lead' | 'extra' | 'none';

/**
 * `no` and `yes` are the same case with nothing to scrap and with a scooter to scrap. g0 and g1
 * are electric − gasoline in each; the sentence form follows their signs (the numbers carry the
 * direction; no wording says the gap "narrows").
 */
export function scrapGap(no: { ev: { net: number }; gas: { net: number } }, yes: { ev: { net: number }; gas: { net: number } }): { g0: number; g1: number; a: number; b: number; form: ScrapForm } {
  const g0 = no.ev.net - no.gas.net;
  const g1 = yes.ev.net - yes.gas.net;
  const form: ScrapForm = g0 === g1 ? 'none' : g0 !== 0 && g1 !== 0 && Math.sign(g0) !== Math.sign(g1) ? (g1 < 0 ? 'flip-less' : 'flip-more') : g1 < 0 ? 'lead' : g1 > 0 ? 'extra' : 'none';
  return { g0, g1, a: Math.abs(g0), b: Math.abs(g1), form };
}

// ---------------------------------------------------------------------------------------------
// the headline (§6)

/** 五年 / five years (other horizons: whole years, else months). */
export function horizonWords(locale: Locale, h: number): string {
  const zh = ['', '一', '兩', '三', '四', '五', '六', '七', '八', '九', '十'];
  const en = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  if (h % 12 === 0 && h / 12 <= 10) return locale === 'en' ? `${en[h / 12]} year${h === 12 ? '' : 's'}` : `${zh[h / 12]}年`;
  return locale === 'en' ? `${h} months` : `${h} 個月`;
}

const fillT = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? v[k] : m));

/**
 * The headline of a money answer: the charging condition, the plate and both verdicts against the
 * gasoline scooter. `T` is the localised open.* strings (hFrame, hSameSame, hPower_*, hPlate_*,
 * hDay_*, hFive_*, five). `|` marks phrase breaks.
 */
export function moneyHeadline(T: Record<string, string>, a: { planKind: string; plate: PlateClass | string; dayVerdict: Band; fiveVerdict: Band; horizon?: number }, locale: Locale = /[一-鿿]/.test(T.hFrame ?? '') ? 'zh-TW' : 'en'): string {
  const power = T[a.planKind === 'home' ? 'hPower_home' : 'hPower_swap'];
  const plate = T[`hPlate_${a.plate === 'heavy' ? 'white' : a.plate === 'small' ? 'small' : 'green'}`];
  const d = a.dayVerdict;
  const f = a.fiveVerdict;
  const h = !a.horizon || a.horizon === 60 ? T.five : horizonWords(locale, a.horizon);
  if (d === 'same' && f === 'same') return fillT(T.hSameSame, { power, plate, h });
  const five = d === 'same' ? T[`hFive_afterSame_${f}`] : f === 'same' ? T.hFive_same : d === f ? T[`hFive_also_${f}`] : T[`hFive_opp_${f}`];
  return fillT(T.hFrame, { power, plate, day: T[`hDay_${d}`], five: fillT(five, { h }) });
}

// ---------------------------------------------------------------------------------------------
// the dated list on the reader's day (§10.1, §7.2)

/** A date item as the reader's day reads it: which wording applies. */
export type DateShown = DateItem & { after?: boolean; papers?: boolean };

/**
 * The items true on `today`: a date already past is dropped, except a county's closed programme
 * (shown until the year ends, with the papers deadline while it is open) and Gogoro's filing
 * cut-off (shown with its "after" wording while the MOEA money is still counted).
 */
export function datesOn(items: DateItem[], today: string): DateShown[] {
  const out: DateShown[] = [];
  for (const x of items) {
    if (x.kind === 'promo-unchecked') out.push(x);
    else if (x.kind === 'local-early' || x.kind === 'local-ended') {
      const ended = x.kind === 'local-ended' || cmp(today, x.date) > 0;
      out.push(ended ? { ...x, kind: 'local-ended', papers: !!x.apply && cmp(today, x.apply) <= 0 } : x);
    } else if (x.kind === 'gogoro-filing') out.push({ ...x, after: cmp(today, x.date) > 0 });
    else if (cmp(x.date, today) >= 0) out.push(x);
  }
  return out;
}

/**
 * Home's price screen (§7.2): the earliest item, plus the purchase item when it is not that one;
 * the foreign-national item (unless the page was opened with ?foreign=1: `opts.foreign`) and the
 * "offers not checked" sentence are never among them (the second is shown under the figure).
 * Everything else goes to the sheet.
 */
export function screenDates(items: DateShown[], opts: { foreign?: boolean } = {}): { screen: DateShown[]; sheet: DateShown[] } {
  const pool = items.filter((x) => (opts.foreign || x.kind !== 'foreign') && x.kind !== 'promo-unchecked');
  const screen: DateShown[] = pool.length ? [pool[0]] : [];
  const purchase = pool.find((x) => x.kind === 'purchase');
  if (purchase && purchase !== screen[0]) screen.push(purchase);
  return { screen, sheet: items.filter((x) => !screen.includes(x) && x.kind !== 'promo-unchecked') };
}

