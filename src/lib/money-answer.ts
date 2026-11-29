// The one money answer (SPEC-MONEY §4): every reader-facing figure about switching (home's price
// and monthly screens, the /electric/ opening, the calculator result, the sticky bar, the worked
// examples, the film's money beat, the share cards) reads moneyAnswer() or moneyCore().
//
// It is built on the calculator's own path, unchanged: choose() → evaluate() → ansOf()
// (src/components/pages/electric/model.ts). One time span: the dataset's horizonMonths (five
// years). One rule for "about the same": verdictOf() (src/lib/home-money.ts, 1,000 元 either way),
// through bandOf(). Nothing here types a figure; the few words it needs come from the caller
// (moneyHeadline takes the localised open.* strings).
//
// Pure TypeScript with relative imports: it runs at build time (Node, Astro) and in the browser.
//
//   import { moneyAnswer, moneyHeadline } from '../lib/money-answer.ts';
//   const a = moneyAnswer({ county: 'new-taipei', scrap: 'yes', km: 300, charge: 'no' }, 'zh-TW');
//   a.car        // −2120: price after subsidies, electric − gasoline (negative = electric costs less)
//   a.five       // 11482: five-year total, electric − gasoline
//   a.dayVerdict // 'less'; a.fiveVerdict // 'more'
//   moneyHeadline(T, a)   // 換電池的綠牌車：|車價比燃油機車便宜，|騎五年反而貴

import { econData } from '../data/econ/index.ts';
import type { EconDataset, JurisdictionId, PlateClass } from '../data/econ/types.ts';
import { evaluate, type Evaluation } from './calc/index.ts';
import { cmp, todayInTaiwan } from './calc/dates.ts';
import { ansOf, choose, planKind, type Answers, type Choice } from '../components/pages/electric/model.ts';
import { verdictOf, defaultScrap, candidateDates, HOME_KM, SCRAP_KEYS, type HomeKm, type ScrapKey } from './home-money.ts';
import { promoUnchecked } from './money-fresh.ts';
import type { Locale } from '../i18n/pages/_copy.ts';

export { promoUnchecked };

const taiwanDay = (date?: string): string => {
  if (!date) return todayInTaiwan();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`[money-answer] date must be YYYY-MM-DD, got "${date}"`);
  return date;
};

// ---------------------------------------------------------------------------------------------
// the one "less / same / more" rule

export type Band = 'less' | 'same' | 'more';
/** electric − gasoline (元) → less / about the same / more, by verdictOf()'s 1,000 元 band. */
export const bandOf = (x: number): Band => ({ cheaper: 'less', 'about-same': 'same', dearer: 'more' } as const)[verdictOf(x)];

// ---------------------------------------------------------------------------------------------
// types

export interface MoneyCase {
  county: JurisdictionId;
  scrap: 'yes' | 'no';
  /** km a month */
  km: number;
  /** can the reader charge where they park: 'yes' = home charging, 'no' = a swap plan */
  charge: 'yes' | 'no';
  plate?: 'any' | 'heavy';
  /** evaluation day (Taiwan), default today */
  date?: string;
  foreignNational?: boolean;
  delivery?: boolean;
  /** the scooter scrapped, 'YYYY-MM'; default defaultScrap(date) */
  builtOn?: string;
  /** 'model::plan' chosen by the reader, or null for our pick */
  ev?: string | null;
  /** gasoline model id chosen by the reader, or null for our pick */
  gas?: string | null;
  /** months; default the dataset's horizonMonths (60) */
  horizon?: number;
}

/**
 * How the totals meet over the horizon (card 3 of /electric/, the home monthly line):
 *   parity  less to buy and no more each month;  month   costs more to buy, breaks even in crossMonth;
 *   catch   less to buy, gasoline catches up in crossMonth;  ahead  less to buy, more each month, still ahead at the end;
 *   never   more to buy and no less each month;  slow    less each month, but does not break even within the horizon;
 *   briefly level for a moment in crossMonth, but more at the end.
 */
export type MoneyKind = 'parity' | 'month' | 'catch' | 'ahead' | 'never' | 'slow' | 'briefly';
export type PlanKind = 'home' | 'subscription' | 'payg';

