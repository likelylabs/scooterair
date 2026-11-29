// The /electric/ opening, the calculator's answer cards, the sticky bar and the worked examples
// as HTML strings, from the one money answer (src/lib/money-answer.ts, SPEC-MONEY §4). One set
// of functions, used twice: at build time (the page prints the default county's variants, which
// work without JavaScript) and in the browser (another county is redrawn from the same answer).
// Home's two money screens reuse the shared sentences (src/components/pages/home/money-view.ts).
// Pure TypeScript: no DOM. The copy is open.* in src/i18n/pages/electric.ts, passed in localised.

export type Verdict = 'cheaper' | 'about-same' | 'dearer';
export type Scrap = 'yes' | 'no';
export type Charge = 'yes' | 'no';
/** What the opening's views need of the page: the locale, the build day, the defaults, the four distances and the counties. */
export interface OpenData {
  locale: 'zh-TW' | 'en';
  /** the build day (Taiwan) */
  built: string;
  defaults: { county: string; scrap: Scrap; km: number; charge: Charge };
  km: number[];
  counties: { id: string; name: string }[];
}

/** The open.* strings, localised (see src/i18n/pages/electric.ts). */
export type OpenText = Record<string, string> & {
  [k: string]: string;
};

export interface OpenState {
  county: string;
  scrap: Scrap;
  km: number;
  charge: Charge;
}

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fill = (s: string, v: Record<string, string | number>) => singularOne(s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? String(v[k]) : m)));

const FMT = { 'zh-TW': new Intl.NumberFormat('zh-TW'), en: new Intl.NumberFormat('en-US') } as const;
/** 2,120 (the number alone) */
export const num = (loc: OpenData['locale'], n: number) => FMT[loc].format(Math.round(Math.abs(n)));
/** 2,120 元 / NT$2,120 */
export const yuan = (loc: OpenData['locale'], n: number) => (loc === 'en' ? `NT$${num(loc, n)}` : `${num(loc, n)} 元`);

/** The nearest of the four distances (a home link carries one of them; anything else snaps). */
export const snapKm = (d: OpenData, km: number) => d.km.reduce((a, b) => (Math.abs(b - km) < Math.abs(a - km) ? b : a));

/** A model name without a trailing bracket that only repeats the plate: 「EZZY（綠牌）」 → 「EZZY」. */
export const shortName = (n: string) =>
  n
    .replace(/\s*[（(](綠牌|白牌|green plate|white plate)[)）]/g, '')
    .replace(/[，,]\s*(綠牌|白牌|green plate|white plate)/g, '')
    .trim();
/**
 * A scooter's short name, maker first, for a bar label: 「Gogoro EZZY」
 * 「Ionex CoolOne」「Yamaha Jog 125」
 * 「光陽新豪邁125」 (no space between Han words). The maker is cut to its last Latin word when it has one
 * (「Gogoro睿能」→ Gogoro, 「KYMCO Ionex」→ Ionex); the name loses its bracket, anything after a
 * comma and a trailing brake, plate or version word. The full name stays in the working.
 */
