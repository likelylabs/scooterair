// Browser side of the /electric/ opening (ElectricOpening.astro).
//
// - Reads ?county=&scrap=&km=(&charge=) from the home page's 開始算 button, sets the answers and
//   writes the line 「你在首頁選的：…」 (acceptance check 23).
// - Shows the one money answer for the case on show (SPEC-MONEY §9): the summary line, the dated
//   list, what scrapping does, the headline and the three cards. For the default county they come
//   from the page's table for the reader's day (instant, so a page cached past a deadline is not
//   stale); for any other county, and once the engine has loaded for the default one too, they are
//   worked out by the same moneyAnswer() (engine.ts) for today.
// - Under the county question: that county's status line (site-state, with its own check date),
//   the phones the data holds for it or its official page, and a link to its details.
// - The buttons under card 3 (charge flip, the five-year pick) set the answers.
// - Tells the detailed calculator what is chosen: `el:open` on document,
//   detail { county, scrap: 'yes'|'no', km, charge: 'yes'|'no', fromHome: boolean, initial, ev? }.
// - Keeps the address in step (replaceState), so a reload or a shared link brings the same answer.

import { caseText, contactHtml, datesHtml, escHtml, foreignText, headlineOf, moneyCardsHtml, scrapText, snapKm, statusHtml, summaryText, underFiveHtml, type Charge, type ContactView, type MoneyView, type MoneyWords, type OpenData, type OpenState, type Scrap } from './opening-view.ts';
import { moneyState, todayInTaipei, type MoneySnapshot } from '../../../lib/site-state.ts';
import type { JurisdictionId } from '../../../data/econ/types.ts';
import { singularOne } from '../../../i18n/pages/_copy.ts';
import { datesOn } from '../../../lib/money-text.ts';

interface Slim {
  locale: OpenData['locale'];
  built: string;
  defaults: OpenData['defaults'];
  km: number[];
  counties: OpenData['counties'];
  periods: { from: string; t: number }[];
  cases: Record<string, MoneyView>[];
  contacts: Record<string, { c: ContactView[]; l: { label: string; url: string } | null }>;
  banner: Record<string, string>;
  foreignDate: string | null;
  st: Record<string, string>;
}

const root = document.querySelector<HTMLElement>('[data-op]');
const raw = document.getElementById('op-data')?.textContent;

