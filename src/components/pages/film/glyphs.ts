/**
 * glyphs.ts — the shop-sign characters and the calendar's months as outlines. Build time only.
 *
 * SVG <text> under a zooming camera is laid out again on every frame, so the nineteen
 * characters on the arcade's signs, and the months on the calendar card of the health beat
 * (1月 … 12月 / Jan … Dec), and the words of the opening street's perfume billboard, are drawn as paths. The outlines come from the Noto Sans TC the site
 * already depends on, read with the font library that ships with Astro. If either is missing the
 * signs are blank plates (they are street furniture, not copy) and the calendar prints the
 * month's number in the film's stroke digits.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { MONTH_CHARS, SIGNS } from './scene.ts';
import { art } from '../../../i18n/art.ts';

/** The opening street's billboard words in both languages (art.hero.billboard; scene.ts billboard()). */
const BB = art.hero.billboard;
const BILLBOARD_CHARS = [BB.bottle, BB.name, BB.swap].map((w) => w['zh-TW'] + w.en).join('');

export type Glyphs = Record<string, { d: string; adv: number }>;

let cached: Glyphs | undefined;

export async function signGlyphs(root: string = process.cwd()): Promise<Glyphs> {
  if (cached) return cached;
  const glyphs: Glyphs = {};
  try {
    const fk = (await import('fontkitten')) as unknown as { create: (b: Uint8Array) => any };
    const dir = join(root, 'node_modules/@fontsource/noto-sans-tc/files');
    if (!existsSync(dir)) throw new Error(`no font files at ${dir}`);
    const want = new Set(SIGNS.join('') + MONTH_CHARS + BILLBOARD_CHARS);
    for (const f of readdirSync(dir).filter((n) => /-700-normal\.woff$/.test(n)).sort()) {
      if (!want.size) break;
      const font = fk.create(readFileSync(join(dir, f)));
      for (const ch of [...want]) {
        const cp = ch.codePointAt(0)!;
        if (!font.hasGlyphForCodePoint(cp)) continue;
        const g = font.glyphForCodePoint(cp);
        glyphs[ch] = { d: String(g.path.toSVG()).replace(/(\d+\.\d)\d+/g, '$1'), adv: (g.advanceWidth * 1000) / font.unitsPerEm };
        want.delete(ch);
      }
    }
    if (want.size) console.warn(`[film] no outline for the characters ${[...want].join('')}: those signs stay blank, and the calendar prints numbers`);
  } catch (e) {
    console.warn(`[film] shop signs are drawn blank (${(e as Error).message})`);
  }
  cached = glyphs;
  return glyphs;
}
