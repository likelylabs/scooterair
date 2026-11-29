// The reading rules every money answer shares (the four distances, the default case, the 1,000 元
// "about the same" band, the five-year horizon, the default scrapped scooter), monthCase() (the
// monthly bars) and candidateDates(). Every figure comes from the calculator engine
// (src/lib/calc); nothing is typed here.
//
// Home's money screens, /electric/ and the film's money beat read the one money answer
// (src/lib/money-answer.ts, SPEC-MONEY §4); the film imports only DEFAULTS, HOME_KM and monthCase
// from here (pinned by film-data.test.ts). The old money table (homeMoney(), homeMoneyTimeline()
// and the buy cases, worst case and strip behind them) was deleted by MERGE-RULINGS M58: no page,
// script or other module read it, only its own tests.
// Pure TypeScript with relative imports (no Astro, no DOM, no '@/').
//
// What the words mean (so copy says no more than this):
//   - "scrap: yes" is a four-stroke 125cc scooter built in December of the year eleven years
//     before the date: at least ten full years old on every day of that year (defaultScrap()).
//   - month figures are what it costs to fuel or power the scooter, per month, ongoing: gasoline =
//     the fuel item; home charging = the electricity item; a swap plan = plan fee + usage beyond
//     the allowance + the setup fee spread over its contract. Temporary plan credits are left out.
//     Maintenance, insurance and fees are not in the month figures.

import { econData } from '../data/econ/index.ts';
import type { EconDataset, JurisdictionId, L10n } from '../data/econ/types.ts';
import { evaluate, purchaseLedger, rankingPairs, boundaryDates, todayInTaiwan, compareDates as cmp } from './calc/index.ts';
import type { Bounds, OldScooter, Situation } from './calc/index.ts';

// ---------------------------------------------------------------------------------------------
// reading rules fixed by the brief (inputs, not results)

/** The distance switch on screen 13 (km a month). */
export const HOME_KM = [150, 300, 500, 800] as const;
export type HomeKm = (typeof HOME_KM)[number];
/** Screens 12 and 13 open on this case (brief 3.2, 7.7). */
export const DEFAULTS = { county: 'new-taipei' as JurisdictionId, scrap: 'yes' as ScrapKey, km: 300 as HomeKm };
/** Within this many 元 either way, the two prices are "about the same" (screen 12 headline rule). */
export const ABOUT_SAME_NTD = 1000;
/** One time span for every money answer: the dataset's horizonMonths (five years; SPEC-MONEY §4.2). */
export const PAYBACK_HORIZON_MONTHS = econData.meta.horizonMonths;
export type ScrapKey = 'yes' | 'no';
export const SCRAP_KEYS: readonly ScrapKey[] = ['yes', 'no'];

/** The old scooter "scrap: yes" stands for: a four-stroke 125 cc built in December, eleven years before `date`'s year. */
export function defaultScrap(date: string): OldScooter {
  return { engine: 'four-stroke', builtOn: `${Number(date.slice(0, 4)) - 11}-12`, displacementCc: 125 };
}

// ---------------------------------------------------------------------------------------------
// types

/** Screen 12's headline rule: electric at least 1,000 元 cheaper / within 1,000 元 / dearer. */
type BuyVerdict = 'cheaper' | 'about-same' | 'dearer';

interface MonthOption {
  model: string;
  name: L10n;
  plan: string;
  planName: L10n;
  /** The contract in one phrase (the plan's own terms). */
  contract: L10n;
  /** 元 a month (low / typical / high). */
  monthly: Bounds;
}

interface MonthCase {
  km: number;
  date: string;
  /** Petrol for the cheapest 125 cc (or the one passed). */
  petrol: { model: string; name: L10n; monthly: Bounds };
  /**
   * Charging at home. `typical` is the range of the typical figure across the scooters that can be
   * charged at home (what to print: 約 lo 到 hi 元); `bounds` is the widest low–high of the tariffs.
   */
  home: { typical: { lo: number; hi: number }; bounds: { low: number; high: number }; options: MonthOption[] };
  /** The cheapest battery-swap plan with a monthly fee, by its typical monthly cost. */
  swapPlan: MonthOption;
  /** The cheapest pay-as-you-go swap plan (no monthly fee; setup fee spread over the contract). */
  swapPayg: MonthOption;
  /**
   * Per battery-swap scooter (by model id): the cheapest plan with a monthly fee and the cheapest
   * pay-as-you-go plan THAT SCOOTER CAN USE (the engine's plans per model), or null when its make
   * has no plan of that kind. `swapPlan` and `swapPayg` above are the cheapest of any make; a page
   * that names one scooter (the /electric/ opening) prints that scooter's own plans from here.
   */
  swapByModel: Record<string, { plan: MonthOption | null; payg: MonthOption | null }>;
}

// ---------------------------------------------------------------------------------------------
// helpers

const taiwanDay = (date?: string): string => {
  if (!date) return todayInTaiwan();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`[home-money] date must be YYYY-MM-DD, got "${date}"`);
  return date;
};
/** Reader-facing Chinese writes 台, never 臺 (same rule as readerText in src/i18n/ui.ts). */
const rz = (v: L10n): L10n => ({ 'zh-TW': v['zh-TW'].replaceAll('臺', '台'), en: v.en });