export function shortModel(brand: string, name: string): string {
  const latin = brand.match(/[A-Za-z][A-Za-z0-9-]*/g);
  const b = latin ? latin[latin.length - 1] : brand.trim();
  let n = name.split(/[（(，,]/)[0].trim();
  for (let prev = ''; prev !== n; ) {
    prev = n;
    n = n.replace(/\s*(鼓煞|碟煞|綠牌|白牌|換電版|swap version|green plate|white plate)$/i, '').trim();
  }
  if (n.toLowerCase().startsWith(b.toLowerCase())) return n;
  // 「光陽新豪邁125」 (Chinese sets no space between Han words); 「山葉 Jog 125」 keeps its space
  return /[\u4e00-\u9fff]$/.test(b) && /^[\u4e00-\u9fff]/.test(n) ? `${b}${n}` : `${b} ${n}`;
}

/** Keep a figure and its unit, and a range, on one line: 「22 到 28 元」 never breaks inside. */
const glue = (s: string) => s.replace(/ /g, '\u00a0');

/** 新北市・有舊車可報廢・每月 300 公里 */
export function caseText(d: OpenData, T: OpenText, s: OpenState, withCharge = false): string {
  const name = d.counties.find((c) => c.id === s.county)?.name ?? s.county;
  const parts = [name, s.scrap === 'yes' ? T.caseScrapYes : T.caseScrapNo, fill(T.caseKm, { km: num(d.locale, s.km) })];
  if (withCharge) parts.push(s.charge === 'yes' ? T.caseChargeYes : T.caseChargeNo);
  return parts.join(d.locale === 'en' ? ', ' : '‧');
}

// ---------------------------------------------------------------------------------------------
// the price bars and the working

/** 「燃油機車：山葉 Jog 125」 / 「Gasoline scooter: Yamaha Jog 125」 */
const barLabel = (loc: OpenData['locale'], kind: string, short: string) => `${kind}${loc === 'en' ? ': ' : '：'}${short}`;

function bar(cls: string, label: string, paid: number, list: number, max: number, loc: OpenData['locale'], T: OpenText, showList: boolean) {
  const w = (v: number) => `${((100 * v) / max).toFixed(2)}%`;
  const off = list - paid;
  return `<div class="op-bar ${cls}">
<p class="op-bar__label">${esc(label)}</p>
<div class="op-bar__track" aria-hidden="true"><span class="op-bar__fill" style="inline-size:${w(paid)}"></span>${showList && off > 0 ? `<span class="op-bar__off" style="inline-size:${w(off)}"></span>` : ''}</div>
<p class="op-bar__value"><b>${esc(yuan(loc, paid))}</b>${showList && off > 0 ? ` <span>${esc(fill(T.barOff, { off: yuan(loc, off), list: yuan(loc, list) }))}</span>` : ''}</p>
</div>`;
}

/**
 * One side of the price working (SPEC-MONEY §14): the title is the kind and the short name once
 * (「電動機車：Gogoro EZZY」, never 「電動機車（綠牌）EZZY（綠牌）」), the official name on a small
 * line without its plate bracket, and a side with nothing to take off says so with no amount cell
 * (never 「−0 元」).
 */
function workSide(loc: OpenData['locale'], T: OpenText, kind: string, short: string, official: string, list: number, lines: [string, number, 0 | 1][], paid: number, paidLabel: string): string {
  const line = (l: [string, number, 0 | 1]) => `<li><span>${esc(l[0])}${l[2] ? `<span class="op-upto">${esc(T.upTo)}</span>` : ''}</span><span class="op-amt">−${esc(yuan(loc, l[1]))}</span></li>`;
  const name = shortName(official);
  // the official name only when it says more than the title's short name (never 「Gogoro EZZY」 + 「EZZY」)
  const sub = name && !short.includes(name) ? `<span>${esc(name)}</span>` : '';
  const long = ministryLong(lines.map((l) => l[0]), loc);
  return `<div class="op-work__side"><p class="op-work__title">${esc(`${kind}${loc === 'en' ? ': ' : '：'}${short}`)}${sub}</p><ul class="op-work__lines"><li><span>${esc(T.workList)}</span><span class="op-amt">${esc(yuan(loc, list))}</span></li>${lines.map((l, i) => line([long[i], l[1], l[2]])).join('')}${lines.length ? '' : `<li class="op-work__none"><span>${esc(T.workNone)}</span></li>`}<li class="op-work__paid"><span>${esc(paidLabel)}</span><span class="op-amt">${esc(yuan(loc, paid))}</span></li></ul></div>`;
}

// ---------------------------------------------------------------------------------------------
// The calculator's own answer for one case (model.ts ansOf(): choose() + evaluate() + classify()),
// on which the money answer is built (src/lib/money-answer.ts).

export type AnsKind = 'parity' | 'month' | 'b' | 'c' | 'c-slow' | 'c-briefly';
export interface Ans {
  /** electric − petrol on the day of purchase (元), a battery setup fee paid that day included */
  day: number;
  /** electric − petrol price paid (元), and the setup fee in `day` (0 = none) */
  car: number;
  fee: number;
  /** name: the full model name (the working); short: maker and model (the bars and the sentences, shortModel()) */
  ev: { name: string; short: string; net: number; list: number; plate: 'light' | 'heavy' | 'small'; swap: 0 | 1 };
  gas: { name: string; short: string; net: number; list: number };
  /** [label, amount, 1 = "up to"] taken off each side's list price */
  eLines: [string, number, 0 | 1][];
  gLines: [string, number, 0 | 1][];
  /** the battery plan's name ('' when charged at home) */
  plan: string;
  /** electric − petrol average monthly running cost over the horizon (元): the one monthly answer */
  avg: number;
  /** its parts: the monthly difference now, and after a new-scooter discount ends (null: none) */
  now: number;
  later: number | null;
  until: number;
  /** horizon in months (the chart's span) */
  h: number;
  kind: AnsKind;
  /** the month the totals cross (month, b with petrol catching up, c-briefly) */
  month?: number;
  /** 1 when petrol catches up (kind b) */
  catchUp?: 0 | 1;
  /** c-slow: the monthly distance from which it would even out over the horizon (null: none) */
  evenKm?: number | null;
  /** c-briefly: electric − petrol at the end of the horizon */
  gapH?: number;
}

/** 2,120 元 with a no-break space / NT$2,120: a figure never parts from its unit */
export const yuanNb = (loc: OpenData['locale'], n: number) => (loc === 'en' ? `NT$${num(loc, n)}` : `${num(loc, n)} 元`);

/** 「燃油的 山葉」 → 「燃油的山葉」: a space stays only beside Latin letters and digits */
export const hanSpace = (x: string) => x.replace(/([一-鿿）」])[ ](?=[一-鿿（「])/g, '$1');

const yearsWords = (loc: OpenData['locale'], T: OpenText, months: number): string => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (y === 0) return '';
  const t = m === 0 ? fill(T.ansYears, { y }) : fill(T.ansYearsMonths, { y, m });
  return loc === 'en' ? t.replace(/\b1 years\b/, '1 year').replace(/\b1 months\b/, '1 month') : t;
};
/** The headline figure of an answer: 「少付 <b>2,120</b> 元」 / 「<b>NT$2,120</b> less」. */
function figHtml(loc: OpenData['locale'], tpl: string, n: number): string {
  const b = loc === 'en' ? `<b class="ans-q__n">NT$${esc(num(loc, n))}</b>` : `<b class="ans-q__n">${esc(num(loc, n))}</b> 元`;
  const [a, z] = tpl.split('{n}');
  return `${esc(a)}${b}${esc(z ?? '')}`;
}

/** HTML-escape a plain string (for callers that join these texts into HTML). */
export const escHtml = esc;

// =============================================================================================
// SPEC-MONEY §6–§17: the money answer as words and HTML, for the /electric/ opening, the
// calculator's result, the sticky bar and the worked examples. Every figure is the money answer's
// (src/lib/money-answer.ts moneyAnswer / moneyAnswerOf); every word comes from the caller's text
// bag (moneyWords: open.*, money.ts home.dates.* and the result strings it needs), already
// localised. Pure: the only imports are types, the date formatter and the headline rule, none of
// which reads the dataset, so the page's light script can draw the same HTML.
// =============================================================================================

