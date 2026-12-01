// The two money screens of the home page, the price after subsidies (key s13) and each month
// (key s14), as text and HTML (SPEC-MONEY §6–§13). One set of functions, used twice: at build
// time (the page prints the default case: 新北市, a scooter to scrap, 300 km a month) and in the
// browser (./home.client.ts redraws when the reader picks a county, a scrapping answer or a
// distance). Pure TypeScript, no DOM, no dataset.
//
// THE FIGURES ARE THE ONE MONEY ANSWER'S. The page's table (`HomeMoneyData`, built by
// src/lib/money-home.ts) holds, per county × scrapping answer × distance and per period, the
// cells of answerTimeline() (src/lib/money-answer.ts: moneyAnswer() through choose() → evaluate()
// → ansOf(), verdicts by verdictOf()), the very table the /electric/ opening prints. The headline
// is moneyHeadline() through opening-view's headlineOf(), the same call as the /electric/ answer
// title and its summary line, and every shared sentence (dates, the not-on-the-list line, the
// scrap note, the five-year pick, the money at the dealer) is opening-view's own function, so the
// two pages can never word the same case differently. Nothing here types a figure.

import { glueZh } from '../../../lib/glue.mjs';
import { datesOn, screenDates, type DateShown } from '../../../lib/money-text.ts';
import { singularOne } from '../../../i18n/pages/_copy.ts';
import type { DateItem, MoneyKind, PlanKind, Band, LedgerRow } from '../../../lib/money-answer.ts';
import { ministryLong } from '../../../lib/money-text.ts';
import { dateText, dayShopText, foreignText, hanSpace, headlineOf, moeaText, num, otherLineText, scrapText, yearsOf, yuan, yuanNb, type MoneyWords } from '../electric/opening-view.ts';
import type { MonthlyBarsProps } from '../../charts/core/monthlyBars.ts';
import type { PriceBarsProps } from '../../charts/core/priceBars.ts';

type Loc = 'zh-TW' | 'en';
type Plate = 'heavy' | 'light' | 'small';
export type Scrap = 'yes' | 'no';

/** What the reader chose on the two screens (`foreign`: the page was opened with ?foreign=1). */
export interface HomeChoice {
  county: string;
  scrap: Scrap;
  km: number;
  foreign?: boolean;
}

/** A side line's scooter (MoneyBrief, slimmed): the name is a word id. */
export interface HomeBrief {
  s: number;
  p: Plate;
  /** the plate class is verified */
  sure: boolean;
  kmh?: number;
  car: number;
  five: number;
  kind: MoneyKind;
  cross?: number;
  dv: Band;
  fv: Band;
}

/** One county × scrapping answer × distance, for a reader who cannot charge (SPEC-MONEY §7.1). */
export interface HomeCell {
  /** price after subsidies, five-year total and five-year monthly average, electric − gasoline (元) */
  car: number;
  five: number;
  month: number;
  kind: MoneyKind;
  cross?: number;
  /** the headline's inputs */
  pk: PlanKind;
  p: Plate;
  dv: Band;
  fv: Band;
  /** the pick runs only on swapped batteries */
  sw: boolean;
  /** [short name word, official name word, list price, price after subsidies] */
  ev: [number, number, number, number];
  gas: [number, number, number, number];
  /** cash at the dealer and money back after approval: [electric, gasoline] */
  shop: [number, number];
  later: [number, number];
  /** the same case with a white plate (none when the pick has one) */
  white: { car: number; dv: Band } | null;
  /** the month whose gasoline dealer offers are not checked yet (0: checked) */
  pu: number;
  /** §11: the pick is not confirmed on the MOEA list (model: a word id) */
  moea: { m: number; b: 'not-in-file' | 'not-checked'; d?: string } | null;
  /** pool id of the date items (DateItem[]) */
  dates: number;
  /** the cheapest electric over five years, when it is another scooter */
  fp: HomeBrief | null;
  /** the same case for a reader who can charge at home (MoneyAnswer.otherCharge) */
  o: HomeBrief;
  /** pool id of [electric lines, gasoline lines], each [label word, amount, 1 = up to] */
  lines: number;
}

/** What fuel, electricity or a swap plan costs a month at one distance (home-money monthCase). */
export interface HomeMonth {
  /** [元, word id of the gasoline scooter as the bar names it, word id of its maker and model in full] */
  gas: [number, number, number];
  /** [lo, hi]: the typical figure of the cheapest and the dearest scooter charged at home */
  home: [number, number];
  /** the cheapest monthly swap plan and the cheapest pay-per-use one: [元, model word, plan word without its maker, model word without its maker] */
  plan: [number, number, number, number];
  payg: [number, number, number, number];
}

