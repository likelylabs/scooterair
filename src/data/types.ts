// Shared vocabulary for the cited data layer (sources, facts, series, claims policy).
//
// Everything here is plain data + tiny helpers with no Astro/Vite dependencies, so
// scripts/check-data.mjs can import it directly with Node's built-in TypeScript
// type stripping. Keep it that way: only `import type` from outside src/data.

import type { L10n, Locale } from '../i18n/index.ts';

export type { L10n, Locale };

/** Build an L10n value. Traditional Chinese first, English second. */
export const t = (zh: string, en: string): L10n => ({ 'zh-TW': zh, en });

// ---------------------------------------------------------------------------
// Evidence labels
// ---------------------------------------------------------------------------

/**
 * How well the figure was checked against its source during research.
 * Nothing tagged UNVERIFIED in the research files is allowed into the registry.
 *  - verified:  during research the source itself was opened (the document, page, dataset or,
 *               for some papers, the abstract) and the figure was located in it. For evidence
 *               'derived', it means every input in `derivedFrom` is itself verified; a derived
 *               fact with any secondary input is 'secondary'.
 *  - secondary: the figure was seen only in a reputable report of the source (usually a news
 *               report of an official figure), or is our arithmetic on such figures. The caveat
 *               always says what it rests on.
 */
export const confidences = ['verified', 'secondary'] as const;
export type Confidence = (typeof confidences)[number];

/**
 * What kind of evidence it is: shown to readers as a badge.
 *  - measured-tw:   measured in Taiwan (field, lab or epidemiological study using Taiwanese data)
 *  - official-tw:   official Taiwanese statistics, inventories, standards or policy targets
 *  - modelled-tw:   modelled / simulated for Taiwan (dispersion models, emission-factor models, burden estimates)
 *  - international: evidence from outside Taiwan (WHO, IARC, HEI, and single non-Taiwan studies;
 *                   the statement wording says which, so a single study is never presented as consensus)
 *  - derived:       our own arithmetic on cited figures (the fact lists its inputs in `derivedFrom`)
 *  - market-tw:     figures published by Taiwanese manufacturers, dealers, energy operators or
 *                   industry associations (scooter prices, battery plans, pump prices, company
 *                   results, association sales tallies), as opposed to government statistics
 */
export const evidenceTypes = ['measured-tw', 'official-tw', 'modelled-tw', 'international', 'derived', 'market-tw', 'estimate'] as const;
export type Evidence = (typeof evidenceTypes)[number];
// - estimate:      the site's own signed kerbside estimate (research/estimate/, src/data/estimate.ts)
//                  or an answer worked out from it. Always shown with a range and its working.

export const confidenceLabels: Record<Confidence, { label: L10n; description: L10n }> = {
  verified: {
    label: t('已查證', 'Verified'),
    description: t(
      '查證時，我們打開了來源本身，並在裡面找到這個數字。來源可能是文件、網頁或資料；有些論文，我們只讀到摘要。標著「本站計算」的數字，是說計算用到的每個數字，都這樣查證過。',
      'During our research the source itself was opened (the document, page, dataset or, for some papers, the abstract) and the figure was found in it. For a figure marked “Our calculation,” it means every number the calculation uses was checked this way.',
    ),
  },
  secondary: {
    label: t('只在轉述中看到', 'Secondhand'),
    description: t(
      '這個數字只在可靠的轉述中看到，例如媒體報導的官方統計。我們沒有在原始來源中找到它；附註會說明根據。',
      'The figure was seen only in a reputable report of the source, such as a news report of an official statistic. It was not found in the source itself; the note says what it rests on.',
    ),
  },
};

