// Localized text the engine generates: number and date formatting, condition explanations,
// exclusion reasons and message templates. Traditional Chinese uses full-width punctuation;
// __tests__/text.test.ts checks every generated string against the same rules as check-data.

import { t } from '../../data/econ/l10n.ts';
import type { L10n, Locale } from '../../data/types.ts';
import type { ExclusionReason } from './types.ts';

export { t };
export type { L10n, Locale };

// One formatter for the whole engine: Number.toLocaleString builds a new Intl.NumberFormat on
// every call, which made a single calculator answer spend seconds formatting numbers.
const GROUPED = new Intl.NumberFormat('en-US');
/** 12,345 in both languages (zh-TW also groups with commas). */
export const n = (v: number): string => GROUPED.format(Math.round(v));
/** NT$ amounts. */
export const ntd = (v: number): L10n => t(`${n(v)} 元`, `NT$${n(v)}`);
export const ntdText = (v: number, locale: Locale): string => ntd(v)[locale];

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export function date(d: string): L10n {
  const [y, m, day] = d.split('-').map(Number);
  // The page's own form (site-state formatDate): "2026 年 12 月 31 日" / "December 31, 2026".
  return t(`${y} 年 ${m} 月 ${day} 日`, `${MONTHS_EN[m - 1]} ${day}, ${y}`);
}

/** Join localized fragments: zh with 、, en with commas. */
export function list(items: L10n[]): L10n {
  return t(items.map((i) => i['zh-TW']).join('、'), items.map((i) => i.en).join(', '));
}

/** The same list in running prose: zh with 、, en with "and" (a serial comma from three on). */
export function listAnd(items: L10n[]): L10n {
  const en = items.map((i) => i.en);
  const tail = en.length > 2 ? `${en.slice(0, -1).join(', ')}, and ${en[en.length - 1]}` : en.join(' and ');
  return t(items.map((i) => i['zh-TW']).join('、'), tail);
}

export const join = (...parts: L10n[]): L10n =>
  t(
    parts.map((p) => p['zh-TW']).join(''),
    parts
      .map((p) => p.en)
      .filter(Boolean)
      .join(' '),
  );

const ZH_NUM = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
const EN_NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
/** A horizon in words: 60 → 五年 / five years; 36 → 三年 / three years; 30 → 30個月 / 30 months. */
export function horizonText(months: number): L10n {
  if (months % 12 === 0) {
    const y = months / 12;
    return t(`${y <= 10 ? ZH_NUM[y] : y}年`, y === 1 ? 'one year' : `${y <= 10 ? EN_NUM[y] : y} years`);
  }
  return t(`${months} 個月`, months === 1 ? 'one month' : `${months} months`);
}

/** "N days left" / "today is the last day" for a deadline. */
export function daysLeftText(days: number, on: string): L10n {
  const d = date(on);
  if (days <= 0) return t(`今天（${d['zh-TW']}）是最後一天`, `Today (${d.en}) is the last day`);
  return t(`距離 ${d['zh-TW']}還有 ${days} 天`, `${days} day${days === 1 ? '' : 's'} left until ${d.en}`);
}

// Ordinary words that start the English fragments the engine and the data join after a colon or
// semicolon. Only these are lower-cased: names (Gogoro, New Taipei, MOEA…) keep their capital.
const ORDINARY_START = /^(The|This|These|That|A|An|Requires|Require|Must|Not|No|Only|Contract|Listed|Purchases|Purchase|Programme|Quota|Age|Ages|Either|Amount|Rule|Model|Offer|Order|Invoice|Buy|Low|Middle|Residents|Swap|Swaps|Battery|Household|Paid|Places|Remaining|Electric|Gasoline|Scrap|Scrapping|Living|Working|Having|Being|Registered|Built|From|Does|Could|We|You|Your|It|If|In|On|At|For|Each|Every|Free|Up|Its|One|Two|Both|Any|Some|Most|Lower|Middle-low|Low-income|Applicants?)\b/;