import type { DateShown, MoneyAnswer, MoneyBrief } from '../../../lib/money-answer.ts';
import { horizonWords as hWords, ministryLong, moneyHeadline, scrapGap } from '../../../lib/money-text.ts';
import { formatDate } from '../../../lib/site-state.ts';
import { singularOne } from '../../../i18n/pages/_copy.ts';

/** A money answer as the views read it: the full answer, or a page table's copy without ledger rows. */
export type MoneyView = Omit<MoneyAnswer, 'eLines' | 'gLines'> & Partial<Pick<MoneyAnswer, 'eLines' | 'gLines'>>;

/**
 * The words the money views need, localised: open.* of electric.ts (as `T`), the dated list of
 * money.ts (`dates`), the result lines under card 3 (`res`), the fuel price words (`fuel`), the
 * "about the same" amount (`same`, already money()-formatted) and the county names (`counties`).
 */
export interface MoneyWords {
  T: OpenText;
  dates: Record<string, string>;
  res: { bBuys: string; parityKm: string; parityKmOpen: string; parityKmNone: string; parityWho: string; parityWhoHome: string };
  fuel: { price: string; week: string; end: string };
  same: string;
  counties: Record<string, string>;
}

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const colonOf = (loc: OpenData['locale']) => (loc === 'en' ? ': ' : '：');
const plateWord = (T: OpenText, p: string) => (p === 'heavy' ? T.plateHeavy : p === 'small' ? T.plateSmall : T.plateLight);

/** 「（約 1 年 4 個月）」 / " (about 1 year 4 months)", empty under a year. */
export const yearsOf = (loc: OpenData['locale'], T: OpenText, m: number) => {
  const y = yearsWords(loc, T, m);
  return y ? fill(T.ansAbout, { t: y }) : '';
};

/** The headline of an answer (moneyHeadline with this locale's words). */
export const headlineOf = (loc: OpenData['locale'], W: MoneyWords, a: Pick<MoneyBrief, 'planKind' | 'plate' | 'dayVerdict' | 'fiveVerdict'> & { horizon?: number }) => moneyHeadline(W.T, a, loc);
/** The same without its phrase marks. */
export const headlinePlain = (loc: OpenData['locale'], W: MoneyWords, a: Parameters<typeof headlineOf>[2]) => headlineOf(loc, W, a).replaceAll('|', '');

/** 「新北市‧有滿 10 年的機車可報廢‧每月騎 300 公里——換電池的綠牌車，車價比燃油機車便宜，騎五年反而貴」 (§9.2): one colon, the lead's (r3b finding 12) */
export function summaryText(loc: OpenData['locale'], W: MoneyWords, a: MoneyView): string {
  const headline = headlinePlain(loc, W, a);
  return fill(W.T.summary, { county: W.counties[a.county] ?? a.county, scrapShort: a.scrap === 'yes' ? W.T.caseScrapYes : W.T.caseScrapNo, km: num(loc, a.km), headline: loc === 'en' ? headline : headline.replaceAll('：', '，') });
}

// ---- the dated list (§10)

/** One date item in the words true on the reader's day. */
export function dateText(loc: OpenData['locale'], W: MoneyWords, x: DateShown, a: Pick<MoneyView, 'car'>): string {
  const D = W.dates;
  const d = (iso: string) => formatDate(iso, loc);
  switch (x.kind) {
    case 'promo-unchecked':
      return fill(a.car < 0 ? D.promoLess : D.promoMore, { month: x.month, monthName: MONTHS_EN[x.month - 1] });
    case 'local-early':
      return fill(D['local-early'], { date: d(x.date), county: W.counties[x.county] ?? x.county });
    case 'local-ended':
      return x.papers && x.apply ? fill(D['local-ended-papers'], { date: d(x.date), apply: d(x.apply), county: W.counties[x.county] ?? x.county }) : fill(D['local-ended'], { date: d(x.date), county: W.counties[x.county] ?? x.county });
    case 'gogoro-filing':
      return fill(x.after ? D['gogoro-filing-after'] : D['gogoro-filing'], { date: d(x.date) });
    case 'foreign':
      return fill(D.foreign, { date: d(x.date) });
    case 'promo-end':
      return fill(D['promo-end'], { date: d(x.date) });
    case 'purchase':
      return fill(x.others ? D['purchase-others'] : D.purchase, { date: d(x.date) });
  }
}

/** The dated list as HTML (empty string when there is nothing dated). `kind` marks each item for check-site. */
export function datesHtml(loc: OpenData['locale'], W: MoneyWords, items: DateShown[], a: Pick<MoneyView, 'car'>, cls = 'op-dates'): string {
  if (!items.length) return '';
  const zh = (t: string) => (loc === 'en' ? t : hanSpace(t));
  return `<ul class="${cls}">${items.map((x) => `<li data-date-kind="${x.kind}"${'date' in x ? ` data-date="${x.date}"` : ''}>${esc(zh(dateText(loc, W, x, a)))}</li>`).join('')}</ul>`;
}

/** The full "offers not checked yet" sentence (§10.4), or '' when the offers are checked. */
export const promoText = (loc: OpenData['locale'], W: MoneyWords, a: Pick<MoneyView, 'car' | 'promoUnchecked'>) =>
  a.promoUnchecked.gas ? fill(a.car < 0 ? W.dates.promoLess : W.dates.promoMore, { month: a.promoUnchecked.month, monthName: MONTHS_EN[a.promoUnchecked.month - 1] }) : '';

