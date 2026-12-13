/**
 * film-data.ts — where the film's words meet its numbers. Build time only.
 *
 * It joins the captions (src/i18n/pages/film.ts) with the slots they name:
 *   - the estimate slots, with the science team's rounding (src/data/estimate.ts);
 *   - the one money answer (src/lib/money-answer.ts: moneyAnswer, answerTimeline) for the home page's
 *     default case, as it is when you can only swap batteries and when you can charge at home, and
 *     the monthly running costs at its distance (home-money.ts monthCase, the figures home's monthly
 *     screen prints). Nothing from home's own money screens;
 *   - shared words (src/i18n/ui.ts): chip names, the K sentence of the health beat;
 *   - home's signed words, by key (src/i18n/pages/home.ts): the older-engines mix line under the
 *     benzene cue (home.s6.hazardFoot).
 * and runs the timeline's guard over the result, so a caption that outgrows its time on
 * screen, or a slot that is missing, stops the build.
 *
 * NO NUMBER IS TYPED HERE OR IN film.ts. If a slot cannot be read this module throws.
 *
 * Money changes on fixed dates (a promotion ends, a programme year ends). `filmData(locale)`
 * is the film for one date; `filmPeriods(locale)` is the money part for every coming date on
 * which a figure changes, so a cached page can pick today's; `filmData(locale, { asChecked })`
 * is the film as of the day the prices were last checked, which is what the MP4 shows.
 *
 * Loadable by plain Node (scripts/film-export.mjs): relative imports with the .ts extension.
 */
import film from '../../../i18n/pages/film.ts';
import home from '../../../i18n/pages/home.ts';
import electric from '../../../i18n/pages/electric.ts';
import money from '../../../i18n/pages/money.ts';
import { chips, kSentences, money as ntd, readerDate, readerText } from '../../../i18n/ui.ts';
import { est, time } from '../../../data/estimate.ts';
import { econData } from '../../../data/econ/index.ts';
// the money beat reads the one money answer (SPEC-MONEY §4) and nothing of home's money screens: the
// default case and the distances (DEFAULTS, HOME_KM) and the monthly running costs home's monthly screen
// prints (monthCase) are the shared table's inputs, which money-answer.ts itself builds on
import { answerTimeline, moneyAnswer, type MoneyAnswer, type MoneyBrief } from '../../../lib/money-answer.ts';
import { DEFAULTS, HOME_KM, monthCase } from '../../../lib/home-money.ts';
import { formatDate } from '../../../lib/site-state.ts';
import { chipGlyphSvg } from '../../ui/kinds.ts';
import { STROLLER_BAND } from '../../art/parts.ts';
import { art } from '../../../i18n/art.ts';
import { filmLengthWords } from '../home/home-figures.ts';
import { CUES, DURATION, checkTimeline, readingUnits, type CueId } from './timeline.ts';
import { SCOOTERS_DRAWN } from './scene.ts';
import type { HudText } from './hud.ts';

export type Locale = 'zh-TW' | 'en';
type L10n = { 'zh-TW': string; en: string };
/** The chip ids of brief 4.1 that a caption or a transcript line can carry. */
export type FilmChip = 'measured' | 'estimate' | 'official' | 'study' | 'derived';

const fill = (s: string, vars: Record<string, string | number>): string =>
  s.replace(/\{(\w+)\}/g, (_m, k: string) => {
    if (vars[k] === undefined || vars[k] === null || vars[k] === '') throw new Error(`film: no value for {${k}} in "${s}"`);
    return String(vars[k]);
  });
const need = <T>(v: T | null | undefined, slot: string): T => {
  if (v === null || v === undefined || (typeof v === 'number' && !Number.isFinite(v))) throw new Error(`film: the slot ${slot} is missing`);
  return v;
};
const int = (n: number, locale: Locale): string => new Intl.NumberFormat(locale === 'en' ? 'en' : 'zh-TW', { maximumFractionDigits: 0 }).format(Math.round(n));

export interface Caption {
  id: CueId;
  /** start and length, seconds */
  t: number;
  dur: number;
  main: string;
  /** the quiet line under it */
  note?: string;
  /** a small line under the quiet line: a signed condition carried on the frame (and into the MP4) */
  foot?: string;
  /** a small line above the caption: the subject of a sentence the caption ends (not counted by the guard) */
  lead?: string;
  /** the whole sentence, where the caption is the end of one: what the stills, their alt text and the transcript print */
  full?: string;
  /** a chip printed beside the quiet line (the hours a year are 本站計算) */
  chip?: { kind: FilmChip; label: string; glyph: string };
}