export interface HomeTable {
  /** county → scrap → km → id in `cells` */
  cells: Record<string, Record<Scrap, Record<number, number>>>;
  month: Record<number, HomeMonth>;
  /** the least favorable case (white plate, cannot charge, 300 km) */
  worst: { county: string; scrap: Scrap; car: number; dv: Band };
  /** county → word id of its status line and way to ask (HTML), on the period's first day */
  status: Record<string, number>;
}

/** The home page's words for the two screens, localised (home.ts s13, s14). */
export interface HomeWords {
  s13: Record<string, string>;
  sheet13: Record<string, string>;
  s14: Record<string, string>;
  sheet14: Record<string, string>;
  /** the days prices and subsidies were checked, filled in: 「車價 12 月 1 日查，補助 11 月 25 日查」 */
  checked: string;
  /** chart words for the bars: 加油（{gas}）, {model}・{plan} */
  bars: Record<string, string>;
}

/** Everything the browser needs, printed once as JSON. */
export interface HomeMoneyData {
  locale: Loc;
  /** the build day (Taiwan) */
  built: string;
  defaults: { county: string; scrap: Scrap; km: number };
  km: number[];
  counties: { id: string; name: string }[];
  /** months in the money answer's span (60) */
  horizon: number;
  /** the first day foreign nationals may no longer apply (null: none held) */
  foreignDate: string | null;
  periods: { from: string; t: number }[];
  tables: HomeTable[];
  cells: HomeCell[];
  /** pooled values (date lists, ledger rows) and words */
  pool: unknown[];
  words: string[];
}

export interface HomeMoneyPayload {
  D: HomeMoneyData;
  /** opening-view's words (open.*, the dated list, county names, the "about the same" amount) */
  W: MoneyWords;
  H: HomeWords;
  /** the calculator's address in this language, without a query */
  calc: string;
}

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fill = (s: string, v: Record<string, string | number>) => singularOne(s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m)));
/** Two sentences side by side: no space in Chinese, one in English. */
const join = (loc: Loc, ...s: string[]) => s.filter(Boolean).map((x) => x.trim()).join(loc === 'en' ? ' ' : '');
/** A Chinese sentence with a stray space between Han words removed (tokens filled with names). */
const tidy = (loc: Loc, x: string) => (loc === 'en' ? x : hanSpace(x));
const word = (p: Pick<HomeMoneyPayload, 'D'>, i: number) => p.D.words[i] ?? '';
const plateWord = (W: MoneyWords, p: string) => (p === 'heavy' ? W.T.plateHeavy : p === 'small' ? W.T.plateSmall : W.T.plateLight);

/** A headline's phrases as ui/Phrased.astro prints them ('|' marks where a line may break). */
export function phrasedHtml(text: string): string {
  const parts = text.split('|');
  return parts
    .map((p, i) => {
      const spaceAfter = /\s$/.test(p) || (i < parts.length - 1 && /^\s/.test(parts[i + 1]));
      return `<span class="phrase">${glueZh(esc(p.trim()))}</span>${spaceAfter ? ' ' : ''}`;
    })
    .join('');
}

/**
 * A headline's phrase marks for its language. Chinese keeps them (it has no spaces to break at).
 * English drops them: it breaks between words by itself, and a long English phrase kept whole
 * would take a line of its own (each phrase is an inline block).
 */
export const headlineMarks = (text: string, locale: string): string => (locale === 'en' ? text.replace(/\s*\|\s*/g, (m) => (/\s/.test(m) ? ' ' : '')) : text);

// ---------------------------------------------------------------------------------------------
// the table of the reader's day

/** The table true on `date` (YYYY-MM-DD); before the first period, the first. */
/** Days after the build day that the home page's money periods cover (money-answer.ts MONEY_LOOK_AHEAD_DAYS). */
export const HOME_MONEY_DAYS = 14;
/**
 * True when the reader's day is past the last day the home page's figures were worked out for (the
 * build day plus HOME_MONEY_DAYS): screens 12 and 13 then say so and point to /electric/, which works
 * the figures out on the reader's day, instead of showing expired subsidies as current (r3b finding 82).
 */
export function staleOn(D: Pick<HomeMoneyData, 'built'>, date: string): boolean {
  const until = new Date(Date.parse(`${D.built}T00:00:00Z`) + HOME_MONEY_DAYS * 86_400_000).toISOString().slice(0, 10);
  return date > until;
}
export function tableOn(D: HomeMoneyData, date: string): HomeTable {
  let t = D.periods[0].t;
  for (const p of D.periods) if (p.from <= date) t = p.t;
  return D.tables[t];
}
/** The first day of the period true on `date` (check-site compares it with the /electric/ opening's). */
export function periodOn(D: HomeMoneyData, date: string): string {
  let f = D.periods[0].from;
  for (const p of D.periods) if (p.from <= date) f = p.from;
  return f;
}

