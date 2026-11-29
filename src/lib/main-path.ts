// The main path's word rule (site owner, 2026-11-28; claims-policy `main-path-no-co`).
//
// On the main path (the fifteen home screens, the film, the share cards, the print brief and
// poster, the visible screens of the question pages, and their labels) the reader meets none of
// 一氧化碳 / carbon monoxide / CO, 指引值 / guideline, or ppm. Carbon monoxide stays, plainly
// labelled, on the back pages (/estimate/, /evidence/, /sources/, /about/).
//
// Used by scripts/check-copy.mjs (copy strings by id), scripts/check-site.mjs (built pages) and
// src/lib/__tests__/main-path.test.ts. Plain TypeScript, loadable by Node.

/** Copy string ids (check-copy's <module>.<path>) that are read on the main path. */
export const MAIN_PATH_PREFIXES = [
  'home.',
  'questions.',
  'share.',
  'act.brief.',
  'act.poster.',
  'art.art.fume.',
  'art.art.tailpipe.',
  'art.art.body.',
  'art.art.mask.',
  'art.art.smell.',
  'art.art.kerb.',
  'art.art.plan3.',
  'art.art.road.',
  'art.art.heights.',
  'art.art.ten.',
  'art.art.swap.',
  'art.art.hero.',
  'ui.nav',
  'film.',
] as const;

/**
 * Strings on the main path that may name the gas: none (D7, Update 5). The inspection sheet says
 * which readings it uses on the method page instead.
 */
export const MAIN_PATH_ALLOWED: readonly string[] = [];

/**
 * The words the main path does not use. CO is matched as a capitalised word only. ppm is also
 * caught spelled out (百萬分之幾 / "parts per million"); the lookaheads keep the microgram gloss
 * (「微克：一百萬分之一公克」 / "a millionth of a gram") clear.
 */
export const MAIN_PATH_WORDS: RegExp[] = [
  /一氧化碳/,
  /carbon monoxide/i,
  /\bCO\b/,
  /指引值/,
  /guideline/i,
  /ppm/i,
  // the number is read whole (no digit may follow it), so 百萬分之0.5公克 stays a gram gloss;
  // full-width digits, 百萬分率, the singular and the hyphenated form are caught too
  /百萬分之幾|百萬分率|百萬分之\s*[\d０-９.．一二三四五六七八九十]+(?![\d０-９.．一二三四五六七八九十]|\s*公克)/,
  /parts?[ -](per|in a)[ -]million(?! of a gram)/i,
];

export const onMainPath = (id: string): boolean => MAIN_PATH_PREFIXES.some((p) => id.startsWith(p));

/**
 * The home page names no scooter company (SPEC-HERO §1.3; claims-policy policy-record-no-company):
 * its opener pokes fun at a blind spot we all put up with, and the dated record in its sheet
 * names no company, party or person. Home only: /electric/ names makers and models by necessity,
 * and so do the two money screens of the home page, whose bar and row names come from the
 * /electric/ copy and the price data (M39), never from these ids.
 */
export const HOME_NO_COMPANY_PREFIXES = [
  'home.',
  'art.art.hero.',
  // the places that echo the opener: the home card (headline, turn line, alt) and its link preview, and the film's cold open
  'share.title.home',
  'share.line.home',
  'share.picture.billboard',
  'share.og.home.',
  'film.cues.smell.',
  'film.beats.smell',
  'film.transcript.drawn.cold',
] as const;
export const SCOOTER_COMPANIES: RegExp[] = [
  // makers and battery networks sold in Taiwan, in Chinese and in Latin letters (whole words only, any case)
  /三陽|光陽|山葉|睿能|宏佳騰|摩特動力|台鈴|比雅久|哈特佛|中華汽車|偉士牌|台灣本田/,
  /\b(SYM|KYMCO|Yamaha|Gogoro|GoShare|Ionex|eMOVING|Aeon|PGO|Suzuki|Honda|Vespa|Piaggio)\b/i,
];
export const onHomeNoCompany = (id: string): boolean => HOME_NO_COMPANY_PREFIXES.some((p) => id.startsWith(p));
/** The first scooter company named in a text, or null. */
export function homeCompanyWord(text: string): string | null {
  for (const re of SCOOTER_COMPANIES) {
    const m = re.exec(text);
    if (m) return m[0];
  }
  return null;
}

/** The first main-path word in a text, or null. */
export function mainPathWord(text: string): string | null {
  for (const re of MAIN_PATH_WORDS) {
    const m = re.exec(text);
    if (m) return m[0];
  }
  return null;
}
