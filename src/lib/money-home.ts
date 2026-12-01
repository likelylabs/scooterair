// The table behind home's two money screens (SPEC-MONEY §4.3, §7, §8): the price after subsidies
// (key s13) and each month (key s14), for every county, scrapping answer and distance, in each
// period of answerTimeline(): the same periods and the same cells as the /electric/ opening
// (opening-answers.ts openingMoney), so the two pages switch on the same day and print the same
// figures. Built at build time and printed into the home page as JSON; the views are
// src/components/pages/home/money-view.ts.
//
// What it adds to the answer table, and why:
//   - the ledger rows of each cell (moneyCore's full form; the answer table leaves them out) for
//     the price sheet's working;
//   - what fuel, electricity and the cheapest swap plans cost a month at each distance
//     (home-money monthCase), for the monthly screen's bars and headline;
//   - each county's status line and way to ask (§12.1) on each period's first day.
// Strings are stored once (`words`), and so are repeated date lists and ledgers (`pool`).
// Nothing here types a figure or a sentence.

import { econData } from '../data/econ/index.ts';
import type { EconDataset, JurisdictionId } from '../data/econ/types.ts';
import money from '../i18n/pages/money.ts';
import electric from '../i18n/pages/electric.ts';
import { localize, type Locale } from '../i18n/pages/_copy.ts';
import { readerText } from '../i18n/ui.ts';
import { DEFAULTS, HOME_KM, monthCase, type ScrapKey } from './home-money.ts';
import { answerTimeline, bandOf, moneyCore, type MoneyAnswer, type MoneyBrief } from './money-answer.ts';
import { moneyState } from './site-state.ts';
import { snapshot } from './site-state.data.ts';
import { shortModel, statusHtml, type ContactView } from '../components/pages/electric/opening-view.ts';
import { contactViews } from '../components/pages/electric/contacts.ts';
import type { HomeBrief, HomeCell, HomeMoneyData, HomeMonth, HomeTable } from '../components/pages/home/money-view.ts';

const memos = new WeakMap<EconDataset, Map<string, HomeMoneyData>>();

/**
 * Home's money table in one language, from `from` (default today in Taiwan): one table per period of
 * answerTimeline(). `data` defaults to the site's dataset; tests pass another (a fixture of the
 * dataset as it stood before a dealer-offer re-check, to show the "offers not checked" wording).
 */