export function cellOf(p: Pick<HomeMoneyPayload, 'D'>, t: HomeTable, c: Pick<HomeChoice, 'county' | 'scrap' | 'km'>): HomeCell {
  const id = t.cells[c.county]?.[c.scrap]?.[c.km];
  if (id === undefined) throw new Error(`home money: no answer for ${c.county} / ${c.scrap} / ${c.km}`);
  return p.D.cells[id];
}
export const monthOf = (t: HomeTable, km: number): HomeMonth => {
  const m = t.month[km];
  if (!m) throw new Error(`home money: no monthly cost at ${km} km`);
  return m;
};

/** The fields of a money answer the shared views read, from a cell. */
function viewOf(p: Pick<HomeMoneyPayload, 'D'>, x: HomeCell) {
  return {
    planKind: x.pk,
    plate: x.p,
    dayVerdict: x.dv,
    fiveVerdict: x.fv,
    horizon: p.D.horizon,
    car: x.car,
    shop: { ev: x.shop[0], gas: x.shop[1] },
    later: { ev: x.later[0], gas: x.later[1] },
    promoUnchecked: { gas: x.pu > 0, ev: false, month: x.pu },
    moeaNote: x.moea ? { model: word(p, x.moea.m), basis: x.moea.b, ...(x.moea.d ? { listDate: x.moea.d } : {}) } : null,
  };
}
/** A side line's scooter as opening-view's otherLineText reads it. */
const briefOf = (p: Pick<HomeMoneyPayload, 'D'>, b: HomeBrief) => ({ short: word(p, b.s), plate: b.p, car: b.car, five: b.five, dayVerdict: b.dv, fiveVerdict: b.fv }) as Parameters<typeof otherLineText>[3];

/** The line under the monthly bars: the home-charged case's price gap and break-even month, for check-site. */
export function underHooks(p: Pick<HomeMoneyPayload, 'D'>, t: HomeTable, c: HomeChoice): Record<string, string> {
  const o = cellOf(p, t, c).o;
  return { 'data-hm-ocar': String(o.car), ...(o.cross !== undefined ? { 'data-hm-ocross': String(o.cross) } : {}) };
}

/** The hooks check-site compares with the /electric/ opening (data-hm-*). */
export function hooks(p: Pick<HomeMoneyPayload, 'D'>, t: HomeTable, c: HomeChoice, today: string): Record<string, string> {
  const x = cellOf(p, t, c);
  return { 'data-hm-car': String(x.car), 'data-hm-five': String(x.five), 'data-hm-month': String(x.month), 'data-hm-kind': x.kind, ...(x.cross !== undefined ? { 'data-hm-cross': String(x.cross) } : {}), 'data-hm-period': periodOn(p.D, today) };
}

// ---------------------------------------------------------------------------------------------
// the price screen (s13)

/** The headline (§6): moneyHeadline() with the open.* words, the same call as /electric/'s answer title. '|' marks the phrases. */
export const priceHead = (p: Pick<HomeMoneyPayload, 'D' | 'W'>, t: HomeTable, c: HomeChoice): string => headlineOf(p.D.locale, p.W, viewOf(p, cellOf(p, t, c)));

/** 扣完補助，電動機車 便宜 2,120 元: the figure, green when less, ochre when more. */
export function figureHtml(p: Pick<HomeMoneyPayload, 'D' | 'H'>, t: HomeTable, c: HomeChoice): string {
  const { D, H } = p;
  const loc = D.locale;
  const x = cellOf(p, t, c);
  if (x.car === 0) return `<span class="h-fig__line h-fig__line--even"><span class="h-fig__word">${esc(H.s13.figTie)}</span></span>`;
  const less = x.car < 0;
  const n = loc === 'en' ? `<span class="h-fig__unit">NT$</span><b class="h-fig__n">${esc(num(loc, x.car))}</b>` : `<b class="h-fig__n">${esc(num(loc, x.car))}</b> <span class="h-fig__unit">元</span>`;
  const [a, z] = (less ? H.s13.figLess : H.s13.figMore).split('{n}');
  const part = (s: string | undefined) => (s && s.trim() ? `<span class="h-fig__word">${esc(s.trim())}</span>` : '');
  const tone = x.dv === 'same' ? 'even' : less ? 'go' : 'dear';
  return `<span class="h-fig__who">${esc(H.s13.figWho)}</span><span class="h-fig__line h-fig__line--${tone}">${part(a)}${n}${part(z)}</span>`;
}

/** Under the figure while the gasoline scooter's dealer offers are not checked (§10.4): the short form, or ''. */
export function promoShort(p: Pick<HomeMoneyPayload, 'D' | 'W'>, t: HomeTable, c: HomeChoice): string {
  const x = cellOf(p, t, c);
  return x.pu ? fill(p.W.dates.promoShort, { month: x.pu, monthName: MONTHS_EN[x.pu - 1] }) : '';
}