/** The reduced form used for the side lines and in the precomputed tables. */
export interface MoneyBrief {
  /** 'model::plan' */
  model: string;
  /** maker and model, e.g. 「Gogoro EZZY」 */
  short: string;
  plate: PlateClass;
  /** the plate class is verified (false: confirm the class with the dealer) */
  plateSure: boolean;
  topSpeedKmh?: number;
  /** the swap plan's name ('' when charged at home) and its kind */
  plan: string;
  planKind: PlanKind;
  /** price after subsidies, electric − gasoline (元) */
  car: number;
  /** horizon total, electric − gasoline (元) */
  five: number;
  /** horizon-average monthly running cost, electric − gasoline (元, rounded) */
  month: number;
  kind: MoneyKind;
  crossMonth?: number;
  dayVerdict: Band;
  fiveVerdict: Band;
}

export interface SideInfo {
  id: string;
  name: string;
  short: string;
  /** list price and price after subsidies / offers and tax cuts (元) */
  list: number;
  net: number;
}

/** One dated item of the date list (§10.1). Dates are 'YYYY-MM-DD'. */
export type DateItem =
  | { kind: 'local-early'; date: string; county: JurisdictionId; apply?: string }
  | { kind: 'local-ended'; date: string; county: JurisdictionId; apply?: string }
  | { kind: 'gogoro-filing'; date: string }
  | { kind: 'foreign'; date: string }
  | { kind: 'promo-end'; date: string }
  | { kind: 'promo-unchecked'; month: number; sign: -1 | 0 | 1 }
  | { kind: 'purchase'; date: string; others: boolean };

/** [label, amount, 1 = "up to"], as ansOf() gives them. */
export type LedgerRow = [string, number, 0 | 1];

export interface MoneyCore extends MoneyBrief {
  county: JurisdictionId;
  scrap: 'yes' | 'no';
  km: number;
  charge: 'yes' | 'no';
  date: string;
  ev: SideInfo;
  gas: SideInfo;
  /** electric − gasoline on the day, a battery activation fee paid that day included */
  day: number;
  /** that activation fee (0 = none) */
  fee: number;
  /** months */
  horizon: number;
  /** cash at the dealer: list − lines paid at purchase (+ the activation fee, electric) */
  shop: { ev: number; gas: number };
  /** paid to the buyer after approval */
  later: { ev: number; gas: number };
  /** the cheapest electric over the horizon under choose()'s own plate and power rule; null if it is this one */
  fivePick: MoneyBrief | null;
  /** §10, for this evaluation day; datesOn() filters them for the reader's day */
  dates: DateItem[];
  /** §10.4: the picks' dealer offers have all ended and were not re-checked; month of `date` */
  promoUnchecked: { gas: boolean; ev: boolean; month: number };
  /** §11: the pick is not confirmed on the MOEA approved list */
  moeaNote: null | { model: string; basis: 'not-in-file' | 'not-checked'; listDate?: string };
  /** slow: the monthly distance from which it would break even (null: none); briefly: the gap at the end */
  evenKm?: number | null;
  gapH?: number;
  /** the monthly difference now and after a new-scooter discount ends (later null: none), and for how many months */
  phase?: { now: number; later: number | null; until: number };
  /** monthly distances at which the electric total over the horizon is at or below the gasoline one */
  parityKm?: { fromKm: number; toKm: number | null }[];
  /** the county has a delivery-rider top-up the reader has not ticked (Tainan: its minimum orders) */
  deliveryTopUp?: { orders?: number };
  /** the electric pick runs only on swapped batteries */
  swapOnly?: boolean;
  /** only in the full answer, never in a precomputed table */
  eLines?: LedgerRow[];
  gLines?: LedgerRow[];
}

export interface ScrapBrief extends MoneyBrief {
  evNet: number;
  gasNet: number;
}

export interface MoneyAnswer extends MoneyCore {
  /** the same case with the other charging answer */
  otherCharge: MoneyBrief;
  /** the same case with a white plate (only when the plate is 'any' and the pick is not white) */
  white: MoneyBrief | null;
  /** the same case with a scooter to scrap (only when scrap is 'no'), with both prices after subsidies */
  scrapFlip: ScrapBrief | null;
}

// ---------------------------------------------------------------------------------------------
// the engine path, memoised (both languages and every page share one run per case and day)

const runs = new Map<string, { ch: Choice; e: Evaluation }>();

