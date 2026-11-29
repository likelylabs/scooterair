#!/usr/bin/env node
// The site check: the automated acceptance checks of docs/redesign-brief.md section 9.3
// (with amendment 12.2: the home page has 15 screens and is at most 12,300 px tall), run on a
// BUILT site in both languages.
//
//   npm run check:site                       # checks dist/
//   npm run check:site -- path/to/dist       # checks another build
//   node scripts/check-site.mjs dist --only 1,2,7 --static --max 30 --json
//
// FLAGS
//   --only 1,4,11   run only these checks (numbers as in 9.3)
//   --static        skip the browser checks (9, 10 heights, 11–16, 23, 26, 32, 33, 34's browser part)
//   --max N         offending lines printed per check (default 12; --json always has all)
//   --json          machine-readable report on stdout
//   --report f.json also write the full report to a file (with the normal output on screen)
//   --pages REGEX   browser checks only on routes matching REGEX (e.g. '^/(en/)?electric/$')
//   --progress      print each browser page as it is checked, with its time (stderr)
//   --base /x/      the base path the build was made for (default: read from the home page's
//                   canonical link, so a BASE_PATH=/scooterair build is checked as deployed)
//   --no-phone-font do not alias the phone's system CJK font (see below)
//
// WHAT IS CHECKED (9.3 numbering)
//   text       1 banned strings · 2 "not measured" wording only as the K sentences of 7.1 ·
//              3 banned claims · 4 every [data-kind="estimate"] has 約, a range, the 推估 chip and
//              a way to /estimate/#… · 5 air numbers come from estimate.ts or the registry ·
//              6 a used fact with requiresCaveat shows its caveat in the page's sheet (said whole,
//              or sentence by sentence inside a sheet whose own fact list holds the fact: M32)
//   structure  7 routes, redirects (a redirect previews as its target), no style guides, no dead links or anchors, sitemap ·
//              8 no EmptyChart / kind="unmeasured" / hatchBand / standIn in src/ ·
//              9 15 home screens, headline ≤ 22 and body ≤ 45 characters, screen ≤ 850 px,
//              page ≤ 12,300 px, the band after screen 9 ≤ 430 px (English 520), the two money
//              screens in every money period, county, scrapping answer and distance · 10 pictures cover
//              ≥ 45% of the home page (English 40%: MERGE-RULINGS M25)
//   browser    11 text ≥ 14 px, body ≥ 18 px (320, 360, 390) · 12 targets ≥ 48 × 48 px, 8 px
//              apart · 13 no sideways scroll or clipped text at 320 (標準, 大, 特大), no headline
//              break inside a phrase · 14 contrast (body and headlines 7:1, labels 4.5:1,
//              air marks 3:1; light and dark) · 15 JavaScript off: screens show picture,
//              text and sheet; the film shows stills and transcript, and no transcript item holds a
//              smell word with a cancer word (D6) · 16 prefers-reduced-motion:
//              nothing moves · 17 scenes: alt text says 示意圖 / illustration, the tag is shown ·
//              23 /electric/ opens on a worked result, and on the one the URL asks for ·
//              26 a tablet held upright (703 × 900, dark, 標準): every home screen has its picture
//              above its words, and scrolled to its top shows the whole drawing and the
//              headline's top in the same window (ui/Screen.astro, THE LAYOUT RULE); and at 標準,
//              大 and 特大 no screen's column on the home or a question page is under 400 px ·
//              32 print media at A4: /print/poster/ and /print/brief/ (both languages) are one
//              page each, the sheet does not overflow, the poster's engine band is on the page ·
//              33 every /estimate/#… and /evidence/#… link on the site, and the deep links SPEC-PAGES
//              §E1 and §V2 name, lands on its target and shows it on load (a fold opens; 390 × 844)
//              (that covers every such link on the home and question pages: SPEC-PAGES §Q0.7)
//   text, too  27 main path without carbon monoxide; 28 D6 on home (no smell on the years screen,
//              its sheet or the IARC band after it; no cancer label in the smell sheet); 29 money: /electric/, /act/ and home's two money screens say one answer ·
//              30 no sentence of 20 or more characters twice inside one sheet, or inside one section
//              of /estimate/ (SPEC-PAGES §Q0.6, §E7; MERGE-RULINGS M23: the home page, the seven
//              question pages and the sheets of /estimate/ and /evidence/; add a route to
//              SENTENCE_ROUTES once its page has HowSheet's sentence dedupe; the lines of a sum,
//              data-sum-lines, are skipped and counted: M33) · 31 /act/ has its six cards in the order walk,
//              parents, work, ride, community, policy (the chooser too), the work card's carry right
//              under its benzene line, the eyebrow named as the page; /sources/ glosses every title
//              not in the page's language and cuts no family name ("van 等"); /about/ shows the
//              update-5 entry first (SPEC-PAGES §S, §AB, §T) · 34 the question pages (SPEC-PAGES
//              §Q0.1–§Q0.3; text and browser): the words used on the page, in a closed fold after
//              the answer screen, are those of its visible text outside the sheets; the box "What
//              you can do now" (.q-act), then 下一題 (.q-next), then the share block (.share), and
//              the box never links where 下一題 goes (M49); the stand-back line at most twice; at 390 × 844 and 703 × 900 the answer's headline is
//              in the first window, and the question (h1) is at least as large, at 標準, 大 and
//              特大 (data-text set as the reader's 字大 sets it); at 703 × 900
//              the answer's words start at the page's left edge, level with the question, and only
//              the picture is centred · 35 D6 on /questions/smell/ (SPEC-PAGES §Q1): no cancer
//              label outside #labels, no smell word (§Q1's pattern, a bare 味 too) inside it or
//              its sheet (D6_SMELL_PAGE_ENFORCED)
//   (Checks 28 to 33 are numbered in the order they run in this file: MERGE-RULINGS M1, M23.)
//   Not here: 18–22 (the film's own guard, lane F), 24 (dated builds), 25 (npm run test:calc).
//
// THE MARKUP IT READS (the hooks the shared components print; full list in the integrator's
// contract, scratchpad/redesign/contracts/K.md):
//   home screens   article[data-screen] (ui/Screen) › h2, .screen__body, .screen__pic
//   sheets         details[data-how-sheet] › [data-how-panel] (ui/HowSheet)
//   estimates      [data-kind="estimate"] (ui/EstimateValue), its href="#how-n" or data-how
//   scenes         figure.scene (art/SceneFrame) or [data-scene]; the tag [data-illustration-tag]
//   marks          .air-rib (art/air.ts: the fume's wisps), .fume-lead__line (art/scene.ts leader());
//                  no picture may carry .air-ring, .air-dot, .air-halo, .air-legend, .air-key, .a-breath
//   facts          [data-fact="id id2"] on whatever prints a registry fact (requested of lane B)
//   calculator     [data-result] (falls back to #result) (requested of lane I)
//   film           [data-transcript] (falls back to #transcript) (requested of lane F)
//   K sentences    the brief's, plus src/i18n/ui.ts → kSentences (lane B)
// Where a hook is missing the check fails and says which hook it looked for.
//
// Every check runs and reports; a check that throws is reported as failed with its error.
// Exit status 1 if any check fails.
//
// Chinese text is measured in a phone font: Noto Sans TC (a dependency of this project) is
// aliased to "Noto Sans CJK TC", the family Android phones have and the site's body stack names.
// The site itself never loads it.

import { existsSync, readdirSync, readFileSync, statSync, writeFileSync, writeSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { dirname, extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse, ELEMENT_NODE, TEXT_NODE } from 'ultrahtml';
import * as brief from './brief-rules.mjs';

process.removeAllListeners('warning');
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const flag = (name) => argv.includes(`--${name}`);
const opt = (name) => {
  const i = argv.findIndex((a) => a === `--${name}` || a.startsWith(`--${name}=`));
  if (i < 0) return undefined;
  return argv[i].includes('=') ? argv[i].split('=').slice(1).join('=') : argv[i + 1];
};
const optValues = new Set(['only', 'max', 'base', 'pages', 'report'].map((n) => opt(n)).filter(Boolean));
const positional = argv.filter((a, i) => !a.startsWith('--') && !(argv[i - 1]?.startsWith('--') && optValues.has(a)));
const DIST = resolve(positional[0] ?? join(root, 'dist'));
const ONLY = opt('only') ? new Set(opt('only').split(',').map((s) => Number(s.trim()))) : null;
const MAX = Number(opt('max') ?? 12);
const STATIC = flag('static');
const JSON_OUT = flag('json');
const run = (n) => !ONLY || ONLY.has(n);
const PAGES = opt('pages') ? new RegExp(opt('pages')) : null;
const progress = (...a) => !JSON_OUT && process.stderr.isTTY !== false && flag('progress') && process.stderr.write(`${a.join(' ')}\n`);

if (!existsSync(join(DIST, 'index.html'))) {
  console.error(`✖ check-site: no built site at ${DIST} (expected index.html). Build first: npx astro build --outDir <dir>`);
  process.exit(2);
}

// ============================================================================================
// Results
// ============================================================================================
const TITLES = {
  1: 'Banned strings (text, alt, aria-label, meta)',
  2: '"Not measured" wording only as the K sentences, on their pages, ≤ 25 per language',
  3: 'Banned claims of 4.6',
  4: 'Estimated values: 約, a range, the 推估 chip, a way to /estimate/#…',
  5: 'Air numbers come from estimate.ts or the registry',
  6: 'Facts with requiresCaveat show their caveat in the page sheet',
  7: 'Routes, redirects, no style guides, no dead links or anchors, sitemap',
  8: 'No EmptyChart, kind="unmeasured", hatchBand or standIn in src/',
  9: 'Home: 15 screens, headline ≤ 22, body ≤ 45, screen ≤ 850 px, page ≤ 12,300 px (English ×1.2: 1,020, 14,760); the band after screen 9 ≤ 430 px (English 520); the two money screens within the screen limit in every money period, county, scrapping answer and distance',
  10: 'Home: pictures and charts cover ≥ 45% of the height at 360 px (English ≥ 40%)',
  11: 'Text ≥ 14 px everywhere, body ≥ 18 px (320, 360, 390)',
  12: 'Targets ≥ 48 × 48 px and 8 px apart',
  13: 'No sideways scroll or clipped text at 320 px (標準, 大, 特大, and 特大 with every fold open); headlines break between phrases; glued words never loose in a flex or grid box',
  14: 'Contrast: body and headlines 7:1, labels 4.5:1, wisps 3:1 (light and dark); fume only, no rings or dots',
  15: 'JavaScript off: screens show picture, text and sheet; film shows stills and transcript',
  16: 'prefers-reduced-motion: nothing moves until asked',
  17: 'Scenes: alt text says 示意圖 / illustration, and the tag is shown',
  23: '/electric/ opens on a worked result, and on the one its URL asks for',
  26: 'Tablet held upright (703 × 900, dark): each home screen is one column, its picture above its words (a words-first chart screen: its words above the chart, the next button under it), the whole drawing and the headline\'s top in the first window; with the text enlarged, no screen\'s column under 400 px on the home and question pages',
  27: 'Main path without carbon monoxide or its guideline; no drinks can anywhere; no seconds-long benzene beside the 1-hour reference in one view; the home page names no scooter company outside its two money screens',
  28: 'D6 on home: the years screen (#s-9, its sheet #how-9 included) and the IARC band after it (#s-9-band) name no smell; the smell sheet #how-2 and the opener (#s-1 with its sheet #how-1) name no cancer label; the film\'s cold open (the joke) carries no kind chip',
  29: 'Money: /electric/ says one answer per case (figures, headline, card 3 and summary agree; no date before the build day; no unfilled token); home\'s money screens say the same answer (figures, headline, the month home charging breaks even, periods); /act/ ask 1 by money phase',
  30: 'No sentence of 20 or more characters twice inside one sheet, one /estimate/ section, one home or question-page screen or one question page\'s own section; only the lines of a sum (data-sum-lines) are skipped',
  31: 'Back pages: /act/ cards in order with the work card carry; /sources/ glosses and short citations; /about/ entry first',
  32: 'Print: /print/poster/ and /print/brief/ print on one A4 page each, nothing cut off, the poster\'s engine band inside the page',
  33: 'Deep links into /estimate/ and /evidence/ land on their target and show it on load (390 × 844)',
  34: 'Question pages: the words line after the answer screen matches the visible words; "What you can do now", then 下一題, then sharing; the stand-back line at most twice; the answer\'s headline in the first window (phone and upright tablet, 標準, 大, 特大), the question at least as large, the words in the page\'s column on an upright tablet',
  35: 'D6 on /questions/smell/: cancer labels only inside #labels; no smell word in #labels or its sheet',
};
/** @type {Map<number, { id: number, title: string, status: 'pass'|'fail'|'skipped', problems: {page: string, text: string}[], notes: string[] }>} */
const results = new Map();
const result = (n) => {
  if (!results.has(n)) results.set(n, { id: n, title: TITLES[n], status: 'pass', problems: [], notes: [] });
  return results.get(n);
};
const fail = (n, page, text) => {
  const r = result(n);
  r.status = 'fail';
  if (!r.problems.some((x) => x.page === page && x.text === text)) r.problems.push({ page, text });
};
const note = (n, text) => result(n).notes.push(text);
async function check(n, fn) {
  if (!run(n)) return;
  result(n);
  try {
    await fn();
  } catch (e) {
    fail(n, '—', `the check itself crashed: ${e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : e}`);
  }
}
const cut = (s, n = 90) => {
  s = String(s).replace(/\s+/g, ' ').trim();
  return s.length > n ? `${s.slice(0, n - 1)}…` : s;
};

// ============================================================================================
// Reading the build
// ============================================================================================
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'", hellip: '…', ndash: '–', mdash: '—', middot: '·', times: '×', micro: 'µ', sup3: '³', copy: '©', rarr: '→', larr: '←', darr: '↓', uarr: '↑' };
const decode = (s) =>
  s == null
    ? ''
    : String(s).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+\d*);/gi, (m, e) => {
        if (e[0] === '#') {
          const cp = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
          return Number.isFinite(cp) ? String.fromCodePoint(cp) : m;
        }
        return ENT[e.toLowerCase()] ?? m;
      });

const BLOCK = new Set('address article aside blockquote body caption dd details dialog div dl dt fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hr li main nav ol p pre section summary table tbody thead tfoot tr td th ul legend option select button label output'.split(' '));
const SKIP = new Set(['script', 'style', 'template', 'head']);
const attr = (el, name) => (el.attributes && name in el.attributes ? decode(el.attributes[name]) : undefined);
const has = (el, name) => !!el.attributes && name in el.attributes;
const classes = (el) => (attr(el, 'class') ?? '').split(/\s+/).filter(Boolean);

function* elements(node) {
  for (const c of node.children ?? []) {
    if (c.type === ELEMENT_NODE) {
      yield c;
      yield* elements(c);
    }
  }
}
function textOf(node, { svgText = true } = {}) {
  let out = '';
  const walk = (n) => {
    for (const c of n.children ?? []) {
      if (c.type === TEXT_NODE) out += decode(c.value);
      else if (c.type === ELEMENT_NODE && !SKIP.has(c.name)) {
        if (!svgText && (c.name === 'svg' || c.name === 'title' || c.name === 'desc')) continue;
        if (BLOCK.has(c.name) || c.name === 'br') out += ' ';
        walk(c);
        if (BLOCK.has(c.name)) out += ' ';
      }
    }
  };
  walk(node);
  return out.replace(/\s+/g, ' ').trim();
}
const closest = (el, pred) => {
  for (let n = el; n && n.type === ELEMENT_NODE; n = n.parent) if (pred(n)) return n;
  return null;
};
// HowSheet (lane B) renders <details data-how-sheet id="how-n"> › [data-how-panel]
const isSheet = (el) => has(el, 'data-how-sheet') || has(el, 'data-how-panel') || has(el, 'data-sheet');
const isHidden = (el) => has(el, 'hidden') || attr(el, 'aria-hidden') === 'true';

/** Split a page's text into block-level segments, each with the flags of its context. */
function segmentsOf(doc) {
  const segs = [];
  let buf = '';
  let ctx = null;
  let lastParent = null;
  const flush = () => {
    const t = buf.replace(/\s+/g, ' ').trim();
    if (t && ctx) segs.push({ text: t, ...ctx });
    buf = '';
  };
  const walk = (n, flags) => {
    for (const c of n.children ?? []) {
      if (c.type === TEXT_NODE) {
        if (!ctx || ctx.el !== flags.el) {
          flush();
          ctx = { ...flags };
        }
        const t = decode(c.value);
        // two numbers from different inline elements (e.g. axis ticks in spans) are two numbers
        if (lastParent !== n && /\d$/.test(buf) && /^\d/.test(t)) buf += ' ';
        buf += t;
        lastParent = n;
      } else if (c.type === ELEMENT_NODE && !SKIP.has(c.name)) {
        if (c.name === 'title' && closest(c, (x) => x.name === 'svg')) continue; // accessible name, read as alt
        // an estimate (EstimateValue) is its own segment, so the words around it are judged apart from it
        // struck text (<s>, <del>) is a claim quoted to be refused ("we no longer say …"): its own segment, flagged
        const block = BLOCK.has(c.name) || c.name === 'br' || c.name === 'svg' || c.name === 's' || c.name === 'del' || attr(c, 'data-kind') === 'estimate';
        const f = {
          el: block ? c : flags.el,
          heading: /^h[1-3]$/.test(c.name) ? Number(c.name[1]) : flags.heading,
          inSheet: flags.inSheet || isSheet(c),
          inSvg: flags.inSvg || c.name === 'svg',
          hidden: flags.hidden || isHidden(c),
          inEstimate: flags.inEstimate || attr(c, 'data-kind') === 'estimate',
          inChart: flags.inChart || has(c, 'data-chart') || has(c, 'data-chart-axis'),
          struck: flags.struck || c.name === 's' || c.name === 'del',
        };
        if (block) flush();
        walk(c, f);
        if (block) {
          flush();
          ctx = null;
        }
      }
    }
  };
  walk(doc, { el: doc, heading: 0, inSheet: false, inSvg: false, hidden: false, inEstimate: false, inChart: false, struck: false });
  flush();
  return segs;
}

function routeOf(file) {
  const rel = relative(DIST, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
}
function htmlFiles(dir, out = []) {
  for (const f of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, f.name);
    if (f.isDirectory()) {
      if (f.name !== '_astro') htmlFiles(p, out);
    } else if (f.name.endsWith('.html')) out.push(p);
  }
  return out;
}