/** The body (§7.1): the pick's plate and that it runs only on swapped batteries, then the white-plate line. */
export function priceBody(p: Pick<HomeMoneyPayload, 'D' | 'H'>, t: HomeTable, c: HomeChoice): string {
  const { D, H } = p;
  const x = cellOf(p, t, c);
  const body = x.p === 'heavy' ? H.s13.bodyWhiteSwap : x.p === 'small' ? H.s13.bodySmallSwap : H.s13.bodyGreenSwap;
  const white = x.white ? fill(x.white.dv === 'more' ? H.s13.whiteLineMore : x.white.dv === 'less' ? H.s13.whiteLineLess : H.s13.whiteLineSame, { n: yuanNb(D.locale, x.white.car) }) : '';
  return join(D.locale, body, white);
}

/** The quiet line (§7.1), by the five-year verdict. */
export function priceQuiet(p: Pick<HomeMoneyPayload, 'D' | 'H' | 'W'>, t: HomeTable, c: HomeChoice): string {
  const { D, H } = p;
  const x = cellOf(p, t, c);
  const km = num(D.locale, c.km);
  if (x.fv === 'same') return fill(H.s13.quietSame, { km, same: p.W.same });
  return fill(x.fv === 'less' ? H.s13.quietLess : H.s13.quiet, { km, n: yuanNb(D.locale, x.five) });
}

/** The date items true on the reader's day (§10.1), without the "offers not checked" item (the line under the figure). */
export function datesShown(p: Pick<HomeMoneyPayload, 'D'>, t: HomeTable, c: HomeChoice, today: string): DateShown[] {
  const x = cellOf(p, t, c);
  return datesOn(p.D.pool[x.dates] as DateItem[], today).filter((d) => d.kind !== 'promo-unchecked');
}

/** Date kinds with a one-clause form for the screen (money.ts home.dates `screen-*`); the full sentence stays in the sheet. */
const screenKey = (d: DateShown): string =>
  d.kind === 'local-ended' ? 'screen-local-ended' : d.kind === 'gogoro-filing' ? (d.after ? 'screen-gogoro-filing-after' : 'screen-gogoro-filing') : d.kind === 'local-early' ? 'screen-local-early' : d.kind === 'purchase' ? (d.others ? 'screen-purchase-others' : 'screen-purchase') : '';

/**
 * The one date on the price screen (§7.2), under the figure: the earliest item of the reader's
 * day (screenDates), never the foreign-national one unless the page was opened with ?foreign=1.
 * One line only (site checks 9 and 10): while the "offers not checked" line is shown, that line is
 * the list's first item and takes this place; the purchase deadline and the rest are in the sheet.
 */
export function screenDate(p: Pick<HomeMoneyPayload, 'D' | 'W'>, t: HomeTable, c: HomeChoice, today: string): DateShown | null {
  const x = cellOf(p, t, c);
  if (x.pu) return null;
  return screenDates(datesShown(p, t, c, today), { foreign: !!c.foreign }).screen[0] ?? null;
}
export function screenDateHtml(p: Pick<HomeMoneyPayload, 'D' | 'W'>, t: HomeTable, c: HomeChoice, today: string): string {
  const d = screenDate(p, t, c, today);
  if (!d) return '';
  const loc = p.D.locale;
  const k = screenKey(d);
  const W = k && p.W.dates[k] ? { ...p.W, dates: { ...p.W.dates, [d.kind === 'gogoro-filing' && d.after ? 'gogoro-filing-after' : d.kind === 'local-ended' ? (d.papers && d.apply ? 'local-ended-papers' : 'local-ended') : d.kind === 'purchase' && d.others ? 'purchase-others' : d.kind]: p.W.dates[k] } } : p.W;
  return `<span data-date-kind="${d.kind}"${'date' in d ? ` data-date="${d.date}"` : ''}>${esc(tidy(loc, dateText(loc, W, d, cellOf(p, t, c))))}</span>`;
}

/** The price bars: each names its scooter, maker first. */
export function priceBarsProps(p: Pick<HomeMoneyPayload, 'D' | 'W'>, t: HomeTable, c: HomeChoice): PriceBarsProps {
  const { D, W } = p;
  const x = cellOf(p, t, c);
  const colon = D.locale === 'en' ? ': ' : '：';
  return {
    locale: D.locale,
    plate: plateWord(W, x.p),
    petrol: { net: x.gas[3], list: x.gas[2], name: word(p, x.gas[0]), label: `${W.T.barGasShort}${colon}${word(p, x.gas[0])}` },
    electric: { net: x.ev[3], list: x.ev[2], name: word(p, x.ev[0]), label: `${W.T.workEvKind}${colon}${word(p, x.ev[0])}` },
    table: false,
  };
}