/** The not-on-the-MOEA-list line (§11), or ''. */
export function moeaText(loc: OpenData['locale'], W: MoneyWords, a: Pick<MoneyView, 'moeaNote'>): string {
  const n = a.moeaNote;
  if (!n) return '';
  const t = n.basis === 'not-in-file' ? fill(W.T.moeaNotInFile, { model: n.model, listDate: n.listDate ? formatDate(n.listDate, loc) : '' }) : fill(W.T.moeaNotChecked, { model: n.model });
  return loc === 'en' ? t : hanSpace(t);
}

/** The foreign-national line of the quick questions (§10.5), by the reader's day. */
export function foreignText(loc: OpenData['locale'], W: MoneyWords, foreignDate: string | null, today: string): string {
  return foreignDate && today <= foreignDate ? fill(W.dates.foreignLine, { date: formatDate(foreignDate, loc) }) : W.dates.foreignLineAfter;
}

// ---- what scrapping does (§13)

/** Two sentences from the four prices after subsidies (no wording says the gap narrows). `yes`/`no`: the same case with and without a scooter to scrap. */
export function scrapText(loc: OpenData['locale'], W: MoneyWords, answered: Scrap, no: { ev: { net: number }; gas: { net: number } }, yes: { ev: { net: number }; gas: { net: number } }, young = false): string {
  const T = W.T;
  const y = (n: number) => glue(yuan(loc, n));
  const g = scrapGap(no, yes);
  if (no.ev.net === yes.ev.net && no.gas.net === yes.gas.net) return '';
  const first = answered === 'yes' ? fill(young ? T.scrapPricesYesYoung : T.scrapPricesYes, { e0: y(no.ev.net), g0: y(no.gas.net), e1: y(yes.ev.net), g1: y(yes.gas.net) }) : fill(T.scrapPricesNo, { e1: y(yes.ev.net), g1: y(yes.gas.net) });
  const second =
    g.form === 'flip-less' ? fill(T.scrapFlipLess, { b: y(g.b) }) : g.form === 'flip-more' ? fill(T.scrapFlipMore, { b: y(g.b) }) : g.form === 'lead' ? fill(T.scrapLead, { a: y(g.a), b: y(g.b) }) : g.form === 'extra' ? fill(T.scrapExtra, { a: y(g.a), b: y(g.b) }) : '';
  const t = [first, second].filter(Boolean).join(loc === 'en' ? ' ' : '');
  return loc === 'en' ? t : hanSpace(t);
}

// ---- one "other scooter" line (§9.6)

/** `{cond}：{model}（{plate}）{dayP}，{fiveP}。`, always against the gasoline scooter of the same case. */
export function otherLineText(loc: OpenData['locale'], W: MoneyWords, cond: string, b: MoneyBrief, horizon: number): string {
  const T = W.T;
  const h = hWords(loc, horizon);
  const car = yuanNb(loc, b.car);
  const five = yuanNb(loc, b.five);
  const dayP = b.dayVerdict === 'less' ? fill(T.dayPLess, { car }) : b.dayVerdict === 'more' ? fill(T.dayPMore, { car }) : T.dayPSame;
  const f = b.fiveVerdict;
  const fiveP =
    f === 'same'
      ? fill(T.fivePSame, { h })
      : b.dayVerdict === 'same'
        ? fill(f === 'less' ? T.fivePAfterLess : T.fivePAfterMore, { h, five })
        : b.dayVerdict === f
          ? fill(f === 'less' ? T.fivePAlsoLess : T.fivePAlsoMore, { h, five })
          : fill(f === 'less' ? T.fivePOppLess : T.fivePOppMore, { h, five });
  const t = fill(T.otherLine, { cond: fill(cond, { h }), model: b.short, plate: plateWord(T, b.plate), dayP, fiveP });
  return loc === 'en' ? t : hanSpace(t);
}

// ---- the short forms (§9.7)

/** The sticky bar: 「車價便宜 2,120 元・五年多花約 11,482 元」. */
export function barText(loc: OpenData['locale'], B: Record<string, string>, a: Pick<MoneyView, 'car' | 'five' | 'dayVerdict' | 'fiveVerdict' | 'horizon'>): string {
  const h = hWords(loc, a.horizon);
  const d = a.dayVerdict === 'same' ? B.daySame : fill(a.dayVerdict === 'less' ? B.dayLess : B.dayMore, { d: yuanNb(loc, a.car) });
  const f = a.fiveVerdict === 'same' ? fill(B.fiveSame, { h }) : fill(a.fiveVerdict === 'less' ? B.fiveLess : B.fiveMore, { f: yuanNb(loc, a.five), h });
  return `${d}${B.join}${f}`;
}

/** What a screen reader hears after a change. */
export function spokenText(loc: OpenData['locale'], S: Record<string, string>, a: Pick<MoneyView, 'car' | 'five' | 'dayVerdict' | 'fiveVerdict' | 'horizon'>): string {
  const h = hWords(loc, a.horizon);
  const day = a.dayVerdict === 'same' ? S.daySame : fill(a.dayVerdict === 'less' ? S.dayLess : S.dayMore, { d: yuanNb(loc, a.car) });
  const five = a.fiveVerdict === 'same' ? S.fiveSame : fill(a.fiveVerdict === 'less' ? S.fiveLess : S.fiveMore, { f: yuanNb(loc, a.five) });
  return fill(S.line, { day, five, h });
}

// ---- the cash at the dealer and the money that comes back (§9.3; card 1 and home's price sheet)