/** Lower-case the first letter of an English fragment that continues a sentence, unless it starts with a name. */
export function lowerFirst(s: string): string {
  return ORDINARY_START.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s;
}

/** "Label: detail" in both languages (English: the detail continues the sentence, so it is not capitalised). */
export const detail = (label: L10n, more: L10n): L10n => t(`${label['zh-TW']}：${more['zh-TW']}`, `${label.en}: ${lowerFirst(more.en)}`);

export const reasonText: Record<ExclusionReason, L10n> = {
  'not-eligible': t('不符合資格', 'Not eligible'),
  'needs-answer': t('沒有算進去', 'Not counted'),
  'mutually-exclusive': t('與金額較高的項目擇一', 'Either/or with a larger item'),
  expired: t('已過購車期限', 'Program has ended'),
  'not-yet-valid': t('尚未開始', 'Not yet open'),
  unconfirmed: t('公告的期限比較長，但它所依據的補助辦法只確定到 2026 年底', 'Listed as running longer, but the rule it rests on is confirmed only to the end of 2026'),
  'quota-exhausted': t('名額或經費已用完', 'Quota or budget used up'),
  unverified: t('沒有查證到', 'Not verified'),
  'not-published': t('官方未公布金額', 'Amount not published'),
  'secondary-only': t('只見於新聞稿或媒體報導', 'Only in a press release or media report'),
  ambiguous: t('規定不明確，未計入', 'Rule unclear, not counted'),
  'requirement-not-met': t('須先申請另一項目', 'Requires another item first'),
  'model-unknown': t('車款資料不足', 'Model details not confirmed'),
};

export const ui = {
  // One word for the price before any subsidy or offer, on both sides (SPEC-MONEY §5.1): 原價 /
  // list price. Where an electric price comes from a maker's calculator or a retail listing, the
  // model's own note says so; 建議售價 stays only in those notes.
  list: t('原價', 'List price'),
  listGas: t('原價', 'List price'),
  net: t('扣完補助的車價', 'Price after subsidies'),
  netElectric: t('電動機車扣完補助的車價', 'Electric scooter: price after subsidies'),
  netGas: t('燃油機車扣完優惠和減稅的車價', 'Gasoline scooter: price after offers and tax cuts'),
  gap: t('和燃油機車的差距', 'Gap to the gasoline scooter'),
  upTo: t('（最高）', ' (up to)'),
  electric: t('電動機車', 'Electric scooter'),
  gasoline: t('燃油機車', 'Gasoline scooter'),
  item: t('項目', 'Item'),
  amount: t('金額', 'Amount'),
  month: t('時間', 'Time'),
  purchase: t('購買時', 'Purchase'),
  year: t('第 {n} 年', 'Year {n}'),
  even: t('第 {n} 個月打平', 'Even at month {n}'),
  never: t('五年內不會打平', 'No break-even within five years'),
  /** The same for any horizon: {h} is horizonText(). */
  neverIn: t('{h}內不會打平', 'No break-even within {h}'),
  /** Costs more to buy, briefly even, costs more again at the horizon. */
  evenThenBehind: t('第 {n} 個月曾一度打平，但{h}後仍貴 {gap}', 'Briefly even at month {n}, but {gap} more after {h}'),
  /** Cheaper to buy, costs more to run, still ahead at the horizon. */
  aheadDearerToRun: t('車價比較便宜；騎起來比較貴，但{h}內總共花的錢仍比燃油機車少', 'Costs less to buy; costs more to run, but still less in total over {h}'),
  /** Costs less to buy and at the horizon, but more for a while in between. */
  aheadWithDip: t('車價比較便宜，{h}後總共花的錢仍比燃油機車少（中間有幾個月比較多）', 'Costs less to buy and still less in total after {h} (more for a few months in between)'),
  ahead: t('車價比較便宜，騎起來也比較省', 'Costs less to buy and to run'),
  catchesUp: t('車價比較便宜，但從第 {n} 個月起，總共花的錢比燃油機車多', 'Costs less to buy, but from month {n} it has cost more in total than the gasoline scooter'),
};