/** §11, under the electric bar: the pick is not confirmed on the MOEA list ('' when it is), in one clause (home.ts s13.moeaShort*). */
export function moeaLine(p: Pick<HomeMoneyPayload, 'D' | 'W' | 'H'>, t: HomeTable, c: HomeChoice): string {
  const v = viewOf(p, cellOf(p, t, c));
  if (!v.moeaNote) return '';
  const short = { ...p.W, T: { ...p.W.T, moeaNotInFile: p.H.s13.moeaShort, moeaNotChecked: p.H.s13.moeaShortChecked } };
  return moeaText(p.D.locale, short, v);
}
/** §11 in full, beside the working in the sheet (with the dealer's approval papers / the vehicle class). */
export const moeaFull = (p: Pick<HomeMoneyPayload, 'D' | 'W'>, t: HomeTable, c: HomeChoice): string => moeaText(p.D.locale, p.W, viewOf(p, cellOf(p, t, c)));

// ---- the price screen's sheet (§7.3)

/** The working: list price, each line that comes off, the price after subsidies, for both scooters. */
export function workingHtml(p: Pick<HomeMoneyPayload, 'D' | 'H' | 'W'>, t: HomeTable, c: HomeChoice): string {
  const { D, H } = p;
  const loc = D.locale;
  const x = cellOf(p, t, c);
  const [eL, gL] = D.pool[x.lines] as [LedgerRow[] | [number, number, 0 | 1][], [number, number, 0 | 1][]];
  const row = (label: string, amount: string, cls = '') => `<li${cls ? ` class="${cls}"` : ''}><span>${label}</span><span class="h-work__amt">${amount}</span></li>`;
  const side = (title: string, model: string, list: number, lines: [number, number, 0 | 1][], paid: number) => {
    const labels = ministryLong(lines.map((l) => word(p, l[0])), loc);
    return `<div class="h-work__side"><p class="h-work__title">${esc(title)}<span>${esc(model)}</span></p><ul class="h-work__lines">${row(esc(H.sheet13.list), esc(yuan(loc, list)))}${
      lines.length ? lines.map((l, i) => row(`${esc(labels[i])}${l[2] ? esc(H.sheet13.upTo) : ''}`, `−${esc(yuan(loc, l[1]))}`)).join('') : `<li class="h-work__none"><span>${esc(H.sheet13.none)}</span></li>`
    }${row(esc(H.sheet13.paid), esc(yuan(loc, paid)), 'h-work__paid')}</ul></div>`;
  };
  return side(fill(H.sheet13.electric, { plate: plateWord(p.W, x.p) }), word(p, x.ev[0]), x.ev[2], eL as [number, number, 0 | 1][], x.ev[3]) + side(H.sheet13.petrol, word(p, x.gas[0]), x.gas[2], gL, x.gas[3]);
}

/** 1. the cash at the dealer and the money back after approval (card 1's own two sentences). */
export const shopText = (p: Pick<HomeMoneyPayload, 'D' | 'W'>, t: HomeTable, c: HomeChoice): string => tidy(p.D.locale, dayShopText(p.D.locale, p.W, viewOf(p, cellOf(p, t, c))));

/**
 * 2. the dates (§10.2), the full "offers not checked" sentence (§10.4) and the foreign-national
 * line (§10.5) with its link to the calculator. The foreign date item is not listed again: the
 * foreign-national line carries the same date.
 */
export function sheetDatesHtml(p: HomeMoneyPayload, t: HomeTable, c: HomeChoice, today: string): string {
  const loc = p.D.locale;
  const x = cellOf(p, t, c);
  const onScreen = screenDate(p, t, c, today);
  const rest = datesShown(p, t, c, today).filter((d) => d.kind !== 'foreign' && !(onScreen && d.kind === onScreen.kind && !screenKey(d)));
  const list = rest.length ? `<ul class="h-dates__list">${rest.map((d) => `<li data-date-kind="${d.kind}"${'date' in d ? ` data-date="${d.date}"` : ''}>${esc(tidy(loc, dateText(loc, p.W, d, x)))}</li>`).join('')}</ul>` : '';
  const promo = x.pu ? `<p>${esc(tidy(loc, fill(x.car < 0 ? p.W.dates.promoLess : p.W.dates.promoMore, { month: x.pu, monthName: MONTHS_EN[x.pu - 1] })))}</p>` : '';
  const foreign = `<p><a href="${esc(calcHref(p.calc, { ...c, foreign: true }))}#calc" data-hm-own>${esc(tidy(loc, foreignText(loc, p.W, p.D.foreignDate, today)))}</a></p>`;
  return `${list}${promo}${foreign}`;
}

