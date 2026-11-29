// Freshness of the dealer offers on file (SPEC-MONEY §10.4, §17.2). Pure TypeScript with no
// imports beyond types, so the money answer (src/lib/money-answer.ts), the date list and
// scripts/check-data.mjs (the RECHECK report and the release gate) share one rule.

import type { EconDataset, EvModel, GasModel } from '../data/econ/types.ts';

const max = (ds: string[]) => ds.reduce((a, b) => (a >= b ? a : b));

/**
 * True when every dealer offer on file for this model has ended, `d` is after the last of them,
 * and nobody has re-checked the model's offers since (`offersCheckedThrough`, else the dataset's
 * `checkedOn`). A model that never had an offer has nothing to re-check: false. Dates are
 * 'YYYY-MM-DD', so string order is date order.
 */
export function promoUnchecked(model: Pick<GasModel | EvModel, 'promos' | 'offersCheckedThrough'>, d: string, data: Pick<EconDataset, 'meta'>): boolean {
  const ends = model.promos.map((o) => o.validTo);
  if (!ends.length) return false;
  const checked = model.offersCheckedThrough ?? data.meta.checkedOn;
  const live = model.promos.some((o) => o.validFrom <= d && d <= o.validTo);
  return !live && d > max(ends) && d > checked;
}

/**
 * Money facts of the Update 5 source research that change on their own (SPEC-FACTS §1 rule 4): each
 * is printed with the date it was read, and is re-checked before it goes stale. `readOn` is the day
 * the figure is for (the rate's own date; otherwise the day the page was read); check-data holds it
 * to the fact's sources. After `staleDays`, the RECHECK report lists it and `--release` fails.
 * `until`: a date after which the fact as worded no longer describes the present (the MOENV period
 * ends 2026-12-31; the draft that would extend it must then be in force or gone).
 */
export interface WatchedMoneyFact {
  id: string;
  readOn: string;
  staleDays: number;
  until?: string;
  what: string;
}

export const WATCHED_MONEY_FACTS: WatchedMoneyFact[] = [
  { id: 'econ-usd-rate-2026-11-27', readOn: '2026-11-27', staleDays: 21, what: 'the Central Bank NT$/US$ closing rate (the English “for scale” line)' },
  { id: 'econ-moenv-air-subsidy-period', readOn: '2026-11-28', staleDays: 21, until: '2026-12-31', what: 'the MOENV air-subsidy period and the 2026-11-11 draft that would extend it (MOENV News/14474), not yet in force when read' },
  { id: 'econ-delivery-survey-2024', readOn: '2026-11-28', staleDays: 365, what: 'the MOTC 2024 scooter-use survey figures for delivery work' },
];

/** True when a watched fact needs a re-check on day `d` ('YYYY-MM-DD'). */
export function watchedStale(w: Pick<WatchedMoneyFact, 'readOn' | 'staleDays' | 'until'>, d: string): boolean {
  const days = (Date.parse(`${d}T00:00:00Z`) - Date.parse(`${w.readOn}T00:00:00Z`)) / 86_400_000;
  return days > w.staleDays || (w.until !== undefined && d > w.until);
}