export const evidenceLabels: Record<Evidence, { label: L10n; description: L10n }> = {
  'measured-tw': {
    label: t('台灣實測', 'Measured in Taiwan'),
    description: t('在台灣實際量測或以台灣資料進行的研究。', 'Measured in Taiwan, or a study using Taiwanese data.'),
  },
  'official-tw': {
    label: t('台灣官方資料', 'Official Taiwan data'),
    description: t('台灣政府公布的統計、排放清冊、標準或政策目標。', 'Statistics, inventories, standards or policy targets published by the Taiwanese government.'),
  },
  'modelled-tw': {
    label: t('台灣的電腦模擬研究', 'Computer simulation study, Taiwan'),
    description: t('以電腦模擬或推估方法針對台灣計算，並非直接量測。', 'Calculated for Taiwan with a computer model or estimation method rather than read directly off an instrument.'),
  },
  international: {
    label: t('國際證據', 'International evidence'),
    description: t('來自台灣以外的證據，例如世界衛生組織、國際癌症研究機構或國外研究。', 'Evidence from outside Taiwan, such as the WHO, IARC or studies abroad.'),
  },
  derived: {
    label: t('本站計算', 'Our calculation'),
    description: t('由本站根據引用的數字自行計算，計算所用的數字均附出處。', 'Our own calculation from cited figures; every input is itself cited.'),
  },
  'market-tw': {
    label: t('業者公布資料', 'Industry figures'),
    description: t(
      '台灣的車廠、經銷商、能源業者或產業團體公布的數字。包括售價、優惠、資費、銷售和營運數字，不是政府統計。',
      'Prices, offers, plan terms, sales and company figures published by Taiwanese manufacturers, dealers, energy operators or industry associations; not government statistics.',
    ),
  },
  estimate: {
    label: t('本站推估', 'Our estimate'),
    description: t(
      '我們用有出處的數字算出來的，不是量的，所以一定附範圍和算法。',
      'Worked out by us from sourced figures rather than read off an instrument, so it always comes with a range and an explanation of how we worked it out.',
    ),
  },
};

// ---------------------------------------------------------------------------
// The five reader chips (brief section 4.1)
// ---------------------------------------------------------------------------

/**
 * What a reader sees beside every number: exactly one of five chips. They differ by word and
 * shape (drawn by the KindChip component), not only by colour.
 *  - measured  實測     solid dot       someone took an instrument and read it (Taiwan or abroad)
 *  - estimate  推估     pale dot        worked out by this site; always a range and the working
 *  - official  官方     solid square    a rule, a standard, a government statistic, a WHO guideline value
 *  - survey    調查     clipboard       what people answered in a questionnaire or a census (SPEC-R3A M78)
 *  - study     研究     open book       a published study: cohort, experiment, model
 *  - derived   本站計算 plus sign       our own sums on sourced figures; all money
 */
export const readerKinds = ['measured', 'estimate', 'official', 'survey', 'study', 'derived'] as const;
export type ReaderKind = (typeof readerKinds)[number];

export const readerKindLabels: Record<ReaderKind, { label: L10n; meaning: L10n; shape: 'dot' | 'pale-dot' | 'square' | 'clipboard' | 'book' | 'plus' }> = {
  measured: {
    label: t('實測', 'Measured'),
    meaning: t('有人拿儀器量到的。', 'Someone took an instrument and measured it.'),
    shape: 'dot',
  },
  estimate: {
    label: t('推估', 'Estimate'),
    meaning: t('我們算出來的，一定附範圍和算法。', 'We worked it out; it always comes with a range and an explanation of how we worked it out.'),
    shape: 'pale-dot',
  },
  official: {
    label: t('官方', 'Official'),
    meaning: t('法規、標準，或政府的統計。', 'A rule, a standard or a government statistic.'),
    shape: 'square',
  },
  survey: {
    label: t('調查', 'Survey'),
    meaning: t('問卷或普查：問人得到的回答，不是儀器量的。', 'A questionnaire or a census: what people answered, not what an instrument read.'),
    shape: 'clipboard',
  },
  study: {
    label: t('研究', 'Study'),
    meaning: t('發表過的研究：長期追蹤、實驗，或電腦模擬。', 'Published research: long-term follow-up, experiments or computer simulations.'),
    shape: 'book',
  },
  derived: {
    label: t('本站計算', 'Our calculation'),
    meaning: t('我們拿有出處的數字做的加減乘除。', 'Our own calculation from figures that have a source.'),
    shape: 'plus',
  },
};

/** Where a measured or study figure comes from, written after the chip: 實測・台灣, 研究・國外. */
export const readerPlaceLabels = {
  tw: t('台灣', 'Taiwan'),
  abroad: t('國外', 'outside Taiwan'),
  international: t('國際', 'international'),
  twModel: t('台灣‧電腦模擬', 'Taiwan (computer simulation)'),
} as const;
export type ReaderPlace = keyof typeof readerPlaceLabels;