/** The public base path, from the home page's canonical link (what canonical links and the sitemap print). */
function canonicalBase() {
  const html = readFileSync(join(DIST, 'index.html'), 'utf8');
  const m = /<link\b[^>]*rel=["']?canonical["']?[^>]*href=["']([^"']+)["']/i.exec(html) || /<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']?canonical/i.exec(html);
  if (!m) return '/';
  try {
    return new URL(decode(m[1])).pathname.replace(/\/?$/, '/');
  } catch {
    return '/';
  }
}
/**
 * The base path the build was made for: where its own links and files point (the /_astro/
 * folder). A build with no SITE_URL is served from / but prints the live address
 * (likelylabs.com/scooterair/) in its canonical links, so the two can differ.
 */
function detectBase() {
  if (opt('base')) return `/${opt('base').replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/');
  const html = readFileSync(join(DIST, 'index.html'), 'utf8');
  const m = /(?:href|src)=["'](\/[^"']*?)_astro\//i.exec(html);
  return m ? m[1].replace(/\/?$/, '/') : canonicalBase();
}
const BASE = detectBase();
/** The base canonical links and the sitemap use (the live path; equal to BASE in a deploy build). */
const CANON = opt('base') ? BASE : canonicalBase();

const pages = htmlFiles(DIST)
  .sort()
  .map((file) => {
    const html = readFileSync(file, 'utf8');
    const doc = parse(html);
    const route = routeOf(file);
    const locale = route === '/en/' || route.startsWith('/en/') ? 'en' : 'zh-TW';
    const neutral = locale === 'en' ? route.slice(3) || '/' : route;
    const els = [...elements(doc)];
    const refresh = els.find((e) => e.name === 'meta' && (attr(e, 'http-equiv') ?? '').toLowerCase() === 'refresh');
    const canonical = els.find((e) => e.name === 'link' && (attr(e, 'rel') ?? '').split(/\s+/).includes('canonical'));
    const robots = els.find((e) => e.name === 'meta' && (attr(e, 'name') ?? '').toLowerCase() === 'robots');
    const ids = new Set(els.flatMap((e) => [attr(e, 'id'), e.name === 'a' ? attr(e, 'name') : undefined].filter(Boolean)));
    const alts = [];
    for (const e of els) {
      for (const a of ['alt', 'aria-label', 'aria-description', 'title', 'placeholder']) {
        const v = attr(e, a);
        if (v && v.trim() && !(e.name === 'link' || e.name === 'meta' || e.name === 'html')) alts.push({ where: a, text: v.trim(), el: e });
      }
      if (e.name === 'title' && closest(e, (x) => x.name === 'svg')) alts.push({ where: 'svg title', text: textOf(e), el: e });
    }
    const meta = [];
    for (const e of els) {
      if (e.name === 'title' && !closest(e, (x) => x.name === 'svg')) meta.push({ where: '<title>', text: textOf(e) });
      if (e.name === 'meta') {
        const key = (attr(e, 'name') ?? attr(e, 'property') ?? '').toLowerCase();
        if (/description|^og:|^twitter:|keywords|application-name/.test(key) && attr(e, 'content')) meta.push({ where: `meta ${key}`, text: attr(e, 'content') });
      }
    }
    return {
      file,
      route,
      locale,
      neutral,
      html,
      doc,
      els,
      ids,
      segs: segmentsOf(doc),
      alts,
      meta,
      redirect: refresh ? { refresh: attr(refresh, 'content') ?? '', canonical: canonical ? attr(canonical, 'href') : undefined } : null,
      noindex: !!robots && /noindex/i.test(attr(robots, 'content') ?? ''),
    };
  });
const byRoute = new Map(pages.map((p) => [p.route, p]));
const LOC = ['zh-TW', 'en'];
const prefix = (locale) => (locale === 'en' ? '/en' : '');
const label = (p) => p.route;

// registry and estimate, loaded the way check-copy loads copy (Node strips the types)
const load = async (p) => import(pathToFileURL(resolve(root, p)).href);
let registry = null;
let seriesMod = null;
let estimateMod = null;
const loadNotes = [];
try {
  registry = await load('src/data/facts.ts');
} catch (e) {
  loadNotes.push(`src/data/facts.ts could not be loaded (${String(e.message).split('\n')[0]})`);
}
try {
  seriesMod = await load('src/data/series.ts');
} catch (e) {
  loadNotes.push(`src/data/series.ts could not be loaded (${String(e.message).split('\n')[0]})`);
}
try {
  estimateMod = await load('src/data/estimate.ts');
} catch (e) {
  loadNotes.push(`src/data/estimate.ts could not be loaded (${String(e.message).split('\n')[0]})`);
}
// K sentences: the brief's, plus lane B's (src/i18n/ui.ts → kSentences) when published
const kSentences = brief.kSentences.map((k) => ({ ...k, text: { 'zh-TW': [...k.text['zh-TW']], en: [...k.text.en] } }));
try {
  const ui = await load('src/i18n/ui.ts');
  const pub = ui.kSentences;
  const list = Array.isArray(pub) ? pub : pub && typeof pub === 'object' ? Object.entries(pub).map(([id, text]) => ({ id, text })) : [];
  for (const p of list) {
    const k = kSentences.find((x) => x.id === String(p.id).match(/^K\d/)?.[0]);
    if (!k || !p.text) continue;
    for (const l of LOC) if (typeof p.text[l] === 'string' && !k.text[l].includes(p.text[l])) k.text[l].push(p.text[l]);
  }
} catch {
  /* the brief's own K sentences still apply */
}

// ============================================================================================
// 1 · Banned strings
// ============================================================================================
await check(1, () => {
  const rules = brief.bannedRules;
  for (const p of pages) {
    const channels = [
      ...p.segs.map((s) => ({ where: s.hidden ? 'text (hidden)' : 'text', text: s.text })),
      ...p.alts.map((a) => ({ where: a.where, text: a.text })),
      ...p.meta,
    ];
    const seen = new Set();
    for (const c of channels)
      for (const r of rules) {
        const m = r.re.exec(c.text);
        if (!m) continue;
        const key = `${c.where}|${m[0]}|${c.text}`;
        if (seen.has(key)) continue;
        seen.add(key);
        fail(1, label(p), `[${c.where}] 「${m[0]}」 in: ${cut(c.text)}`);
      }
    // an unfilled template token in the built text, with or without a space inside it ({reds}, {pm25}, {GENERAL_EN},
    // {red lights}): SPEC-R3A step 2 found a token renamed by a word rule and printed as is
    for (const c of channels) {
      const m = /\{[A-Za-z][A-Za-z0-9_ ]{0,30}\}/.exec(c.text);
      if (m) fail(1, label(p), `[${c.where}] unfilled token 「${m[0]}」 in: ${cut(c.text)}`);
    }
    // M82 (SPEC-R3A): one printed form per language for a phone. English prints "(0X) XXX-XXXX"
    // (opening-view phoneText); the agency's own form (02-2339-0129, 082-336823) is Chinese only.
    // 0800 lines keep their own form; a URL is not text.
    if (p.locale === 'en')
      for (const c of channels) {
        const m = /(?<![\d\/=.\w-])0(?!800-)\d{1,3}-\d{3,4}-?\d{3,4}(?![\d-])/.exec(c.text.replace(/https?:\/\/\S+/g, ''));
        if (m) fail(1, label(p), `[${c.where}] phone in the agency's form 「${m[0]}」 (English prints (0X) XXX-XXXX) in: ${cut(c.text)}`);
      }
  }
});

// ============================================================================================
// 2 · K sentences
// ============================================================================================
await check(2, () => {
  const counts = { 'zh-TW': 0, en: 0 };
  const allowed = (k, p, seg) => k.pages.includes(p.neutral) || (k.pages.includes('sheet') && seg?.inSheet);
  for (const p of pages) {
    if (p.redirect) continue;
    const units = [...p.segs.map((s) => ({ s, text: s.text, where: 'text' })), ...p.alts.map((a) => ({ s: null, text: a.text, where: a.where })), ...p.meta.map((m) => ({ s: null, text: m.text, where: m.where }))];
    for (const u of units) {
      const { stray, kHits } = brief.kScan(u.text, p.locale, kSentences);
      counts[p.locale] += stray.length + kHits.length;
      for (const x of stray) fail(2, label(p), `[${u.where}] 「${x.trigger}」 outside any K sentence: ${cut(u.text)}`);
      for (const h of kHits) {
        const k = kSentences.find((x) => x.id === h.id);
        if (!allowed(k, p, u.s)) fail(2, label(p), `[${u.where}] ${h.id} is not allowed on this page (allowed: ${k.pages.join(', ')}): ${cut(u.text)}`);
      }
    }
  }
  for (const l of LOC) {
    note(2, `${l}: ${counts[l]} occurrence(s) site-wide (budget ${brief.kBudget})`);
    if (counts[l] > brief.kBudget) fail(2, `(${l}, all pages)`, `${counts[l]} occurrences of the "not measured" wording; at most ${brief.kBudget}`);
  }
});

// ============================================================================================
// 3 · Banned claims
// ============================================================================================
await check(3, () => {
  const rules = brief.claimRules.filter((r) => r.check === 3);
  for (const p of pages) {
    // a struck-through claim ("we no longer say …", "what we will not say") is quoted to be refused
    const units = [...p.segs.filter((s) => !s.struck).map((s) => ({ text: s.text, heading: s.heading, where: s.heading ? `h${s.heading}` : 'text' })), ...p.alts.map((a) => ({ text: a.text, heading: 0, where: a.where })), ...p.meta.map((m) => ({ text: m.text, heading: m.where === '<title>' ? 1 : 0, where: m.where }))];
    for (const u of units)
      for (const r of rules) {
        if (r.locale !== p.locale) continue;
        if (r.scope === 'headline' && !u.heading) continue;
        const m = r.re.exec(u.text);
        if (m) fail(3, label(p), `[${u.where}] ${r.id} 「${m[0]}」 in: ${cut(u.text)}`);
      }
  }
});

// ============================================================================================
// 4 · Estimated values
// ============================================================================================
const AIR_UNIT = '(ppm|ppb|µg\\/m³|μg\\/m³|µg\\/m3|μg\\/m3|ug\\/m3|微克|mg\\/m³|mg\\/m3)';
const NUM = '\\d[\\d,]*(?:\\.\\d+)?';
const JOIN = '(?:\\s*(?:到|至|–|—|-|~|～|to|and|or|、|,|，|·|・|‧|\\/)\\s*(?:約|about)?\\s*)';
const AIR_RE = new RegExp(`(?<![A-Za-z.\\d])(${NUM}(?:${JOIN}${NUM})*)\\s*${AIR_UNIT}`, 'g');
// words that mark a number as the site's own estimate (the chip's word, and what 4.2 rule 5 makes it say)
const ESTIMATE_WORDS = { 'zh-TW': /推估|算出來|多出來|我們算/, en: /\bEstimate\b|\bour estimate\b|worked out|\badded by (the|these|this)\b/ };