if (root && raw) {
  const { S, W } = JSON.parse(raw) as { S: Slim; W: MoneyWords };
  const T = W.T;
  const St = S.st;
  // caseText() reads only the county names, the locale and the copy
  const D = { locale: S.locale, counties: S.counties, km: S.km } as unknown as OpenData;
  const fill = (s: string, v: Record<string, string>) => singularOne(s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? v[k] : m)));
  const on = <P extends { from: string; t: number }>(ps: P[], date: string) => ps.reduce((p, x) => (x.from <= date ? x : p), ps[0]).t;
  const select = root.querySelector<HTMLSelectElement>('[data-op-county]');
  const chosen = root.querySelector<HTMLElement>('[data-op-chosen]');
  const card = root.querySelector<HTMLElement>('[data-op-answer]');
  const pick = (name: string) => root.querySelector<HTMLInputElement>(`[data-pick-input="${name}"]:checked`)?.value ?? '';
  const setPick = (name: string, value: string) => {
    const input = root.querySelector<HTMLInputElement>(`[data-pick-input="${name}"][value="${value}"]`);
    if (!input || input.checked) return;
    input.checked = true;
    // stamp the scope here too: the switch's own script may not be listening yet
    root.setAttribute(`data-pick-${name}`, value);
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const state = (): OpenState => ({
    county: select?.value || S.defaults.county,
    scrap: (pick('scrap') || S.defaults.scrap) as Scrap,
    km: Number(pick('km')) || S.defaults.km,
    charge: (pick('charge') || S.defaults.charge) as Charge,
  });
  const keyOf = (s: OpenState) => `${s.scrap}-${s.km}-${s.charge}` as const;
  const snapshot = (): MoneySnapshot | null => {
    const el = document.querySelector('script[data-money-snapshot]');
    try {
      return el?.textContent ? (JSON.parse(el.textContent) as MoneySnapshot) : null;
    } catch {
      return null;
    }
  };

  // ---- the answers ----------------------------------------------------------------------------
  type Engine = typeof import('./engine.ts');
  let engine: Promise<Engine> | null = null;
  const load = () => (engine ??= import('./engine.ts'));
  const idle = (f: () => void) => ((window as unknown as { requestIdleCallback?: (f: () => void, o?: object) => void }).requestIdleCallback ?? ((g: () => void) => setTimeout(g, 60)))(f, { timeout: 1500 });
  const worked = new Map<string, MoneyView>();
  async function work(s: OpenState): Promise<MoneyView> {
    const day = todayInTaipei();
    const k = `${day}|${s.county}|${keyOf(s)}`;
    const hit = worked.get(k);
    if (hit) return hit;
    const E = await load();
    const a = E.moneyAnswer({ county: s.county as JurisdictionId, scrap: s.scrap, km: s.km, charge: s.charge, date: day }, S.locale, E.econData);
    worked.set(k, a);
    return a;
  }
  const fromTable = (s: OpenState): MoneyView | null => (s.county === S.defaults.county ? (S.cases[on(S.periods, todayInTaipei())]?.[keyOf(s)] ?? null) : null);
  const flipped = (s: OpenState): OpenState => ({ ...s, scrap: s.scrap === 'yes' ? 'no' : 'yes' });

  const phrased = (text: string) => text.split('|').map((x) => `<span${S.locale === 'en' ? '' : ' class="phrase"'}>${escHtml(x.trimEnd())}</span>${x.endsWith(' ') ? ' ' : ''}`).join('');
  const setHtml = (sel: string, html: string) => {
    const el = root!.querySelector<HTMLElement>(sel);
    if (el && el.innerHTML !== html) el.innerHTML = html;
  };
  const setText = (sel: string, text: string) => {
    const el = root!.querySelector<HTMLElement>(sel);
    if (el && el.textContent !== text) el.textContent = text;
  };

  function paint(s: OpenState, a: MoneyView, other: MoneyView) {
    const key = keyOf(s);
    const today = todayInTaipei();
    const el = root!.querySelector<HTMLElement>(`[data-op-case="${key}"]`);
    if (!el) return;
    const yes = s.scrap === 'yes' ? a : other;
    const no = s.scrap === 'yes' ? other : a;
    setText(`[data-op-summary="${key}"]`, summaryText(S.locale, W, a));
    setHtml(`[data-op-dates="${key}"]`, datesHtml(S.locale, W, datesOn(a.dates, today), a));
    setText(`[data-op-scrap="${key}"]`, scrapText(S.locale, W, s.scrap, no, yes));
    setHtml(`[data-op-head="${key}"]`, phrased(headlineOf(S.locale, W, a)));
    const html = `${moneyCardsHtml(S.locale, W, a, { level: 3, bars: true, working: true, today })}${underFiveHtml(S.locale, W, a, { today })}`;
    // keep an open fold open, and do not restart the bars when nothing changed
    if (el.dataset.opFor === s.county && el.innerHTML === html) return;
    const open = [...el.querySelectorAll('details')].map((d) => d.open);
    el.innerHTML = html;
    el.dataset.opFor = s.county;
    el.querySelectorAll('details').forEach((d, i) => open[i] && d.setAttribute('open', ''));
  }
  // every variant that does not show this county is out of date until it is worked out again
  function markStale(county: string) {
    root!.querySelectorAll<HTMLElement>('[data-op-case]').forEach((el) => {
      if ((el.dataset.opFor ?? S.defaults.county) !== county) el.setAttribute('data-op-stale', '');
    });
  }
  let seq = 0;
  async function show(s: OpenState) {
    const mine = ++seq;
    const el = root!.querySelector<HTMLElement>(`[data-op-case="${keyOf(s)}"]`);
    const quick = fromTable(s);
    const quickOther = fromTable(flipped(s));
    if (quick && quickOther) {
      paint(s, quick, quickOther);
      el?.removeAttribute('data-op-stale');
      // the table is the engine's own answer for this day; the engine checks it once it is free
      if (!engine) await new Promise<void>((r) => (document.readyState === 'complete' ? idle(r) : addEventListener('load', () => idle(r), { once: true })));
      if (mine !== seq) return;
    } else card?.setAttribute('aria-busy', 'true');
    try {
      const [a, other] = await Promise.all([work(s), work(flipped(s))]);
      if (mine !== seq) return;
      paint(s, a, other);
      el?.removeAttribute('data-op-stale');
    } catch {
      /* the figures shipped with the page stay */
    } finally {
      if (mine === seq) card?.removeAttribute('aria-busy');
    }
  }

  // ---- the county's status line and a way to ask (§12.1) ---------------------------------------
  function status(county: string) {
    const snap = snapshot();
    const box = root!.querySelector<HTMLElement>('[data-op-status]');
    if (!box) return;
    const name = S.counties.find((c) => c.id === county)?.name ?? county;
    const k = S.contacts[county] ?? { c: [], l: null };
    const lines = snap ? statusHtml(S.locale, S.banner, St, moneyState(todayInTaipei(), county as JurisdictionId, snap), k.c, k.l, name) : `<p class="op-status__line" data-op-status-line></p>${contactHtml(S.locale, St, k.c, k.l, name)}`;
    const html = `${lines}<p><a class="op-link" href="#status" data-op-details>${escHtml(fill(St.details, { county: name }))}</a></p>`;
    if (box.innerHTML !== html) box.innerHTML = html;
    const f = root!.querySelector<HTMLAnchorElement>('[data-op-foreign] a');
    if (f) {
      const s = state();
      f.href = `?county=${encodeURIComponent(county)}&scrap=${s.scrap}&km=${s.km}&foreign=1#calc`;
      const t = foreignText(S.locale, W, S.foreignDate, todayInTaipei());
      if (f.textContent !== t) f.textContent = t;
    }
  }
  // the details link opens the #status fold with the same county chosen there
  root.addEventListener('click', (ev) => {
    const a = (ev.target as Element | null)?.closest('[data-op-details]');
    if (!a) return;
    const sel = document.querySelector<HTMLSelectElement>('#el-city');
    if (sel && select && sel.value !== select.value) {
      sel.value = select.value;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });

  // ---- the answers from the address (the home page's hand-off) ----------------------------
  const q = new URLSearchParams(location.search);
  const qCounty = q.get('county');
  const qScrap = q.get('scrap');
  const qKm = Number(q.get('km'));
  const qCharge = q.get('charge');
  let fromHome = false;
  if (qCounty && S.counties.some((c) => c.id === qCounty) && select) {
    select.value = qCounty;
    fromHome = true;
  }
  if (qScrap === 'yes' || qScrap === 'no') {
    setPick('scrap', qScrap);
    fromHome = true;
  }
  if (Number.isFinite(qKm) && qKm > 0) {
    setPick('km', String(snapKm(D, qKm)));
    fromHome = true;
  }
  if (qCharge === 'yes' || qCharge === 'no') setPick('charge', qCharge);
  const startKey = JSON.stringify(state());

  let lastCounty = S.defaults.county;
  function update(announce: boolean, extra: { ev?: string } = {}) {
    const s = state();
    if (s.county !== lastCounty) {
      markStale(s.county);
      lastCounty = s.county;
    }
    status(s.county);
    void show(s);
    const exact = fromHome && JSON.stringify(s) === startKey;
    // the summary line says the case; while it is still the example (or what was chosen on the home
    // page) it carries that framing. The hidden live line only speaks a change.
    const example = !exact && s.county === S.defaults.county && s.scrap === S.defaults.scrap && s.km === S.defaults.km && s.charge === S.defaults.charge;
    const lead = exact ? T.summaryLeadHome : example ? T.summaryLead : '';
    const tail = exact || example ? T.summaryTail : '';
    setText('[data-op-lead]', lead);
    setText('[data-op-tail]', tail);
    const text = announce ? fill(T.chosenNow, { case: caseText(D, T, s, true) }) : '';
    if (chosen && chosen.textContent !== text) chosen.textContent = text;
    // the address carries the answer (the calculator keeps its own keys beside these)
    const p = new URLSearchParams(location.search);
    p.set('county', s.county);
    p.set('scrap', s.scrap);
    p.set('km', String(s.km));
    p.set('charge', s.charge);
    const url = `${location.pathname}?${p}${location.hash}`;
    if (announce && url !== `${location.pathname}${location.search}${location.hash}`) history.replaceState(history.state, '', url);
    document.dispatchEvent(new CustomEvent('el:open', { detail: { ...s, fromHome: exact, initial: !announce, ...extra } }));
  }

  // the buttons under card 3: switch the charging answer here, or hand the five-year pick to the calculator
  root.addEventListener('click', (ev) => {
    const b = (ev.target as Element | null)?.closest<HTMLButtonElement>('[data-money-act]');
    if (!b) return;
    if (b.dataset.moneyAct === 'charge' && b.dataset.value) setPick('charge', b.dataset.value);
    else if (b.dataset.moneyAct === 'ev' && b.dataset.value) {
      update(true, { ev: b.dataset.value });
      document.getElementById('calc')?.scrollIntoView({ block: 'start' });
    }
  });

  // the chosen line is polite-live: say the first state once without announcing it
  chosen?.removeAttribute('aria-live');
  update(false);
  if (chosen) requestAnimationFrame(() => chosen.setAttribute('aria-live', 'polite'));

  select?.addEventListener('change', () => update(true));
  root.addEventListener('sa:pick', () => update(true));
  document.addEventListener('money:state', () => status(state().county));
  // a tab left open across midnight on a deadline must not keep yesterday's figures
  let day = todayInTaipei();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || todayInTaipei() === day) return;
    day = todayInTaipei();
    markStale('');
    update(false);
  });
}
