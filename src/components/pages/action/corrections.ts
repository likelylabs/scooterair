// The corrections log on /about/#corrections: the corrections this project made to widely
// repeated claims before publishing, and every later correction to its own wording.
//
// Each entry names the claims-policy rule that refuses the claim; what we say instead and why
// come from that rule in src/data/claims-policy.ts, and the citations from the rule's facts, so a
// corrected rule corrects the log. `own` entries correct the site's own earlier wording and carry
// their text in src/i18n/pages/about.ts. The struck claim's wording is in about.ts `claims`.
//
// Add a new entry at the TOP when a correction is made after publication, with the date it was
// made (YYYY-MM-DD).

import type { ClaimRuleId, FactId } from '@/data';

/** The date the evidence behind these corrections was checked (the research files' date). */
export const SEED_DATE = '2026-11-25';

export type CorrectionKey = 'u5-order' | 'co-main-path' | 'smell-not-petrol' | 'sim-guideline' | 'crossings-measured' | 'iot-94' | 'pm25-source' | 'ev-cheaper' | 'densest' | 'netzero-2035' | 'child-44' | 'ev-zero' | 'idling-legal' | 'ufp-smell' | 'no-2027';

export type Correction =
  | { key: CorrectionKey; date: string; rule: ClaimRuleId; facts?: FactId[] }
  | {
      key: CorrectionKey;
      date: string;
      own: true;
      facts: FactId[];
      /** The entry is about the site's own structure (an order, a layout), not a claim: its struck line is
       *  introduced by 以前的做法 / "What we used to do" (merge ruling M21). */
      structure?: true;
      /** The fold links to the hazard card on /evidence/ (link 4) instead of printing it: the smell card and
       *  the cancer card never share one fold (SPEC-GLOSSARY §6.1, D6; merge ruling M19). */
      hazardLink?: true;
    };

/**
 * The release date of Update 5: the day of its final build in Asia/Taipei (`TZ=Asia/Taipei date +%F`),
 * set here and nowhere else (merge rulings M22, M100). The dated /about/ entry `u5-order` prints it.
 */
export const RELEASE_DATE = '2026-11-29';

export const corrections: Correction[] = [
  // Update 5 (SPEC-PAGES §AB.4), dated with the release (RELEASE_DATE above).
  // §AB.4's list without 'iarc-group1-three': the hazard sentence is never in one visual unit with the
  // smell (SPEC-GLOSSARY §6.1, D6), and this fold already holds the just-smellable benzene card.
  { key: 'u5-order', date: RELEASE_DATE, own: true, facts: ['smell-benzene-just-smellable', 'lung2025-peaks-hrv', 'mccreanor2007-london-walk', 'sim-benzene-stayers-1h', 'liou-wu-2021-electric-scooter-benefit'], structure: true },
  { key: 'co-main-path', date: '2026-11-28', own: true, facts: ['sim-co-one-red-15min', 'sim-co-pushchair-exception', 'sim-benzene-stayers-1h', 'smell-comes-with-benzene'] },
  // Without 'iarc-group1-three' (merge ruling M19): the fold holds the smell cards, so it links to the hazard
  // card on /evidence/ link 4 instead.
  { key: 'smell-not-petrol', date: '2026-11-27', own: true, facts: ['smell-comes-with-benzene', 'smell-not-unburnt-petrol'], hazardLink: true },
  { key: 'sim-guideline', date: '2026-11-27', own: true, facts: ['sim-co-one-red-15min', 'sim-co-pushchair-exception', 'sim-co-bursts-1s', 'sim-pushchair-height', 'sim-benzene-stayers-1h'] },
  { key: 'crossings-measured', date: '2026-11-26', own: true, facts: ['iot-waiting-area-co-2024', 'iot-waiting-area-pm25-2024'] },
  { key: 'iot-94', date: SEED_DATE, rule: 'iot-94-percent-needs-context' },
  { key: 'pm25-source', date: SEED_DATE, rule: 'no-scooters-main-source' },
  { key: 'ev-cheaper', date: SEED_DATE, rule: 'econ-electric-not-always-cheaper-to-run' },
  { key: 'densest', date: SEED_DATE, rule: 'not-worlds-highest' },
  { key: 'netzero-2035', date: SEED_DATE, rule: 'netzero-2035-is-70' },
  { key: 'child-44', date: SEED_DATE, rule: 'no-taiwan-child-height-data' },
  { key: 'ev-zero', date: SEED_DATE, rule: 'ev-emissions-not-zero' },
  { key: 'idling-legal', date: SEED_DATE, rule: 'r1-idling-legality' },
  { key: 'ufp-smell', date: SEED_DATE, own: true, facts: ['co-odourless', 'odour-thresholds'] },
  { key: 'no-2027', date: SEED_DATE, own: true, facts: ['econ-no-2027-programme'] },
];