await check(4, () => {
  let total = 0;
  for (const p of pages) {
    if (p.redirect) continue;
    const zh = p.locale === 'zh-TW';
    for (const el of p.els.filter((e) => attr(e, 'data-kind') === 'estimate')) {
      total++;
      const t = textOf(el);
      const lacks = [];
      const under = zh ? /不到/.test(t) : /\bunder\b/i.test(t);
      if (!under && !(zh ? /約/.test(t) : /\babout\b/i.test(t))) lacks.push(zh ? '約' : '"about"');
      if (!under && !(zh ? /到|至/.test(t) : /\bto\b/i.test(t))) lacks.push('a range');
      // inline parts run together in textOf ("ppmEstimateHow do we know?"), so no word boundary here
      if (!(zh ? /推估/.test(t) : /estimate/i.test(t))) lacks.push(zh ? 'the 推估 chip' : 'the Estimate chip');
      // a way to /estimate/#…: a link inside, or a button / #how link whose sheet links there
      const inner = [el, ...elements(el)];
      const linksThere = (n) => [n, ...elements(n)].some((x) => x.name === 'a' && /estimate\/#/.test(attr(x, 'href') ?? ''));
      let reach = inner.some((x) => x.name === 'a' && /estimate\/#/.test(attr(x, 'href') ?? ''));
      if (!reach) {
        if (inner.some((x) => /estimate\/#/.test(attr(x, 'data-how') ?? ''))) reach = true;
        const targets = inner.flatMap((x) => [attr(x, 'aria-controls'), attr(x, 'data-sheet-target'), attr(x, 'data-opens'), x.name === 'a' ? (attr(x, 'href') ?? '').match(/^#(.+)/)?.[1] : undefined, has(x, 'data-sheet') && attr(x, 'data-sheet') ? attr(x, 'data-sheet') : undefined].filter(Boolean));
        reach = targets.some((id) => {
          const t = p.els.find((x) => attr(x, 'id') === id);
          return t && linksThere(t);
        });
        if (!reach) {
          const det = closest(el, (x) => x.name === 'details' || isSheet(x) || x.name === 'article');
          if (det && det.name !== 'article' && linksThere(det)) reach = true;
        }
      }
      if (!reach) lacks.push('a link or button that reaches /estimate/#…');
      if (lacks.length) fail(4, label(p), `[data-kind=estimate] lacks ${lacks.join(', ')}: 「${cut(t, 70)}」`);
    }
    // an estimated air number printed bare, outside any [data-kind=estimate]
    for (const s of p.segs) {
      if (s.inEstimate || s.inSvg || s.inChart || !ESTIMATE_WORDS[p.locale].test(s.text)) continue;
      AIR_RE.lastIndex = 0;
      const m = AIR_RE.exec(s.text);
      if (m) fail(4, label(p), `estimated number printed bare (not in [data-kind=estimate]): 「${m[0]}」 in: ${cut(s.text, 70)}`);
    }
  }
  note(4, `${total} [data-kind="estimate"] element(s) on the site`);
  if (!total) fail(4, '(all pages)', 'no element carries data-kind="estimate"; EstimateValue (lane B) must emit it');
});

// ============================================================================================
// 5 · Air numbers
// ============================================================================================
await check(5, () => {
  const exact = new Set(); // numbers as published (estimate.ts literals, numbers in fact texts)
  const raw = []; // raw values, matched after rounding to the printed decimals
  const walk = (v, into, depth = 0, seen = new Set()) => {
    if (depth > 12 || v == null) return;
    if (typeof v === 'number' && Number.isFinite(v)) return void into(v);
    if (typeof v === 'string') {
      for (const m of v.matchAll(/\d[\d,]*(?:\.\d+)?/g)) into(Number(m[0].replace(/,/g, '')));
      return;
    }
    if (typeof v === 'function' || typeof v !== 'object' || seen.has(v)) return;
    seen.add(v);
    for (const x of Array.isArray(v) ? v : Object.values(v)) walk(x, into, depth + 1, seen);
  };
  if (estimateMod) for (const [k, v] of Object.entries(estimateMod)) if (typeof v !== 'function') walk(v, (n) => exact.add(n));
  if (registry?.facts)
    for (const f of Object.values(registry.facts)) {
      walk(f.data, (n) => raw.push(n));
      walk([f.display, f.statement, f.caveat], (n) => exact.add(n));
    }
  if (seriesMod?.series) walk(seriesMod.series, (n) => raw.push(n));
  if (!estimateMod) {
    // fall back to the published fields of results.json (adult nose, 1.5 m)
    const res = JSON.parse(readFileSync(join(root, 'research/estimate/results.json'), 'utf8'));
    for (const s of res.scenarios ?? []) for (const pol of ['co', 'benzene', 'pm25']) for (const part of ['increment', 'total']) walk(s.result?.[pol]?.[part]?.['h1.5'], (n) => raw.push(n));
    note(5, 'estimate.ts not loadable: compared with results.json (published fields)');
  }
  if (!registry) note(5, 'registry not loadable: compared with the estimate only');
  const decimals = (s) => (s.includes('.') ? s.split('.')[1].length : 0);
  const sig1 = (n) => (n === 0 ? 0 : Number(n.toPrecision(1)));
  const ok = (s) => {
    const n = Number(s.replace(/,/g, ''));
    if (exact.has(n)) return true;
    const d = decimals(s);
    return raw.some((a) => Number(a.toFixed(d)) === n || sig1(a) === n);
  };
  let seen = 0;
  for (const p of pages) {
    if (p.redirect) continue;
    for (const s of p.segs) {
      AIR_RE.lastIndex = 0;
      for (const m of s.text.matchAll(AIR_RE)) {
        const nums = m[1].match(/\d[\d,]*(?:\.\d+)?/g) ?? [];
        for (const n of nums) {
          seen++;
          if (!ok(n)) fail(5, label(p), `${n} ${m[2]} is in neither estimate.ts nor the registry: 「${cut(s.text, 70)}」`);
        }
      }
    }
  }
  note(5, `${seen} air number(s) printed beside ppm, ppb, µg/m³ or mg/m³; ${exact.size} published and ${raw.length} raw values to compare with`);
  for (const n of loadNotes) note(5, n);
});

// ============================================================================================
// 6 · Caveats
// ============================================================================================
const sheetTextCache = new Map();
/**
 * Each sheet on a page (details[data-how-sheet], or an outermost [data-sheet]): its normalized
 * text and its own fact list, the ids in `data-fact` on it or on any element inside it.
 */
const sheetTexts = (p) => {
  if (!sheetTextCache.has(p))
    sheetTextCache.set(
      p,
      p.els
        .filter((e) => has(e, 'data-how-sheet') || (has(e, 'data-sheet') && !closest(e.parent, (x) => has(x, 'data-how-sheet') || has(x, 'data-sheet'))))
        .map((e) => ({ text: brief.kNorm(textOf(e)).replaceAll('臺', '台'), facts: new Set([e, ...elements(e)].flatMap((x) => (attr(x, 'data-fact') ?? '').split(/[\s,]+/).filter(Boolean))) })),
    );
  return sheetTextCache.get(p);
};
/** Sentences of a reader text (the split of src/lib/sentences.ts sentencesOf; checks 6 and 30). */
const sentenceSplit = (t) => t.split(/(?<=[。！？][」』）”’]?)(?![」』）”’])|(?<=[.!?][”’")\]]?)\s+(?=\S)/u);
await check(6, () => {
  if (!registry?.facts) return void fail(6, '—', `the registry could not be loaded: ${loadNotes.join('; ')}`);
  let marked = 0;
  for (const p of pages) {
    if (p.redirect) continue;
    const used = new Set(p.els.flatMap((e) => (attr(e, 'data-fact') ?? '').split(/[\s,]+/).filter(Boolean)));
    marked += used.size;
    // reader-facing Chinese writes 台 (HowSheet prints registry text through readerText); the
    // registry keeps official names such as 平臺, so compare both sides after 臺 → 台
    const tai = (x) => x.replaceAll('臺', '台');
    const sheetText = tai(brief.kNorm(p.segs.filter((s) => s.inSheet).map((s) => s.text).join(' ')));
    const pageText = tai(brief.kNorm(p.segs.map((s) => s.text).join(' ')));
    for (const id of used) {
      const f = registry.facts[id];
      if (!f) {
        fail(6, label(p), `data-fact="${id}" names no fact in the registry`);
        continue;
      }
      if (!f.requiresCaveat || !f.caveat) continue;
      const c = tai(brief.kNorm(f.caveat[p.locale] ?? ''));
      if (!c) continue;
      if (sheetText.includes(c)) continue;
      // A sheet prints a caveat sentence by sentence and leaves out a sentence it already says
      // (SPEC-PAGES §Q0.6, ui/HowSheet): the caveat is shown when every one of its sentences is
      // said inside one and the same sheet, and that sheet is one whose own fact list (data-fact on
      // it or inside it) holds this fact (MERGE-RULINGS M32): sentences scattered over another
      // sheet do not count.
      const parts = sentenceSplit(f.caveat[p.locale] ?? '').map((x) => tai(brief.kNorm(x))).filter(Boolean);
      if (parts.length && sheetTexts(p).some((t) => t.facts.has(id) && parts.every((x) => t.text.includes(x)))) continue;
      fail(6, label(p), `${id}: its caveat is ${pageText.includes(c) ? 'on the page but not in a sheet' : 'missing'} (「${cut(f.caveat[p.locale], 50)}」)`);
    }
  }
  note(6, `${marked} fact use(s) marked with data-fact across the site`);
  if (!marked) fail(6, '(all pages)', 'no element carries data-fact, so no page says which facts it prints; KindChip / HowSheet (lane B) must emit data-fact="<fact id>"');
});

// ============================================================================================
// 7 · Structure
// ============================================================================================
const ROUTES = ['/', '/90/', '/questions/', '/questions/smell/', '/questions/my-child/', '/questions/app/', '/questions/one-red-light/', '/questions/rider/', '/questions/beside-me/', '/questions/mask/', '/estimate/', '/evidence/', '/sources/', '/act/', '/about/', '/electric/', '/print/poster/', '/print/brief/'];
const REDIRECTS = { '/questions/how-much/': '/questions/smell/', '/questions/electric/': '/electric/', '/unmeasured/': '/estimate/', '/problem/': '/questions/' };
const ABSENT = ['/styleguide/', '/styleguide-art/'];
const HASH_MAP = { '/unmeasured/': { ask: 'measure' } };

function fileFor(pathname) {
  if (!pathname.startsWith(BASE)) return null;
  const rel = decodeURIComponent(pathname.slice(BASE.length));
  const f = join(DIST, rel);
  if (rel === '' || rel.endsWith('/')) return existsSync(join(f, 'index.html')) ? join(f, 'index.html') : null;
  if (existsSync(f) && statSync(f).isFile()) return f;
  if (existsSync(join(f, 'index.html'))) return join(f, 'index.html');
  return null;
}
function redirectTarget(p) {
  const m = /url=(.+)$/i.exec(p.redirect?.refresh ?? '');
  return m ? m[1].trim().replace(/^['"]|['"]$/g, '') : p.redirect?.canonical;
}

await check(7, () => {
  for (const l of LOC) {
    for (const r of ROUTES) {
      const route = `${prefix(l)}${r}`;
      const p = byRoute.get(route);
      if (!p) fail(7, route, 'route is missing from the build');
      else if (p.redirect) fail(7, route, `should be a page, but is a redirect to ${redirectTarget(p)}`);
    }
    for (const [from, to] of Object.entries(REDIRECTS)) {
      const route = `${prefix(l)}${from}`;
      const p = byRoute.get(route);
      const want = `${CANON}${prefix(l).slice(1) ? 'en/' : ''}${to.slice(1)}`;
      if (!p) {
        fail(7, route, `redirect page is missing (should redirect to ${want})`);
        continue;
      }
      if (!p.redirect) {
        fail(7, route, `should be a redirect page to ${want}, but is a full page`);
        continue;
      }
      let canon = null;
      try {
        canon = p.redirect.canonical ? new URL(p.redirect.canonical).pathname : null;
      } catch {
        /* reported below */
      }
      if (canon !== want) fail(7, route, `redirect's canonical link is ${p.redirect.canonical ?? 'missing'}; should end in ${want}`);
      if (!p.noindex) fail(7, route, 'redirect page lacks <meta name="robots" content="noindex">');
      // a redirect with a link preview previews as the page it lands on (SPEC-MEDIA C5, MERGE-RULINGS M41): its
      // og:title, og:description, og:url and og:image are the target page's own, whatever that page says
      const ogOf = (q, k) => q.meta.find((m) => m.where === `meta og:${k}`)?.text;
      if (ogOf(p, 'title') !== undefined) {
        const tp = byRoute.get(`${prefix(l)}${to}`);
        if (!tp || tp.redirect) fail(7, route, `redirect has a link preview, but its target ${want} is not a built page`);
        else for (const k of ['title', 'description', 'url', 'image']) if (ogOf(p, k) !== ogOf(tp, k)) fail(7, route, `redirect og:${k} is “${ogOf(p, k) ?? 'missing'}”; the page it lands on (${tp.route}) says “${ogOf(tp, k) ?? 'missing'}”`);
      }
    }
    // a question page shows the share card its link preview carries (ShareBlock looks the PNG up by
    // card.file, without the ?v= of card.wide; MERGE-RULINGS M47): the same picture, as an <img>
    for (const p of pages.filter((q) => !q.redirect && q.locale === l && /^\/questions\/[^/]+\/$/.test(q.neutral))) {
      const og = p.meta.find((m) => m.where === 'meta og:image')?.text;
      if (!og) continue;
      const u = new URL(og);
      const want = `${u.pathname.startsWith(CANON) ? u.pathname.slice(CANON.length) : u.pathname.replace(/^\//, '')}${u.search}`;
      const imgs = p.els.filter((e) => e.name === 'img').map((e) => (attr(e, 'src') ?? '').replace(/^https?:\/\/[^/]+/, '').replace(BASE, '').replace(/^\//, ''));
      if (!imgs.includes(want)) fail(7, p.route, `the page does not show its share card ${want} (its og:image); ShareBlock found no file for it`);
    }
    for (const r of ABSENT) {
      const route = `${prefix(l)}${r}`;
      if (byRoute.has(route) || existsSync(join(DIST, route.slice(1)))) fail(7, route, 'the style guide is in the production build');
    }
  }
  // dead links and anchors
  const origin = 'http://site.invalid';
  const seen = new Set();
  for (const p of pages) {
    const pageUrl = new URL(`${BASE.replace(/\/$/, '')}${p.route}`, origin);
    for (const a of p.els.filter((e) => e.name === 'a' && has(e, 'href'))) {
      const href = attr(a, 'href').trim();
      if (!href || /^(mailto:|tel:|javascript:|data:|sms:)/i.test(href) || href.startsWith('#:~:')) continue;
      let u;
      try {
        u = new URL(href, pageUrl);
      } catch {
        fail(7, label(p), `unparseable link ${href}`);
        continue;
      }
      if (u.origin !== origin) {
        // absolute links to this site's own address count as internal
        continue;
      }
      const key = `${p.route}|${u.pathname}${u.hash}`;
      if (seen.has(key)) continue;
      seen.add(key);
      if (!u.pathname.startsWith(BASE)) {
        fail(7, label(p), `link outside the base path ${BASE}: ${href}`);
        continue;
      }
      const f = fileFor(u.pathname);
      if (!f) {
        fail(7, label(p), `dead link: ${href}`);
        continue;
      }
      const hash = decodeURIComponent(u.hash.slice(1));
      if (!hash || hash === 'top' || !f.endsWith('.html')) continue;
      let target = pages.find((x) => x.file === f);
      let h = hash;
      if (target?.redirect) {
        const map = HASH_MAP[target.neutral] ?? {};
        h = map[h] ?? h;
        const t = redirectTarget(target);
        const tf = t ? fileFor(new URL(t, new URL(`${BASE.replace(/\/$/, '')}${target.route}`, origin)).pathname) : null;
        target = tf ? pages.find((x) => x.file === tf) : null;
      }
      if (target && !target.ids.has(h)) fail(7, label(p), `dead anchor: ${href} (no id="${h}" on ${target.route})`);
    }
  }
  note(7, `${seen.size} distinct internal link(s) checked, with their anchors`);
  // the sitemap lists only indexable pages
  const maps = readdirSync(DIST).filter((f) => /^sitemap-\d+\.xml$/.test(f));
  if (!maps.length) fail(7, '/sitemap-index.xml', 'no sitemap-N.xml in the build');
  for (const m of maps) {
    for (const [, loc] of readFileSync(join(DIST, m), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
      let path;
      try {
        path = new URL(decode(loc)).pathname;
      } catch {
        fail(7, m, `bad <loc> ${loc}`);
        continue;
      }
      const route = path.startsWith(CANON) ? `/${path.slice(CANON.length)}` : path;
      const p = byRoute.get(route);
      if (!p) fail(7, m, `sitemap lists ${route}, which is not in the build`);
      else if (p.redirect) fail(7, m, `sitemap lists the redirect page ${route}`);
      else if (p.noindex) fail(7, m, `sitemap lists the noindex page ${route}`);
      else if (/styleguide/.test(route)) fail(7, m, `sitemap lists the style guide ${route}`);
    }
  }
});

// ============================================================================================
// 8 · Removed things in src/
// ============================================================================================
await check(8, () => {
  const re = /\bEmptyChart\b|kind=["'{]?\s*["']?unmeasured["']|kind:\s*["']unmeasured["']|\bhatchBand\b|\bstandIn\b/;
  const scan = (dir) => {
    for (const f of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, f.name);
      if (f.isDirectory()) scan(p);
      else if (/\.(astro|ts|tsx|js|mjs|css|json|md)$/.test(f.name)) {
        const lines = readFileSync(p, 'utf8').split('\n');
        const hits = lines.map((l, i) => [i + 1, l]).filter(([, l]) => re.test(l));
        if (hits.length) fail(8, relative(root, p), `${hits.length} line(s), first at ${hits[0][0]}: 「${cut(hits[0][1].match(re)[0], 40)}」`);
      }
    }
  };
  scan(join(root, 'src'));
});

// ============================================================================================
// 9 (static part) and 17 · home screens, scenes
// ============================================================================================
const CJK = /[㐀-鿿豈-﫿]/;
// Words per screen are counted the way brief 6.5 and lane B's src/components/ui/screen-limits.ts
// count them: Han characters only (digits, Latin letters, units and punctuation are free), and of
// the variants that follow a switch (`data-when-<name>="<value>"`, one shown at a time) only the
// longest. Chips inside a slot are labels, not words of the sentence, and are not counted.
const HAN = /[㐀-䶿一-鿿豈-﫿]/g;
const hanCount = (t) => (t.match(HAN) ?? []).length;
// band: the IARC card's band after screen 9 (MERGE-RULINGS M24), an added cap; it counts toward the
// page like any other content.
// share: the floor of check 10, per language like every other budget here (MERGE-RULINGS M25, the
// lead's signed change). The screen and page limits already allow English 20% more height than
// Chinese for the same pictures (1,020 against 850; 14,760 against 12,300), and the share floor did
// not; English met 45% before only because picture captions sat inside the picture boxes and were
// counted as picture.
const HEIGHT_BUDGET = { 'zh-TW': { page: 12300, screen: 850, band: 430, share: 0.45 }, en: { page: 14760, screen: 1020, band: 520, share: 0.4 } };
const countChars = (t) => hanCount(t.replace(/\|/g, ''));
function longestHan(el) {
  const groups = new Map(); // name → Map(value → han count)
  let base = 0;
  const walk = (n) => {
    for (const c of n.children ?? []) {
      if (c.type === TEXT_NODE) base += hanCount(decode(c.value));
      else if (c.type === ELEMENT_NODE && !SKIP.has(c.name)) {
        if (has(c, 'data-chip')) continue;
        const when = Object.keys(c.attributes ?? {}).find((k) => k.startsWith('data-when-'));
        if (when) {
          const g = groups.get(when) ?? groups.set(when, new Map()).get(when);
          const n2 = hanCount(textOf(c));
          for (const v of String(attr(c, when)).split(/\s+/).filter(Boolean)) g.set(v, (g.get(v) ?? 0) + n2);
          continue;
        }
        walk(c);
      }
    }
  };
  walk(el);
  for (const g of groups.values()) base += Math.max(0, ...g.values());
  return base;
}
const homeScreens = (p) => p.els.filter((e) => e.name === 'article' && has(e, 'data-screen'));
await check(9, () => {
  for (const l of LOC) {
    const p = byRoute.get(`${prefix(l)}/`);
    if (!p) {
      fail(9, `${prefix(l)}/`, 'home page missing');
      continue;
    }
    const screens = homeScreens(p);
    if (screens.length !== 15) {
      const articles = p.els.filter((e) => e.name === 'article').length;
      const h2 = p.els.filter((e) => e.name === 'h2').length;
      fail(9, label(p), `${screens.length} article[data-screen] element(s); exactly 15 required (the page has ${articles} <article> and ${h2} <h2>)`);
    }
    if (l !== 'zh-TW') continue;
    screens.forEach((a, i) => {
      const h = [...elements(a)].find((e) => e.name === 'h2');
      const ht = h ? textOf(h) : '';
      if (!h) fail(9, label(p), `screen ${i + 1} has no <h2>`);
      else if (longestHan(h) > 22) fail(9, label(p), `screen ${i + 1} headline has ${longestHan(h)} Chinese characters (max 22): ${ht}`);
      const b = [...elements(a)].find((e) => has(e, 'data-screen-body') || classes(e).includes('screen__body'));
      if (!b) fail(9, label(p), `screen ${i + 1} has no body (.screen__body)`);
      else if (longestHan(b) > 45) fail(9, label(p), `screen ${i + 1} body has ${longestHan(b)} Chinese characters (max 45; longest variant): ${cut(textOf(b))}`);
    });
  }
});

await check(17, () => {
  let scenes = 0;
  for (const p of pages) {
    if (p.redirect) continue;
    const zh = p.locale === 'zh-TW';
    // a scene is lane C's <figure class="scene"> (SceneFrame), or anything marked data-scene
    for (const el of p.els.filter((e) => has(e, 'data-scene') || (e.name === 'figure' && classes(e).includes('scene')))) {
      scenes++;
      const name = `${attr(el, 'data-scene') || attr(el, 'id') || classes(el).filter((c) => c !== 'scene')[0] || el.name}`;
      const inner = [el, ...elements(el)];
      const labelled = (attr(el, 'aria-labelledby') ?? '').split(/\s+/).filter(Boolean).map((id) => p.els.find((x) => attr(x, 'id') === id)).filter(Boolean).map((x) => textOf(x));
      const names = [
        ...inner.map((x) => attr(x, 'aria-label')),
        ...inner.filter((x) => x.name === 'img').map((x) => attr(x, 'alt')),
        ...inner.filter((x) => x.name === 'title').map((x) => textOf(x)),
        ...labelled,
      ].filter(Boolean);
      const okName = names.some((n) => (zh ? /示意圖/.test(n) : /illustration/i.test(n)));
      if (!okName) fail(17, label(p), `scene ${name}: alt text does not say ${zh ? '示意圖' : '"illustration"'}${names.length ? ` (it says 「${cut(names[0], 50)}」)` : ' (no alt text)'}`);
      // the tag: lane B's IllustrationTag ([data-illustration-tag]) on the picture, printed by the scene
      // (tag="street" | "body") or by <Screen illustration>
      const box = closest(el.parent, (x) => has(x, 'data-screen-picture') || classes(x).includes('screen__pic')) ?? el;
      const tags = [box, ...elements(box)].filter((x) => has(x, 'data-illustration-tag')).map((x) => textOf(x));
      const okTag = tags.some((t) => (zh ? /示意圖/.test(t) : /illustration/i.test(t)));
      if (!okTag) fail(17, label(p), `scene ${name}: no tag ([data-illustration-tag] 示意圖｜廢氣其實大多看不見 / 示意圖・不是醫學圖) on the picture`);
    }
  }
  note(17, `${scenes} scene(s) on the site (figure.scene or [data-scene])`);
  if (!scenes) fail(17, '(all pages)', 'no scene (figure.scene from SceneFrame, or [data-scene]) on any page');
});

// 27 · The owner's update of 2026-11-28 (claims-policy main-path-no-co, no-drinks-can; statements-smell
// must-not 3). (a) On the main path (home, the question pages, the print brief and poster) no text,
// alt, aria-label, title or meta description names carbon monoxide, CO, its guideline or ppm (also
// spelled out: 百萬分之幾, "parts per million"); no sheet is an exception (D7, Update 5). (b) No page compares anything with a drinks can. (c) No view (a screen's
// visible part, one sheet, one print page, one link section of /evidence/) holds both a seconds-long
// benzene level and the 1-hour reference level. On /evidence/ a seconds-long level is also a fact row
// of the smell-chemicals step's `seconds` group, and the reference is also a row of its `averages`
// group, the hour-stayers' row, or the words "1-hour reference" (SPEC-PAGES §V2, §K.1 #8).
// ============================================================================================
const MAIN_PATH_ROUTES = ['/', '/90/', '/questions/', '/questions/smell/', '/questions/my-child/', '/questions/app/', '/questions/one-red-light/', '/questions/rider/', '/questions/beside-me/', '/questions/mask/', '/print/brief/', '/print/poster/'];
const mainPath = await load('src/lib/main-path.ts');
const canRule = (await load('src/data/claims-policy.ts')).claimRules['no-drinks-can'];
const canRe = { 'zh-TW': new RegExp(canRule.patterns['zh-TW'].join('|')), en: new RegExp(canRule.patterns.en.join('|'), 'i') };
const SECONDS_SLOTS = new Set(['sim.smell.benzeneJust', 'sim.smell.benzeneSeconds']);
const simMod = await load('src/data/simulation.ts');
const smellGroups = (await load('src/data/facts-smell.ts')).smellEvidenceGroups;
const SECONDS_ROWS = new Set(smellGroups.seconds);
const REFERENCE_ROWS = new Set([...smellGroups.averages, 'sim-benzene-stayers-1h']);
const REFERENCE_WORDS = { 'zh-TW': /1\s*小時(的)?參考值/, en: /1-hour reference/i };
await check(27, () => {
  const textsOf = (p) => [...p.segs.filter((x) => !x.struck).map((x) => ({ where: 'text', text: x.text, el: x.el })), ...p.alts, ...p.meta.filter((m) => /description|<title>/.test(m.where))];
  // (a)
  for (const l of LOC) {
    for (const r of MAIN_PATH_ROUTES) {
      const p = byRoute.get(`${prefix(l)}${r}`);
      if (!p || p.redirect) continue;
      for (const u of textsOf(p)) {
        const w = mainPath.mainPathWord(u.text);
        if (w) fail(27, label(p), `[${u.where}] 「${w}」 on the main path: ${cut(u.text)}`);
      }
    }
  }
  // (d) the home page names no scooter company (SPEC-HERO §1.3; claims-policy policy-record-no-company):
  // its opener, every sheet and every other screen, alt text and link preview included. The two money
  // screens and their sheets (#s-12, #s-13, #how-12, #how-13) name makers and models because a price
  // comparison needs them (M39); they are left out, and nothing else is.
  for (const l of LOC) {
    const p = byRoute.get(`${prefix(l)}/`);
    if (!p || p.redirect) continue;
    const money = new Set(['s-12', 's-13', 'how-12', 'how-13']);
    let read = 0;
    // every meta tag, not only the description and <title>: og:title, og:image:alt and twitter:* are the link preview
    const homeTexts = [...textsOf(p), ...p.meta.filter((m) => !/description|<title>/.test(m.where))];
    for (const u of homeTexts) {
      if (u.el && closest(u.el, (y) => money.has(attr(y, 'id') ?? ''))) continue;
      read += 1;
      const w = mainPath.homeCompanyWord(u.text);
      if (w) fail(27, label(p), `[${u.where}] 「${w}」: the home page names no scooter company outside its two money screens: ${cut(u.text)}`);
    }
    if (!byRoute.get(`${prefix(l)}/`)?.els.some((e) => attr(e, 'id') === 'how-1-why')) fail(27, label(p), 'no #how-1-why (the opener sheet’s dated record) to read for (d)');
    note(27, `${label(p)}: ${read} text(s) read for (d), the money screens left out`);
  }
  // (b)
  for (const p of pages) {
    if (p.redirect) continue;
    for (const u of textsOf(p)) {
      const m = canRe[p.locale].exec(u.text);
      if (m) fail(27, label(p), `[${u.where}] 「${m[0]}」: amounts are given in grams, never as drinks cans: ${cut(u.text)}`);
    }
  }
  // (c)
  const refPpb = String(simMod.sim.benzene.reference_ppb);
  const views = [];
  for (const p of pages) {
    if (p.redirect) continue;
    if (/^(\/en)?\/print\//.test(p.route)) views.push({ p, el: p.doc, name: 'print page', skipSheets: false });
    for (const e of p.els) {
      if (e.name === 'article' && has(e, 'data-screen')) views.push({ p, el: e, name: `screen #${attr(e, 'id')}`, skipSheets: true });
      else if (has(e, 'data-how-sheet')) views.push({ p, el: e, name: `sheet #${attr(e, 'id')}`, skipSheets: false });
      else if (/^(\/en)?\/evidence\/$/.test(p.route) && e.name === 'section' && /^link-\d$/.test(attr(e, 'id') ?? '')) views.push({ p, el: e, name: `section #${attr(e, 'id')}`, skipSheets: false, evidence: true });
    }
  }
  let n = 0;
  for (const v of views) {
    const inside = [...elements(v.el)].filter((e) => !v.skipSheets || !closest(e, (x) => x !== v.el && isSheet(x)));
    const seconds = inside.some((e) => SECONDS_SLOTS.has(attr(e, 'data-slot') ?? ''));
    let ref = inside.some((e) => attr(e, 'data-chart') === 'sim-above' && [...elements(e)].some((x) => attr(x, 'data-panel') === 'benzene')) || inside.some((e) => e.type === ELEMENT_NODE && (e.children ?? []).some((c) => c.type === TEXT_NODE && new RegExp(`(^|[^\\d.])${refPpb.replace('.', '\\.')}\\s*ppb`).test(decode(c.value))));
    if (v.evidence) {
      const rows = inside.filter((e) => attr(e, 'id')).map((e) => attr(e, 'id'));
      const secondsRow = rows.find((id) => SECONDS_ROWS.has(id));
      const refRow = rows.find((id) => REFERENCE_ROWS.has(id));
      const refWords = inside.some((e) => e.type === ELEMENT_NODE && (e.children ?? []).some((c) => c.type === TEXT_NODE && REFERENCE_WORDS[v.p.locale].test(decode(c.value))));
      if ((seconds || secondsRow) && (ref || refRow || refWords)) {
        n += 1;
        fail(27, label(v.p), `${v.name}: a seconds-long benzene level (${secondsRow ? `row #${secondsRow}` : 'a seconds slot'}) and a longer-time reference (${refRow ? `row #${refRow}` : refWords ? 'the words "1-hour reference"' : `${refPpb} ppb`}) in one link section`);
        continue;
      }
    }
    n += 1;
    if (seconds && ref) fail(27, label(v.p), `${v.name}: a seconds-long benzene level and the 1-hour reference level (${refPpb} ppb) in one view`);
  }
  note(27, `${n} view(s) read for (c)`);
});

// 28 · D6 (Update 5, SPEC-HOME §B9). The IARC hazard card sits in a band of its own right after home
// screen 9 (years later; MERGE-RULINGS M24), so nothing in that band, on that screen, in its sheet
// #how-9, its picture's alt text or its labels names a smell; and the screen 2 sheet (#how-2), which
// is about the smell, names no cancer label. A sheet is read as one visual unit with its screen, and
// the band as one of its own. Text, alt, aria-label and svg titles are all read.
// ============================================================================================
const D6_SMELL = /聞|味道|刺鼻|臭|smell|odou?r|pungent|stink/i;
const D6_CANCER = /致癌|IARC|第1類|cancer|Group 1/i;
await check(28, () => {
  for (const l of LOC) {
    const p = byRoute.get(`${prefix(l)}/`);
    if (!p || p.redirect) {
      fail(28, `${prefix(l)}/`, 'home page not built');
      continue;
    }
    const unit = (id) => p.els.find((e) => attr(e, 'id') === id);
    const inside = (root) => [...p.segs.filter((x) => x.el && closest(x.el, (y) => y === root)), ...p.alts.filter((x) => x.el && closest(x.el, (y) => y === root))];
    const s9 = unit('s-9');
    const how9 = unit('how-9');
    const band9 = unit('s-9-band');
    if (!s9) fail(28, label(p), 'no #s-9');
    if (!how9) fail(28, label(p), 'no #how-9');
    if (!band9) fail(28, label(p), 'no #s-9-band (the IARC card band after screen 9)');
    let n = 0;
    for (const root of [s9, how9 && !closest(how9, (y) => y === s9) ? how9 : null, band9].filter(Boolean))
      for (const u of inside(root)) {
        n += 1;
        const m = D6_SMELL.exec(u.text);
        if (m) fail(28, label(p), `[#${attr(root, 'id')} ${u.where ?? 'text'}] 「${m[0]}」 on the screen with the IARC card: ${cut(u.text)}`);
      }
    const how2 = unit('how-2');
    if (!how2) fail(28, label(p), 'no #how-2');
    else
      for (const u of inside(how2)) {
        const m = D6_CANCER.exec(u.text);
        if (m) fail(28, label(p), `[#how-2 ${u.where ?? 'text'}] 「${m[0]}」 in the smell sheet: ${cut(u.text)}`);
      }
    // the opener (SPEC-HERO §1.4): screen 1 and its sheet are one visual unit and say "smell" (the
    // perfume, the joke's record): no cancer label in either, the picture's alt and labels included
    for (const id of ['s-1', 'how-1']) {
      const root = unit(id);
      if (!root) {
        fail(28, label(p), `no #${id}`);
        continue;
      }
      if (id === 'how-1' && closest(root, (y) => attr(y, 'id') === 's-1')) continue; // read with #s-1
      for (const u of inside(root)) {
        n += 1;
        const m = D6_CANCER.exec(u.text);
        if (m) fail(28, label(p), `[#${id} ${u.where ?? 'text'}] 「${m[0]}」 on the opener, which says smell: ${cut(u.text)}`);
      }
    }
    note(28, `${label(p)}: ${n} text(s) read on #s-9, #how-9, #s-9-band, #s-1 and #how-1`);
  }
  // the film's cold open says the opener's joke and its turn: no kind chip (官方 / Official…) under a joke
  // (SPEC-HERO §1.1); its transcript line is data-line="smell"
  for (const l of LOC) {
    const p = byRoute.get(`${prefix(l)}/90/`);
    if (!p || p.redirect) continue;
    const line = p.els.find((e) => attr(e, 'data-line') === 'smell');
    if (!line) fail(28, label(p), 'no transcript line data-line="smell" (the cold open)');
    else if ([...elements(line)].some((e) => has(e, 'data-chip'))) fail(28, label(p), 'the cold open’s transcript line (the joke) carries a kind chip: a chip under a joke makes it look official');
  }
});

// ============================================================================================
// Browser checks
// ============================================================================================
// ---- 29. Money (SPEC-MONEY §17.2): /electric/ and /act/ say one answer -------------------------
// /electric/: every variant of the opening carries its figures (data-op-car, -five, -month); its
// headline and summary say the verdicts those figures give (1,000 元 band, verdictOf); no date item
// before the build day except a county's closed programme; no unfilled token, doubled unit, −0 or
// the known template defects. /act/: ask 1 and the policy card's reason have a variant for every
// money phase, and the rider card carries the inspection line with its fine.
// (Home's price and monthly screens and their equality with the opening: SPEC-MONEY round 2.)
await check(29, () => {
  const band = (x) => (x <= -1000 ? 'less' : x <= 1000 ? 'same' : 'more');
  const dayWords = { 'zh-TW': { less: '車價比燃油機車便宜', same: '車價和燃油機車差不多', more: '車價比燃油機車貴' }, en: { less: 'costs less to buy', same: 'about the same to buy', more: 'costs more to buy' } };
  const fiveWords = {
    'zh-TW': { less: /騎五年(反而|也|較)?省/, more: /騎五年(反而|也|較)?貴/, same: /騎五年差不多|都和燃油機車差不多/ },
    en: { less: /less over five years/, more: /more over five years/, same: /about the same over five years|both to buy and over five years/ },
  };
  const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
  for (const l of LOC) {
    const p = byRoute.get(`${prefix(l)}/electric/`);
    if (!p) {
      fail(29, `${prefix(l)}/electric/`, 'page missing');
      continue;
    }
    const built = (p.html.match(/"builtOn":"(\d{4}-\d{2}-\d{2})"/) ?? [])[1];
    const variants = [...p.html.matchAll(/data-op-case="([a-z]+-\d+-[a-z]+)"[^>]*>([\s\S]*?)(?=<div class="op-variant|<p class="op-chip)/g)];
    if (variants.length !== 16) fail(29, label(p), `the opening prints ${variants.length} variants, not 16`);
    for (const [, key, body] of variants) {
      const m = body.match(/data-op-car="(-?\d+)" data-op-five="(-?\d+)" data-op-month="(-?\d+)"/);
      if (!m) {
        fail(29, label(p), `variant ${key} carries no data-op-car / -five / -month`);
        continue;
      }
      const [car, five] = [Number(m[1]), Number(m[2])];
      const h2 = (p.html.match(/<h2 id="op-ans-title"[\s\S]*?<\/h2>/) ?? [''])[0];
      const head = strip((h2.match(new RegExp(`data-op-head="${key}"[^>]*>([\\s\\S]*?)(?=<span class="op-head__v|</h2>)`)) ?? [])[1] ?? '');
      if (!head) fail(29, label(p), `variant ${key}: no headline`);
      else if (!(band(car) === 'same' && band(five) === 'same') && !head.includes(dayWords[l][band(car)])) fail(29, label(p), `variant ${key}: headline 「${cut(head)}」 does not say ${band(car)} to buy (car ${car})`);
      if (head && !fiveWords[l][band(five)].test(head)) fail(29, label(p), `variant ${key}: headline 「${cut(head)}」 does not say ${band(five)} over five years (five ${five})`);
      // the headline rule's limit, on every printed variant (SPEC-MONEY §17.2; home prints the same call)
      if (head && l === 'zh-TW' && hanCount(head.replace(/\|/g, '')) > 22) fail(29, label(p), `variant ${key}: headline has ${hanCount(head)} Chinese characters (max 22): ${cut(head)}`);
      const summary = strip((p.html.match(new RegExp(`data-op-summary="${key}"[^>]*>([\\s\\S]*?)(?=<span data-when-scrap|</a>)`)) ?? [])[1] ?? '');
      const flat = (x) => x.replace(/&[a-z#0-9]+;|\s+/gi, '');
      // (the Chinese summary line keeps one colon, the lead's: there the headline's own colon is a comma; r3b finding 12)
      const asSaid = (x) => (l === 'zh-TW' ? x.replace(/：/g, '，') : x);
      if (head && summary && !flat(summary).includes(asSaid(flat(head).replace(/\|/g, '')))) fail(29, label(p), `variant ${key}: the summary line does not carry the headline`);
      if (l === 'zh-TW' && summary.includes('：')) fail(29, label(p), `variant ${key}: the summary line has a colon of its own (one colon, the lead's)`);
      // card 3's lead follows the five-year verdict
      const lead = { 'zh-TW': { less: '電動機車比較省：', more: '燃油機車比較省：', same: '兩種差不多：' }, en: { less: 'The electric scooter costs less:', more: 'The gasoline scooter costs less:', same: 'About the same:' } }[l][band(five)];
      if (!strip(body).includes(lead)) fail(29, label(p), `variant ${key}: card 3 does not lead with 「${lead}」 (five ${five})`);
    }
    for (const [, kind, date] of p.html.matchAll(/data-date-kind="([a-z-]+)" data-date="(\d{4}-\d{2}-\d{2})"/g)) {
      if (built && date < built && kind !== 'local-ended' && kind !== 'gogoro-filing') fail(29, label(p), `date item ${kind} ${date} is before the build day ${built}`);
    }
    const text = strip(p.html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, ''));
    for (const [re, what] of [
      [/\{[a-zA-Z]+\}/, 'an unfilled {token}'],
      [/\bundefined\b|\bNaN\b/, 'undefined / NaN'],
      [/−0 元|−NT\$0\b/, '−0'],
      [/元\s*元|NT\$\s*NT\$/, 'a doubled unit'],
      [/方案」方案|名額：名額|差距變小/, 'a known template defect'],
    ]) {
      const m = text.match(re);
      if (m) fail(29, label(p), `${what}: 「${cut(text.slice(Math.max(0, m.index - 30), m.index + 40))}」`);
    }
  }
  // home's two money screens (SPEC-MONEY §17.2): the same answer as the /electric/ opening. The
  // default case (新北市, a scooter to scrap, 300 km) is printed on both pages; home's price screen
  // carries data-hm-* on its figure box, the opening data-op-* on each variant.
  for (const l of LOC) {
    const h = byRoute.get(`${prefix(l)}/`);
    const e = byRoute.get(`${prefix(l)}/electric/`);
    if (!h || !e) continue;
    const box = h.html.match(/data-hm-box data-hm-car="(-?\d+)" data-hm-five="(-?\d+)" data-hm-month="(-?\d+)" data-hm-kind="([a-z]+)"(?: data-hm-cross="(\d+)")? data-hm-period="(\d{4}-\d{2}-\d{2})"/);
    if (!box) {
      fail(29, label(h), 'the price screen carries no data-hm-car / -five / -month / -kind / -period on [data-hm-box]');
      continue;
    }
    const variant = (key) => (e.html.match(new RegExp(`data-op-case="${key}"[^>]*>([\\s\\S]*?)(?=<div class="op-variant|<p class="op-chip)`)) ?? [])[1] ?? '';
    const op = variant('yes-300-no').match(/data-op-car="(-?\d+)" data-op-five="(-?\d+)" data-op-month="(-?\d+)" data-op-kind="([a-z]+)"(?: data-op-cross="(\d+)")?/);
    if (!op) fail(29, label(e), 'the opening has no default variant yes-300-no with data-op-*');
    else if ([1, 2, 3, 4, 5].some((i) => (box[i] ?? '') !== (op[i] ?? ''))) fail(29, label(h), `price screen car/five/month/kind/cross ${box.slice(1, 6).join('/')} ≠ the /electric/ opening's ${op.slice(1, 6).join('/')}`);
    // the headline: one call on both pages (compared without tags and phrase marks)
    const flat = (x) => strip(x).replace(/\|/g, '').replace(/[\s\u00a0\u2060]+/g, '');
    const hh = flat((h.html.match(/<h2[^>]*id="s-12-h"[^>]*>([\s\S]*?)<\/h2>/) ?? [])[1] ?? '');
    const oh = flat((e.html.match(/data-op-head="yes-300-no"[^>]*>([\s\S]*?)(?=<span class="op-head__v|<\/h2>)/) ?? [])[1] ?? '');
    if (!hh || hh !== oh) fail(29, label(h), `price screen headline 「${cut(hh)}」 ≠ the /electric/ answer title 「${cut(oh)}」`);
    // the line under the monthly bars: the month the cheapest home-charged scooter breaks even is card 3's
    const under = h.html.match(/data-hm-under[^>]*data-hm-ocar="(-?\d+)"(?: data-hm-ocross="(\d+)")?/);
    const opYes = variant('yes-300-yes').match(/data-op-car="(-?\d+)" data-op-five="(-?\d+)" data-op-month="(-?\d+)" data-op-kind="([a-z]+)"(?: data-op-cross="(\d+)")?/);
    if (!under) fail(29, label(h), 'the line under the monthly bars carries no data-hm-ocar');
    else if (opYes && (under[1] !== opYes[1] || (under[2] ?? '') !== (opYes[5] ?? ''))) fail(29, label(h), `the line under the monthly bars says car ${under[1]}, month ${under[2] ?? '—'}; the /electric/ opening charged at home says ${opYes[1]}, ${opYes[5] ?? '—'}`);
    // what the reader sees says the same figures as the hooks (a view bug cannot print another number):
    // the figure is |car|, the quiet line |five| (unless the five years are "about the same"), and the
    // line under the monthly bars its price gap |ocar| and break-even month ocross
    const fmt = (n) => Math.abs(Number(n)).toLocaleString('en-US');
    const tagText = (re) => strip((h.html.match(re) ?? [])[1] ?? '');
    const figText = tagText(/<div class="h-fig" data-hm-fig[^>]*>([\s\S]*?)<\/div>/);
    if (Number(box[1]) !== 0 && !new RegExp(`(^|[^\\d,])${fmt(box[1])}($|[^\\d,])`).test(figText)) fail(29, label(h), `the price screen's figure 「${cut(figText)}」 does not show ${fmt(box[1])} (data-hm-car ${box[1]})`);
    const quietText = tagText(/<p data-hm-quiet13>([\s\S]*?)<\/p>/);
    if (band(Number(box[2])) !== 'same' && !quietText.includes(fmt(box[2]))) fail(29, label(h), `the price screen's quiet line 「${cut(quietText)}」 does not show ${fmt(box[2])} (data-hm-five ${box[2]})`);
    const underText = tagText(/<p class="h-under-note" data-hm-under[^>]*>([\s\S]*?)<\/p>/);
    if (under && !underText.includes(fmt(under[1]))) fail(29, label(h), `the line under the monthly bars 「${cut(underText)}」 does not show ${fmt(under[1])} (data-hm-ocar ${under[1]})`);
    if (under?.[2]) {
      const said = (underText.match(l === 'en' ? /\bmonth (\d+)/ : /第\s*(\d+)\s*個月/) ?? [])[1];
      if (said !== under[2]) fail(29, label(h), `the line under the monthly bars says month ${said ?? '—'}; data-hm-ocross is ${under[2]}`);
    }
    // the same periods: home's table and the opening's
    const json = (id, page) => {
      try {
        return JSON.parse((page.html.match(new RegExp(`<script type="application/json" id="${id}">([\\s\\S]*?)</script>`)) ?? [])[1] ?? 'null');
      } catch {
        return null;
      }
    };
    const hp = json('hm-data', h)?.D?.periods?.map((x) => x.from);
    const ep = json('op-data', e)?.S?.periods?.map((x) => x.from);
    if (!hp || !ep) fail(29, label(h), 'could not read the period starts of home (#hm-data) and the opening (#op-data)');
    else if (hp.join() !== ep.join()) fail(29, label(h), `home's periods start ${hp.join(', ')}; the opening's ${ep.join(', ')}`);
    // ...and in every period, not only the build day's: for the default county, each scrapping
    // answer and distance, home's cell equals the opening's case that cannot charge at home, and the
    // cell's home-charged case (the line under the monthly bars) equals the opening's that can
    // (SPEC-MONEY §17.2: "assert equal per period"). Both pages print these tables as JSON.
    const HD = json('hm-data', h)?.D;
    const ES = json('op-data', e)?.S;
    if (HD && ES && hp && ep && hp.join() === ep.join()) {
      const county = HD.defaults?.county;
      HD.periods.forEach((per, i) => {
        const cases = ES.cases?.[ES.periods[i].t];
        const ids = HD.tables?.[per.t]?.cells?.[county];
        if (!cases || !ids) return fail(29, label(h), `period ${per.from}: no table for ${county} on home or on the opening`);
        for (const scrap of ['yes', 'no'])
          for (const km of HD.km) {
            const c = HD.cells[ids[scrap]?.[km]];
            const no = cases[`${scrap}-${km}-no`];
            const yes = cases[`${scrap}-${km}-yes`];
            if (!c || !no || !yes) {
              fail(29, label(h), `period ${per.from}: ${scrap}-${km} is missing on home or on the opening`);
              continue;
            }
            const a = [c.car, c.five, c.month, c.kind, c.cross ?? ''].join('/');
            const b = [no.car, no.five, no.month, no.kind, no.crossMonth ?? ''].join('/');
            if (a !== b) fail(29, label(h), `period ${per.from}, ${scrap}-${km}: home car/five/month/kind/cross ${a} ≠ the opening's ${b}`);
            const o = c.o ?? {};
            const ao = [o.car, o.five, o.kind, o.cross ?? ""].join("/");
            const bo = [yes.car, yes.five, yes.kind, yes.crossMonth ?? ""].join("/");
            if (ao !== bo) fail(29, label(h), `period ${per.from}, ${scrap}-${km}: home's charged-at-home case car/five/kind/cross ${ao} ≠ the opening's ${bo}`);
          }
      });
    }
    // no date item before the build day, except a closed county programme and Gogoro's filing cut-off
    if (box[6]) for (const [, kind, date] of h.html.matchAll(/data-date-kind="([a-z-]+)" data-date="(\d{4}-\d{2}-\d{2})"/g)) if (date < box[6] && kind !== 'local-ended' && kind !== 'gogoro-filing') fail(29, label(h), `date item ${kind} ${date} is before the build day ${box[6]}`);
    // every wording the two screens can print, not only the build day's (SPEC-MONEY §17.2): the price
    // screen's body (plate × white-plate band) ≤ 45, its quiet line ≤ 30, the monthly headline ≤ 22 and
    // body ≤ 45 Chinese characters. A money token adds its unit (元), a distance or count only digits.
    const HP = json('hm-data', h);
    if (l === 'zh-TW' && HP?.H?.s13 && HP?.H?.s14) {
      const S13 = HP.H.s13;
      const S14 = HP.H.s14;
      const money = new Set(['n', 'same', 'hi', 'gasMonth']);
      const filled = (t) => String(t ?? '').replace(/\{(\w+)\}/g, (_, k) => (money.has(k) ? '1 元' : '1'));
      const han = (t) => countChars(filled(t));
      const bodies = { heavy: 'bodyWhiteSwap', light: 'bodyGreenSwap', small: 'bodySmallSwap' };
      const whites = { more: 'whiteLineMore', less: 'whiteLineLess', same: 'whiteLineSame' };
      const seenBody = new Set();
      for (const c of HP.D?.cells ?? []) seenBody.add(`${c.p}|${c.white ? c.white.dv : ''}`);
      for (const k of seenBody) {
        const [plate, dv] = k.split('|');
        const t = `${S13[bodies[plate]] ?? ''}${dv ? S13[whites[dv]] ?? '' : ''}`;
        if (!S13[bodies[plate]]) fail(29, label(h), `no price-screen body for plate ${plate}`);
        else if (han(t) > 45) fail(29, label(h), `price-screen body (${plate}, white ${dv || '—'}) has ${han(t)} Chinese characters (max 45)`);
      }
      for (const k of ['quiet', 'quietLess', 'quietSame']) if (han(S13[k]) > 30) fail(29, label(h), `price-screen ${k} has ${han(S13[k])} Chinese characters (max 30)`);
      for (const k of ['headline', 'headlineOne']) if (han(S14[k]) > 22) fail(29, label(h), `monthly ${k} has ${han(S14[k])} Chinese characters (max 22)`);
      for (const k of ['bodyMore', 'bodyLess', 'bodySame']) if (han(S14[k]) > 45) fail(29, label(h), `monthly ${k} has ${han(S14[k])} Chinese characters (max 45)`);
    }
    // the quiet line of the two screens is a quiet line (≤ 30 Chinese characters)
    if (l === 'zh-TW')
      for (const a of homeScreens(h).filter((x) => ['12', '13'].includes(String(attr(x, 'data-n'))))) {
        const q = [...elements(a)].find((x) => classes(x).includes('screen__quiet'));
        if (q && longestHan(q) > 30) fail(29, label(h), `screen ${attr(a, 'data-n')} quiet line has ${longestHan(q)} Chinese characters (max 30)`);
      }
    const text = strip(h.html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, ''));
    for (const [re, what] of [
      [/\{[a-zA-Z]+\}/, 'an unfilled {token}'],
      [/\bundefined\b|\bNaN\b/, 'undefined / NaN'],
      [/−0 元|−NT\$0\b/, '−0'],
      [/元\s*元|NT\$\s*NT\$/, 'a doubled unit'],
      [/方案」方案|名額：名額|差距變小/, 'a known template defect'],
    ]) {
      const m = text.match(re);
      if (m) fail(29, label(h), `${what}: 「${cut(text.slice(Math.max(0, m.index - 30), m.index + 40))}」`);
    }
  }
  for (const l of LOC) {
    const p = byRoute.get(`${prefix(l)}/act/`);
    if (!p) continue;
    const policy = (p.html.match(/id="policy"[\s\S]*?id="asks"/) ?? [''])[0];
    for (const w of ['static', 'A', 'B C', 'D']) if (!policy.includes(`data-money-when="${w}"`)) fail(29, label(p), `the policy card's reason has no "${w}" variant`);
    const asks = (p.html.match(/id="asks"[\s\S]*?<\/ol>/) ?? [''])[0];
    for (const w of ['static', 'A', 'B C', 'D']) if (!asks.includes(`data-money-when="${w}"`)) fail(29, label(p), `ask 1 has no "${w}" variant`);
    const ride = strip((p.html.match(/id="ride"[\s\S]*?<\/section>/) ?? [''])[0]);
    if (!(l === 'en' ? /fine is NT\$\d/ : /罰 \d[\d,]* 元/).test(ride)) fail(29, label(p), 'the rider card has no inspection line with its fine');
  }
});

// ============================================================================================
// 30 · No sentence twice in one view (SPEC-PAGES §Q0.6, §E7, §K.1 #3): inside one sheet
// ([data-how-sheet]), inside one section of /estimate/ and inside the visible part of one home
// screen, no two sentences of 20 or more characters (normalized as brief-rules kNorm: no spaces,
// punctuation or symbols) are the same. The home page is read since Update 5's back-pages merge,
// the seven question pages since round 2 (MERGE-RULINGS M23): there, as on home, the visible part
// of each screen is one view and each sheet another, and so is each section of its own after the
// screens (.q-also: /questions/smell/#how-much, /questions/my-child/#back-seat).
// ============================================================================================
const SENTENCE_ROUTES = /^(\/en)?\/((estimate|evidence)\/|questions\/(smell|one-red-light|my-child|beside-me|mask|rider|app)\/)?$/;
const QUESTION_PAGE = /^(\/en)?\/questions\/[^/]+\/$/;
/**
 * Repeats reported as notes, not failures (exact page, view and sentence; any other repeat fails).
 * Empty since the question pages' second step: /questions/smell/ screen #more no longer prints the
 * SmellStrip card's two sentences under a body that says them (the card names the two things).
 */
const SENTENCE_PENDING = [];
const ESTIMATE_ROUTE = /^(\/en)?\/estimate\/$/;
await check(30, () => {
  let views = 0;
  const sumBlocks = new Set();
  for (const p of pages) {
    if (p.redirect || !SENTENCE_ROUTES.test(p.route)) continue;
    const roots = p.els.filter((e) => has(e, 'data-how-sheet') || (ESTIMATE_ROUTE.test(p.route) && e.name === 'section' && classes(e).includes('section')) || (e.name === 'article' && has(e, 'data-screen')) || (QUESTION_PAGE.test(p.route) && e.name === 'section' && classes(e).includes('q-also')));
    for (const root of roots) {
      views += 1;
      const seen = new Map();
      for (const sg of p.segs) {
        if (sg.hidden || sg.inSvg || sg.inEstimate || sg.struck || !sg.el || !(sg.el === root || closest(sg.el, (x) => x === root))) continue;
        // the lines of a sum are not sentences: the block of a sum carries data-sum-lines (the
        // home price sheet's two sums list the same item each; WorkingSum's boxes), and only the
        // lines of a sum carry it (MERGE-RULINGS M33; the number skipped is printed below)
        const sum = closest(sg.el, (x) => has(x, 'data-sum-lines'));
        if (sum) {
          sumBlocks.add(sum);
          continue;
        }
        // prose only (a paragraph, list item or caption), not a table cell, the contents or a source
        // line: a table repeats its row labels by design
        // (a heading may say what the paragraph under it says; text hidden from the eye (.vh) is not a view;
        // inside a chart only its caption is prose: its row labels repeat by design)
        if (!['p', 'li', 'dd', 'figcaption', 'caption'].includes(sg.el.name) || closest(sg.el, (x) => ['tr', 'nav'].includes(x.name) || classes(x).includes('vh') || /frow__srcs|frow__meta|input__src|es-toc/.test(attr(x, 'class') ?? ''))) continue;
        if (closest(sg.el, (x) => has(x, 'data-chart')) && !/caption/.test(attr(sg.el, 'class') ?? '') && sg.el.name !== 'figcaption') continue;
        // a sheet inside an /estimate/ section or a home screen is its own view
        if (!has(root, 'data-how-sheet') && closest(sg.el, (x) => x !== root && has(x, 'data-how-sheet'))) continue;
        for (const sentence of sentenceSplit(sg.text)) {
          const k = brief.kNorm(sentence);
          if (k.length < 20) continue;
          if (seen.has(k)) {
            const view = has(root, 'data-how-sheet') ? `sheet #${attr(root, 'id')}` : root.name === 'article' ? `screen #${attr(root, 'id')}` : attr(root, 'id') ? `section #${attr(root, 'id')}` : `section #${attr(root, 'aria-labelledby')?.replace(/-title$/, '') ?? '?'}`;
            if (SENTENCE_PENDING.some((x) => x.route === p.route && x.view === view && brief.kNorm(x.sentence) === k)) note(30, `pending ${p.route} ${view}: said twice: 「${cut(sentence, 80)}」`);
            else fail(30, label(p), `${view}: said twice: 「${cut(sentence, 80)}」`);
            seen.set(k, seen.get(k) + 1);
          } else seen.set(k, 1);
        }
      }
    }
  }
  note(30, `${views} view(s) read (sheets, /estimate/ sections, home and question-page screens and the question pages' own sections on ${SENTENCE_ROUTES.source})`);
  // only the lines of a sum carry data-sum-lines: the home price sheet's sums (.h-work) and
  // WorkingSum (data-chart="working"); anything else with it would hide its sentences from this check
  for (const p of pages)
    for (const e of p.els)
      if (has(e, 'data-sum-lines') && !(classes(e).includes('h-work') || attr(e, 'data-chart') === 'working')) fail(30, label(p), `<${e.name} class="${attr(e, 'class') ?? ''}"> carries data-sum-lines but is not the block of a sum (.h-work or WorkingSum)`);
  // … and the block holds lines, not prose: no paragraph, list item or dd in it is a sentence of 20
  // or more characters (ending in 。！？ or a full stop; the lines of a sum end in an amount or a name).
  // The class alone is no pass: the home page has exactly one .h-work (the price sheet's two sums),
  // no other page has one, and every WorkingSum (data-chart="working") carries the attribute.
  const SENTENCE_END = /[。！？!?][」』）”’]?$|[^\d\s]\.[”’")\]]?$/u;
  for (const p of pages) {
    if (p.redirect) continue;
    const works = p.els.filter((e) => classes(e).includes('h-work'));
    const home = /^(\/en)?\/$/.test(p.route);
    if (home ? works.length !== 1 : works.length !== 0) fail(30, label(p), `${works.length} .h-work block(s) (the home page has exactly one, other pages none)`);
    for (const e of p.els) {
      if (attr(e, 'data-chart') === 'working' && !has(e, 'data-sum-lines')) fail(30, label(p), 'a WorkingSum (data-chart="working") without data-sum-lines');
      if (classes(e).includes('h-work') && !has(e, 'data-sum-lines')) fail(30, label(p), 'the .h-work block without data-sum-lines');
      if (!has(e, 'data-sum-lines')) continue;
      for (const d of elements(e)) {
        if (!['p', 'li', 'dd'].includes(d.name)) continue;
        for (const s of sentenceSplit(textOf(d))) {
          const t = s.trim();
          if (brief.kNorm(t).length >= 20 && SENTENCE_END.test(t)) fail(30, label(p), `a sentence inside a block that carries data-sum-lines (only the lines of a sum may): 「${cut(t, 80)}」`);
        }
      }
    }
  }
  note(30, `${sumBlocks.size} block(s) of a sum skipped by data-sum-lines (MERGE-RULINGS M33)`);
});

// ============================================================================================
// 31 · The back pages' structure (SPEC-PAGES §S, §AB, §T; HOW TO CHECK)
// ============================================================================================
await check(31, () => {
  const ORDER = ['walk', 'parents', 'work', 'ride', 'community', 'policy'];
  for (const l of LOC) {
    const act = byRoute.get(`${prefix(l)}/act/`);
    if (!act) fail(31, `${prefix(l)}/act/`, 'page missing');
    else {
      const cards = act.els.filter((e) => e.name === 'section' && classes(e).includes('card') && ORDER.includes(attr(e, 'id'))).map((e) => attr(e, 'id'));
      if (cards.join() !== ORDER.join()) fail(31, label(act), `cards in the order ${cards.join(', ')}; expected ${ORDER.join(', ')}`);
      const jump = act.els.filter((e) => e.name === 'a' && closest(e, (x) => classes(x).includes('jump'))).map((e) => (attr(e, 'href') ?? '').slice(1)).filter((h) => ORDER.includes(h));
      if (jump.join() !== ORDER.join()) fail(31, label(act), `chooser in the order ${jump.join(', ')}; expected ${ORDER.join(', ')}`);
      const work = act.els.find((e) => attr(e, 'id') === 'work');
      const first = work && [...elements(work)].find((e) => classes(e).includes('first'));
      const kids = first ? (first.children ?? []).filter((c) => c.type === ELEMENT_NODE) : [];
      const why = kids.findIndex((c) => [...elements(c)].some((x) => attr(x, 'data-kind') === 'estimate'));
      const care = kids.findIndex((c) => classes(c).includes('first__care'));
      if (why < 0 || care !== why + 1) fail(31, label(act), 'the work card\'s carry (.first__care) is not directly under its benzene line');
      // the benzene line ends with its sentence: no chip row between it and the carry
      if (why >= 0 && [...elements(kids[why])].some((x) => attr(x, 'data-chip') && !closest(x, (y) => attr(y, 'data-kind') === 'estimate'))) fail(31, label(act), 'the work card\'s benzene line holds a chip outside its estimate value');
      const eyebrow = act.els.find((e) => classes(e).includes('eyebrow'));
      const want = l === 'en' ? 'What you can do' : '我能做什麼';
      if (!eyebrow || textOf(eyebrow) !== want) fail(31, label(act), `eyebrow 「${eyebrow ? textOf(eyebrow) : ''}」; expected 「${want}」`);
    }
    const src = byRoute.get(`${prefix(l)}/sources/`);
    if (src) {
      let n = 0;
      for (const li of src.els.filter((e) => classes(e).includes('sx-src'))) {
        const cite = [...elements(li)].find((e) => e.name === 'cite');
        if (!cite || !attr(cite, 'lang')) continue;
        n += 1;
        if (![...elements(li)].some((e) => classes(e).includes('sx-src__tr'))) fail(31, label(src), `#${attr(li, 'id')}: a title not in the page's language has no gloss`);
      }
      note(31, `${label(src)}: ${n} foreign title(s) glossed`);
      if (/\bvan (等|et al\.)/.test(src.segs.map((x) => x.text).join(' '))) fail(31, label(src), 'a family name is cut ("van 等" / "van et al.")');
    }
    const about = byRoute.get(`${prefix(l)}/about/`);
    if (about) {
      const firstItem = about.els.find((e) => classes(e).includes('log__item'));
      if (!firstItem || attr(firstItem, 'id') !== 'correction-u5-order') fail(31, label(about), `the first corrections entry is #${firstItem ? attr(firstItem, 'id') : '—'}, not #correction-u5-order`);
    }
  }
});

// ============================================================================================
// 34 · The question pages (SPEC-PAGES §Q0.1–§Q0.3, §K.1 #1 and #2); its browser part is in
// browserChecks below
// ============================================================================================
const QUESTION_SLUGS = ['smell', 'one-red-light', 'my-child', 'beside-me', 'mask', 'rider', 'app'];
/** A word of ui.ts `words`, as the page's visible text writes it (zh, en). */
const WORD_TERMS = {
  pm25: { 'zh-TW': /PM2\.5/, en: /PM2\.5/ },
  ufp: { 'zh-TW': /超細微粒/, en: /ultrafine/i },
  ec: { 'zh-TW': /元素碳/, en: /elemental carbon/i },
  benzene: { 'zh-TW': /(?<![甲乙二])苯(?!乙烯)/, en: /\bbenzene\b/i },
  ppb: { 'zh-TW': /\bppb\b/i, en: /\bppb\b/i },
  ppm: { 'zh-TW': /\bppm\b/i, en: /\bppm\b/i },
  ug: { 'zh-TW': /微克|µg/, en: /µg|microgram/i },
};
/** The words a page must list when its visible text uses them (§Q0.1). */
const WORD_MUST = ['pm25', 'ufp', 'ec', 'ppb', 'ug'];
/** The stand-back line (CP:brief-no-distance-rule instead), in every form the site prints. */
/** How #inspection may not describe the test (SPEC-PAGES §Q6). */
const INSPECTION_IDLE = /怠速|\bidl(?:e|es|ing)\b/i;
const STAND_BACK = { 'zh-TW': /離機車遠一點，?別(站)?在車陣正後方/g, en: /farther from the scooters, not right behind them/gi };
await check(34, () => {
  for (const l of LOC)
    for (const slug of QUESTION_SLUGS) {
      const route = `${prefix(l)}/questions/${slug}/`;
      const p = byRoute.get(route);
      if (!p || p.redirect) {
        fail(34, route, 'page not built');
        continue;
      }
      const idx = (pred) => p.els.findIndex(pred);
      // (a) the words line: a closed fold after the answer screen, its words those of the visible text
      const words = p.els.find((e) => e.name === 'details' && classes(e).includes('qp-words'));
      const answer = idx((e) => attr(e, 'id') === 'answer');
      // the page's visible text outside its sheets (the words line, hidden text and sharing aside)
      const visibleText = (skip) =>
        p.segs
          .filter((sg) => !sg.hidden && !sg.inSheet && sg.el && closest(sg.el, (x) => x.name === 'main') && !closest(sg.el, (x) => x === skip || classes(x).includes('vh') || classes(x).includes('share')))
          .map((sg) => sg.text)
          .join(' ');
      if (!words) {
        // a page whose screens use none of the words has no words line (/questions/app/ since §Q7);
        // any word term in its visible text still needs one
        const vis = visibleText(null);
        const used = WORD_MUST.filter((w) => WORD_TERMS[w][l].test(vis));
        if (used.length) fail(34, label(p), `no words line (details.qp-words, SPEC-PAGES §Q0.1), and the visible text uses ${used.join(', ')}`);
        else note(34, `${label(p)}: no word term in the visible text, no words line`);
      } else {
        if (has(words, 'open')) fail(34, label(p), 'the words line is open on load (it is closed by default)');
        const at = p.els.indexOf(words);
        if (answer < 0 || at < answer || closest(words, (x) => attr(x, 'id') === 'answer')) fail(34, label(p), 'the words line is not after the #answer screen');
        if (closest(words, (x) => x.name === 'header')) fail(34, label(p), 'the words line is in the page header');
        const listed = (attr(words, 'data-words') ?? '').split(/\s+/).filter(Boolean);
        const visible = visibleText(words);
        if (!listed.length) fail(34, label(p), 'the words line lists no word');
        for (const w of listed) {
          if (!WORD_TERMS[w]) fail(34, label(p), `the words line lists "${w}", which this check does not know`);
          else if (!WORD_TERMS[w][l].test(visible)) fail(34, label(p), `the words line explains "${w}", which the page's visible text (outside its sheets) does not use`);
        }
        for (const w of WORD_MUST) if (!listed.includes(w) && WORD_TERMS[w][l].test(visible)) fail(34, label(p), `the visible text uses "${visible.match(WORD_TERMS[w][l])[0]}" but the words line does not explain it (${w})`);
      }
      if (p.els.some((e) => classes(e).includes('word-help') && closest(e, (x) => classes(x).includes('qp-head')))) fail(34, label(p), 'the words are still under the question (.qp-head .word-help), above the answer');
      // (d) /questions/rider/#inspection, its sheet included, describes the test in plain words and
      // never as 怠速 / "idle" (SPEC-PAGES §Q6; CP:no-arcade-or-idling-measurements)
      if (slug === 'rider') {
        const sec = p.els.find((e) => attr(e, 'id') === 'inspection');
        if (!sec) fail(34, label(p), 'no #inspection section');
        for (const sg of p.segs) {
          const m = sec && sg.el && closest(sg.el, (x) => x === sec) ? INSPECTION_IDLE.exec(sg.text) : null;
          if (m) fail(34, `${label(p)}#inspection`, `「${m[0]}」: ${cut(sg.text)}`);
        }
      }
      // (b) the order: page content, then "What you can do now", then 下一題, then sharing
      const act = idx((e) => classes(e).includes('q-act'));
      const next = idx((e) => classes(e).includes('q-next'));
      const share = idx((e) => e.name === 'section' && classes(e).includes('share'));
      if (act < 0) fail(34, label(p), 'no "What you can do now" box (.q-act)');
      if (next < 0) fail(34, label(p), 'no 下一題 button (.q-next)');
      if (share < 0) fail(34, label(p), 'no share block (section.share)');
      if (act >= 0 && next >= 0 && share >= 0 && !(act < next && next < share)) fail(34, label(p), 'the order is not .q-act, then .q-next, then .share');
      if (act >= 0) {
        const after = p.els.slice(act + 1).filter((e) => e.name === 'article' && has(e, 'data-screen'));
        if (after.length) fail(34, label(p), `a screen (#${attr(after[0], 'id')}) comes after "What you can do now"`);
      }
      const nexts = p.els.filter((e) => e.name === 'a' && classes(e).includes('next'));
      if (nexts.length !== 1) fail(34, label(p), `${nexts.length} next buttons (a.next); the page has one, in .q-next`);
      // the box never links where the 下一題 button right under it goes (MERGE-RULINGS M49: on the
      // last page that button is the way to /electric/)
      if (act >= 0 && nexts.length === 1) {
        // both hrefs resolved against the page's own URL, so an absolute link, a ../ link or an
        // index.html link to the same page counts as the same place; query and fragment dropped
        const path = (h) => {
          try {
            return new URL(String(h ?? ''), `https://site.invalid${route}`).pathname.replace(/\/index\.html$/, '/');
          } catch {
            return String(h ?? '').replace(/[?#].*$/, '');
          }
        };
        const box = p.els[act];
        const same = p.els.filter((e) => e.name === 'a' && closest(e, (x) => x === box) && path(attr(e, 'href')) === path(attr(nexts[0], 'href')));
        if (same.length) fail(34, label(p), `"What you can do now" links to ${path(attr(nexts[0], 'href'))}, where the 下一題 button right under it goes too`);
      }
      // (c) the stand-back line at most twice on the page
      const text = p.segs.filter((sg) => !sg.hidden).map((sg) => sg.text).join(' ');
      const n = (text.match(STAND_BACK[l]) ?? []).length;
      if (n > 2) fail(34, label(p), `the stand-back line is printed ${n} times (at most twice)`);
    }
  note(34, `${QUESTION_SLUGS.length * LOC.length} question page(s) read`);
});

// ============================================================================================
// 35 · D6 on /questions/smell/ (SPEC-PAGES §Q1, §K.1 #5): the IARC hazard sentence has a section
// of its own, #labels, after #how-much; no element outside it (screens, sheets, #how-much) names a
// cancer label, and nothing inside it or its sheet names a smell. Text, alt, aria-label and svg
// titles are read; the page's own <title> and description are main-path text and are read too.
// Enforced since the question pages' second step built #labels (§Q1).
// ============================================================================================
const D6_SMELL_PAGE_ENFORCED = true;
// §Q1's own pattern for #labels (a bare 味 too: 氣味, 廢氣味), joined with check 28's D6_SMELL
const D6_SMELL_Q = /聞|味|刺鼻|臭|smell|odou?r|pungent|stink/i;
await check(35, () => {
  let problems = 0;
  const report = (p, text) => {
    problems += 1;
    if (D6_SMELL_PAGE_ENFORCED) fail(35, label(p), text);
    else note(35, `report-only ${label(p)}: ${text}`);
  };
  for (const l of LOC) {
    const p = byRoute.get(`${prefix(l)}/questions/smell/`);
    if (!p || p.redirect) {
      fail(35, `${prefix(l)}/questions/smell/`, 'page not built');
      continue;
    }
    const labels = p.els.find((e) => attr(e, 'id') === 'labels');
    if (!labels) report(p, 'no #labels section');
    const inLabels = (el) => !!labels && !!el && !!closest(el, (y) => y === labels);
    if (labels) {
      // its place: after #how-much, before "What you can do now"; and it says what it is for
      const at = p.els.indexOf(labels);
      const howMuch = p.els.findIndex((e) => attr(e, 'id') === 'how-much');
      const act = p.els.findIndex((e) => classes(e).includes('q-act'));
      if (howMuch < 0 || at < howMuch || closest(labels, (y) => attr(y, 'id') === 'how-much')) report(p, '#labels is not after #how-much');
      if (act >= 0 && at > act) report(p, '#labels comes after "What you can do now"');
      if (!p.segs.some((x) => !x.hidden && !x.inSheet && inLabels(x.el) && D6_CANCER.test(x.text))) report(p, '#labels does not show the hazard sentence outside its sheet');
    }
    const units = [...p.segs.map((x) => ({ where: 'text', text: x.text, el: x.el })), ...p.alts];
    for (const u of units) {
      if (!u.el || !closest(u.el, (x) => x.name === 'main')) continue;
      const cancer = D6_CANCER.exec(u.text);
      if (cancer && !inLabels(u.el)) report(p, `[${u.where}] 「${cancer[0]}」 outside #labels: ${cut(u.text)}`);
      const smell = D6_SMELL_Q.exec(u.text);
      if (smell && inLabels(u.el)) report(p, `[${u.where}] 「${smell[0]}」 inside #labels: ${cut(u.text)}`);
    }
    for (const m of p.meta) {
      const cancer = D6_CANCER.exec(m.text);
      if (cancer) report(p, `[${m.where}] 「${cancer[0]}」 in the page's ${m.where}: ${cut(m.text)}`);
    }
  }
  if (!D6_SMELL_PAGE_ENFORCED) note(35, `report-only: ${problems} problem(s) above would fail it`);
});

const BROWSER = [9, 10, 11, 12, 13, 14, 15, 16, 23, 26, 32, 33, 34];
const needBrowser = BROWSER.some((n) => run(n));
if (needBrowser && STATIC) for (const n of BROWSER) if (run(n) && n !== 9 && n !== 34) result(n).status = 'skipped', note(n, '--static: not run');
if (STATIC && run(34)) note(34, '--static: the browser part (first window, sizes, tablet column) was not run');
if (needBrowser && !STATIC) {
  let chromium;
  try {
    chromium = createRequire(import.meta.url)('playwright').chromium;
  } catch {
    for (const n of BROWSER) if (run(n)) fail(n, '—', 'Playwright is not installed here (require("playwright") failed); these checks need it with Chromium');
  }
  if (chromium) await browserChecks(chromium);
}

async function browserChecks(chromium) {
  const NM = join(root, 'node_modules');
  const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.xml': 'text/xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.txt': 'text/plain', '.csv': 'text/csv', '.pdf': 'application/pdf' };
  const server = createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0].split('#')[0]);
    let f;
    if (p.startsWith('/__nm/')) f = join(NM, p.slice(6));
    else {
      if (p.startsWith(BASE)) p = `/${p.slice(BASE.length)}`;
      f = join(DIST, p);
      if (p.endsWith('/')) f = join(f, 'index.html');
    }
    if (!f.startsWith(DIST) && !f.startsWith(NM)) {
      res.writeHead(403);
      return res.end();
    }
    readFile(f, res);
  });
  const readFile = (f, res) => {
    try {
      const d = readFileSync(f);
      res.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' });
      res.end(d);
    } catch {
      res.writeHead(404);
      res.end('not found');
    }
  };
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const url = (route) => `${origin}${BASE.replace(/\/$/, '')}${route}`;
  const fontCssFile = join(NM, '@fontsource-variable/noto-sans-tc/wght.css');
  const phoneFont = !flag('no-phone-font') && existsSync(fontCssFile) ? readFileSync(fontCssFile, 'utf8').replaceAll("'Noto Sans TC Variable'", "'Noto Sans CJK TC'").replaceAll('url(./files/', `url(${origin}/__nm/@fontsource-variable/noto-sans-tc/files/`) : null;

  for (const n of BROWSER) if (run(n)) result(n);
  const browser = await chromium.launch();
  const viewPages = pages.filter((p) => !p.redirect && p.route.endsWith('/') && (!PAGES || PAGES.test(p.route)));
  const SIZES = { 標準: null, 大: '115%', 特大: '130%' };

  async function withPage(opts, fn) {
    const ctx = await browser.newContext({ viewport: { width: opts.width ?? 360, height: opts.height ?? 740 }, deviceScaleFactor: 1, javaScriptEnabled: opts.js !== false, colorScheme: opts.dark ? 'dark' : 'light', reducedMotion: opts.reduced ? 'reduce' : 'no-preference' });
    const page = await ctx.newPage();
    try {
      return await fn(page);
    } finally {
      await ctx.close();
    }
  }
  async function open(page, route, { size = null, settle = 250, js = true } = {}) {
    await page.goto(url(route), { waitUntil: 'load', timeout: 45000 });
    // addStyleTag waits for a load event that never comes with JavaScript off
    if (phoneFont && js !== false) await page.addStyleTag({ content: phoneFont }).catch(() => {});
    if (size) await page.evaluate((s) => (document.documentElement.style.fontSize = s), size);
    await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
    if (settle) await page.waitForTimeout(settle);
  }
  const each = async (n, opts, fn, list = viewPages) => {
    if (!run(n)) return;
    for (const p of list) {
      const t0 = Date.now();
      try {
        await withPage(opts, async (page) => {
          await open(page, p.route, opts);
          await fn(page, p);
        });
      } catch (e) {
        fail(n, p.route, `could not be checked: ${String(e.message).split('\n')[0]}`);
      }
      progress(`  ${n} ${p.route} ${JSON.stringify(opts)} ${Date.now() - t0} ms`);
    }
  };

  // helpers injected into every page
  const HELPERS = `
    window.__cs = {
      inClosedDetails(el) { for (let d = el.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) { if (!d.open && !(el.closest('summary') && el.closest('summary').parentElement === d)) return true; } return false; },
      sel(el) { if (!el || el.nodeType !== 1) return '?'; let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; else if (el.classList.length) s += '.' + [...el.classList].slice(0, 2).join('.'); const anc = el.parentElement && el.parentElement.closest('[id]'); return anc ? '#' + anc.id + ' ' + s : s; },
      visible(el) { if (!el || !el.getBoundingClientRect) return false; const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; if (r.right <= 0 || r.left >= innerWidth) return false; if (this.inClosedDetails(el)) return false; const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) === 0) return false; return true; },
      textNodes() { const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (!n.nodeValue.trim()) continue; const el = n.parentElement; if (!el || el.closest('script,style,noscript,template,svg title,svg desc') || this.inClosedDetails(el)) continue; const range = document.createRange(); range.selectNodeContents(n); const rects = [...range.getClientRects()].filter(r => r.width >= 1 && r.height >= 1); if (!rects.length) continue; const cs = getComputedStyle(el); if (cs.visibility === 'hidden') continue; let hiddenByClip = false; for (let a = el; a && a !== document.body; a = a.parentElement) { const s = getComputedStyle(a); if (Number(s.opacity) === 0) { hiddenByClip = true; break; } const r = a.getBoundingClientRect(); if ((s.overflow === 'hidden' || s.clip !== 'auto' || s.clipPath !== 'none') && (r.width <= 2 || r.height <= 2)) { hiddenByClip = true; break; } } if (hiddenByClip) continue; out.push({ node: n, el, rects }); } return out; },
      isBody(el) { const p = el.closest('p'); if (!p || !p.closest('main')) return false; if (p.closest('figure,figcaption,footer,header,nav,aside,table,small,label,legend,button,summary,dl,[data-how-sheet],[data-sheet],[data-illustration-tag],[role=note],svg')) return false; const cls = (x) => (x.className && typeof x.className === 'string' ? x.className : ''); for (let a = p; a && a.tagName !== 'MAIN'; a = a.parentElement) if (/quiet|caption|note|meta|label|legend|chip|badge|fine|source|src|cite|eyebrow|kicker|small|footnote|tag|hint|disclaim|caveat/i.test(cls(a))) return false; return true; },
      rgba(s) { const m = s.match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const p = m[1].split(/[ ,\\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; },
      lum(c) { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); },
      over(top, under) { const a = top.a + under.a * (1 - top.a); if (a === 0) return { r: 0, g: 0, b: 0, a: 0 }; return { r: (top.r * top.a + under.r * under.a * (1 - top.a)) / a, g: (top.g * top.a + under.g * under.a * (1 - top.a)) / a, b: (top.b * top.a + under.b * under.a * (1 - top.a)) / a, a }; },
      bg(el) { const layers = []; for (let a = el; a; a = a.parentElement) { const s = getComputedStyle(a); if (s.backgroundImage && s.backgroundImage !== 'none') return { unknown: 'background image or gradient behind it' }; const c = this.rgba(s.backgroundColor); if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; } } let base = { r: 255, g: 255, b: 255, a: 1 }; for (const l of layers.reverse()) base = this.over(l, base); return base; },
      ratio(a, b) { const x = this.lum(a), y = this.lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); },
    };`;
  const inject = (page) => page.evaluate(HELPERS);

  // ---- 9 (heights) and 10 (picture share) at 360 × 740, 標準 --------------------------------
  const homes = viewPages.filter((p) => p.neutral === '/');
  if (run(9) || run(10))
    for (const p of homes)
      await withPage({}, async (page) => {
        await open(page, p.route, { settle: 600 });
        const m = await page.evaluate(() => {
          const arts = [...document.querySelectorAll('article[data-screen]')];
          const H = document.documentElement.scrollHeight;
          let pics = [...document.querySelectorAll('article[data-screen] .screen__pic, [data-screen-picture]')];
          const hooked = pics.length > 0;
          if (!hooked) {
            const all = [...document.querySelectorAll('main svg, main img, main canvas, main video, main picture')].filter((e) => { const r = e.getBoundingClientRect(); return r.width * r.height > 20000; });
            pics = all.filter((e) => !all.some((o) => o !== e && o.contains(e)));
          }
          const iv = pics.map((e) => { const r = e.getBoundingClientRect(); return [r.top + scrollY, r.bottom + scrollY]; }).sort((a, b) => a[0] - b[0]);
          let cover = 0, end = -1;
          for (const [a, b] of iv) { if (b <= end) continue; cover += b - Math.max(a, end); end = b; }
          const bands = [...document.querySelectorAll('[data-screen-band]')].map((b) => ({ id: b.id, h: Math.round(b.getBoundingClientRect().height) }));
          return { H, screens: arts.map((a, i) => ({ i: i + 1, h: Math.round(a.getBoundingClientRect().height), id: a.id })), bands, cover: Math.round(cover), hooked };
        });
        if (run(9)) {
          // Chinese is the designed page (brief 12.2: 12,300 px, 850 a screen). English says the same
          // sentence for sentence at the same 18 px and runs about a fifth longer (measured on the built
          // page, 2026-11-26), so it has its own stated budget rather than English copy cut below the
          // Chinese (brief 6.5): the Chinese budget × 1.2, i.e. 14,760 px, 1,020 a screen.
          const B = HEIGHT_BUDGET[p.locale];
          if (m.H > B.page) fail(9, p.route, `page is ${m.H} px tall at 360 × 740 (max ${B.page.toLocaleString('en')} for ${p.locale})`);
          for (const s of m.screens) if (s.h > B.screen) fail(9, p.route, `screen ${s.i}${s.id ? ` (#${s.id})` : ''} is ${s.h} px tall (max ${B.screen} for ${p.locale})`);
          // the IARC band after screen 9 (MERGE-RULINGS M24): there, and no taller than its cap
          if (!m.bands.some((b) => b.id === 's-9-band')) fail(9, p.route, 'no band after screen 9 (#s-9-band, the IARC card)');
          for (const b of m.bands) if (b.h > B.band) fail(9, p.route, `the band #${b.id} is ${b.h} px tall (max ${B.band} for ${p.locale})`);
          note(9, `${p.route}: ${m.H} px tall, ${m.screens.length} screens`);
          note(9, `${p.route}: screens ${m.screens.map((s) => `${s.i}:${s.h}`).join(' ')}; bands ${m.bands.map((b) => `${b.id}:${b.h}`).join(' ') || 'none'}`);
        }
        if (run(10)) {
          const share = m.cover / m.H;
          note(10, `${p.route}: pictures cover ${(share * 100).toFixed(0)}% of ${m.H} px${m.hooked ? '' : ' (no Screen pictures; counted every large svg/img in main)'}`);
          // per language (MERGE-RULINGS M25): see HEIGHT_BUDGET for the reason
          const floor = HEIGHT_BUDGET[p.locale].share;
          if (share < floor) fail(10, p.route, `pictures and charts cover ${(share * 100).toFixed(1)}% of the page height (min ${floor * 100}% for ${p.locale}${p.locale === 'en' ? ': the screen and page limits allow English 20% more height than Chinese for the same pictures, so its floor is 40% (MERGE-RULINGS M25)' : ''})`);
          if (!m.hooked) fail(10, p.route, 'no screen picture (article[data-screen] .screen__pic) on the page');
        }
      });

  // ---- 9 for every reader's state of the two money screens (SPEC-MONEY §17.2): the build day's
  // default is not the only state readers see. With the page's clock set to the first day of each
  // money period (#hm-data D.periods), every county × scrapping answer × distance is drawn in the
  // page, and screens 12 and 13 must stay within the same budget as above.
  if (run(9))
    for (const p of homes) {
      const periods = (() => {
        try {
          return JSON.parse((p.html.match(/<script type="application\/json" id="hm-data">([\s\S]*?)<\/script>/) ?? [])[1] ?? 'null')?.D?.periods ?? [];
        } catch {
          return [];
        }
      })();
      if (!periods.length) {
        fail(9, p.route, 'no money periods in #hm-data: the money screens cannot be measured in each period');
        continue;
      }
      const B = HEIGHT_BUDGET[p.locale];
      for (const per of periods)
        await withPage({}, async (page) => {
          await page.clock.setFixedTime(new Date(`${per.from}T10:00:00+08:00`));
          await open(page, p.route, { settle: 400 });
          const r = await page.evaluate(async () => {
            const sel = document.querySelector('[data-hm-county]');
            const radios = (scr, name) => [...document.querySelectorAll(`#${scr} [data-pick-input="${name}"]`)];
            const h = (id) => Math.round(document.getElementById(id)?.getBoundingClientRect().height ?? 0);
            const worst = { 's-12': [0, ''], 's-13': [0, ''] };
            if (!sel) return { error: 'no county select' };
            for (const county of [...sel.options].map((o) => o.value))
              for (const scrap of radios('s-12', 'scrap'))
                for (const km of radios('s-13', 'km')) {
                  sel.value = county;
                  scrap.checked = true;
                  km.checked = true;
                  sel.dispatchEvent(new Event('change', { bubbles: true }));
                  await new Promise((res) => requestAnimationFrame(() => res()));
                  for (const id of ['s-12', 's-13']) {
                    const v = h(id);
                    if (v > worst[id][0]) worst[id] = [v, `${county}, scrap ${scrap.value}, ${km.value} km`];
                  }
                }
            return { worst };
          });
          if (r.error) return fail(9, p.route, `period ${per.from}: ${r.error}`);
          for (const [id, [v, at]] of Object.entries(r.worst)) {
            if (v > B.screen) fail(9, p.route, `period ${per.from}: money screen #${id} is ${v} px tall with ${at} (max ${B.screen} for ${p.locale})`);
            note(9, `${p.route}: period ${per.from}, tallest #${id} ${v} px (${at})`);
          }
        });
    }

  // ---- 26 a tablet held upright: one column, the picture above the words ----------------------
  // The owner reads the site on a tablet held upright (703 × 900, dark). There a screen is one
  // column (ui/Screen.astro: from 43em to 60em wide, portrait): the picture above the words, and
  // a reader arriving at a screen sees the whole drawing and, in the same window, the headline.
  if (run(26))
    for (const p of homes)
      await withPage({ width: 703, height: 900, dark: true }, async (page) => {
        await open(page, p.route, { settle: 600 });
        const n = await page.evaluate(() => document.querySelectorAll('article[data-screen]').length);
        if (n !== 15) fail(26, p.route, `${n} home screens (expected 15)`);
        for (let i = 0; i < n; i++) {
          const r = await page.evaluate((i) => {
            const a = document.querySelectorAll('article[data-screen]')[i];
            a.scrollIntoView({ block: 'start', behavior: 'instant' });
            const R = (e) => (e ? e.getBoundingClientRect() : null);
            const stage = R(a.querySelector('.screen__stage') || a.querySelector('.screen__pic'));
            const text = R(a.querySelector('.screen__text'));
            const head = R(a.querySelector('h2, h1'));
            const art = R(a.querySelector('.screen__pic svg.scene__art'));
            const header = R(document.querySelector('header'));
            const rail = R(document.querySelector('[data-screen-rail]'));
            const after = R(a.querySelector('.screen__after'));
            return { id: a.id, first: a.classList.contains('screen--headline-first'), after: after && { top: after.top }, stage: stage && { top: stage.top, bottom: stage.bottom, left: stage.left, right: stage.right }, text: text && { top: text.top, bottom: text.bottom, left: text.left, right: text.right }, head: head && { top: head.top }, art: art && { top: art.top, bottom: art.bottom }, chrome: Math.max(header ? header.bottom : 0, rail && rail.height ? rail.bottom : 0), win: innerHeight, sw: document.documentElement.scrollWidth };
          }, i);
          const where = `${p.route} screen ${i + 1}${r.id ? ` (#${r.id})` : ''}`;
          if (!r.stage || !r.text || !r.head) {
            fail(26, where, 'no .screen__stage / .screen__text / headline (ui/Screen.astro hooks)');
            continue;
          }
          // a chart screen with its words first (Screen headlineFirst, the two money screens): one
          // column all the same, the words above the chart and the next button under it
          if (r.first) {
            if (r.text.bottom > r.stage.top + 1) fail(26, where, `words-first screen: the words do not come above the chart (words end at ${Math.round(r.text.bottom)} px, the chart starts at ${Math.round(r.stage.top)} px): two columns at 703 px?`);
            if (!r.after || r.after.top < r.stage.bottom - 1) fail(26, where, `words-first screen: the chips and the next button are not under the chart`);
          } else if (r.stage.bottom > r.text.top + 1) fail(26, where, `the picture is not above the words (picture ends at ${Math.round(r.stage.bottom)} px, the words start at ${Math.round(r.text.top)} px): two columns at 703 px?`);
          if (Math.abs(r.stage.left - r.text.left) > 1 || Math.abs(r.stage.right - r.text.right) > 1) fail(26, where, `picture and words do not share their edges (${Math.round(r.stage.left)}–${Math.round(r.stage.right)} vs ${Math.round(r.text.left)}–${Math.round(r.text.right)})`);
          if (r.head.top < r.chrome - 1 || r.head.top > r.win - 24) fail(26, where, `the headline's top is at ${Math.round(r.head.top)} px, outside the first window (${Math.round(r.chrome)}–${r.win - 24} px)`);
          if (r.art && (r.art.top < r.chrome - 1 || r.art.bottom > r.win + 1)) fail(26, where, `the drawing (${Math.round(r.art.top)}–${Math.round(r.art.bottom)} px) is not wholly in the window (${Math.round(r.chrome)}–${r.win} px)`);
          if (r.sw > 703) fail(26, where, `the page is ${r.sw} px wide at 703 px (sideways scroll)`);
        }
        note(26, `${p.route}: ${n} screens checked at 703 × 900`);
      });
  // ... and with the text enlarged, on the home page and every question page, a screen's column is
  // never narrowed into a phone's strip (ui/Screen.astro: at least 400 px), so its words do not
  // break mid-word in a switch or a caption
  if (run(26)) {
    const tabletPages = viewPages.filter((p) => homes.includes(p) || /\/questions\/[^/]+\/$/.test(p.route));
    for (const p of tabletPages)
      for (const [sizeName, size] of Object.entries(SIZES))
        await withPage({ width: 703, height: 900, dark: true }, async (page) => {
          await open(page, p.route, { size, settle: 300 });
          const cols = await page.evaluate(() => [...document.querySelectorAll('article[data-screen]')].map((a) => {
            const t = a.querySelector('.screen__text');
            return { id: a.id, w: t ? t.getBoundingClientRect().width : null };
          }));
          for (const c of cols) if (c.w !== null && c.w < 399) fail(26, `${p.route} #${c.id} (${sizeName})`, `the screen's column is ${Math.round(c.w)} px wide at 703 px; at least 400`);
        });
    note(26, `${tabletPages.length} pages: every screen's column at least 400 px at 703 × 900 (標準, 大, 特大)`);
  }
  // ... and the picture stays big on the tablet (the owner's Update 4 ask: "stack the picture above the
  // text on the tablet", the picture 1.4 to 1.9 times wider than before). r3c: a cap that held the
  // drawing to the height left over after the words shrank home pictures to about 210 px on a 703 px
  // screen and broke the opener's billboard. So, on every home page at 703 × 900 and every text size:
  // (a) each screen's picture is at least 60 % of its words' column wide; (b) on screen 1 every word of
  // the billboard (its text, as drawn) lies inside the billboard's panel and no two words overlap;
  // (c) the same (b) on the phones, 390 × 844 and 360 × 740.
  if (run(26)) {
    const bbFit = () => {
      const R = (r) => ({ l: r.left, t: r.top, r: r.right, b: r.bottom });
      const panel = document.querySelector('article[data-screen] .scene--billboard .bb-panel');
      if (!panel) return { none: true };
      const P = R(panel.getBoundingClientRect());
      const ink = (e) => {
        const rg = document.createRange();
        rg.selectNodeContents(e);
        const rs = [...rg.getClientRects()].filter((r) => r.width > 0.5 && r.height > 0.5);
        if (!rs.length) return null;
        return { l: Math.min(...rs.map((r) => r.left)), t: Math.min(...rs.map((r) => r.top)), r: Math.max(...rs.map((r) => r.right)), b: Math.max(...rs.map((r) => r.bottom)) };
      };
      const words = [...document.querySelectorAll('article[data-screen] .scene--billboard .bb-word')].map((e) => ({ name: [...e.classList].find((c) => c.startsWith('bb-word--')) || e.className, text: e.textContent.trim(), box: ink(e) }));
      const bad = [];
      const px = (x) => Math.round(x);
      for (const w of words) {
        if (!w.box) { bad.push(`${w.name} 「${w.text}」 is not drawn`); continue; }
        const B = w.box;
        if (B.l < P.l - 0.5 || B.t < P.t - 0.5 || B.r > P.r + 0.5 || B.b > P.b + 0.5) bad.push(`${w.name} 「${w.text}」 (${px(B.l)}–${px(B.r)} × ${px(B.t)}–${px(B.b)}) runs outside the billboard's panel (${px(P.l)}–${px(P.r)} × ${px(P.t)}–${px(P.b)})`);
      }
      for (let i = 0; i < words.length; i++)
        for (let j = i + 1; j < words.length; j++) {
          const a = words[i].box, b = words[j].box;
          if (a && b && a.l < b.r - 0.5 && b.l < a.r - 0.5 && a.t < b.b - 0.5 && b.t < a.b - 0.5) bad.push(`${words[i].name} 「${words[i].text}」 and ${words[j].name} 「${words[j].text}」 overlap`);
        }
      return { n: words.length, bad };
    };
    let shots = 0;
    for (const [w, h, dark] of [[703, 900, true], [390, 844, false], [360, 740, false]])
      for (const p of homes)
        for (const [sizeName, size] of Object.entries(SIZES))
          await withPage({ width: w, height: h, dark }, async (page) => {
            await open(page, p.route, { size, settle: 300 });
            const where = `${p.route} ${w} × ${h} (${sizeName})`;
            if (w === 703) {
              const cols = await page.evaluate(() => [...document.querySelectorAll('article[data-screen]')].map((a, i) => {
                const pic = a.querySelector('.screen__pic'), text = a.querySelector('.screen__text');
                return { i: i + 1, id: a.id, pic: pic ? pic.getBoundingClientRect().width : null, text: text ? text.getBoundingClientRect().width : null };
              }));
              for (const c of cols) {
                if (c.pic === null || c.text === null) { fail(26, `${where} screen ${c.i}`, 'no .screen__pic or .screen__text to measure'); continue; }
                if (c.pic < 0.6 * c.text - 0.5) fail(26, `${where} screen ${c.i} (#${c.id})`, `the picture is ${Math.round(c.pic)} px wide, ${Math.round((100 * c.pic) / c.text)} % of the words' column (${Math.round(c.text)} px); at least 60 % on the upright tablet`);
              }
            }
            const fit = await page.evaluate(bbFit);
            if (fit.none) return fail(26, where, 'home screen 1 has no billboard panel (.scene--billboard .bb-panel) to check its words against');
            if (fit.n < 5) fail(26, where, `the billboard has ${fit.n} word(s) drawn (expected 5)`);
            for (const b of fit.bad) fail(26, `${where} screen 1`, b);
            shots++;
          });
    note(26, `the picture at least 60 % of the column on every home screen at 703 × 900, and the billboard's words inside its panel without overlap at 703 × 900, 390 × 844 and 360 × 740: ${shots} views (標準, 大, 特大)`);
  }

  // ---- 11 font sizes at 320, 360, 390 ---------------------------------------------------------
  for (const width of [320, 360, 390])
    await each(11, { width }, async (page, p) => {
      await inject(page);
      const bad = await page.evaluate(() => {
        const small = [], body = [];
        for (const { el, node } of __cs.textNodes()) {
          // SVG text is sized in the drawing's units: what the reader sees is that times the drawing's scale
          let fs = parseFloat(getComputedStyle(el).fontSize);
          if (el.closest('svg') && el.getScreenCTM) { const m = el.getScreenCTM(); if (m) fs = Math.round(fs * Math.hypot(m.a, m.b) * 10) / 10; }
          if (fs < 13.95) small.push(`${fs}px 「${node.nodeValue.trim().slice(0, 24)}」 ${__cs.sel(el)}`);
          else if (fs < 17.95 && __cs.isBody(el)) body.push(`${fs}px 「${node.nodeValue.trim().slice(0, 24)}」 ${__cs.sel(el)}`);
        }
        return { small, body };
      });
      if (bad.small.length) fail(11, `${p.route} @${width}`, `${bad.small.length} visible text node(s) under 14 px, e.g. ${[...new Set(bad.small)].slice(0, 3).join(' · ')}`);
      if (bad.body.length) fail(11, `${p.route} @${width}`, `${bad.body.length} body text node(s) under 18 px, e.g. ${[...new Set(bad.body)].slice(0, 3).join(' · ')}`);
    });

  // ---- 12 touch targets at 360 ------------------------------------------------------------------
  await each(12, {}, async (page, p) => {
    await inject(page);
    const r = await page.evaluate(() => {
      const sel = 'a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=tab], [role=switch], [role=radio], [role=checkbox], [role=slider], [tabindex]:not([tabindex="-1"])';
      const raw = [...document.querySelectorAll(sel)];
      const targets = [];
      for (let el of raw) {
        if (el.matches('input') && !__cs.visible(el)) {
          const lab = el.closest('label') || (el.id && document.querySelector('label[for="' + el.id + '"]'));
          if (!lab) continue;
          el = lab;
        }
        if (!__cs.visible(el)) continue;
        if (targets.some((t) => t.el === el)) continue;
        let fixed = null;
        for (let x = el; x && x !== document.body; x = x.parentElement) { const pos = getComputedStyle(x).position; if (pos === 'fixed' || pos === 'sticky') { fixed = x; break; } }
        targets.push({ el, r: el.getBoundingClientRect(), fixed });
      }
      const small = [], close = [];
      let inline = 0;
      for (const t of targets) {
        if (t.r.width < 47.5 || t.r.height < 47.5) {
          const blk = t.el.parentElement && t.el.parentElement.closest('p,li,td,dd,figcaption');
          const isInline = t.el.tagName === 'A' && blk && blk.textContent.trim().length > t.el.textContent.trim().length + 2;
          if (isInline) inline++;
          small.push(`${Math.round(t.r.width)}×${Math.round(t.r.height)} ${__cs.sel(t.el)}${isInline ? ' (link in a sentence)' : ''} 「${(t.el.textContent || t.el.getAttribute('aria-label') || '').trim().slice(0, 16)}」`);
        }
      }
      for (let i = 0; i < targets.length; i++)
        for (let j = i + 1; j < targets.length; j++) {
          const a = targets[i], b = targets[j];
          if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
          // a bar fixed to the screen (sticky result bar) passes over the page as it scrolls: its
          // overlap with whatever is under it at that moment is not two neighbouring targets
          if (a.fixed !== b.fixed) continue;
          const dx = Math.max(0, b.r.left - a.r.right, a.r.left - b.r.right);
          const dy = Math.max(0, b.r.top - a.r.bottom, a.r.top - b.r.bottom);
          const gap = Math.max(dx, dy);
          if (gap < 7.5) close.push(`${__cs.sel(a.el)} and ${__cs.sel(b.el)} ${gap === 0 ? 'touch or overlap' : Math.round(gap) + ' px apart'}`);
        }
      return { n: targets.length, small, close, inline };
    });
    if (r.small.length) fail(12, p.route, `${r.small.length} of ${r.n} target(s) under 48 × 48 px (${r.inline} are links inside sentences), e.g. ${r.small.slice(0, 3).join(' · ')}`);
    if (r.close.length) fail(12, p.route, `${r.close.length} pair(s) of targets closer than 8 px, e.g. ${r.close.slice(0, MAX > 12 ? MAX : 2).join(' · ')}`);
  });

  // ---- 13 overflow, clipping and phrase breaks at 320 -----------------------------------------
  for (const [name, size] of Object.entries(SIZES))
    await each(13, { width: 320, size }, async (page, p) => {
      await inject(page);
      const r = await page.evaluate((zh) => {
        const out = { scroll: 0, wide: [], clipped: [], phrase: [] };
        const W = document.documentElement.clientWidth;
        out.scroll = document.documentElement.scrollWidth - W;
        const inScroller = (el) => { for (let a = el.parentElement; a; a = a.parentElement) { const s = getComputedStyle(a).overflowX; if (s === 'auto' || s === 'scroll' || s === 'hidden' || s === 'clip') return a !== document.documentElement && a !== document.body; } return false; };
        for (const el of document.querySelectorAll('body *')) {
          if (!__cs.visible(el) || el.closest('svg')) continue;
          const r = el.getBoundingClientRect();
          if (r.right > W + 1 && !inScroller(el) && el.textContent.trim()) out.wide.push(`${__cs.sel(el)} reaches ${Math.round(r.right)} px`);
          const s = getComputedStyle(el);
          const hidesX = s.overflowX === 'hidden' || s.overflowX === 'clip', hidesY = s.overflowY === 'hidden' || s.overflowY === 'clip';
          if ((hidesX && el.scrollWidth > el.clientWidth + 1) || (hidesY && el.scrollHeight > el.clientHeight + 1) || (s.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1) || (s.webkitLineClamp && s.webkitLineClamp !== 'none')) {
            if (el.clientWidth > 2 && el.clientHeight > 2 && el.textContent.trim() && ![...el.children].every((c) => c.tagName === 'svg' || c.tagName === 'IMG')) out.clipped.push(`${__cs.sel(el)} 「${el.textContent.trim().slice(0, 20)}」`);
          }
        }
        for (const h of document.querySelectorAll('h1, h2, h3')) {
          if (!__cs.visible(h)) continue;
          const phrases = h.querySelectorAll('.phrase');
          for (const ph of phrases) if (ph.getClientRects().length > 1) out.phrase.push(`breaks inside 「${ph.textContent.trim()}」 in 「${h.textContent.trim().slice(0, 30)}」`);
          if (zh && !phrases.length && /[\\u3400-\\u9fff]/.test(h.textContent)) {
            const lh = parseFloat(getComputedStyle(h).lineHeight) || parseFloat(getComputedStyle(h).fontSize) * 1.3;
            if (h.getBoundingClientRect().height > lh * 1.5) out.phrase.push(`wraps without phrase marks: 「${h.textContent.trim().slice(0, 30)}」`);
          }
        }
        out.wide = [...new Set(out.wide)];
        return out;
      }, p.locale === 'zh-TW');
      const where = `${p.route} @320 ${name}`;
      if (r.scroll > 1) fail(13, where, `scrolls sideways by ${r.scroll} px${r.wide.length ? `; widest: ${r.wide.slice(0, 2).join(' · ')}` : ''}`);
      else if (r.wide.length) fail(13, where, `${r.wide.length} element(s) run past the right edge, e.g. ${r.wide.slice(0, 2).join(' · ')}`);
      if (r.clipped.length) fail(13, where, `${r.clipped.length} element(s) clip their text, e.g. ${r.clipped.slice(0, 2).join(' · ')}`);
      if (r.phrase.length) fail(13, where, `${r.phrase.length} headline break(s): ${r.phrase.slice(0, 2).join(' · ')}`);
      // a glued word (.nobr) sitting directly in a flex or grid box becomes its own item: the box's
      // gap opens inside the phrase and the words reflow into columns (round 3: 「關於 這些 數字」)
      const loose = await page.evaluate(() => [...new Set([...document.querySelectorAll('.nobr')].filter((n) => /flex|grid/.test(getComputedStyle(n.parentElement).display) && __cs.visible(n.parentElement)).map((n) => `${__cs.sel(n.parentElement)} 「${n.parentElement.textContent.trim().slice(0, 16)}」`))]);
      if (loose.length) fail(13, where, `${loose.length} glued word(s) loose in a flex or grid box, e.g. ${loose.slice(0, 2).join(' · ')}`);
      if (size !== '130%') return;
      // the same at 特大 with every fold opened by a tap, as a reader would (a fold's content can be
      // wider than the page: the /en/electric/ worked-example tabs were)
      for (let round = 0; round < 4; round++) {
        const shut = await page.$$('main details:not([open]):not([data-how-sheet]) > summary');
        const vis = [];
        for (const s of shut) if (await s.isVisible()) vis.push(s);
        if (!vis.length) break;
        for (const s of vis) await s.click({ timeout: 2000 }).catch(() => {});
        await page.waitForTimeout(150);
      }
      await page.waitForTimeout(250);
      const open = await page.evaluate(() => {
        const W = document.documentElement.clientWidth;
        const inScroller = (el) => { for (let a = el.parentElement; a; a = a.parentElement) { const s = getComputedStyle(a).overflowX; if (s === 'auto' || s === 'scroll' || s === 'hidden' || s === 'clip') return a !== document.documentElement && a !== document.body; } return false; };
        const wide = [];
        for (const el of document.querySelectorAll('main *')) { if (!__cs.visible(el) || el.closest('svg')) continue; const box = el.getBoundingClientRect(); if (box.right > W + 1 && !inScroller(el) && el.textContent.trim()) wide.push(`${__cs.sel(el)} reaches ${Math.round(box.right)} px`); }
        return { scroll: document.documentElement.scrollWidth - W, wide: [...new Set(wide)] };
      });
      if (open.scroll > 1) fail(13, `${where}, folds open`, `scrolls sideways by ${open.scroll} px${open.wide.length ? `; widest: ${open.wide.slice(0, 2).join(' · ')}` : ''}`);
      else if (open.wide.length) fail(13, `${where}, folds open`, `${open.wide.length} element(s) run past the right edge, e.g. ${open.wide.slice(0, 2).join(' · ')}`);
    });

  // ---- 14 contrast, light and dark ------------------------------------------------------------
  let marks = 0;
  for (const dark of [false, true])
    await each(14, { dark }, async (page, p) => {
      await inject(page);
      const r = await page.evaluate(() => {
        const out = { low: [], unknown: 0, marks: 0, lowMarks: [], symbols: 0 };
        const done = new Set();
        for (const { el, node } of __cs.textNodes()) {
          if (done.has(el)) continue;
          done.add(el);
          if (el.closest('svg')) continue;
          const cs = getComputedStyle(el);
          const fg = __cs.rgba(cs.color);
          const bg = __cs.bg(el);
          if (!fg || bg.unknown) { out.unknown++; continue; }
          const c = __cs.over(fg, bg);
          const ratio = __cs.ratio(c, bg);
          const need = el.closest('h1,h2,h3') || __cs.isBody(el) ? 7 : 4.5;
          if (ratio < need - 0.005) out.low.push(`${ratio.toFixed(2)}:1 (needs ${need}) ${__cs.sel(el)} 「${node.nodeValue.trim().slice(0, 16)}」`);
        }
        // exhaust is drawn only as fume: an abstract mark that needs a key to decode is a failure
        out.symbols = document.querySelectorAll('.air-ring, .air-dot, .air-halo, .air-tyre, .air-legend, .air-key, .air-glyph, .a-breath').length;
        for (const m of document.querySelectorAll('.air-rib, .fume-lead__line')) {
          if (!__cs.visible(m)) continue;
          out.marks++;
          const cs = getComputedStyle(m);
          const paint = cs.stroke && cs.stroke !== 'none' ? cs.stroke : cs.fill;
          const fg = __cs.rgba(paint);
          const host = m.closest('svg') ? m.closest('svg').parentElement : m.parentElement;
          const bg = __cs.bg(host);
          if (!fg || bg.unknown) continue;
          const ratio = __cs.ratio(__cs.over({ ...fg, a: fg.a * (Number(cs.strokeOpacity || cs.fillOpacity || 1)) }, bg), bg);
          if (ratio < 2.995) out.lowMarks.push(`${ratio.toFixed(2)}:1 ${__cs.sel(m)}`);
        }
        return out;
      });
      marks += r.marks;
      const where = `${p.route} ${dark ? 'dark' : 'light'}`;
      if (r.low.length) fail(14, where, `${r.low.length} text element(s) below contrast, e.g. ${[...new Set(r.low)].slice(0, 3).join(' · ')}`);
      if (r.lowMarks.length) fail(14, where, `${r.lowMarks.length} mark(s) under 3:1, e.g. ${r.lowMarks.slice(0, 2).join(' · ')}`);
      if (r.symbols) fail(14, where, `${r.symbols} ring, dot, halo, key or breathing-ring element(s): exhaust is drawn only as fume (art/air.ts)`);
    });
  // ... and the film's end card (shown only when the film ends, so the pass above never sees it): every
  // button on it, and every other .film__cta on the page, at rest and hovered (a tapped button on a
  // touch screen stays hovered), in both themes, at 390 × 844: text at least 4.5:1 on its own fill
  // (r3c: the main button's hovered text took the site's a:hover green on that same green, 1.5:1)
  if (run(14)) {
    const films = viewPages.filter((p) => p.neutral === '/90/');
    if (!films.length) fail(14, '(film)', 'no /90/ page to check the end card on');
    let ctas = 0;
    for (const p of films)
      for (const dark of [false, true])
        await withPage({ width: 390, height: 844, dark }, async (page) => {
          await open(page, p.route, { settle: 300 });
          await inject(page);
          const where = `${p.route} ${dark ? 'dark' : 'light'} (film end card)`;
          const shown = await page.evaluate(() => {
            const end = document.querySelector('[data-end]');
            if (!end) return false;
            end.setAttribute('data-on', '');
            end.style.opacity = '1';
            end.style.transition = 'none';
            // the colours as they end, not half-way through a hover's fade
            const still = document.createElement('style');
            still.textContent = '*, *::before, *::after { transition: none !important; }';
            document.head.append(still);
            return true;
          });
          if (!shown) return fail(14, where, 'no end card ([data-end]) on the film page');
          await page.waitForTimeout(150);
          const measure = (i) => page.evaluate((i) => {
            const e = [...document.querySelectorAll('.film__cta')][i];
            if (!__cs.visible(e)) return null;
            const cs = getComputedStyle(e);
            const fg = __cs.rgba(cs.color), bg = __cs.bg(e);
            if (!fg || bg.unknown) return { unknown: true, sel: __cs.sel(e) };
            return { ratio: __cs.ratio(__cs.over(fg, bg), bg), sel: __cs.sel(e), primary: e.classList.contains('film__cta--primary'), inEnd: !!e.closest('[data-end]'), text: e.textContent.trim().slice(0, 16), fg: cs.color, bg: cs.backgroundColor };
          }, i);
          const n = await page.evaluate(() => document.querySelectorAll('.film__cta').length);
          let endPrimary = 0;
          for (let i = 0; i < n; i++) {
            await page.mouse.move(0, 0);
            await page.waitForTimeout(30);
            const rest = await measure(i);
            if (!rest) continue;
            await page.locator('.film__cta').nth(i).hover({ force: true, timeout: 5000 }).catch(() => {});
            await page.waitForTimeout(60);
            const hover = await measure(i);
            for (const [state, m] of [['at rest', rest], ['hovered', hover]]) {
              if (!m) continue;
              ctas++;
              if (m.unknown) { fail(14, where, `${m.sel} ${state}: its background could not be read`); continue; }
              if (m.primary && m.inEnd && state === 'at rest') endPrimary++;
              if (m.ratio < 4.495) fail(14, where, `${m.sel} 「${m.text}」 ${state}: ${m.ratio.toFixed(2)}:1 (needs 4.5), text ${m.fg} on ${m.bg}`);
            }
          }
          if (!endPrimary) fail(14, where, 'the end card shows no main button (.film__cta--primary) to check');
        });
    note(14, `film end card: ${ctas} button state(s) checked on ${films.length} film page(s), light and dark, at rest and hovered`);
  }
  if (run(14)) {
    note(14, `${marks} visible wisp(s) and leader line(s) (.air-rib, .fume-lead__line) checked across both themes`);
    if (!marks) fail(14, '(all pages)', 'no wisp or leader line (.air-rib from air.ts, .fume-lead__line from scene.ts) on any page, so no meaningful mark was checked for 3:1');
  }

  // ---- 15 JavaScript off ------------------------------------------------------------------------
  if (run(15)) {
    await each(
      15,
      { js: false },
      async (page, p) => {
        const r = await page.evaluate((neutral) => {
          const vis = (el) => { if (!el) return false; const b = el.getBoundingClientRect(); const s = getComputedStyle(el); return b.width > 1 && b.height > 1 && s.visibility !== 'hidden' && s.display !== 'none'; };
          const out = { problems: [] };
          if (neutral === '/') {
            const arts = [...document.querySelectorAll('article[data-screen]')];
            if (!arts.length) out.problems.push('no article[data-screen] to check');
            arts.forEach((a, i) => {
              const pic = a.querySelector('.screen__pic, [data-screen-picture]') || a.querySelector('svg, img, picture');
              if (!vis(pic)) out.problems.push(`screen ${i + 1}: no visible picture`);
              if (!vis(a.querySelector('h2'))) out.problems.push(`screen ${i + 1}: no visible headline`);
              if (!vis(a.querySelector('.screen__body, [data-screen-body]'))) out.problems.push(`screen ${i + 1}: no visible body (.screen__body)`);
              const sheet = a.querySelector('[data-how-sheet], [data-sheet]');
              const content = sheet && (sheet.matches('details') ? sheet : sheet.querySelector('details') || sheet);
              const open = content && (!content.matches('details') || content.open);
              if (!content || !vis(content) || !open || content.textContent.trim().length < 20) out.problems.push(`screen ${i + 1}: sheet content not shown (HowSheet: an open <details data-how-sheet> without JavaScript)`);
            });
          } else if (neutral === '/90/') {
            const stills = [...document.querySelectorAll('main img, main svg, main picture')].filter((e) => { const b = e.getBoundingClientRect(); return vis(e) && b.width * b.height > 20000; });
            if (!stills.length) out.problems.push('the film shows no still without JavaScript');
            const tr = document.querySelector('[data-transcript], #transcript');
            if (!tr) out.problems.push('no [data-transcript] element');
            else if (!vis(tr) || tr.textContent.trim().length < 200) out.problems.push('the transcript is not shown without JavaScript');
            // D6 in the transcript (SPEC-MEDIA B12.3): no paragraph or line item holds a smell word and a cancer
            // word, and the signed hazard paragraph is never in the benzene (fuel) line's item
            if (tr) {
              const SMELL = /(?<!新)聞|味道|smell/i;
              const CANCER = /致癌|cancer|IARC/i;
              for (const el of tr.querySelectorAll('li, p')) {
                const x = el.textContent.replace(/\s+/g, ' ').trim();
                if (SMELL.test(x) && CANCER.test(x)) out.problems.push(`transcript <${el.tagName.toLowerCase()}> holds a smell word and a cancer word: ${x.slice(0, 120)}`);
              }
              const fuel = tr.querySelector('li[data-line="fuel"]');
              if (!fuel) out.problems.push('transcript: no li[data-line="fuel"]');
              else if (/致癌|IARC/.test(fuel.textContent)) out.problems.push('transcript: the hazard paragraph is in the fuel line’s item');
              if (!tr.querySelector('li[data-line="linked"]') || !/IARC/.test(tr.querySelector('li[data-line="linked"]').textContent)) out.problems.push('transcript: the hazard paragraph is not under the health line (li[data-line="linked"])');
            }
          }
          for (const s of document.querySelectorAll('[data-how-sheet], [data-sheet]')) {
            const d = s.matches('details') ? s : s.querySelector('details');
            if (d && !d.open && !s.closest('article[data-screen]')) out.problems.push(`sheet ${s.id ? '#' + s.id : ''} is a closed <details> without JavaScript`);
          }
          return out;
        }, p.neutral);
        for (const x of r.problems) fail(15, `${p.route} (no JS)`, x);
      },
      viewPages,
    );
  }

  // ---- 16 reduced motion --------------------------------------------------------------------
  await each(16, { reduced: true }, async (page, p) => {
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 700) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(60);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    const a = await page.screenshot();
    const running = await page.evaluate(() => {
      const anims = (document.getAnimations ? document.getAnimations() : []).filter((x) => x.playState === 'running');
      const describe = (x) => { const t = x.effect && x.effect.target; const n = x.animationName || (x.constructor && x.constructor.name) || 'animation'; return `${n} on ${t ? (t.id ? '#' + t.id : t.tagName.toLowerCase() + (t.classList && t.classList.length ? '.' + t.classList[0] : '')) : '?'}`; };
      const smil = [...document.querySelectorAll('animate, animateTransform, animateMotion, set')].filter((x) => { const svg = x.ownerSVGElement; return svg && !svg.animationsPaused(); });
      const video = [...document.querySelectorAll('video')].filter((v) => !v.paused);
      return { anims: anims.map(describe), smil: smil.length, video: video.length };
    });
    await page.waitForTimeout(1200);
    const b = await page.screenshot();
    const moved = !a.equals(b);
    if (running.anims.length) fail(16, p.route, `${running.anims.length} animation(s) running with reduced motion, e.g. ${[...new Set(running.anims)].slice(0, 3).join(' · ')}`);
    if (running.smil) fail(16, p.route, `${running.smil} SVG <animate> element(s) running with reduced motion`);
    if (running.video) fail(16, p.route, `${running.video} video(s) playing with reduced motion`);
    if (moved && !running.anims.length && !running.smil) fail(16, p.route, 'the first screen changed between two screenshots 1.2 s apart (something moves by script)');
  });

  // ---- 23 the calculator's opening state --------------------------------------------------------
  if (run(23))
    for (const l of LOC) {
      const base = `${prefix(l)}/electric/`;
      if (!byRoute.has(base)) {
        fail(23, base, 'page missing');
        continue;
      }
      for (const [query, expect] of [
        ['', null],
        ['?county=kaohsiung&scrap=no&km=500#result', { chose: l === 'en' ? /What you chose/i : /你在首頁選的/, county: l === 'en' ? /Kaohsiung/ : /高雄/, km: /500/ }],
      ]) {
        try {
          await withPage({}, async (page) => {
            await open(page, `${base}${query}`, { settle: 1200 });
            const r = await page.evaluate(() => {
              const el = document.querySelector('[data-result]') || document.getElementById('result');
              const b = el && el.getBoundingClientRect();
              const text = el ? el.innerText : '';
              return { found: !!el, hooked: !!document.querySelector('[data-result]'), visible: !!b && b.width > 1 && b.height > 1, text, page: document.body.innerText };
            });
            const where = `${base}${query}`;
            if (!r.found) return fail(23, where, 'no [data-result] (or #result) element');
            if (!r.hooked) note(23, `${where}: no [data-result] hook; read #result`);
            if (!r.visible) fail(23, where, 'the result is not visible on arrival');
            if (!/\d[\d,]{2,}/.test(r.text) || !(l === 'en' ? /NT\$/.test(r.text) : /元/.test(r.text))) fail(23, where, `the result shows no worked amount (${l === 'en' ? 'NT$' : '元'}): 「${cut(r.text, 60)}」`);
            const empty = l === 'en' ? /choose a county|pick a county|select a county first/i : /先選縣市|請先選擇|選擇縣市後/;
            if (empty.test(r.page)) fail(23, where, `an empty state is shown: 「${r.page.match(empty)[0]}」`);
            if (expect) {
              if (!expect.chose.test(r.page)) fail(23, where, `the line naming what was chosen (${expect.chose.source}) is missing`);
              if (!expect.county.test(r.text) && !expect.county.test(r.page)) fail(23, where, 'the result is not for Kaohsiung');
              if (!expect.km.test(r.page)) fail(23, where, 'the page does not show 500 km');
            }
          });
        } catch (e) {
          fail(23, `${base}${query}`, `could not be checked: ${String(e.message).split('\n')[0]}`);
        }
      }
    }

  // ---- 32 the print pages, printed: one A4 page each, nothing cut off (SPEC-HOME §E) ----------
  // In print media at A4 (210 × 297 mm at 96 dpi) the sheet (.poster / .sheet) must not overflow
  // its own box (it clips with overflow: hidden, so overflow would be lost text); the poster's
  // engine band must sit inside the sheet; and the PDF Chromium prints must have one page.
  if (run(32)) {
    const prints = pages.filter((p) => !p.redirect && /^\/print\/(poster|brief)\/$/.test(p.neutral) && (!PAGES || PAGES.test(p.route)));
    if (!prints.length) fail(32, '—', 'no /print/poster/ or /print/brief/ page in this build');
    // a notice board is no place for the joke (SPEC-HERO §2.2): a print page's link preview is never home's card
    for (const p of prints) {
      const card = (q) => { const u = q?.meta.find((m) => m.where === 'meta og:image')?.text; return u ? new URL(u).pathname : null; };
      const homeCard = card(byRoute.get(`${prefix(p.locale)}/`));
      if (homeCard && card(p) === homeCard) fail(32, p.route, `the link preview is home's share card (${homeCard}), the opener's joke: a print page takes a sober card`);
    }
    for (const p of prints)
      await withPage({ width: 794, height: 1123 }, async (page) => {
        try {
          await page.emulateMedia({ media: 'print' });
          await open(page, p.route, { settle: 400 });
          const m = await page.evaluate(() => {
            const sheet = document.querySelector('.poster, .sheet');
            if (!sheet) return { missing: true };
            const r = sheet.getBoundingClientRect();
            const eng = document.querySelector('[data-poster-engine]');
            const e = eng && eng.getBoundingClientRect();
            const kids = [...sheet.querySelectorAll('*')].filter((k) => { const b = k.getBoundingClientRect(); return b.height > 0 && b.width > 0 && getComputedStyle(k).visibility !== 'hidden'; });
            const lowest = Math.max(...kids.map((k) => k.getBoundingClientRect().bottom));
            return { missing: false, sh: sheet.scrollHeight, ch: sheet.clientHeight, bottom: r.bottom, lowest, poster: sheet.classList.contains('poster'), engine: e ? { top: e.top, bottom: e.bottom, h: e.height } : null, top: r.top };
          });
          if (m.missing) return fail(32, p.route, 'no .poster or .sheet element');
          if (m.sh > m.ch + 1) fail(32, p.route, `the sheet's content is ${m.sh} px tall in a ${m.ch} px A4 box: it is cut off in print`);
          if (m.lowest > m.bottom + 1) fail(32, p.route, `something ends ${Math.round(m.lowest - m.bottom)} px below the A4 sheet`);
          if (m.poster) {
            if (!m.engine) fail(32, p.route, 'the engine band ([data-poster-engine]) is missing');
            else if (m.engine.h < 2 || m.engine.top < m.top || m.engine.bottom > m.bottom) fail(32, p.route, 'the engine band is not inside the printed page');
          }
          const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
          const n = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
          if (n !== 1) fail(32, p.route, `prints on ${n} pages (must be one A4 page)`);
          note(32, `${p.route}: ${n} page, content ${m.sh}/${m.ch} px`);
        } catch (e) {
          fail(32, p.route, `could not be checked: ${String(e.message).split('\n')[0]}`);
        }
      });
  }

  // ---- 33 deep links into /estimate/ and /evidence/ show their target on load -----------------
  // SPEC-PAGES §Q0.7, §E1, §V2 (§K.1 #4): every /estimate/#… and /evidence/#… href on the site, and
  // the deep links the spec names, open their fold and show the target in a 390 × 844 window.
  if (run(33)) {
    const named = { estimate: ['count', 'recipe', 'smell-hour', 'smell-just', 'co', 'year', 'smell', 'numbers'], evidence: ['smell-chemicals', 'smell-comes-with-benzene', 'smell-benzene-seconds', 'sim-benzene-stayers-1h'] };
    const targets = new Map();
    for (const l of LOC) for (const [pg, ids] of Object.entries(named)) for (const id of ids) targets.set(`${prefix(l)}/${pg}/#${id}`, 'named by SPEC-PAGES');
    for (const p of pages) {
      if (p.redirect) continue;
      for (const e of p.els) {
        if (e.name !== 'a') continue;
        let h = (attr(e, 'href') ?? '').replace(/^https?:\/\/[^/]+/, '');
        if (BASE !== '/' && h.startsWith(BASE)) h = `/${h.slice(BASE.length)}`;
        const m = h.match(/^((?:\/en)?\/(?:estimate|evidence)\/)#([^#?]+)$/);
        if (!m) continue;
        const key = `${m[1]}#${m[2]}`;
        if (!targets.has(key)) targets.set(key, p.route);
      }
    }
    let checked = 0;
    // reduced motion: the site then jumps to an anchor instead of scrolling smoothly to it
    await withPage({ width: 390, height: 844, reduced: true }, async (page) => {
      for (const [key, from] of targets) {
        const [route, hash] = key.split('#');
        if (!byRoute.has(route)) {
          fail(33, from, `${key}: no such page`);
          continue;
        }
        if (!byRoute.get(route).ids.has(decodeURIComponent(hash))) {
          fail(33, from, `${key}: no element with id "${hash}" on ${route}`);
          continue;
        }
        await page.goto('about:blank');
        await page.goto(url(`${route}#${hash}`), { waitUntil: 'load', timeout: 45000 });
        await page.waitForTimeout(350);
        await inject(page);
        const r = await page.evaluate((id) => {
          const el = document.getElementById(id);
          if (!el) return { found: false };
          // an empty anchor (a folded Section's id) stands for what follows it
          let shown = el;
          if (el.getBoundingClientRect().height < 2 && el.nextElementSibling) shown = el.nextElementSibling;
          const b = shown.getBoundingClientRect();
          return { found: true, closed: window.__cs.inClosedDetails(el), visible: window.__cs.visible(shown), inWindow: b.top < innerHeight && b.bottom > 0 };
        }, decodeURIComponent(hash));
        checked += 1;
        if (!r.found) fail(33, from, `${key}: the target is missing in the browser`);
        else if (r.closed) fail(33, from, `${key}: the target stays inside a closed fold on load`);
        else if (!r.visible) fail(33, from, `${key}: the target is not visible on load`);
        else if (!r.inWindow) fail(33, from, `${key}: the target is not in the window on load`);
      }
    });
    note(33, `${checked} deep link(s) opened (${targets.size} distinct targets)`);
  }

  // ---- 34 (browser part) the question pages in a phone and an upright tablet (SPEC-PAGES §Q0.1,
  // §Q0.2, HOW TO CHECK): at 390 × 844 and at 703 × 900 the answer's headline starts inside the
  // first window, and the question (h1) is at least as large as that headline, at 標準, 大 and 特大
  // (set as the reader's 字大 sets it: data-text on <html>, which Screen's question-variant rules
  // and the pictures key on, as well as the root size); at 703 × 900 (dark) the
  // answer's words start at the page's left edge, level with the question, and the picture is
  // centred in the column.
  if (run(34)) {
    const qpages = viewPages.filter((p) => /^(\/en)?\/questions\/[^/]+\/$/.test(p.route) && QUESTION_SLUGS.some((s) => p.route.endsWith(`/questions/${s}/`)));
    const TEXT = { 標準: 'md', 大: 'lg', 特大: 'xl' };
    const firstWindow = (p, r, where, sizeName) => {
      if (r.scroll > 1 || r.top < 0 || r.top > r.win - 24) fail(34, p.route, `at ${where} (${sizeName}) the answer's headline starts at ${Math.round(r.top)} px, outside the first window (0–${r.win - 24} px)`);
    };
    for (const p of qpages) {
      for (const [sizeName, size] of Object.entries(SIZES)) {
        await withPage({ width: 390, height: 844 }, async (page) => {
          await open(page, p.route, { size, settle: 0 });
          await page.evaluate((t) => (document.documentElement.dataset.text = t), TEXT[sizeName]);
          await page.waitForTimeout(300);
          const r = await page.evaluate(() => {
            const h = document.querySelector('#answer .screen__headline');
            const q = document.querySelector('.qp-q');
            if (!h || !q) return null;
            return { top: h.getBoundingClientRect().top, win: innerHeight, scroll: scrollY, hSize: parseFloat(getComputedStyle(h).fontSize), qSize: parseFloat(getComputedStyle(q).fontSize) };
          });
          if (!r) return fail(34, p.route, 'no #answer .screen__headline or .qp-q');
          firstWindow(p, r, '390 × 844', sizeName);
          if (r.qSize + 0.25 < r.hSize) fail(34, p.route, `at ${sizeName} the question is ${r.qSize} px, smaller than the answer's headline (${r.hSize} px)`);
        });
        await withPage({ width: 703, height: 900, dark: true }, async (page) => {
          await open(page, p.route, { size, settle: 0 });
          await page.evaluate((t) => (document.documentElement.dataset.text = t), TEXT[sizeName]);
          await page.waitForTimeout(300);
          const r = await page.evaluate(() => {
            const h = document.querySelector('#answer .screen__headline');
            return h ? { top: h.getBoundingClientRect().top, win: innerHeight, scroll: scrollY } : null;
          });
          if (!r) return fail(34, p.route, 'at 703 × 900: no #answer .screen__headline');
          firstWindow(p, r, '703 × 900', sizeName);
        });
      }
      await withPage({ width: 703, height: 900, dark: true }, async (page) => {
        await open(page, p.route, { settle: 300 });
        const r = await page.evaluate(() => {
          const R = (e) => (e ? e.getBoundingClientRect() : null);
          const a = document.getElementById('answer');
          const head = R(document.querySelector('.qp-head'));
          const q = R(document.querySelector('.qp-q'));
          const text = R(a && a.querySelector('.screen__text'));
          const h = R(a && a.querySelector('.screen__headline'));
          const stage = R(a && a.querySelector('.screen__stage'));
          const box = R(a);
          return head && q && text && h && stage && box ? { head: head.left, q: q.left, text: text.left, h: h.left, stageMid: (stage.left + stage.right) / 2, boxMid: (box.left + box.right) / 2 } : null;
        });
        if (!r) return fail(34, p.route, 'at 703 × 900: no .qp-head, .qp-q or #answer .screen__text / __headline / __stage');
        if (Math.abs(r.h - r.q) > 1 || Math.abs(r.text - r.head) > 1) fail(34, p.route, `at 703 × 900 the answer's words start at ${Math.round(r.text)} px and its headline at ${Math.round(r.h)} px, not level with the question (${Math.round(r.q)} px)`);
        if (Math.abs(r.stageMid - r.boxMid) > 1) fail(34, p.route, `at 703 × 900 the answer's picture is not centred (its middle at ${Math.round(r.stageMid)} px, the screen's at ${Math.round(r.boxMid)} px)`);
      });
    }
    note(34, `${qpages.length} question page(s) opened at 390 × 844 and 703 × 900 (標準, 大, 特大)`);
  }

  await browser.close();
  server.close();
}

// ============================================================================================
// Report
// ============================================================================================
const order = [...results.values()].sort((a, b) => a.id - b.id);
if (opt('report')) writeFileSync(resolve(opt('report')), `${JSON.stringify({ dist: DIST, base: BASE, pages: pages.length, checks: order }, null, 2)}\n`);
if (JSON_OUT) {
  writeSync(1, `${JSON.stringify({ dist: DIST, base: BASE, pages: pages.length, checks: order }, null, 2)}\n`);
} else {
  console.log(`check-site: ${pages.length} built page(s) in ${DIST} (base ${BASE})\n`);
  for (const r of order) {
    const mark = r.status === 'pass' ? '✔' : r.status === 'skipped' ? '–' : '✖';
    console.log(`${mark} ${String(r.id).padStart(2)}  ${r.title}${r.status === 'fail' ? `: ${r.problems.length} problem(s)` : r.status === 'skipped' ? ': skipped' : ''}`);
    for (const n of r.notes) console.log(`        · ${n}`);
    for (const x of r.problems.slice(0, MAX)) console.log(`        ${x.page}  ${x.text}`);
    if (r.problems.length > MAX) {
      const by = {};
      for (const x of r.problems) by[x.page] = (by[x.page] ?? 0) + 1;
      console.log(`        … ${r.problems.length - MAX} more (--max ${r.problems.length} or --json for all); by page: ${Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `${k} ${v}`).join(', ')}`);
    }
  }
  const failed = order.filter((r) => r.status === 'fail').map((r) => r.id);
  console.log(`\n${failed.length ? `✖ ${failed.length} of ${order.length} check(s) fail: ${failed.join(', ')}` : `✔ all ${order.length} check(s) pass`}`);
}
process.exitCode = order.some((r) => r.status === 'fail') ? 1 : 0;
