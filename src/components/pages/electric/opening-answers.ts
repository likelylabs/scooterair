// The /electric/ opening's money answers (SPEC-MONEY §4.3): the answer table of every county,
// scrapping answer, distance and charging answer in the periods of answerTimeline() (the same
// periods as home's two money screens), and the default county's sixteen cases in full. Every
// figure is moneyAnswer()'s; other counties are worked out in the browser by the same function
// (opening.client.ts, engine.ts).

import { econData } from '../../../data/econ/index.ts';
import { DEFAULTS, HOME_KM } from '../../../lib/home-money.ts';
import { todayInTaipei } from '../../../lib/site-state.ts';
import type { Locale } from '../../../i18n/pages/_copy.ts';
import { answerTimeline, moneyAnswer, type AnswerTable, type MoneyAnswer } from '../../../lib/money-answer.ts';

export type CaseKey = `${'yes' | 'no'}-${number}-${'yes' | 'no'}`;
export const caseKey = (scrap: 'yes' | 'no', km: number, charge: 'yes' | 'no'): CaseKey => `${scrap}-${km}-${charge}`;

// ---------------------------------------------------------------------------------------------
// SPEC-MONEY §4.3: the opening's answers from the one money answer, for every county, scrapping
// answer, distance and charging answer, in the periods that start within MONEY_LOOK_AHEAD_DAYS of
// the build day (the same periods as home's price and monthly screens: one answerTimeline()).

export interface OpeningMoney {
  /** the build day (Taiwan) */
  built: string;
  /** each period's first day and the index of its table */
  periods: { from: string; t: number }[];
  tables: AnswerTable['cells'][];
  worst: AnswerTable['worst'][];
}

const moneyMemo = new Map<string, OpeningMoney>();

export function openingMoney(locale: Locale, from?: string): OpeningMoney {
  const built = from ?? todayInTaipei();
  const key = `${locale}|${built}`;
  const hit = moneyMemo.get(key);
  if (hit) return hit;
  const tl = answerTimeline(locale, { from: built });
  const out: OpeningMoney = { built, periods: tl.map((p, t) => ({ from: p.from, t })), tables: tl.map((p) => p.table.cells), worst: tl.map((p) => p.table.worst) };
  moneyMemo.set(key, out);
  return out;
}

// ---------------------------------------------------------------------------------------------
// The default county's sixteen cases (scrapping × distance × charging), in full (with the
// working's ledger rows), for each period of the one answer table: what the opening prints
// without JavaScript and draws at once with it. Every other county is worked out in the browser
// by the same moneyAnswer() (engine.ts). The periods are openingMoney()'s, so home and the
// opening switch on the same days.

export interface OpeningCases {
  county: string;
  built: string;
  periods: { from: string; t: number }[];
  tables: Record<CaseKey, MoneyAnswer>[];
}

const casesMemo = new Map<string, OpeningCases>();

export function openingCases(locale: Locale, from?: string): OpeningCases {
  const built = from ?? todayInTaipei();
  const key = `${locale}|${built}`;
  const hit = casesMemo.get(key);
  if (hit) return hit;
  const county = DEFAULTS.county;
  const periods = openingMoney(locale, built).periods;
  const tables = periods.map((p) => {
    const t = {} as Record<CaseKey, MoneyAnswer>;
    for (const scrap of ['yes', 'no'] as const)
      for (const km of HOME_KM) for (const charge of ['no', 'yes'] as const) t[caseKey(scrap, km, charge)] = moneyAnswer({ county, scrap, km, charge, date: p.from }, locale, econData);
    return t;
  });
  const out = { county, built, periods, tables };
  casesMemo.set(key, out);
  return out;
}
