// SPEC-HERO §4: every number, date and URL the policy record (src/data/facts-policy.ts,
// src/data/sources-policy.ts) added to src/data, beside its value in the checked research
// (src/data/checked/hero-policy.checked.md; for a URL the checked file does not spell out, the
// found file whose pages the checker re-opened, hero-policy.found.md). A row fails on any
// difference. Used by src/lib/__tests__/hero-policy.test.ts and printed by
// scripts/compare-hero-policy.mjs. Plain TypeScript, loadable by Node.
import { readFileSync } from 'node:fs';
import { policyRecord } from '../data/facts-policy.ts';
import { policySources } from '../data/sources-policy.ts';
import { facts } from '../data/facts.ts';

export interface CompareRow {
  where: string;
  value: string;
  /** where it was found in the research, quoted */
  seen: string;
  ok: boolean;
  why: string;
}

const root = new URL('../../', import.meta.url);
const read = (p: string) => readFileSync(new URL(p, root), 'utf8');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** A number as the research may write it: standalone, never part of a longer number. */
function findNumber(doc: string, num: string): string | null {
  const m = new RegExp(`.{0,24}(?<![\\w.,])${esc(num)}(?![\\d]|[.,]\\d).{0,24}`).exec(doc);
  return m ? m[0].replace(/\s+/g, ' ').trim() : null;
}

/** An ISO date as the research may write it: 2017-12-21, 2017.12.21, 2019/3/19, ROC 107-09-04, or "21 December 2017". */
function findDate(doc: string, iso: string): string | null {
  const [y, m, d] = iso.split('-').map(Number);
  const pad = (n: number) => String(n).padStart(2, '0');
  const forms = [`${y}-${pad(m)}-${pad(d)}`, `${y}.${pad(m)}.${pad(d)}`, `${y}/${m}/${d}`, `${y - 1911}-${pad(m)}-${pad(d)}`, `${d} ${MONTHS[m - 1]} ${y}`];
  for (const f of forms) {
    const i = doc.indexOf(f);
    if (i >= 0) return doc.slice(Math.max(0, i - 20), i + f.length + 20).replace(/\s+/g, ' ').trim();
  }
  return null;
}

/** A month as the research may write it: March 2019, 2019年3月, 2019-03-…, 2019/3/…, ROC 108-03-…. */
function findMonth(doc: string, y: number, m: number): string | null {
  const mm = String(m).padStart(2, '0');
  return new RegExp(`${MONTHS[m - 1]} ${y}|${y}年${m}月|${y}-${mm}-\\d|${y}/${m}/\\d|${y}\\.${mm}\\.\\d|(?<!\\d)${y - 1911}-${mm}-\\d`).exec(doc)?.[0] ?? null;
}

export function compareHeroPolicy(): CompareRow[] {
  const checked = read('src/data/checked/hero-policy.checked.md');
  const found = read('src/data/checked/hero-policy.found.md');
  const rows: CompareRow[] = [];
  const row = (where: string, value: string, seen: string | null, why: string) => rows.push({ where, value, seen: seen ?? '', ok: !!seen, why: seen ? why : `not in ${why}` });

  // ---- the facts: every number in their words and data, every date in their period
  for (const [id, f] of Object.entries(policyRecord)) {
    for (const key of ['display', 'statement', 'period', 'caveat'] as const) {
      for (const l of ['zh-TW', 'en'] as const) {
        const text = f[key][l];
        // dates written out in English ("December 21, 2017", "March 2019"): the day and year must be the research's
        for (const m of text.matchAll(new RegExp(`(${MONTHS.join('|')})(?: (\\d{1,2}),)? (\\d{4})`, 'g'))) {
          const mo = MONTHS.indexOf(m[1]) + 1;
          if (m[2]) row(`${id}.${key} (${l})`, m[0], findDate(checked, `${m[3]}-${String(mo).padStart(2, '0')}-${m[2].padStart(2, '0')}`), 'the checked file (as a date)');
          else row(`${id}.${key} (${l})`, m[0], findMonth(checked, +m[3], mo), 'the checked file (as a month)');
        }
        if (l === 'zh-TW') {
          // 2017 年 12 月 (21 日): the year and month together, as the research writes them (2017年12月)
          const dated = text.replace(/\s+(?=[年月日萬])|(?<=[年月])\s+/g, '');
          for (const m of dated.matchAll(/(\d{4})年(\d{1,2})月(?:(\d{1,2})日)?/g))
            row(`${id}.${key} (${l})`, m[0], m[3] ? findDate(checked, `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`) : findMonth(checked, +m[1], +m[2]), 'the checked file (as a date)');
          // every other number with the word it counts (26.7萬, 3.2萬; a year alone): the same string in the research
          for (const m of dated.replace(/\d{4}年\d{1,2}月(\d{1,2}日)?/g, '').replace(/(\d{4})年/g, '$1').matchAll(/\d[\d,]*(?:\.\d+)?%?[萬日]?/g))
            row(`${id}.${key} (${l})`, m[0], findNumber(checked, m[0]), 'the checked file');
        } else {
          // every other number as a whole word (267,000, 6.94%, phase-7): the same word in the research
          for (const m of text.replace(new RegExp(`(${MONTHS.join('|')})( \\d{1,2},)? \\d{4}`, 'g'), '').matchAll(/[A-Za-z-]*\d[\d,]*(?:\.\d+)?%?/g)) {
            const word = m[0].replace(/,$/, '');
            row(`${id}.${key} (${l})`, word, findNumber(checked, word), 'the checked file');
          }
        }
      }
    }
    for (const [k, d] of Object.entries(f.data as Record<string, { value: number }>)) {
      const v = d.value;
      const shown = v >= 10000 ? v.toLocaleString('en-US') : String(v);
      row(`${id}.data.${k}`, shown, findNumber(checked, shown), 'the checked file');
    }
  }

  // ---- the sources: URL, date, year, date read
  for (const [id, s] of Object.entries(policySources)) {
    const src = s as { url: string; date?: string; year?: number; accessed: string };
    const short = src.url.replace(/^https:\/\/(www\.)?/, '');
    const inChecked = checked.includes(short) ? `checked: ${short}` : null;
    const inFound = found.includes(src.url) ? `found: ${src.url}` : null;
    rows.push({
      where: `source ${id}.url`,
      value: src.url,
      seen: [inChecked, inFound].filter(Boolean).join('; '),
      ok: !!inFound,
      why: inFound ? (inChecked ? 'in both files' : 'in the found file, whose pages the checker re-opened (the checked file names it by outlet and date)') : 'not in the found file',
    });
    if (src.date) row(`source ${id}.date`, src.date, findDate(checked, src.date) ?? (findDate(found, src.date) && `found: ${findDate(found, src.date)}`), 'the checked or found file');
    if (src.year) row(`source ${id}.year`, String(src.year), findNumber(checked, String(src.year)), 'the checked file');
    row(`source ${id}.accessed`, src.accessed, findDate(checked, src.accessed), 'the checked file (the day it was checked)');
  }

  // ---- item 5 of the record: the registry's own figure, said the same
  const share = String(facts['ev-share-2025'].data.share.value);
  row('ev-share-2025.data.share (item 5, held fact)', `${share}%`, findNumber(checked, `${share}%`), 'the checked file');
  row('netzero-ev-sales-targets.data.target2040 (item 4, held fact)', `${facts['netzero-ev-sales-targets'].data.target2040.value}%`, /2040[^.。\n]{0,30}100%|100%[^.。\n]{0,10}2040/.exec(checked)?.[0] ?? null, 'the checked file (2040 with 100%)');
  return rows;
}