function run(answers: Answers, horizon: number | undefined, data: EconDataset): { ch: Choice; e: Evaluation } {
  const key = JSON.stringify([answers, horizon ?? null]);
  const hit = data === econData ? runs.get(key) : undefined;
  if (hit) return hit;
  const ch = choose(answers, data);
  const e = evaluate(horizon ? { ...ch.situation, horizonMonths: horizon } : ch.situation, data);
  const out = { ch, e };
  if (data === econData) runs.set(key, out);
  return out;
}

function answersOf(c: MoneyCase, date: string): Answers {
  return {
    jurisdiction: c.county,
    scrap: c.scrap === 'yes' ? { engine: 'four-stroke', builtOn: c.builtOn ?? defaultScrap(date).builtOn } : null,
    household: { ...(c.foreignNational ? { foreignNational: true } : {}), ...(c.delivery ? { deliveryRider: true } : {}) },
    monthlyKm: c.km,
    plate: c.plate ?? 'any',
    power: c.charge === 'yes' ? 'home' : 'subscription',
    ev: c.ev ?? null,
    gas: c.gas ?? null,
    date,
  };
}

const kindOf = (a: ReturnType<typeof ansOf>): MoneyKind =>
  a.kind === 'parity' ? 'parity' : a.kind === 'month' ? 'month' : a.kind === 'b' ? (a.catchUp ? 'catch' : 'ahead') : a.kind === 'c' ? 'never' : a.kind === 'c-slow' ? 'slow' : 'briefly';

const atShop = (p: Evaluation['electric']['purchase']) => p.listPrice.value - p.lines.filter((l) => l.paid === 'at-purchase').reduce((s, l) => s + l.amount, 0);

// ---------------------------------------------------------------------------------------------
// the date list (§10)

/** The dated items of one evaluation (unfiltered: datesOn() decides what the reader's day shows). */
export function datesOf(e: Evaluation, data: EconDataset, promo: MoneyCore['promoUnchecked'], car: number): DateItem[] {
  const s = e.situation;
  const date = s.date as string;
  const yearEnd = data.meta.programmeYearEnd;
  const prog = (id: string) => data.programmes.find((p) => p.id === id);
  const evLines = e.electric.purchase.lines;
  const out: DateItem[] = [];
  // the county's own calculator money, whether or not this pick counts it (Keelung's CoolOne)
  const own = data.programmes.filter((p) => p.jurisdiction === s.jurisdiction && p.calculator === true && p.side !== 'gasoline' && cmp(p.validFrom, yearEnd) <= 0);
  if (own.length) {
    const end = own.map((p) => p.validTo).sort(cmp)[0];
    if (cmp(end, yearEnd) < 0) {
      const ending = own.filter((p) => p.validTo === end);
      const apply = ending.map((p) => p.documentsDeadline ?? p.applicationDeadline).filter((x): x is string => !!x).sort(cmp).pop();
      out.push({ kind: cmp(date, end) <= 0 ? 'local-early' : 'local-ended', date: end, county: s.jurisdiction, ...(apply ? { apply } : {}) });
    }
  }
  const counted = evLines.filter((l) => l.kind === 'subsidy' || l.kind === 'recycling');
  const moea = counted.map((l) => prog(l.id)).filter((p) => p?.payer === 'moea');
  const evModel = data.evModels.find((m) => m.id === s.electricModel)!;
  const filing = moea.map((p) => p!.dealerFilingUntil).find((f) => f && evModel.brand.en.toLowerCase().includes(f.brand));
  if (filing) out.push({ kind: 'gogoro-filing', date: filing.date });
  const foreign = moea.flatMap((p) => p!.conditions).find((c) => c.kind === 'applicant-deadline');
  if (foreign && foreign.kind === 'applicant-deadline') out.push({ kind: 'foreign', date: foreign.date });
  const promoEnds = [...e.gasoline.purchase.lines, ...evLines].filter((l) => l.kind === 'dealer').map((l) => l.deadline?.date ?? l.validTo);
  if (promoEnds.length) out.push({ kind: 'promo-end', date: promoEnds.sort(cmp).pop()! });
  const lastSub = counted.map((l) => l.deadline?.date ?? l.validTo).sort(cmp).pop();
  const purchase = lastSub && cmp(lastSub, yearEnd) < 0 ? lastSub : yearEnd;
  if (cmp(date, yearEnd) <= 0) out.push({ kind: 'purchase', date: purchase, others: out.some((x) => x.kind === 'local-early' || x.kind === 'gogoro-filing') });
  out.sort((a, b) => cmp((a as { date: string }).date, (b as { date: string }).date));
  if (promo.gas || promo.ev) out.unshift({ kind: 'promo-unchecked', month: promo.month, sign: car < 0 ? -1 : car > 0 ? 1 : 0 });
  return out;
}