/** Default chip for each registry evidence type. A fact may override it with `readerKind`. */
export const evidenceReaderKind: Record<Evidence, ReaderKind> = {
  'measured-tw': 'measured',
  'official-tw': 'official',
  'modelled-tw': 'study',
  international: 'study',
  derived: 'derived',
  'market-tw': 'derived',
  estimate: 'estimate',
};

/** Default place qualifier for each evidence type (undefined: the chip stands alone). */
export const evidenceReaderPlace: Partial<Record<Evidence, ReaderPlace>> = {
  'measured-tw': 'tw',
  'modelled-tw': 'twModel',
  international: 'abroad',
};

/**
 * The chip for anything with an `evidence` type. Pass the fact (or any object with `evidence`
 * and an optional `readerKind` override) so WHO guideline values read 官方 and instrument
 * readings abroad read 實測, as the registry marks them.
 *
 *   readerKind(fact('who-no2-co-guideline'))   // 'official'
 *   readerKind('international')                 // 'study'
 */
export function readerKind(x: Evidence | { evidence: Evidence; readerKind?: ReaderKind }): ReaderKind {
  if (typeof x === 'string') return evidenceReaderKind[x];
  return x.readerKind ?? evidenceReaderKind[x.evidence];
}

/** The place qualifier after the chip, or undefined. Facts may override with `readerPlace`. */
export function readerPlace(x: Evidence | { evidence: Evidence; readerKind?: ReaderKind; readerPlace?: ReaderPlace | null }): ReaderPlace | undefined {
  if (typeof x === 'string') return evidenceReaderPlace[x];
  if (x.readerPlace === null) return undefined;
  if (x.readerPlace) return x.readerPlace;
  const kind = readerKind(x);
  if (kind === 'official' || kind === 'survey' || kind === 'derived' || kind === 'estimate') return undefined;
  return evidenceReaderPlace[x.evidence];
}

/** Chip text with its qualifier: '實測・台灣', 'Study · outside Taiwan', '推估'. */
export function readerChipText(
  x: Evidence | { evidence: Evidence; readerKind?: ReaderKind; readerPlace?: ReaderPlace | null },
  locale: Locale,
): string {
  const label = readerKindLabels[readerKind(x)].label[locale];
  const place = readerPlace(x);
  if (!place) return label;
  return locale === 'zh-TW' ? `${label}‧${readerPlaceLabels[place][locale]}` : `${label} · ${readerPlaceLabels[place][locale]}`;
}

// ---------------------------------------------------------------------------
// The chain of evidence
// ---------------------------------------------------------------------------

/**
 * The site's argument is a chain the reader walks through link by link. Every fact, series
 * and evidence gap says which link it belongs to (`null` = context that sits outside the
 * chain, e.g. how people commute). Ask for a link with `evidenceForLink()` in chain.ts.
 *  1 what comes out of the tailpipe      5 what happens to people who breathe traffic exhaust
 *  2 where it comes out                  6 who is closest, and who is most susceptible
 *  3 what people on the street breathe   7 the link you can break (cleaner or electric scooters)
 *  4 what those compounds do
 */
export const chainLinks = [1, 2, 3, 4, 5, 6, 7] as const;
export type ChainLink = (typeof chainLinks)[number];

export const chainLinkLabels: Record<ChainLink, { short: L10n; question: L10n }> = {
  1: { short: t('排氣管排出什麼', 'What comes out of the tailpipe'), question: t('燃油機車的排氣管排出哪些污染物？', 'What does a gasoline scooter’s tailpipe emit?') },
  2: { short: t('在哪裡排出', 'Where it comes out'), question: t('廢氣在什麼高度、什麼位置排出，離行人多近？', 'Where and how high does the exhaust come out, and how close is it to people on foot?') },
  3: { short: t('街上的人吸進什麼', 'What people on the street breathe'), question: t('走在街上、站在路口的人實際吸進了什麼？', 'What do people walking and waiting at the curb actually breathe?') },
  4: { short: t('這些物質有什麼作用', 'What those compounds do'), question: t('廢氣中的物質對人體有什麼危害？聞得到又代表什麼？', 'What can these compounds do to the body, and what does the smell tell you?') },
  5: { short: t('吸入交通廢氣的人怎麼了', 'What happens to people who breathe traffic exhaust'), question: t('研究在吸入交通廢氣的人身上看到了什麼？', 'What have studies seen in people who breathe traffic exhaust?') },
  6: { short: t('誰離得最近', 'Who is closest to the tailpipes'), question: t('誰離排氣管最近？誰最容易受到影響？', 'Who is closest to the tailpipes, and who is most susceptible?') },
  7: { short: t('可以切斷的一環', 'The link you can break'), question: t('換成更乾淨的機車或電動機車，能切斷哪一環？', 'What would cleaner or electric scooters remove from the chain?') },
};