/** 3. what scrapping does in the reader's county (§13): the four prices after subsidies, from both answers. */
export function scrapNote(p: Pick<HomeMoneyPayload, 'D' | 'W'>, t: HomeTable, c: HomeChoice): string {
  const yes = cellOf(p, t, { ...c, scrap: 'yes' });
  const no = cellOf(p, t, { ...c, scrap: 'no' });
  const side = (x: HomeCell) => ({ ev: { net: x.ev[3] }, gas: { net: x.gas[3] } });
  return scrapText(p.D.locale, p.W, c.scrap, side(no), side(yes));
}

/** 4. the cheapest electric over five years, when it is another scooter (§9.6 condFive), or ''. */
export function fiveLine(p: Pick<HomeMoneyPayload, 'D' | 'W'>, t: HomeTable, c: HomeChoice): string {
  const x = cellOf(p, t, c);
  return x.fp ? otherLineText(p.D.locale, p.W, p.W.T.condFive, briefOf(p, x.fp), p.D.horizon) : '';
}

/** 6. the county's status line and a way to ask (§12.1), as built for the period (HTML). */
export const statusHtml = (p: Pick<HomeMoneyPayload, 'D'>, t: HomeTable, c: HomeChoice): string => word(p, t.status[c.county] ?? -1);

/** 7. the least favorable case, folded: another city or county and a white plate, never the reader's case. */
export function worstFold(p: Pick<HomeMoneyPayload, 'D' | 'H' | 'W'>, t: HomeTable): string {
  const { D, H } = p;
  const w = t.worst;
  if (w.dv !== 'more') return `<p class="h-worst h-worst--none">${esc(H.sheet13.worstNone)}</p>`;
  const name = D.counties.find((x) => x.id === w.county)?.name ?? w.county;
  const text = fill(H.sheet13.worst, { county: name, scrap: w.scrap === 'yes' ? H.sheet13.worstScrapYes : H.sheet13.worstScrapNo, plate: p.W.T.plateHeavy, n: yuanNb(D.locale, w.car) });
  // one inner span: the summary is a flex row, and the page's word-gluing spans must not each become a flex item
  return `<details class="h-worst"><summary><span>${esc(H.sheet13.worstSummary)}</span></summary><p>${esc(text)}</p></details>`;
}

// ---------------------------------------------------------------------------------------------
// the monthly screen (s14)

/** 能在家充電的話，|電費每月約 22 到 28 元，|油錢約 194 元 */
export function monthHead(p: Pick<HomeMoneyPayload, 'D' | 'H'>, t: HomeTable, km: number): string {
  const { D, H } = p;
  const loc = D.locale;
  const m = monthOf(t, km);
  const [lo, hi] = [m.home[0], m.home[1]];
  // a figure keeps its unit, and a range its two ends, on one line
  const g = (s: string) => (loc === 'en' ? s : s.replace(/ /g, ' '));
  const gasMonth = g(yuan(loc, m.gas[0]));
  if (lo === hi) return fill(H.s14.headlineOne, { n: g(yuan(loc, lo)), gasMonth });
  // English: 「NT$22–28」 never breaks after its dash (a word joiner before the second figure)
  return fill(H.s14.headline, { lo: loc === 'en' ? yuan(loc, lo) : num(loc, lo), hi: loc === 'en' ? `\u2060${num(loc, hi)}` : g(yuan(loc, hi)), gasMonth });
}

/**
 * The body: the cheaper of the two cheapest swap rows against the gasoline bar. A monthly figure
 * is compared by its sign, not by the 1,000 元 band of the five-year verdict (that band would call
 * 504 元 against 194 元 "about the same").
 */
export function monthBody(p: Pick<HomeMoneyPayload, 'D' | 'H'>, t: HomeTable, km: number): string {
  const { D, H } = p;
  const m = monthOf(t, km);
  const swap = Math.min(m.plan[0], m.payg[0]);
  const tpl = swap > m.gas[0] ? H.s14.bodyMore : swap < m.gas[0] ? H.s14.bodyLess : H.s14.bodySame;
  return fill(tpl, { n: yuanNb(D.locale, swap) });
}

/** 每月騎 300 公里：只算油錢、電費或換電費 */
export const chartHead = (p: Pick<HomeMoneyPayload, 'D' | 'H'>, km: number): string => fill(p.H.s14.chartHead, { km: num(p.D.locale, km) });

/** The four bars, each naming its scooter (and the swap rows their plan). */
export function monthlyBarsProps(p: Pick<HomeMoneyPayload, 'D' | 'H'>, t: HomeTable, km: number): MonthlyBarsProps {
  const { D, H } = p;
  const m = monthOf(t, km);
  const B = H.bars;
  const swap = (r: [number, number, number, number]) => ({ lo: r[0], hi: r[0], label: tidy(D.locale, fill(B.swap, { model: word(p, r[1]), plan: word(p, r[2]), modelOnly: word(p, r[3]) })) });
  return {
    locale: D.locale,
    km,
    petrol: { lo: m.gas[0], hi: m.gas[0], label: tidy(D.locale, fill(B.gas, { gas: word(p, m.gas[1]) })) },
    home: { lo: m.home[0], hi: m.home[1] },
    swapPlan: swap(m.plan),
    swapPayg: swap(m.payg),
    table: false,
  };
}