// datesOn() and screenDates() live in ./money-text.ts (the page's light script uses them too)
export { datesOn, screenDates, type DateShown } from './money-text.ts';

// ---------------------------------------------------------------------------------------------
// moneyCore / moneyAnswer

function coreOf(c: MoneyCase, locale: Locale, data: EconDataset, withFive: boolean): MoneyCore {
  const date = c.date ?? todayInTaiwan();
  return coreOfAnswers(answersOf(c, date), locale, data, withFive, c.horizon);
}

/**
 * The same answer from the calculator's own answers (any household, plate, power and chosen
 * models): the calculator result, the sticky bar and the worked examples read this, so they print
 * the same figures and words as the opening for the same answers.
 */
function coreOfAnswers(answers: Answers, locale: Locale, data: EconDataset, withFive: boolean, horizon?: number): MoneyCore {
  const date = answers.date ?? todayInTaiwan();
  const A: Answers = { ...answers, date };
  const { ch, e } = run(A, horizon, data);
  const base = ansOf(e, data, locale);
  const H = e.comparison.cumulative.months.length - 1;
  const five = Math.round(e.comparison.cumulative.electric[H].typical - e.comparison.cumulative.gasoline[H].typical);
  const s = e.situation;
  const evM = data.evModels.find((m) => m.id === s.electricModel)!;
  const gasM = data.gasModels.find((m) => m.id === s.gasolineModel)!;
  const model = `${s.electricModel}::${s.energyPlan}`;
  let fivePick: MoneyBrief | null = null;
  if (withFive && ch.best) {
    const fits = (o: { plateClass: string; energyPlan: string }) => (A.plate === 'any' || o.plateClass === 'heavy') && planKind(data, o.energyPlan) === A.power;
    const f = ch.best.byFiveYearTotal.find(fits);
    if (f && `${f.electricModel}::${f.energyPlan}` !== model) fivePick = brief(coreOfAnswers({ ...A, ev: `${f.electricModel}::${f.energyPlan}` }, locale, data, false, horizon));
  }
  const promo = { gas: promoUnchecked(gasM, date, data), ev: promoUnchecked(evM, date, data), month: Number(date.slice(5, 7)) };
  const kind = kindOf(base);
  // §9.6 lever 5: the county has a delivery-rider top-up the reader has not ticked
  const deliveryProg = A.household.deliveryRider
    ? undefined
    : data.programmes.find((p) => p.jurisdiction === s.jurisdiction && p.calculator === true && cmp(p.validTo, date) >= 0 && p.conditions.some((k) => k.kind === 'household' && k.flag === 'deliveryRider' && k.value !== false));
  return {
    county: s.jurisdiction,
    scrap: s.scrap ? 'yes' : 'no',
    km: s.monthlyKm,
    charge: A.power === 'home' ? 'yes' : 'no',
    date,
    model,
    short: base.ev.short,
    plate: evM.plateClass,
    plateSure: evM.plateClassBasis.confidence === 'verified',
    ...(evM.topSpeedKmh !== undefined ? { topSpeedKmh: evM.topSpeedKmh } : {}),
    plan: base.plan,
    planKind: planKind(data, s.energyPlan),
    car: base.car,
    five,
    month: Math.round(base.avg),
    kind,
    ...(kind !== 'parity' && kind !== 'ahead' && kind !== 'never' && kind !== 'slow' && base.month !== undefined ? { crossMonth: base.month } : {}),
    dayVerdict: bandOf(base.car),
    fiveVerdict: bandOf(five),
    ev: { id: s.electricModel, name: base.ev.name, short: base.ev.short, list: base.ev.list, net: base.ev.net },
    gas: { id: s.gasolineModel, name: base.gas.name, short: base.gas.short, list: base.gas.list, net: base.gas.net },
    day: base.day,
    fee: base.fee,
    horizon: H,
    shop: { ev: atShop(e.electric.purchase) + e.electric.running.upfront, gas: atShop(e.gasoline.purchase) },
    later: { ev: e.electric.purchase.paidLater, gas: e.gasoline.purchase.paidLater },
    fivePick,
    dates: datesOf(e, data, promo, base.car),
    promoUnchecked: promo,
    moeaNote: evM.moeaListed === 'unknown' && evM.moeaListBasis ? { model: base.ev.short, basis: evM.moeaListBasis, ...(evM.moeaListBasis === 'not-in-file' ? { listDate: data.meta.moeaListDate } : {}) } : null,
    ...(base.evenKm !== undefined ? { evenKm: base.evenKm } : {}),
    ...(base.gapH !== undefined ? { gapH: base.gapH } : {}),
    phase: { now: base.now, later: base.later, until: base.until },
    parityKm: e.comparison.totalParityIntervals.map((i) => ({ fromKm: i.fromKm, toKm: i.toKm })),
    ...(deliveryProg ? { deliveryTopUp: { ...(deliveryProg.minOrders !== undefined ? { orders: deliveryProg.minOrders } : {}) } } : {}),
    swapOnly: evM.battery.system !== 'home',
    eLines: base.eLines,
    gLines: base.gLines,
  };
}

