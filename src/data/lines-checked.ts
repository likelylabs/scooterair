// Phone lines and dates of the Update 5 source research (SPEC-FACTS) that reader text prints but
// that are not a number of a fact: a city line, the end of a council term. Each is copied
// character for character from the checked files (src/data/checked/<topic>.*.json), cites the
// source it was read on and the checked research ('checked/<topic>#<id>'); check-data fails unless
// every reference has the verdict confirmed or confirmed-with-correction, every source exists and
// every phone is in a form the site prints. County subsidy lines are in econ/jurisdictions.ts
// (`contact`); this file holds only the lines outside the money data.

import type { SourceId } from './sources.ts';
import { t, type L10n } from './types.ts';

export interface CheckedLine {
  /** As the agency prints it: a short city line ('1999') or an area code, one hyphen, the number. */
  phone: string;
  /** Who answers it, in each language. */
  label: L10n;
  sources: SourceId[];
  research: string[];
}

export interface CheckedDate {
  date: string;
  what: L10n;
  sources: SourceId[];
  research: string[];
}

export const checkedLines = {
  /** The city line 1999 in the five cities whose own pages were confirmed (Taoyuan was not: left out). */
  city1999: {
    phone: '1999',
    label: t('市民專線 1999', 'the 1999 city line'),
    sources: ['taipei-1999-scope', 'ntpc-1999-scope', 'taichung-1999-intro', 'tainan-1999-scope', 'kaohsiung-1999-qa'],
    research: ['checked/idling-school#idling-school-13', 'checked/idling-school#idling-school-14', 'checked/idling-school#idling-school-16', 'checked/idling-school#idling-school-17', 'checked/idling-school#idling-school-18'],
  },
  /**
   * Penghu's bureau, as MOENV's smoky vehicle reporting site lists it for reports in Penghu (Penghu has
   * no published reporting rules). A reporting line only: it is not a subsidy contact.
   */
  penghuSmoky: {
    phone: '06-9221778',
    label: t('澎湖縣環保局（檢舉排煙車輛）', 'Penghu County EPB (reports of smoky vehicles)'),
    sources: ['moenv-polcar-notice'],
    research: ['checked/report-smoky#report-smoky-5'],
  },
} satisfies Record<string, CheckedLine>;

export const checkedDates = {
  /** The current council term ends; the councilor lists change after the 2026 local elections. */
  councilTermEnd: {
    date: '2026-12-25',
    what: t('這一屆議員任期結束', 'the current council term ends'),
    sources: ['kaohsiung-council-contacts'],
    research: ['checked/idling-school#idling-school-20'],
  },
  /** Car licenses first obtained on or after this day do not cover light scooters (Road Traffic Safety Rules art. 61). */
  carLicenceNoLightFrom: {
    date: '2023-06-30',
    what: t('從這天起新考到的汽車駕照，不能騎輕型機車', 'car licenses first obtained from this day do not cover light scooters'),
    sources: ['moj-road-traffic-safety-rules'],
    research: ['checked/license-plates#license-plates-7'],
  },
} satisfies Record<string, CheckedDate>;