/** The part of the film that depends on the date. */
export interface MoneyPart {
  /** the day the figures are for, and the day the prices were last checked */
  date: string;
  checkedOn: string;
  money: HudText['money'];
  /** the captions of the two money cues */
  cues: { tags: { main: string; note?: string }; monthly: { main: string; note?: string } };
  /** what the transcript prints under the two money cues: each tag in full, the footer, each bar */
  transcript: { tags: string[]; footer: string[]; bars: string[] };
  /** which caption the rule chose (`cues.tags.<key>`) */
  tagCaption: string;
  /** every figure, for the export's manifest */
  key: string;
}

export interface FilmData {
  locale: Locale;
  /** seconds; the slot `film.duration` */
  duration: number;
  text: HudText;
  captions: Caption[];
  money: MoneyPart;
  /** slots the transcript and the sheets print */
  slots: {
    red: number;
    drawn: number;
    scenario: string;
    hours: { lo: number; hi: number };
    band: { lo: number; hi: number };
  };
}

/* ------------------------------------------------------------------------ */
/* Money                                                                      */
/* ------------------------------------------------------------------------ */

/** The case the film shows: the home page's default county, scrapping answer and distance, by someone who cannot charge at home. */
export const filmCase = (date: string) => ({ county: DEFAULTS.county, scrap: DEFAULTS.scrap, km: DEFAULTS.km, charge: 'no' as const, date });

type Tone = 'less' | 'same' | 'more';
const amount = (x: number, locale: Locale): string => ntd(Math.abs(x), locale);

/** The figures of the money beat for one case on one day: moneyAnswer() and the monthly costs at its distance. */
export interface MoneyInput {
  /** the case when you can only swap batteries (moneyAnswer, charge: 'no') */
  a: Pick<MoneyAnswer, 'county' | 'scrap' | 'km' | 'date' | 'plate' | 'short' | 'car' | 'five' | 'dayVerdict' | 'fiveVerdict' | 'promoUnchecked' | 'dates' | 'gas'> & { otherCharge: MoneyBrief };
  /** what fuel, home charging and the cheapest swapping cost a month at a.km (home's monthly screen) */
  month: ReturnType<typeof monthCase>;
}

/**
 * The money beat for one case (SPEC-MEDIA B5). Tag A is `a`, tag B is the same case charged at home
 * (`a.otherCharge`, another scooter, named); each line's tone is moneyAnswer()'s own verdict (no
 * band of the film's own); the caption follows tag B's five-year verdict when the two differ.
 */
