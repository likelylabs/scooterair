/**
 * caption-html.ts — one way to break a caption into lines, for the player, the stills, the
 * no-JavaScript view, the transcript and the MP4 (they all show the same lines).
 *
 *   Chinese: a line breaks only between phrases. The text is split after each of ，、：；？！。
 *            (the mark stays with its phrase) and each phrase is one <span class="ph">, an
 *            inline block, so 「廢氣排出來，就在膝蓋高度。」 breaks after the comma or not at all.
 *            Inside a phrase, a number keeps its unit (<span class="nobr">) and short words stay
 *            whole (src/lib/glue.mjs), in case a phrase is wider than the line.
 *   English: a caption of two sentences (or a lead and a clause after a colon) puts each on its
 *            own line (<span class="sent">), when both parts have two words or more; inside a
 *            sentence the browser balances the lines. Two-word names ("heart disease") are held
 *            by U+00A0 in the strings (src/i18n/pages/film.ts).
 *
 * The CSS that goes with it is in Film.astro (.ph, .sent). Plain module, loadable by Node.
 */
import { glueZh } from '../../../lib/glue.mjs';

const esc = (x: string): string => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// a number and its unit (「24–36 小時」, 「90 秒」): never split
const NUM_UNIT = /\d[\d,.]*(?:[–-]⁠?\d[\d,.]*)?\s?[㐀-鿿]{1,2}[，。、？！；：]*/g;

function zhPhrase(p: string): string {
  const held: string[] = [];
  const kept = p.replace(NUM_UNIT, (m) => {
    held.push(m);
    return `\u0001${held.length - 1}\u0001`;
  });
  return glueZh(kept).replace(/\u0001(\d+)\u0001/g, (_m, i: string) => `<span class="nobr">${held[+i]}</span>`);
}

/** The phrases of a Chinese caption: split after each of ，、：；？！。, the mark kept with its phrase. */
export function zhPhrases(text: string): string[] {
  return text.match(/[^，、：；？！。]+[，、：；？！。]*|[，、：；？！。]+/g) ?? [];
}

const words = (s: string): number => s.trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/** The sentences of an English caption: split after . ? ! or : before a capital, a quote or an ellipsis, when both parts have two words or more. */
export function enSentences(text: string): string[] {
  const parts = text.split(/(?<=[.?!:])\s+(?=[A-Z“…])/);
  const out: string[] = [];
  for (const p of parts) {
    if (out.length && (words(out[out.length - 1]) < 2 || words(p) < 2)) out[out.length - 1] += ' ' + p;
    else out.push(p);
  }
  // a short first part joined forward leaves nothing to split: check the last join too
  if (out.length > 1 && words(out[out.length - 1]) < 2) out[out.length - 2] += ' ' + out.pop();
  return out;
}

/** A caption (or quiet, foot or lead line) as HTML. Empty text gives ''. */
export function captionHtml(text: string, locale: 'zh-TW' | 'en'): string {
  if (!text) return '';
  if (locale === 'en') {
    const s = enSentences(text);
    return s.length > 1 ? s.map((x) => `<span class="sent">${esc(x)}</span>`).join('') : esc(text);
  }
  return zhPhrases(text)
    .map((p) => `<span class="ph">${zhPhrase(esc(p))}</span>`)
    .join('');
}