/** One case through choose() → evaluate() → ansOf(), with the five-year figures, dates and notes. */
export function moneyCore(c: MoneyCase, locale: Locale, data: EconDataset = econData): MoneyCore {
  return coreOf(c, locale, data, true);
}

/** Only the MoneyBrief fields. */
export function brief(a: MoneyBrief): MoneyBrief {
  const { model, short, plate, plateSure, topSpeedKmh, plan, planKind: pk, car, five, month, kind, crossMonth, dayVerdict, fiveVerdict } = a;
  return { model, short, plate, plateSure, ...(topSpeedKmh !== undefined ? { topSpeedKmh } : {}), plan, planKind: pk, car, five, month, kind, ...(crossMonth !== undefined ? { crossMonth } : {}), dayVerdict, fiveVerdict };
}

/** A core without its ledger rows: what a page prints into its precomputed table. */
export function slimCore<T extends MoneyCore>(a: T): Omit<T, 'eLines' | 'gLines'> {
  const { eLines: _e, gLines: _g, ...rest } = a;
  return rest;
}

/** A brief with the two prices after subsidies (the scrapping lever names them, §9.6). */
const briefNets = (a: MoneyCore): ScrapBrief => ({ ...brief(a), evNet: a.ev.net, gasNet: a.gas.net });

/** The case, the other charging answer, the white-plate case and (with nothing to scrap) the scrapping case. */
export function moneyAnswer(c: MoneyCase, locale: Locale, data: EconDataset = econData): MoneyAnswer {
  const date = c.date ?? todayInTaiwan();
  return moneyAnswerOf(answersOf(c, date), locale, data, c.horizon);
}

/**
 * moneyAnswer() for the calculator's own answers. The other charging answer: home charging when
 * the reader swaps (either way of paying), a monthly swap plan when they charge at home.
 */
export function moneyAnswerOf(answers: Answers, locale: Locale, data: EconDataset = econData, horizon?: number): MoneyAnswer {
  const date = answers.date ?? todayInTaiwan();
  const A: Answers = { ...answers, date };
  const core = coreOfAnswers(A, locale, data, true, horizon);
  const flip = coreOfAnswers({ ...A, power: A.power === 'home' ? 'subscription' : 'home', ev: null }, locale, data, false, horizon);
  const white = A.plate === 'any' && core.plate !== 'heavy' ? coreOfAnswers({ ...A, plate: 'heavy', ev: null }, locale, data, false, horizon) : null;
  const scrapFlip = !A.scrap ? coreOfAnswers({ ...A, scrap: { engine: 'four-stroke', builtOn: defaultScrap(date).builtOn }, ev: null, gas: null }, locale, data, false, horizon) : null;
  return { ...core, otherCharge: brief(flip), white: white && brief(white), scrapFlip: scrapFlip && briefNets(scrapFlip) };
}

// what scrapping does (§13) and the headline (§6) live in ./money-text.ts (no data imports, so the
// browser's light scripts can use them); re-exported here for the build and the tests.
export { horizonWords, moneyHeadline, scrapGap, type ScrapForm } from './money-text.ts';