/** 「到車行要先付：…。核准以後，…再領到 …。」: the same two sentences in card 1 and in home's price sheet. */
export function dayShopText(loc: OpenData['locale'], W: Pick<MoneyWords, 'T'>, a: Pick<MoneyView, 'shop' | 'later'>): string {
  const T = W.T;
  const Y = (n: number) => yuanNb(loc, n);
  const later = a.later.ev > 0 && a.later.gas > 0 ? fill(T.ansDayLater, { evLater: Y(a.later.ev), gasLater: Y(a.later.gas) }) : a.later.ev > 0 ? fill(T.ansDayLaterEv, { evLater: Y(a.later.ev) }) : a.later.gas > 0 ? fill(T.ansDayLaterGas, { gasLater: Y(a.later.gas) }) : '';
  return fill(T.ansDayShop, { evShop: Y(a.shop.ev), gasShop: Y(a.shop.gas) }) + (loc === 'en' && later ? ' ' : '') + later;
}

// ---- the three cards (§9.3–§9.6)

export interface CardParts {
  day: { head: string; fig: number | null; tone: 'go' | 'dear' | 'even'; parts: string[] };
  month: { head: string; fig: number | null; tone: 'go' | 'dear' | 'even'; parts: string[] };
  five: { head: string; fig: number | null; tone: 'go' | 'dear' | 'even'; parts: string[] };
}

const toneOf = (b: string): 'go' | 'dear' | 'even' => (b === 'less' ? 'go' : b === 'more' ? 'dear' : 'even');

/** The three cards as words: each a head (with {n} where its figure goes), its figure, tone and parts. */
export function cardParts(loc: OpenData['locale'], W: MoneyWords, a: MoneyView, today?: string): CardParts {
  const T = W.T;
  const Y = (n: number) => yuanNb(loc, n);
  const h = hWords(loc, a.horizon);
  const tidy = (xs: string[]) => xs.filter(Boolean).map((x) => (loc === 'en' ? x : hanSpace(x)));
  // 1. the price after subsidies
  const dayHead = a.car === 0 ? T.ansDayTie : a.dayVerdict === 'less' ? T.ansDayLess : a.dayVerdict === 'more' ? T.ansDayMore : a.car < 0 ? T.ansDaySameLess : T.ansDaySameMore;
  const dayParts = tidy([
    fill(T.ansDayPaid, { ev: a.ev.short, evNet: Y(a.ev.net), gas: a.gas.short, gasNet: Y(a.gas.net) }),
    dayShopText(loc, W, a),
    a.fee > 0 ? fill(a.car < 0 ? T.ansDayFeeLess : T.ansDayFeeMore, { fee: Y(a.fee), car: Y(a.car) }) : '',
    T.ansDayIncl,
  ]);
  // 2. each month after that: the sign of the five-year average (a monthly figure has no 1,000 元 band)
  const m = a.month;
  const date = a.date;
  const fuelHeld = date <= W.fuel.end;
  const monthParts = tidy([
    fill(T.ansMonthAvg, { h, fuel: W.fuel.price }),
    fuelHeld ? T.ansMonthFuelHeld : fill(T.ansMonthFuelAfter, { week: W.fuel.week }),
    a.phase && a.phase.later !== null && a.phase.until > 0 ? fill(T.ansMonthPhase, { n: a.phase.until, dir1: a.phase.now > 0 ? T.ansMore : T.ansLess, now: Y(a.phase.now), dir2: a.phase.later > 0 ? T.ansMore : T.ansLess, later: Y(a.phase.later) }) : '',
    a.phase && a.phase.later !== null && a.phase.until > 0 && a.fee > 0 ? T.ansMonthPhaseFee : '',
    a.planKind !== 'home' && a.plan ? fill(T.ansMonthPlan, { plan: a.plan, h }) : '',
    a.fee > 0 ? T.ansMonthFee : '',
    fill(T.ansMonthResale, { h }),
  ]);
  // 3. five years in total: one verdict, the five-year one, leads the card
  const f = a.fiveVerdict;
  const fiveHead = f === 'more' ? fill(T.ansFiveMore, { h }) : f === 'less' ? fill(T.ansFiveLess, { h }) : fill(T.ansFiveSame, { h, same: W.same });
  const cross = a.crossMonth ?? 0;
  let line = '';
  let why = '';
  switch (a.kind) {
    case 'parity':
      line = T.ansPayParity;
      break;
    case 'month':
      line = fill(T.ansPayMonth, { m: cross, years: yearsOf(loc, T, cross) });
      why = T.ansPayMonthWhy;
      break;
    case 'catch':
      line = fill(T.ansPayCatch, { m: cross, years: yearsOf(loc, T, cross) });
      why = T.ansPayCatchWhy;
      break;
    case 'ahead':
      line = fill(T.ansPayAhead, { h });
      why = T.ansPayAheadWhy;
      break;
    case 'never':
      line = fill(T.ansPayNever, { h });
      why = T.ansPayNeverWhy;
      break;
    case 'slow':
      line = fill(T.ansPayNever, { h });
      why = a.evenKm ? fill(T.ansPaySlowKm, { km: num(loc, a.evenKm) }) : T.ansPaySlowNever;
      break;
    case 'briefly':
      line = fill(T.ansPayNever, { h });
      why = fill(T.ansPayBriefly, { m: cross, h, gap: Y(a.gapH ?? 0) });
      break;
  }
  // the lead before the first colon follows the five-year verdict, so the headline and card 3 agree
  const sep = colonOf(loc);
  const at = line.indexOf(sep.trim());
  const body = at >= 0 ? line.slice(at + sep.trim().length).trimStart() : line;
  const lead = f === 'less' ? T.ansPayLeadEv : f === 'more' ? T.ansPayLeadGas : T.ansPaySame;
  const sameBody = f !== 'same' ? '' : a.kind === 'ahead' ? fill(T.ansPaySameAhead, { h }) : a.kind === 'catch' ? fill(T.ansPaySameCatch, { m: cross, years: yearsOf(loc, T, cross) }) : '';
  const fiveParts = tidy([sameBody || `${lead}${body}`, why, T.ansPayWhat]);
  void today;
  return {
    day: { head: dayHead, fig: a.car === 0 ? null : Math.abs(a.car), tone: toneOf(a.dayVerdict), parts: dayParts },
    month: { head: m > 0 ? T.ansMonthMore : m < 0 ? T.ansMonthLess : T.ansMonthSame, fig: m === 0 ? null : Math.abs(m), tone: m < 0 ? 'go' : m > 0 ? 'dear' : 'even', parts: monthParts },
    five: { head: fiveHead, fig: f === 'same' ? null : Math.abs(a.five), tone: toneOf(f), parts: fiveParts },
  };
}