/**
 * The line under the bars (§8.1): the price screen's case for a reader who can charge at home,
 * chosen by how its totals meet over the money answer's span. '' for a kind with no sentence.
 */
export function monthUnder(p: Pick<HomeMoneyPayload, 'D' | 'W'>, t: HomeTable, c: HomeChoice): string {
  const { D, W } = p;
  const T = W.T;
  const loc = D.locale;
  const x = cellOf(p, t, c);
  const o = x.o;
  const plate = plateWord(W, o.p);
  const spec = o.kmh !== undefined ? fill(T.beSpec, { plate, kmh: num(loc, o.kmh) }) : fill(T.beSpecPlate, { plate });
  // the unchecked offers qualify the price, so {pu} sits right after the price clause ('' when checked)
  const pu = x.pu ? fill(W.dates.promoUnder, { month: x.pu, monthName: MONTHS_EN[x.pu - 1] }) : '';
  const v = { model: glueModel(word(p, o.s)), spec, gap: yuanNb(loc, o.car), pu, h: hWordsOf(loc, D.horizon), m: o.cross ?? 0, years: yearsOf(loc, T, o.cross ?? 0) };
  let line = '';
  if (o.kind === 'month' && o.cross) line = fill(T.beMonth, v);
  else if (o.kind === 'briefly' && o.cross) line = fill(T.beBriefly, v);
  else if (o.kind === 'never' || o.kind === 'slow' || o.kind === 'briefly') line = fill(T.beNever, v);
  else if (o.kind === 'parity' && o.car < 0) line = fill(T.beAhead, v);
  else if (o.kind === 'catch' && o.cross) line = fill(T.beCatch, v);
  if (!line) return '';
  return tidy(loc, join(loc, line, o.sure ? '' : T.beClass));
}
/** A model name never breaks after its hyphen (「ZAU ES-」 / 「1000」): a word joiner after it. */
const glueModel = (name: string) => name.replace(/-(?=[A-Za-z0-9])/g, '-\u2060');
const hWordsOf = (loc: Loc, h: number) => {
  const zh = ['', '一', '兩', '三', '四', '五', '六', '七', '八', '九', '十'];
  const en = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  if (h % 12 === 0 && h / 12 <= 10) return loc === 'en' ? `${en[h / 12]} year${h === 12 ? '' : 's'}` : `${zh[h / 12]}年`;
  return loc === 'en' ? `${h} months` : `${h} 個月`;
};

/** The monthly sheet's two notes (§8.2, §8.3). */
/** The monthly sheet names each bar's scooter, maker and model in full, in both languages (MERGE-RULINGS M39). */
export function monthNames(p: Pick<HomeMoneyPayload, 'D' | 'H'>, t: HomeTable, km: number): string {
  const m = monthOf(t, km);
  const swap = (r: [number, number, number, number]) => fill(p.H.sheet14.nameSwap, { model: glueModel(word(p, r[1])), plan: word(p, r[2]) });
  return tidy(p.D.locale, fill(p.H.sheet14.names, { gas: glueModel(word(p, m.gas[2])), plan: swap(m.plan), payg: swap(m.payg) }));
}
export const monthNote = (p: Pick<HomeMoneyPayload, 'D' | 'W'>, km: number): string => fill(p.W.T.monthNote, { km: num(p.D.locale, km) });
export const beNote = (p: Pick<HomeMoneyPayload, 'D' | 'W'>): string => fill(p.W.T.beNote, { h: hWordsOf(p.D.locale, p.D.horizon) });

// ---------------------------------------------------------------------------------------------
// the hand-off to the calculator

/** /electric/?county=…&scrap=…&km=…(&foreign=1): the calculator opens on this case and says 「你在首頁選的」. */
export const calcHref = (calc: string, c: HomeChoice): string => `${calc}?county=${encodeURIComponent(c.county)}&scrap=${c.scrap}&km=${c.km}${c.foreign ? '&foreign=1' : ''}`;

/** A stored or typed choice, made safe: an unknown county, answer or distance falls back to the default; `foreign` only as 1. */
export function cleanChoice(D: Pick<HomeMoneyData, 'defaults' | 'counties' | 'km'>, raw: Partial<Record<keyof HomeChoice, unknown>> | null | undefined): HomeChoice {
  const d = D.defaults;
  const county = typeof raw?.county === 'string' && D.counties.some((x) => x.id === raw.county) ? raw.county : d.county;
  const scrap: Scrap = raw?.scrap === 'yes' || raw?.scrap === 'no' ? raw.scrap : d.scrap;
  const km = D.km.includes(Number(raw?.km)) ? Number(raw?.km) : d.km;
  const foreign = raw?.foreign === true || raw?.foreign === '1' || raw?.foreign === 1;
  return { county, scrap, km, ...(foreign ? { foreign: true } : {}) };
}