// ---------------------------------------------------------------------------------------------
// the money-answer table (SPEC-MONEY §4.3): one table for home's price and monthly screens and
// the /electric/ opening, built from moneyAnswer(), so both print the same figure for a case

/** Periods of the answer table start within this many days of the build day (the site rebuilds nightly). */
export const MONEY_LOOK_AHEAD_DAYS = 14;

/** One county × scrapping answer × distance: the answer that cannot charge (`no`) and the one that can (`yes`). */
export interface AnswerCell {
  no: Omit<MoneyAnswer, 'eLines' | 'gLines'>;
  yes: Omit<MoneyAnswer, 'eLines' | 'gLines'>;
}
export interface AnswerTable {
  date: string;
  locale: Locale;
  cells: Record<JurisdictionId, Record<ScrapKey, Record<HomeKm, AnswerCell>>>;
  /** the least favorable case for the price-screen sheet (§4.3): white plate, cannot charge, 300 km */
  worst: { county: JurisdictionId; scrap: ScrapKey; car: number; model: string };
}

const answerMemo = new Map<string, AnswerTable>();

/** The answer table for one day (default today in Taiwan), in one language. Memoised for the published dataset. */
export function answerTable(locale: Locale, date?: string, data: EconDataset = econData): AnswerTable {
  const d = taiwanDay(date);
  const key = `${locale}|${d}`;
  if (data === econData && answerMemo.has(key)) return answerMemo.get(key)!;
  const ids = Object.keys(data.jurisdictions) as JurisdictionId[];
  const cells = {} as AnswerTable['cells'];
  for (const county of ids) {
    cells[county] = { yes: {} as Record<HomeKm, AnswerCell>, no: {} as Record<HomeKm, AnswerCell> };
    for (const scrap of SCRAP_KEYS)
      for (const km of HOME_KM)
        cells[county][scrap][km] = {
          no: slimCore(moneyAnswer({ county, scrap, km, charge: 'no', date: d }, locale, data)),
          yes: slimCore(moneyAnswer({ county, scrap, km, charge: 'yes', date: d }, locale, data)),
        };
  }
  const out: AnswerTable = { date: d, locale, cells, worst: worstCore(d, locale, data) };
  if (data === econData) answerMemo.set(key, out);
  return out;
}

/**
 * The least favorable case (§4.3): the county and scrapping answer whose white-plate price after
 * subsidies, for a reader who cannot charge at 300 km, is furthest above the gasoline scooter's.
 * Counties we could not verify are left out; ties keep the first.
 */
export function worstCore(date: string, locale: Locale, data: EconDataset = econData): AnswerTable['worst'] {
  let w: AnswerTable['worst'] | null = null;
  for (const county of Object.keys(data.jurisdictions) as JurisdictionId[]) {
    if (data.jurisdictions[county].status === 'not-verified') continue;
    for (const scrap of SCRAP_KEYS) {
      const c = moneyCore({ county, scrap, km: 300, charge: 'no', plate: 'heavy', date }, locale, data);
      if (!w || c.car > w.car) w = { county, scrap, car: c.car, model: c.model };
    }
  }
  if (!w) throw new Error('[home-money] worstCore() found no verified county');
  return w;
}

/**
 * The answer tables from `from` (default today in Taiwan) for each later day within
 * MONEY_LOOK_AHEAD_DAYS on which any figure, date item or note of the table changes. Home and the
 * /electric/ opening print the same periods (check-site compares their starts).
 */
export function answerTimeline(locale: Locale, opts: { from?: string; days?: number } = {}, data: EconDataset = econData): { from: string; table: AnswerTable }[] {
  const from = taiwanDay(opts.from);
  const until = new Date(Date.parse(`${from}T00:00:00Z`) + (opts.days ?? MONEY_LOOK_AHEAD_DAYS) * 86_400_000).toISOString().slice(0, 10);
  // every figure, item and note, without each answer's own evaluation day
  const strip = (t: AnswerTable) =>
    JSON.stringify([t.cells, t.worst], function (k, v) {
      return k === 'date' && this && typeof this === 'object' && 'charge' in this ? undefined : v;
    });
  const out = [{ from, table: answerTable(locale, from, data) }];
  let key = strip(out[0].table);
  for (const d of candidateDates(from, until, data)) {
    const t = answerTable(locale, d, data);
    const k = strip(t);
    if (k === key) continue;
    out.push({ from: d, table: t });
    key = k;
  }
  return out;
}