// ---------------------------------------------------------------------------
// Units
// ---------------------------------------------------------------------------

export const units = {
  vehicles: { short: t('輛', 'vehicles'), long: t('輛', 'vehicles') },
  'million-vehicles': { short: t('百萬輛', 'million'), long: t('百萬輛', 'million vehicles') },
  percent: { short: t('%', '%'), long: t('百分比', 'percent') },
  'percentage-points': { short: t('個百分點', 'pts'), long: t('個百分點', 'percentage points') },
  'per-100-people': { short: t('輛／每百人', 'per 100 people'), long: t('每百人擁有的機車數', 'motorcycles per 100 people') },
  'tonnes-per-year': { short: t('公噸／年', 't/yr'), long: t('公噸／年', 'metric tons per year') },
  'ug/m3': { short: t('µg/m³', 'µg/m³'), long: t('微克／立方公尺', 'micrograms per cubic meter') },
  'mg/m3': { short: t('mg/m³', 'mg/m³'), long: t('毫克／立方公尺', 'milligrams per cubic meter') },
  ppm: { short: t('ppm', 'ppm'), long: t('ppm（百萬分之一）', 'parts per million') },
  ppb: { short: t('ppb', 'ppb'), long: t('ppb（十億分之一）', 'parts per billion') },
  'um2/cm3': { short: t('µm²/cm³', 'µm²/cm³'), long: t('平方微米／立方公分（算微粒表面積有多少的單位）', 'square micrometers per cubic centimeter (particle surface area)') },
  'particles/cm3': { short: t('個／cm³', 'particles/cm³'), long: t('微粒數／立方公分', 'particles per cubic centimeter') },
  'g/L-fuel': { short: t('公克／公升燃油', 'g/L fuel'), long: t('每公升燃油排放公克數', 'grams per liter of fuel') },
  'km/L': { short: t('公里／公升', 'km/L'), long: t('公里／公升', 'kilometers per liter') },
  'ug/km': { short: t('µg/km', 'µg/km'), long: t('微克／公里', 'micrograms per kilometer') },
  'per-100k': { short: t('人／每十萬人', 'per 100,000'), long: t('每十萬人口', 'per 100,000 population') },
  deaths: { short: t('人', 'deaths'), long: t('死亡人數', 'deaths') },
  'million-deaths': { short: t('百萬人', 'million deaths'), long: t('百萬死亡人數', 'million deaths') },
  people: { short: t('人', 'people'), long: t('人', 'people') },
  count: { short: t('', ''), long: t('數量', 'count') },
  ratio: { short: t('倍', '×'), long: t('倍', 'times') },
  'odds-ratio': { short: t('OR', 'OR'), long: t('勝算比（比較機會大小，1 代表沒有差別）', 'odds ratio (compares chances; 1 means no difference)') },
  'relative-risk': { short: t('RR', 'RR'), long: t('相對風險（機會是幾倍，1 代表沒有差別）', 'relative risk (how many times as likely; 1 means no difference)') },
  dB: { short: t('dB', 'dB'), long: t('分貝', 'decibels') },
  metres: { short: t('公尺', 'm'), long: t('公尺', 'meters') },
  hours: { short: t('小時', 'h'), long: t('小時', 'hours') },
  years: { short: t('年', 'years'), long: t('年', 'years') },
  year: { short: t('年', ''), long: t('年份', 'year') },
  phase: { short: t('期', ''), long: t('排放標準期別', 'emission-standard phase') },
  ntd: { short: t('元', 'NT$'), long: t('新臺幣元', 'New Taiwan dollars') },
  'usd-million': { short: t('百萬美元', 'US$ million'), long: t('百萬美元', 'millions of US dollars') },
  'km/h': { short: t('公里／小時', 'km/h'), long: t('每小時公里數', 'kilometers per hour') },
  'ntd-per-km': { short: t('元／公里', 'NT$/km'), long: t('每公里新臺幣元', 'New Taiwan dollars per kilometer') },
  'ntd-per-month': { short: t('元／月', 'NT$/month'), long: t('每月新臺幣元', 'New Taiwan dollars per month') },
  'ntd-per-year': { short: t('元／年', 'NT$/year'), long: t('每年新臺幣元', 'New Taiwan dollars per year') },
  'ntd-per-litre': { short: t('元／公升', 'NT$/L'), long: t('每公升新臺幣元', 'New Taiwan dollars per liter') },
  'km-per-month': { short: t('公里／月', 'km/month'), long: t('每月公里數', 'kilometers per month') },
  cc: { short: t('cc', 'cc'), long: t('排氣量（cc）', 'engine displacement (cc)') },
  'g/km': { short: t('公克／公里', 'g/km'), long: t('每公里排放公克數', 'grams per kilometer') },
  'mg/km': { short: t('毫克／公里', 'mg/km'), long: t('每公里排放毫克數', 'milligrams per kilometer') },
  'kg/kg-fuel': { short: t('公斤／公斤燃料', 'kg/kg fuel'), long: t('每公斤燃料排放的公斤數', 'kilograms per kilogram of fuel burned') },
  'g/h': { short: t('公克／小時', 'g/h'), long: t('每小時排放公克數', 'grams per hour') },
  'kg-per-year': { short: t('公斤／年', 'kg/yr'), long: t('公斤／年', 'kilograms per year') },
  'hazard-ratio': { short: t('HR', 'HR'), long: t('風險比（機會是幾倍，1 代表沒有差別）', 'hazard ratio (how many times as likely; 1 means no difference)') },
  'ug/g-creatinine': { short: t('µg/g 肌酸酐', 'µg/g creatinine'), long: t('每公克肌酸酐的微克數（尿液指標）', 'micrograms per gram of creatinine (urine marker)') },
  seconds: { short: t('秒', 's'), long: t('秒', 'seconds') },
  minutes: { short: t('分鐘', 'min'), long: t('分鐘', 'minutes') },
  celsius: { short: t('°C', '°C'), long: t('攝氏度', 'degrees Celsius') },
  'correlation-r': { short: t('r', 'r'), long: t('相關係數（−1 至 1）', 'correlation coefficient (−1 to 1)') },
  'lifetime-excess-risk': { short: t('', ''), long: t('終身超額致癌風險指標（無單位）', 'lifetime excess cancer risk indicator (dimensionless)') },
} as const satisfies Record<string, { short: L10n; long: L10n }>;