/** The cards as plain text (the calculator's `sentence`). */
export function cardsText(loc: OpenData['locale'], W: MoneyWords, a: MoneyView): string {
  const p = cardParts(loc, W, a);
  const sep = loc === 'en' ? ' ' : '';
  const stop = loc === 'en' ? '. ' : '。';
  const n = (x: CardParts['day']) => (x.fig === null ? x.head : fill(x.head, { n: yuanNb(loc, x.fig) }));
  const h = hWords(loc, a.horizon);
  return [
    `${W.T.ansDayQ}${colonOf(loc)}${n(p.day)}${stop}${p.day.parts.join(sep)}`,
    `${W.T.ansMonthQ}${colonOf(loc)}${n(p.month)}${stop}${p.month.parts.join(sep)}`,
    `${fill(W.T.ansPayQ, { h })}${colonOf(loc)}${n(p.five)}${stop}${p.five.parts.join(sep)}`,
  ].join(sep);
}

const btn = (act: string, value: string, label: string) => `<button type="button" class="ans-btn" data-money-act="${esc(act)}" data-value="${esc(value)}" data-js-only>${esc(label)}</button>`;

/**
 * What goes under card 3 (§9.6), in order: the distances at which it breaks even, what the extra
 * money buys, "Ways to pay less" (only the lines that lower the reader's total), the side lines,
 * and which scooters these are. `today`: the reader's day (the deadline lever).
 */
export function underFiveHtml(loc: OpenData['locale'], W: MoneyWords, a: MoneyView, opts: { today?: string; auto?: boolean; socketHref?: string } = {}): string {
  const T = W.T;
  const h = hWords(loc, a.horizon);
  const P = (x: string, cls = 'ans-line') => (x ? `<p class="${cls}">${esc(loc === 'en' ? x : hanSpace(x))}</p>` : '');
  const out: string[] = [];
  const homeLever = a.charge === 'no' && a.otherCharge.five < a.five;
  // 1. the distances at which the five-year totals favor electric, for this scooter and plan (the
  // sweep keeps them fixed, so the line names them). Left out when card 3 already says the
  // distance (ansPaySlow*), and the "at any distance" form is left out when another line on the
  // page shows an electric scooter that costs less over five years.
  const ints = a.parityKm ?? [];
  const pWho = fill(a.planKind === 'home' || !a.plan ? W.res.parityWhoHome : W.res.parityWho, { model: a.short, plan: a.plan });
  const lessElsewhere = (homeLever && a.otherCharge.fiveVerdict === 'less') || a.fivePick?.fiveVerdict === 'less';
  const parity = ints.length
    ? ints.map((i) => (i.toKm === null ? fill(W.res.parityKmOpen, { who: pWho, from: num(loc, i.fromKm) }) : fill(W.res.parityKm, { who: pWho, from: num(loc, i.fromKm), to: num(loc, i.toKm) }))).join(loc === 'en' ? ' ' : '')
    : lessElsewhere ? '' : fill(W.res.parityKmNone, { who: pWho });
  if (a.kind !== 'slow') out.push(P(parity, 'ans-line ans-line--small'));
  // 2. what the extra money buys
  if (a.fiveVerdict === 'more') out.push(P(W.res.bBuys, 'ans-line ans-line--voice'));
  // 3. ways to pay less
  const lev: string[] = [];
  if (homeLever)
    lev.push(`<li>${esc(otherLineText(loc, W, T.condHome, a.otherCharge, a.horizon))} ${btn('charge', 'yes', T.otherBtnCharge)} <a href="${esc(opts.socketHref ?? '#no-socket')}">${esc(T.socketLink)}</a></li>`);
  if (a.scrap === 'no' && a.scrapFlip && a.scrapFlip.car < a.car) lev.push(`<li>${esc(fill(T.leverScrap, { e1: yuanNb(loc, a.scrapFlip.evNet), g1: yuanNb(loc, a.scrapFlip.gasNet) }))}</li>`);
  if (a.fivePick) lev.push(`<li>${esc(otherLineText(loc, W, T.condFive, a.fivePick, a.horizon))} ${btn('ev', a.fivePick.model, T.fiveBtn)}</li>`);
  const today = opts.today ?? a.date;
  const purchase = a.dates.find((x) => x.kind === 'purchase') as { date: string } | undefined;
  const sooner = a.dates.some((x) => (x.kind === 'local-early' || x.kind === 'gogoro-filing') && today <= x.date);
  if (purchase && today <= purchase.date) lev.push(`<li>${esc(fill(sooner ? T.leverDeadlineOthers : T.leverDeadline, { date: formatDate(purchase.date, loc) }))}</li>`);
  if (a.deliveryTopUp) lev.push(`<li>${esc(fill(T.leverDelivery, { county: W.counties[a.county] ?? a.county, cond: a.deliveryTopUp.orders !== undefined ? fill(T.deliveryOrders, { orders: num(loc, a.deliveryTopUp.orders) }) : T.deliveryProof }))}</li>`);
  if (lev.length) out.push(`<section class="ans-levers"><h4 class="ans-levers__title">${esc(T.leversTitle)}</h4><ul>${lev.map((x) => (loc === 'en' ? x : hanSpace(x))).join('')}</ul></section>`);
  // 4. side lines: the other charging answer (when it is not a lever) and a white plate
  const side: string[] = [];
  if (!homeLever) side.push(`${esc(otherLineText(loc, W, a.charge === 'no' ? T.condHome : T.condSwap, a.otherCharge, a.horizon))} ${btn('charge', a.charge === 'no' ? 'yes' : 'no', a.charge === 'no' ? T.otherBtnCharge : T.otherBtnSwap)}`);
  if (a.white) side.push(esc(otherLineText(loc, W, T.condWhite, a.white, a.horizon)));
  out.push(...side.map((x) => `<p class="ans-line">${x}</p>`));
  // 5. which scooters these are
  const who = [fill(T.ansWho, { ev: a.ev.short, plate: plateWord(T, a.plate), gas: a.gas.short })];
  if (opts.auto !== false) who.push(T.ansWhoAuto);
  who.push(a.plate === 'heavy' ? T.ansPlateHeavy : T.ansPlateLight);
  if (a.swapOnly) who.push(T.ansSwapOnly);
  out.push(P(who.join(loc === 'en' ? ' ' : ''), 'ans-line op-body'));
  void h;
  return out.filter(Boolean).join('');
}