export function moneyPart({ a, month }: MoneyInput, locale: Locale, o: { withYear?: boolean } = {}): MoneyPart {
  const b = a.otherCharge;
  const T = film.hud.tag;
  const plate = (p: string) => need((T.plate as Record<string, L10n>)[p], `film.hud.tag.plate.${p}`)[locale];
  const line = (key: 'day' | 'five', tone: Tone, x: number) => ({ text: fill((T as unknown as Record<string, L10n>)[`${key}_${tone}`][locale], tone === 'same' ? {} : { amount: amount(x, locale) }), tone });
  const tags = [
    { head: fill(T.headSwap[locale], { plate: plate(a.plate) }), day: line('day', a.dayVerdict, a.car), five: line('five', a.fiveVerdict, a.five) },
    { head: fill(T.headHome[locale], { plate: plate(b.plate), model: b.short }), day: line('day', b.dayVerdict, b.car), five: line('five', b.fiveVerdict, b.five) },
  ];

  // the plain lines under the tags: whose sum, the distance and the day the prices were checked; then,
  // when they apply, the home scooter's class to confirm, the unchecked dealer offers, an unconfirmed year.
  // The day carries its year when it is not this year's, and always in the MP4 (`withYear`), which is
  // passed on and watched long after the day
  const checkedOn = econData.meta.checkedOn;
  const pricesOn = econData.meta.pricesCheckedOn;
  const yr = (d: string) => !!o.withYear || d.slice(0, 4) !== a.date.slice(0, 4);
  const footer = [fill(film.hud.checked[locale], { kind: chips.derived.label[locale], km: int(a.km, locale), date: formatDate(checkedOn, locale, yr(checkedOn)), prices: formatDate(pricesOn, locale, yr(pricesOn)) })];
  if (!b.plateSure) footer.push(fill(T.confirmPlate[locale], { model: b.short }));
  if (a.promoUnchecked.gas) {
    const m = a.promoUnchecked.month;
    footer.push(fill(money.home.dates.promoShort[locale], { month: m, monthName: formatDate(`2000-${String(m).padStart(2, '0')}-01`, 'en').split(' ')[0] }));
  }
  // no subsidy is confirmed for the year: the answer is past the programme year, so its date list has no purchase deadline
  const nothingConfirmed = !a.dates.some((d) => d.kind === 'purchase');
  if (nothingConfirmed) footer.push(fill(T.nothingConfirmed[locale], { year: a.date.slice(0, 4) }));

  // the caption, by rule (B5.2)
  const c = film.cues;
  const cap = (v: Tone) => (v === 'less' ? 'Less' : v === 'more' ? 'More' : 'Same');
  const rule = a.fiveVerdict !== b.fiveVerdict ? `home${cap(b.fiveVerdict)}` : `both${cap(a.fiveVerdict)}`;
  const county = readerText(need(econData.jurisdictions[a.county]?.name, `econ.jurisdictions.${a.county}.name`)[locale]).replace(/市$|縣$| City$| County$/, '');
  const scrapShort = (a.scrap === 'yes' ? electric.open.caseScrapYes : electric.open.caseScrapNo)[locale];
  const tagsCue = { main: (c.tags as unknown as Record<string, L10n>)[rule][locale], note: fill(c.tags.where[locale], { county, scrapShort }) };

  // the monthly cue: no quiet line and no chip; the three bars carry the other figures (B5.3)
  const gasMonth = Math.round(need(month.petrol.monthly.typical, 'money.month.petrol'));
  const lo = Math.round(need(month.home.typical.lo, 'money.month.home.lo'));
  const hi = Math.round(need(month.home.typical.hi, 'money.month.home.hi'));
  const swap = Math.round(Math.min(need(month.swapPlan.monthly.typical, 'money.month.swapPlan'), need(month.swapPayg.monthly.typical, 'money.month.swapPayg')));
  const monthly = {
    main: lo === hi ? fill(c.monthly.mainOne[locale], { lo: int(lo, locale) }) : fill(c.monthly.main[locale], { lo: int(lo, locale), hi: int(hi, locale) }),
  };
  const B = film.hud.bars;
  // the home bar's range is over every scooter that charges at home: named by the one scooter, or by its maker
  // when there are several of one maker (as home's monthly screen names them)
  const homeIds = [...new Set(month.home.options.map((o) => o.model))];
  const brand = (id: string) => econData.evModels.find((m) => m.id === id)?.brand.en;
  const byMaker = homeIds.length > 1 && homeIds.every((id) => brand(id) === brand(homeIds[0]));
  const about = (n: number) => fill(B.about[locale], { amount: ntd(n, locale) });
  const bars = [
    { label: fill(B.gasoline[locale], { gas: a.gas.short }), value: about(gasMonth), amount: gasMonth },
    { label: B.swap[locale], value: about(swap), amount: swap },
    { label: byMaker ? fill(B.homeMaker[locale], { maker: b.short.split(' ')[0] }) : fill(B.home[locale], { model: b.short }), value: lo === hi ? about(lo) : fill(B.range[locale], { lo: locale === 'en' ? ntd(lo, locale) : int(lo, locale), hi: locale === 'en' ? int(hi, locale) : ntd(hi, locale) }), amount: hi },
  ];
  const moneyText: HudText['money'] = { heading: T.heading[locale], tags, footer, perMonth: fill(film.hud.perMonth[locale], { km: int(a.km, locale) }), bars };

  // the transcript's two tag lines, in full (plate class; for tag B the scooter, its top speed and the confirm sentence)
  const D = film.transcript.drawn;
  const cls = (p: string) => need((D.plateClass as Record<string, L10n>)[p], `film.transcript.drawn.plateClass.${p}`)[locale];
  const dayW = (v: Tone, x: number) => fill(D.day[v][locale], v === 'same' ? {} : { amount: amount(x, locale) });
  const fiveW = (v: Tone, x: number) => fill(D.five[v][locale], v === 'same' ? {} : { amount: amount(x, locale) });
  const lines = [
    fill(D.tagA[locale], { plate: plate(a.plate), plateClass: cls(a.plate), day: dayW(a.dayVerdict, a.car), five: fiveW(a.fiveVerdict, a.five) }),
    fill(D.tagB[locale], {
      plate: plate(b.plate),
      plateClass: cls(b.plate),
      model: b.short,
      speed: b.topSpeedKmh !== undefined ? fill(D.speed[locale], { kmh: b.topSpeedKmh }) : '​',
      day: dayW(b.dayVerdict, b.car),
      five: fiveW(b.fiveVerdict, b.five),
      confirm: b.plateSure ? '​' : D.confirm[locale],
    }).replace(/​/g, ''),
  ];
  return {
    date: a.date,
    checkedOn,
    money: moneyText,
    cues: { tags: tagsCue, monthly },
    // (the confirm line is already tag B's last sentence there)
    transcript: { tags: lines, footer: footer.filter((f) => b.plateSure || f !== fill(T.confirmPlate[locale], { model: b.short })), bars: bars.map((x) => fill(D.bar[locale], { label: x.label, value: x.value })) },
    tagCaption: rule,
    key: JSON.stringify([moneyText, tagsCue, monthly, lines]),
  };
}