export function homeMoneyData(locale: Locale, from?: string, data: EconDataset = econData): HomeMoneyData {
  if (!memos.has(data)) memos.set(data, new Map());
  const memo = memos.get(data)!;
  const key = `${locale}|${from ?? ''}`;
  const hit = memo.get(key);
  if (hit) return hit;
  const words: string[] = [];
  const wordIds = new Map<string, number>();
  const w = (s: string) => {
    const t = readerText(s);
    let i = wordIds.get(t);
    if (i === undefined) {
      i = words.push(t) - 1;
      wordIds.set(t, i);
    }
    return i;
  };
  const pool: unknown[] = [];
  const poolIds = new Map<string, number>();
  const put = (v: unknown) => {
    const k = JSON.stringify(v);
    let i = poolIds.get(k);
    if (i === undefined) {
      i = pool.push(v) - 1;
      poolIds.set(k, i);
    }
    return i;
  };
  const cells: HomeCell[] = [];
  const cellIds = new Map<string, number>();
  const cell = (x: HomeCell) => {
    const k = JSON.stringify(x);
    let i = cellIds.get(k);
    if (i === undefined) {
      i = cells.push(x) - 1;
      cellIds.set(k, i);
    }
    return i;
  };

  const brief = (b: MoneyBrief): HomeBrief => ({ s: w(b.short), p: b.plate as HomeBrief['p'], sure: b.plateSure, ...(b.topSpeedKmh !== undefined ? { kmh: b.topSpeedKmh } : {}), car: b.car, five: b.five, kind: b.kind, ...(b.crossMonth !== undefined ? { cross: b.crossMonth } : {}), dv: b.dayVerdict, fv: b.fiveVerdict });
  const toCell = (a: Omit<MoneyAnswer, 'eLines' | 'gLines'>, date: string): HomeCell => {
    // the ledger rows: the full answer for the same case (the engine run is memoised)
    const full = moneyCore({ county: a.county, scrap: a.scrap, km: a.km, charge: 'no', date }, locale, data);
    const rows = (r: [string, number, 0 | 1][] | undefined) => (r ?? []).map(([label, amount, max]) => [w(label), amount, max] as [number, number, 0 | 1]);
    return {
      car: a.car,
      five: a.five,
      month: a.month,
      kind: a.kind,
      ...(a.crossMonth !== undefined ? { cross: a.crossMonth } : {}),
      pk: a.planKind,
      p: a.plate as HomeCell['p'],
      dv: a.dayVerdict,
      fv: a.fiveVerdict,
      sw: !!a.swapOnly,
      ev: [w(a.ev.short), w(a.ev.name), a.ev.list, a.ev.net],
      gas: [w(a.gas.short), w(a.gas.name), a.gas.list, a.gas.net],
      shop: [a.shop.ev, a.shop.gas],
      later: [a.later.ev, a.later.gas],
      white: a.white ? { car: a.white.car, dv: a.white.dayVerdict } : null,
      pu: a.promoUnchecked.gas ? a.promoUnchecked.month : 0,
      moea: a.moeaNote ? { m: w(a.moeaNote.model), b: a.moeaNote.basis, ...(a.moeaNote.listDate ? { d: a.moeaNote.listDate } : {}) } : null,
      dates: put(a.dates),
      fp: a.fivePick ? brief(a.fivePick) : null,
      o: brief(a.otherCharge),
      lines: put([rows(full.eLines), rows(full.gLines)]),
    };
  };

  // names for the monthly bars: maker first, the plan without its maker
  const evName = (id: string) => {
    const m = data.evModels.find((x) => x.id === id);
    return m ? readerText(shortModel(m.brand[locale], m.name[locale])) : id;
  };
  // one rule per language for the monthly bars' names (charts/strings.ts month.gasOf, month.swapOf):
  // Chinese names every scooter with its maker, as the price bars do (SPEC-MONEY §4.4:
  // 「加油（山葉 Jog 125）」); English names the model without its maker ("Jog 125", "CoolOne"), because
  // with the maker the English rows no longer fit beside their figures at 360 px and the screen grows
  // (site check 9)
  const bare = (brand: string, name: string) => {
    const full = readerText(shortModel(brand, name));
    const maker = readerText(shortModel(brand, '')).trim();
    return maker && full.startsWith(maker) && full.length > maker.length ? full.slice(maker.length).trim() : full;
  };
  const gasName = (id: string) => {
    const m = data.gasModels.find((x) => x.id === id);
    if (!m) return id;
    return locale === 'en' ? bare(m.brand[locale], m.name[locale]) : readerText(shortModel(m.brand[locale], m.name[locale]));
  };
  // the sheet names maker and model in full in both languages (MERGE-RULINGS M39)
  const gasFull = (id: string) => {
    const m = data.gasModels.find((x) => x.id === id);
    return m ? readerText(shortModel(m.brand[locale], m.name[locale])) : id;
  };
  const evBare = (id: string) => {
    const m = data.evModels.find((x) => x.id === id);
    return m ? bare(m.brand[locale], m.name[locale]) : id;
  };
  const planName = (model: string, plan: string) => {
    const maker = model.split(' ')[0];
    return plan.startsWith(`${maker} `) ? plan.slice(maker.length + 1) : plan;
  };
  const monthOf = (km: number, date: string): HomeMonth => {
    const m = monthCase(km, { date }, data);
    const swap = (o: typeof m.swapPlan): [number, number, number, number] => {
      const model = evName(o.model);
      const plan = readerText(o.planName[locale]);
      return [o.monthly.typical, w(model), w(planName(model, plan)), w(evBare(o.model))];
    };
    return {
      gas: [m.petrol.monthly.typical, w(gasName(m.petrol.model)), w(gasFull(m.petrol.model))],
      home: [m.home.typical.lo, m.home.typical.hi],
      plan: swap(m.swapPlan),
      payg: swap(m.swapPayg),
    };
  };

  // each county's status line and way to ask (§12.1), as /electric/ prints it
  const L = localize(electric, locale);
  const St = L.status as unknown as Record<string, string>;
  const banner = Object.fromEntries(Object.entries(money.banner).map(([k, v]) => [k, (v as Record<Locale, string>)[locale]]));
  const ids = Object.keys(data.jurisdictions) as JurisdictionId[];
  const contactsOf = (id: JurisdictionId): ContactView[] => contactViews(locale, id); // merge ruling M66
  const linkOf = (id: JurisdictionId) => {
    const l = data.jurisdictions[id].officialLinks[0];
    return l ? { label: readerText(l.label[locale]), url: l.url } : null;
  };
  const nameOf = (id: JurisdictionId) => readerText(data.jurisdictions[id].name[locale]);

  const tl = answerTimeline(locale, from ? { from } : {}, data);
  const tables: HomeTable[] = [];
  const seen = new Map<string, number>();
  const periods: HomeMoneyData['periods'] = [];
  for (const p of tl) {
    const t: HomeTable = { cells: {}, month: {}, worst: { county: p.table.worst.county, scrap: p.table.worst.scrap, car: p.table.worst.car, dv: bandOf(p.table.worst.car) }, status: {} };
    for (const county of ids) {
      t.cells[county] = { yes: {}, no: {} };
      for (const scrap of ['yes', 'no'] as ScrapKey[]) for (const km of HOME_KM) t.cells[county][scrap][km] = cell(toCell(p.table.cells[county][scrap][km].no, p.from));
      t.status[county] = w(statusHtml(locale, banner, St, moneyState(p.from, county, snapshot), contactsOf(county), linkOf(county), nameOf(county)));
    }
    for (const km of HOME_KM) t.month[km] = monthOf(km, p.from);
    const k = JSON.stringify(t);
    if (!seen.has(k)) {
      seen.set(k, tables.length);
      tables.push(t);
    }
    periods.push({ from: p.from, t: seen.get(k)! });
  }
  const foreignDate = data.programmes.flatMap((p) => p.conditions.flatMap((c) => (c.kind === 'applicant-deadline' ? [c.date] : []))).sort()[0] ?? null;
  const out: HomeMoneyData = {
    locale,
    built: tl[0].from,
    defaults: { county: DEFAULTS.county, scrap: DEFAULTS.scrap, km: DEFAULTS.km },
    km: [...HOME_KM],
    counties: ids.map((id) => ({ id, name: nameOf(id) })),
    horizon: data.meta.horizonMonths,
    foreignDate,
    periods,
    tables,
    cells,
    pool,
    words,
  };
  memo.set(key, out);
  return out;
}