// ---------------------------------------------------------------------------------------------
// what the browser redraws: one list of [selector, html, hidden], so ./home.client.ts needs no
// knowledge of the screens' parts

export function redraw(p: HomeMoneyPayload, t: HomeTable, c: HomeChoice, today: string): { sel: string; html: string; text?: boolean }[] {
  const out: { sel: string; html: string; text?: boolean }[] = [
    { sel: '#s-12-h', html: phrasedHtml(headlineMarks(priceHead(p, t, c), p.D.locale)) },
    { sel: '[data-hm-fig]', html: figureHtml(p, t, c) },
    { sel: '[data-hm-promo]', html: promoShort(p, t, c), text: true },
    { sel: '[data-hm-date]', html: screenDateHtml(p, t, c, today) },
    { sel: '[data-hm-moeafull]', html: moeaFull(p, t, c), text: true },
    { sel: '[data-hm-body13]', html: priceBody(p, t, c), text: true },
    { sel: '[data-hm-quiet13]', html: priceQuiet(p, t, c), text: true },
    { sel: '[data-hm-moea]', html: moeaLine(p, t, c), text: true },
    { sel: '[data-hm-lines]', html: workingHtml(p, t, c) },
    { sel: '[data-hm-shop]', html: shopText(p, t, c), text: true },
    { sel: '[data-hm-sheetdates]', html: sheetDatesHtml(p, t, c, today) },
    { sel: '[data-hm-scrapnote]', html: scrapNote(p, t, c), text: true },
    { sel: '[data-hm-fivepick]', html: fiveLine(p, t, c), text: true },
    { sel: '[data-hm-status]', html: statusHtml(p, t, c) },
    { sel: '#s-13-h', html: phrasedHtml(headlineMarks(monthHead(p, t, c.km), p.D.locale)) },
    { sel: '[data-hm-body14]', html: monthBody(p, t, c.km), text: true },
    { sel: '[data-hm-under]', html: monthUnder(p, t, c), text: true },
    { sel: '[data-hm-monthnote]', html: monthNote(p, c.km), text: true },
    { sel: '[data-hm-names]', html: monthNames(p, t, c.km), text: true },
  ];
  return out;
}

// ---------------------------------------------------------------------------------------------
// the words the browser needs, and no more

/** The open.* keys these views (and the opening-view functions they call) read. */
export const HOME_OPEN_KEYS = [
  'hFrame', 'hSameSame', 'hPower_swap', 'hPower_home', 'hPlate_green', 'hPlate_white', 'hPlate_small', 'hDay_less', 'hDay_same', 'hDay_more',
  'hFive_opp_less', 'hFive_opp_more', 'hFive_also_less', 'hFive_also_more', 'hFive_same', 'hFive_afterSame_less', 'hFive_afterSame_more', 'five',
  'moeaNotInFile', 'moeaNotChecked', 'otherLine', 'condFive', 'dayPLess', 'dayPMore', 'dayPSame', 'fivePOppLess', 'fivePOppMore', 'fivePAlsoLess',
  'fivePAlsoMore', 'fivePAfterLess', 'fivePAfterMore', 'fivePSame', 'plateLight', 'plateHeavy', 'plateSmall', 'scrapPricesYes', 'scrapPricesNo',
  'scrapLead', 'scrapExtra', 'scrapFlipLess', 'scrapFlipMore', 'ansDayShop', 'ansDayLater', 'ansDayLaterEv', 'ansDayLaterGas', 'ansAbout', 'ansYears',
  'ansYearsMonths', 'beMonth', 'beBriefly', 'beNever', 'beAhead', 'beCatch', 'beSpec', 'beSpecPlate', 'beClass', 'monthNote', 'beNote', 'barGasShort', 'workEvKind',
] as const;

/** opening-view's words, cut to what the home views read (the page prints them as JSON). */
export function homeWords(W: MoneyWords): MoneyWords {
  const T = Object.fromEntries(HOME_OPEN_KEYS.map((k) => [k, W.T[k]])) as MoneyWords['T'];
  const missing = HOME_OPEN_KEYS.filter((k) => typeof W.T[k] !== 'string');
  if (missing.length) throw new Error(`home money: open.* has no ${missing.join(', ')}`);
  return { T, dates: W.dates, res: { bBuys: '', parityKm: '', parityKmOpen: '', parityKmNone: '', parityWho: '', parityWhoHome: '' }, fuel: { price: '', week: '', end: '' }, same: W.same, counties: W.counties };
}