function baseSituation(county: JurisdictionId, scrap: ScrapKey, date: string, km: number) {
  return { jurisdiction: county, scrap: scrap === 'yes' ? defaultScrap(date) : null, household: {}, monthlyKm: km, date };
}

/** Petrol models by price paid in this case, cheapest first (the calculator page's rankGas rule). */
function cheapestGas(base: ReturnType<typeof baseSituation>, data: EconDataset): string {
  const firstEv = rankingPairs(data)[0];
  let best: { id: string; net: number } | null = null;
  for (const m of data.gasModels) {
    if (m.calculator !== true) continue;
    const s = { ...base, gasolineModel: m.id, electricModel: firstEv.model.id, energyPlan: firstEv.plan.id } as Situation;
    const net = purchaseLedger('gasoline', s, data).ledger.net.value;
    if (!best || net < best.net) best = { id: m.id, net };
  }
  if (!best) throw new Error('[home-money] no petrol scooter is available in the calculator');
  return best.id;
}

export function verdictOf(difference: number): BuyVerdict {
  if (difference <= -ABOUT_SAME_NTD) return 'cheaper';
  if (difference <= ABOUT_SAME_NTD) return 'about-same';
  return 'dearer';
}

// ---------------------------------------------------------------------------------------------
// the monthly bars

const ENERGY_ITEMS = new Set(['energy', 'plan-fee', 'setup-fee']);
const sumBounds = (items: { monthly: Bounds }[]): Bounds => items.reduce((a, i) => ({ low: a.low + i.monthly.low, typical: a.typical + i.monthly.typical, high: a.high + i.monthly.high }), { low: 0, typical: 0, high: 0 });

/**
 * What fuel or power costs a month at `km` (default petrol scooter: the cheapest 125 cc by price
 * paid on that date, in the default county). Any positive km works; the screens use HOME_KM.
 */
export function monthCase(km: number, opts: { date?: string; gasolineModel?: string; county?: JurisdictionId } = {}, data: EconDataset = econData): MonthCase {
  const date = taiwanDay(opts.date);
  const county = opts.county ?? DEFAULTS.county;
  const base = baseSituation(county, DEFAULTS.scrap, date, km);
  const gasolineModel = opts.gasolineModel ?? cheapestGas(base, data);
  const options: (MonthOption & { system: string; monthlyFee: number })[] = [];
  let petrol: MonthCase['petrol'] | null = null;
  for (const { model, plan } of rankingPairs(data)) {
    const e = evaluate({ ...base, gasolineModel, electricModel: model.id, energyPlan: plan.id }, data);
    if (!petrol) {
      const fuel = e.gasoline.running.items.filter((i) => i.id === 'energy');
      petrol = { model: gasolineModel, name: rz(e.gasoline.purchase.model.name), monthly: sumBounds(fuel) };
    }
    options.push({
      model: model.id,
      name: rz(model.name),
      plan: plan.id,
      planName: rz(plan.name),
      contract: rz(plan.contract),
      monthly: sumBounds(e.electric.running.items.filter((i) => ENERGY_ITEMS.has(i.id))),
      system: plan.system,
      monthlyFee: plan.monthlyFee,
    });
  }
  const strip = ({ system: _s, monthlyFee: _f, ...o }: (typeof options)[number]): MonthOption => o;
  const cheapest = (xs: typeof options) => {
    if (!xs.length) throw new Error('[home-money] no plan of this kind is available in the calculator');
    return strip(xs.reduce((a, b) => (b.monthly.typical < a.monthly.typical ? b : a)));
  };
  const home = options.filter((o) => o.system === 'home');
  if (!home.length) throw new Error('[home-money] no scooter that charges at home is available in the calculator');
  const swapByModel: MonthCase['swapByModel'] = {};
  for (const id of [...new Set(options.filter((o) => o.system !== 'home').map((o) => o.model))]) {
    const own = options.filter((o) => o.model === id && o.system !== 'home');
    const fee = own.filter((o) => o.monthlyFee > 0);
    const payg = own.filter((o) => o.monthlyFee === 0);
    swapByModel[id] = { plan: fee.length ? cheapest(fee) : null, payg: payg.length ? cheapest(payg) : null };
  }
  const typ = home.map((o) => o.monthly.typical);
  return {
    km,
    date,
    petrol: petrol!,
    home: {
      typical: { lo: Math.min(...typ), hi: Math.max(...typ) },
      bounds: { low: Math.min(...home.map((o) => o.monthly.low)), high: Math.max(...home.map((o) => o.monthly.high)) },
      options: home.map(strip),
    },
    swapPlan: cheapest(options.filter((o) => o.system !== 'home' && o.monthlyFee > 0)),
    swapPayg: cheapest(options.filter((o) => o.system !== 'home' && o.monthlyFee === 0)),
    swapByModel,
  };
}

// ---------------------------------------------------------------------------------------------
// dates on which the sums change

/**
 * Candidate dates after `from` (exclusive) and up to `until` on which a sum may change: every
 * boundary the engine knows (programme, offer and credit dates) and each 1 January (the
 * default old scooter is a year older).
 */
export function candidateDates(from: string, until: string, data: EconDataset = econData): string[] {
  const out = new Set(boundaryDates(data));
  for (let y = Number(from.slice(0, 4)) + 1; y <= Number(until.slice(0, 4)); y++) out.add(`${y}-01-01`);
  return [...out].filter((d) => cmp(d, from) > 0 && cmp(d, until) <= 0).sort(cmp);
}