export type Unit = keyof typeof units;

export function unitLabel(unit: Unit, locale: Locale, form: 'short' | 'long' = 'short'): string {
  return units[unit][form][locale];
}

/** Locale-aware number formatting (no rounding beyond `maximumFractionDigits`, default: as given). */
export function formatNumber(n: number, locale: Locale, maximumFractionDigits = 4): string {
  return new Intl.NumberFormat(locale === 'en' ? 'en' : 'zh-TW', { maximumFractionDigits }).format(n);
}

// ---------------------------------------------------------------------------
// Raw values
// ---------------------------------------------------------------------------

/**
 * One raw number, exactly as the research file gives it.
 * `approx` = the source says "about"; `bound` = the source gives only a bound
 * ("more than 190,000" -> bound 'gt'); `derived` = our arithmetic.
 */
export interface Datum {
  value: number;
  unit: Unit;
  low?: number;
  high?: number;
  sd?: number;
  approx?: boolean;
  bound?: 'lt' | 'lte' | 'gt' | 'gte';
  derived?: boolean;
  /** Internal note for editors (English). Not shown to readers. */
  note?: string;
}

/** Shorthand for a Datum. */
export const v = (value: number, unit: Unit, extra: Omit<Datum, 'value' | 'unit'> = {}): Datum => ({
  value,
  unit,
  ...extra,
});

/** Where a claim came from in our research notes, e.g. '01 §4' (research/01-prevalence-emissions.md, section 4). */
export type ResearchRef = string;