/**
 * The three cards as HTML, with the bars (the opening's one chart), the working (folded) and the
 * scrap note in card 1 when asked. Card 1 also carries the not-on-the-list line (§11) and the full
 * "offers not checked yet" sentence (§10.4).
 */
export function moneyCardsHtml(loc: OpenData['locale'], W: MoneyWords, a: MoneyView, opts: { level?: 2 | 3 | 4; bars?: boolean; working?: boolean; scrap?: string; today?: string } = {}): string {
  const T = W.T;
  const p = cardParts(loc, W, a, opts.today);
  const L = opts.level ?? 3;
  const h = hWords(loc, a.horizon);
  const head = (x: CardParts['day']) => (x.fig === null ? esc(x.head) : figHtml(loc, x.head, x.fig));
  const q = (cls: string, title: string, x: CardParts['day'], extra = '', after = '') =>
    `<section class="ans-q ans-q--${cls} ans--${x.tone}"><h${L} class="ans-q__q">${esc(title)}</h${L}><p class="ans-q__a">${head(x)}</p>${extra}${x.parts.map((t) => `<p class="ans-q__part">${esc(t)}</p>`).join('')}${after}</section>`;
  let bars = '';
  if (opts.bars) {
    const max = Math.max(a.ev.list, a.gas.net);
    bars = `<div class="op-bars" role="img" aria-label="${esc(fill(a.ev.list > a.ev.net ? T.barsAltNew : T.barsAltNoOff, { gas: yuan(loc, a.gas.net), ev: yuan(loc, a.ev.net), list: yuan(loc, a.ev.list) }))}">
${bar('op-bar--petrol', barLabel(loc, T.barGasShort, a.gas.short), a.gas.net, a.gas.list, max, loc, { ...T, barOff: T.barOffNew }, false)}
${bar('op-bar--ev', barLabel(loc, fill(T.barEvShort, { plate: plateWord(T, a.plate) }), a.ev.short), a.ev.net, a.ev.list, max, loc, { ...T, barOff: T.barOffNew }, true)}
</div>`;
  }
  const notes = [moeaText(loc, W, a), promoText(loc, W, a)].filter(Boolean).map((t) => `<p class="ans-q__part ans-q__part--note">${esc(t)}</p>`).join('');
  const scrap = opts.scrap ? `<p class="op-scrap">${esc(opts.scrap)}</p>` : '';
  let working = '';
  if (opts.working && a.eLines && a.gLines)
    working = `<details class="op-work"><summary>${esc(T.workSummary)}</summary><div class="op-work__body">${workSide(loc, T, T.workEvKind, a.ev.short, a.ev.name, a.ev.list, a.eLines, a.ev.net, T.workPaidNew)}${workSide(loc, T, T.barGasShort, a.gas.short, a.gas.name, a.gas.list, a.gLines, a.gas.net, T.workPaidNew)}<p class="op-small">${esc(T.workNoteNew)}</p></div></details>`;
  // the figures check-site compares with home's price and monthly screens
  const hooks = `data-op-car="${a.car}" data-op-five="${a.five}" data-op-month="${a.month}" data-op-kind="${a.kind}"${a.crossMonth !== undefined ? ` data-op-cross="${a.crossMonth}"` : ''}`;
  return `<div class="ans" data-ans ${hooks}>${q('day', T.ansDayQ, p.day, bars + scrap, notes + working)}${q('month', T.ansMonthQ, p.month)}${q('pay', fill(T.ansPayQ, { h }), p.five)}</div>`;
}

// ---- the county's status and a way to ask (§12.1)

/** One phone the data holds for a county (Jurisdiction.contact), localised. */
export interface ContactView {
  label: string;
  phone: string;
  ext?: string;
  /** Contact.purpose: unset or 'spots' is a line to ask about spots (merge ruling M66). */
  purpose?: 'spots' | 'application-status' | 'switchboard';
  /** The number as phoneShown prints it (the agency's own form in Chinese). */
  shown?: string;
}

/** 「02-24660327」 → "(02) 2466-0327" in English (seven digits 3-4, six digits 3-3); Chinese keeps the data's own form. */
export function phoneText(loc: OpenData['locale'], phone: string): string {
  if (loc !== 'en') return phone;
  const [area, ...rest] = phone.split('-');
  const local = rest.join('');
  if (!area || !local) return phone;
  const cut = local.length === 6 ? 3 : local.length > 4 ? local.length - 4 : local.length;
  return `(${area}) ${local.slice(0, cut)}-${local.slice(cut)}`;
}

