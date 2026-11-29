/**
 * Sentence dedupe for printed caveats (SPEC-PAGES §Q0.6, §V4): no sentence twice in one view.
 *
 *   dropSaid(caveat, [statement])   // the caveat without the sentences the statement already says
 *
 * A text is split into sentences on 。！？ and on ". " / "! " / "? " (a closing quote or bracket
 * stays with its sentence). Two sentences are the same when their squashed forms match: tags
 * removed, lower case, every space, punctuation mark and symbol dropped (the same normal form as
 * scripts/brief-rules.mjs kNorm and HowSheet's `squash`).
 */

export const squash = (s: string): string => s.replace(/<[^>]*>/g, '').toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, '');

/** Split a reader text into sentences, keeping each sentence's own punctuation. */
export function sentencesOf(text: string): string[] {
  return text
    .split(/(?<=[。！？][」』）”’]?)(?![」』）”’])|(?<=[.!?][”’")\]]?)\s+(?=\S)/u)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Sentences shorter than this (squashed) are never dropped for appearing inside another text. */
const MIN_SAID = 10;

/**
 * The text without each sentence that is already said in `said` (whole texts, e.g. a statement
 * and the sheet's own blocks) or earlier in the text itself. Returns '' when nothing is left.
 * Sentences are joined as they were: with no space in Chinese, one space in English.
 */
export function dropSaid(text: string, said: string[] = [], locale: 'zh-TW' | 'en' = 'zh-TW'): string {
  const already = said.map(squash).join('\u0000');
  const kept: string[] = [];
  const seen = new Set<string>();
  for (const s of sentencesOf(text)) {
    const k = squash(s);
    if (!k) continue;
    if (seen.has(k) || (k.length >= MIN_SAID && already.includes(k))) continue;
    seen.add(k);
    kept.push(s);
  }
  return kept.join(locale === 'en' ? ' ' : '');
}

/**
 * dropSaid with one decision for both languages: which sentences go is decided on `ref` (the
 * zh-TW line against the zh-TW texts) and the same sentence positions are dropped from `text`,
 * so the two languages keep the same sentences. When the two lines do not split into the same
 * number of sentences, `text` falls back to dropSaid against its own `said`.
 */
export function dropSaidAs(text: string, said: string[], locale: 'zh-TW' | 'en', ref: { text: string; said: string[] }): string {
  const mine = sentencesOf(text);
  const theirs = sentencesOf(ref.text);
  if (mine.length !== theirs.length) return dropSaid(text, said, locale);
  const already = ref.said.map(squash).join('\u0000');
  const seen = new Set<string>();
  const kept = mine.filter((_, i) => {
    const k = squash(theirs[i]);
    if (!k) return false;
    if (seen.has(k) || (k.length >= MIN_SAID && already.includes(k))) return false;
    seen.add(k);
    return true;
  });
  return kept.join(locale === 'en' ? ' ' : '');
}