/** The money beat's figures for one day (a Taiwan calendar day). */
function moneyInputOn(date: string, locale: Locale): MoneyInput {
  if (!(HOME_KM as readonly number[]).includes(DEFAULTS.km)) throw new Error(`film: the money table has no distance ${DEFAULTS.km} km`);
  return { a: moneyAnswer(filmCase(date), locale), month: monthCase(DEFAULTS.km, { date }) };
}

/* ------------------------------------------------------------------------ */
/* The film for one date                                                      */
/* ------------------------------------------------------------------------ */

function captionsOf(locale: Locale, part: MoneyPart): Caption[] {
  const c = film.cues;
  // the default of home screen 8 (four red lights a day), so film and home print the same yearly figure
  const hours = need(time.hoursPerYear[4], 'time.hoursPerYear.4');
  const red = need(est.signal.redLength_s, 'signal.redLength_s');
  const derived = { kind: 'derived' as const, label: chips.derived.label[locale], glyph: chipGlyphSvg('derived') };
  const text: Record<CueId, Omit<Caption, 'id' | 't' | 'dur'>> = {
    smell: { main: c.smell.main[locale], note: c.smell.note[locale], ...(locale === 'en' ? { foot: c.smell.turn.en } : {}) },
    arrive: { main: c.arrive.main[locale] },
    waiting: { main: c.waiting.main[locale] },
    knee: { main: c.knee.main[locale] },
    keeps: { main: c.keeps.main[locale] },
    howMuch: { main: c.howMuch.main[locale], note: c.howMuch.note[locale], foot: c.howMuch.foot[locale] },
    nose: { main: c.nose.main[locale] },
    // alwaysCarry plus[2]: a view that names a chemical says where the shares come from (home's line, by key)
    fuel: { main: c.fuel.main[locale], note: c.fuel.note[locale], foot: home.s6.hazardFoot[locale] },
    specks: { main: c.specks.main[locale] },
    mask: { main: c.mask.main[locale], note: c.mask.note[locale] },
    under: { main: c.under.main[locale] },
    child: { main: c.child.main[locale] },
    rider: { main: c.rider.main[locale] },
    hour: { main: c.hour.main[locale] },
    daily: { main: c.daily.main[locale], note: fill(c.daily.note[locale], { lo: hours.lo, hi: hours.hi }), chip: derived },
    years: { main: c.years.main[locale], note: c.years.note[locale] },
    // the subject stays on screen above the end of its sentence; the stills and the transcript print it whole
    linked: { main: c.linked.main[locale], note: kSentences.K5film[locale], lead: c.years.main[locale], full: c.linked.full[locale] },
    nearly: { main: c.nearly.main[locale] },
    green: { main: c.green.main[locale] },
    thins: { main: c.thins.main[locale] },
    again: { main: c.again.main[locale] },
    electric: { main: c.electric.main[locale] },
    noLayer: { main: c.noLayer.main[locale], note: c.noLayer.note[locale] },
    cost: { main: c.cost.main[locale] },
    tags: part.cues.tags,
    monthly: part.cues.monthly,
    end: { main: c.end.main[locale] },
  };
  checkTimeline(text, locale);
  if (locale === 'zh-TW') checkPhrases(text);
  return CUES.map((q) => ({ id: q.id, t: q.t, dur: q.dur, ...text[q.id] }));
}

/**
 * The phrase rule (SPEC-MEDIA B2.6): a Chinese caption of more than 9 characters has a place to
 * break between phrases (one of ，、：；？！ before its last character), so it never breaks inside one.
 */
export function checkPhrases(text: Record<string, { main: string }>): void {
  const bad: string[] = [];
  for (const [id, x] of Object.entries(text)) {
    if (readingUnits(x.main, 'zh-TW') <= 9) continue;
    if (!/[，、：；？！]/.test(x.main.slice(0, -1))) bad.push(`cue ${id}: "${x.main}" has more than 9 characters and no place to break between phrases`);
  }
  if (bad.length) throw new Error(`film captions (zh-TW): ${bad.length} problem(s)\n  ` + bad.join('\n  '));
}

