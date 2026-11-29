// The English pages' "for scale" line (SPEC-FACTS §2, the Central Bank rate; SPEC-HOME N2,
// SPEC-MONEY N11): NT$1,000 in US dollars at the Central Bank's closing rate, rounded to the
// nearest dollar, with the rate's own day. Only for a sense of scale: never used to turn a
// subsidy or a price into a dollar promise. The rate is a watched money fact (money-fresh.ts):
// check-data's RECHECK report lists it once it is three weeks old, and --release then fails.

import { facts } from '../data/facts.ts';
import { getSource } from '../data/sources.ts';
import { WATCHED_MONEY_FACTS } from './money-fresh.ts';

/** The amount the line converts (the spec's own wording: "NT$1,000 is about US$…"). */
export const SCALE_NTD = 1000;
const FACT = 'econ-usd-rate-2026-11-27';
const SOURCE = 'cbc-ntd-usd-closing-rate';

export interface ForScale {
  ntd: number;
  usd: number;
  /** The rate's own day (YYYY-MM-DD), as the Central Bank's table gives it. */
  day: string;
}

export function forScale(): ForScale {
  const rate = (facts[FACT].data as Record<string, { value: number }>).ntdPerUsd.value;
  const day = getSource(SOURCE).date;
  const watched = WATCHED_MONEY_FACTS.find((w) => w.id === FACT);
  if (!day || !watched || watched.readOn !== day) throw new Error(`[for-scale] the rate's day (${day}) must be the watched fact's readOn (${watched?.readOn})`);
  return { ntd: SCALE_NTD, usd: Math.round(SCALE_NTD / rate), day };
}