/**
 * One phone as the page prints it (merge ruling M66; the facts lane's form). 0800 lines keep their
 * own form in both languages (phoneText would read 0800 as an area code). In Chinese a phone is
 * printed in the form the county's own status note prints it (the agency's form, e.g.
 * （02）2965-1501), so one number has one form on the page; else phoneText.
 */
export function phoneShown(loc: OpenData['locale'], phone: string, noteZh = ''): string {
  if (/^0800-/.test(phone)) return phone;
  if (loc !== 'en') {
    const digits = phone.replace(/\D/g, '');
    const inNote = [...noteZh.matchAll(/[（(]0\d{1,3}[）)]\s?\d{3,4}-?\d{3,4}|0\d{1,3}-\d{3,4}-?\d{3,4}/g)].map((m) => m[0]).find((m) => m.replace(/\D/g, '') === digits);
    if (inNote) return inNote;
  }
  return phoneText(loc, phone);
}

/** The status line of one county from site-state's state and money.ts's banner templates. */
export function statusText(loc: OpenData['locale'], banner: Record<string, string>, st: { id: string; deadline: string; cityDeadline?: string; city?: { name: Record<string, string>; asOf: string } }): string {
  const tpl = banner[st.id];
  if (!tpl || !st.city) return '';
  return fill(tpl, { city: st.city.name[loc], date: formatDate(st.city.asOf, loc), cityDeadline: formatDate(st.cityDeadline ?? st.deadline, loc) });
}

/** One phone as a tel: link, with its extension. */
function telHtml(loc: OpenData['locale'], St: Record<string, string>, c: ContactView): string {
  const shown = `${c.shown ?? phoneShown(loc, c.phone)}${c.ext ? ` ${fill(St.contactExt, { ext: c.ext })}` : ''}`;
  const tel = `tel:${c.phone.replace(/\D/g, '')}${c.ext ? `,${c.ext}` : ''}`;
  return `<a href="${esc(tel)}">${esc(shown)}</a>`;
}

/** A template with one {slot} filled by HTML; the rest of the template is escaped. */
function around(tpl: string, vars: Record<string, string>, slot: string, html: string): string {
  const [a, z] = fill(tpl, { ...vars, [slot]: '\u0000' }).split('\u0000');
  return `${esc(a)}${html}${esc(z ?? '')}`;
}

/**
 * The contact line: the phones the data holds (tel: links), else the county's first official page
 * (the data names no bureau for a county without a phone, so the sentence names the county; the
 * whole sentence is the link, its page title in the link's title).
 */
export function contactHtml(loc: OpenData['locale'], St: Record<string, string>, contacts: ContactView[], link: { label: string; url: string } | null, county: string, closed = false): string {
  // a closed or used-up county programme has no spots to ask about: the neutral way to ask
  const page = closed && St.closedPage ? St.closedPage : St.contactPage;
  // merge ruling M66: the line says what the number is for (Contact.purpose); only a line for spots
  // (or with no purpose) asks about spots, and never once the county's money is used up or closed
  const callOf = (c: ContactView, i: number): string => {
    if (c.purpose === 'application-status' && St.contactStatus) return St.contactStatus;
    if (closed) return St.closedCall ?? St.contactCall;
    // a second line asks nothing new: one sentence about spots per county (review finding 1)
    if (i > 0 && St.contactBoard) return St.contactBoard;
    if (c.purpose === 'switchboard') return St.closedCall ?? St.contactCall;
    return St.contactCall;
  };
  if (contacts.length) return contacts.map((c, i) => `<p class="op-contact">${around(callOf(c, i), { bureau: c.label }, 'phone', telHtml(loc, St, c))}</p>`).join('');
  if (!link) return '';
  return `<p class="op-contact"><a href="${esc(link.url)}" title="${esc(link.label)}" rel="noopener" target="_blank">${esc(fill(page, { county }))}</a></p>`;
}

/** The county's own subsidy has closed or its money is used up (site-state moneyState). */
export const closedState = (id: string): boolean => id === 'A-city-ended' || id === 'A-city-exhausted';

/**
 * The status line and the way to ask, as one block (§12.1, §12.2). For a county we could not
 * verify, the status ends at 「…我們查不到；」 and the way to ask follows in the same sentence, so
 * the reader gets one instruction, not two.
 */
export function statusHtml(loc: OpenData['locale'], banner: Record<string, string>, St: Record<string, string>, st: Parameters<typeof statusText>[2], contacts: ContactView[], link: { label: string; url: string } | null, county: string): string {
  const line = statusText(loc, banner, st);
  if (st.id === 'A-city-unknown' && st.city && (contacts.length || link)) {
    const lead = esc(fill(St.unknownLead, { city: st.city.name[loc] }));
    const ask = contacts.length
      ? contacts.map((c) => around(St.unknownCall, { bureau: c.label }, 'phone', telHtml(loc, St, c))).join(loc === 'en' ? '; ' : '；')
      : `<a href="${esc(link!.url)}" title="${esc(link!.label)}" rel="noopener" target="_blank">${esc(fill(St.unknownPage, { county }))}</a>`;
    return `<p class="op-status__line" data-op-status-line>${lead}${loc === 'en' ? ' ' : ''}${ask}${loc === 'en' ? '.' : '。'}</p>`;
  }
  return `<p class="op-status__line" data-op-status-line>${esc(line)}</p>${contactHtml(loc, St, contacts, link, county, closedState(st.id))}`;
}