/** What a still prints for its cue: the whole sentence where the caption ends one, else the caption. */
export const stillCaption = (c: Caption): { main: string; note?: string; foot?: string } => ({ main: c.full ?? c.main, note: c.note, foot: c.foot });

const memo = new Map<string, FilmData>();

/**
 * The film in one language.
 *   date       a Taiwan calendar day (default: today in Taiwan)
 *   asChecked  the film as of the day the prices were last checked: what the MP4 shows, so the
 *              file only goes out of date when the prices are checked again
 */
export function filmData(locale: Locale, o: { date?: string; asChecked?: boolean } = {}): FilmData {
  // the MP4 is worked out for the day the prices were last checked (econ meta.pricesCheckedOn)
  const date = o.asChecked ? econData.meta.pricesCheckedOn : o.date;
  const key = `${locale}|${date ?? 'today'}|${o.asChecked ? 'mp4' : 'page'}`;
  const hit = memo.get(key);
  if (hit) return hit;

  if (est.scn.dozen.drawn !== SCOOTERS_DRAWN) throw new Error(`film: the picture draws ${SCOOTERS_DRAWN} scooters but scn.dozen.drawn is ${est.scn.dozen.drawn}`);
  const a = moneyAnswer(filmCase(date as string), locale);
  const part = moneyPart({ a, month: monthCase(DEFAULTS.km, { date: a.date }) }, locale, { withYear: !!o.asChecked });
  const h = film.hud;
  const text: HudText = {
    scooters: h.scooters[locale],
    fast: h.fast[locale],
    cm: h.cm[locale],
    gasoline: h.gasoline[locale],
    electric: h.electric[locale],
    body: { asthma: h.body.asthma[locale], heart: h.body.heart[locale], lung: h.body.lung[locale] },
    // the opening street's billboard: home screen 1's words (the English exchanges line breaks after its question)
    billboard: {
      bottle: art.hero.billboard.bottle[locale],
      name: art.hero.billboard.name[locale],
      swap: locale === 'en' ? art.hero.billboard.swap.en.split(/(?<=\?)\s+/) : [art.hero.billboard.swap[locale]],
    },
    money: part.money,
  };
  const data: FilmData = {
    locale,
    duration: DURATION,
    text,
    captions: captionsOf(locale, part),
    money: part,
    slots: {
      red: est.signal.redLength_s,
      drawn: est.scn.dozen.drawn,
      scenario: est.scn.dozen.longName[locale],
      hours: { lo: time.span.lo, hi: time.span.hi },
      band: { lo: STROLLER_BAND.low, hi: STROLLER_BAND.high },
    },
  };
  memo.set(key, data);
  return data;
}

const periodsMemo = new Map<string, { from: string; part: MoneyPart }[]>();
/**
 * The money part for today and for each coming date on which a figure changes, oldest first: the
 * periods of the one money table (answerTimeline), the same days home and the /electric/ opening
 * switch on. The player picks the one that is true on the reader's day (the last whose `from` has
 * come). Every one of them has passed the caption guard.
 */
export function filmPeriods(locale: Locale, from?: string): { from: string; part: MoneyPart }[] {
  const mkey = `${locale}|${from ?? ''}`;
  const hit = periodsMemo.get(mkey);
  if (hit) return hit;
  const out: { from: string; part: MoneyPart }[] = [];
  for (const p of answerTimeline(locale, from ? { from } : {})) {
    const a = p.table.cells[DEFAULTS.county][DEFAULTS.scrap][DEFAULTS.km].no;
    const part = moneyPart({ a, month: monthCase(DEFAULTS.km, { date: p.from }) }, locale);
    captionsOf(locale, part); // the guard
    if (!out.length || out[out.length - 1].part.key !== part.key) out.push({ from: p.from, part });
  }
  periodsMemo.set(mkey, out);
  return out;
}

/* ------------------------------------------------------------------------ */
/* Small things other lanes read                                              */
/* ------------------------------------------------------------------------ */

/** 看短片（約 2 分 20 秒） / Watch the film (about 2 min 20 s): the home page's button, with the length in the words home prints (filmLengthWords). */
export const filmPlayLabel = (locale: Locale): string => fill(film.hero.playLong[locale], { length: filmLengthWords(locale) });
/** 全片 2 分 19 秒・沒有聲音・有字幕 */
/** An address as the MP4's end card prints it: no scheme, no trailing slash (the URL itself comes from absUrl()). */
export const bareAddress = (url: string): string => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

export const filmLengthLabel = (locale: Locale): string => fill(film.player.length[locale], { min: Math.floor(DURATION / 60), sec: Math.floor(DURATION % 60) });
export { readerDate };
