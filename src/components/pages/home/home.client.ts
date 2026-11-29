// Browser side of the home page's two money screens (12 the price after subsidies, 13 each
// month) and of every link that hands the reader to the calculator.
//
// - Remembers the county, the scrapping answer and the distance (localStorage `sa-home`), so a
//   reader who comes back finds their own figure, already filled in.
// - Picks the table true on the reader's day in Taiwan, so a page cached past a deadline never
//   shows a stale price or strip (the site rebuilds nightly; the page carries each coming period).
// - Redraws every part of both screens and their sheets from the same functions the build used
//   (./money-view.ts redraw(): the headline, the figure, the dates, the bars, the sheet). No
//   engine here: every figure is in the page's JSON (the money answer's table), so a change is
//   instant.
// - Carries the choice into every link to the calculator: /electric/?county=…&scrap=…&km=…
//   (and &foreign=1 when the page was opened with it).
//
// Without scripting the page shows the default case (新北市, a scooter to scrap, 300 km) and the
// three controls are not shown.

import { todayInTaipei } from '../../../lib/site-state.ts';
import { updateHtmlChart } from '../../charts/core/html.ts';
import { renderMonthlyBars } from '../../charts/core/monthlyBars.ts';
import { renderPriceBars } from '../../charts/core/priceBars.ts';
import * as V from './money-view.ts';

const KEY = 'sa-home';
const raw = document.getElementById('hm-data')?.textContent;

if (raw) {
  const P = JSON.parse(raw) as V.HomeMoneyPayload;
  const { D } = P;
  const $ = <T extends Element = HTMLElement>(sel: string) => document.querySelector<T>(sel);
  const $$ = <T extends Element = HTMLElement>(sel: string) => [...document.querySelectorAll<T>(sel)];

  const select = $<HTMLSelectElement>('[data-hm-county]');
  const radio = (screen: string, name: string, value?: string) => $<HTMLInputElement>(`#${screen} [data-pick-input="${name}"]${value === undefined ? ':checked' : `[value="${value}"]`}`);

  // ?foreign=1 (SPEC-MONEY §10.5): the foreign-national date on the screen, and the box ticked in the calculator
  const foreign = new URLSearchParams(location.search).get('foreign') === '1' ? '1' : undefined;
  const stored = (): V.HomeChoice => {
    try {
      return V.cleanChoice(D, { ...JSON.parse(localStorage.getItem(KEY) ?? 'null'), foreign });
    } catch {
      return V.cleanChoice(D, { foreign });
    }
  };
  const read = (): V.HomeChoice =>
    V.cleanChoice(D, {
      county: select?.value,
      scrap: radio('s-12', 'scrap')?.value,
      km: radio('s-13', 'km')?.value,
      foreign,
    });
  const remember = (c: V.HomeChoice) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ county: c.county, scrap: c.scrap, km: c.km }));
    } catch {
      /* private mode: the choice still holds for this visit */
    }
  };

  /** Put a choice into the controls without announcing it as the reader's own change. */
  function apply(c: V.HomeChoice) {
    if (select) select.value = c.county;
    for (const [screen, name, value] of [
      ['s-12', 'scrap', c.scrap],
      ['s-13', 'km', String(c.km)],
    ] as const) {
      const input = radio(screen, name, value);
      if (!input || input.checked) continue;
      input.checked = true;
      // stamp the scope too: the switch's own script may not be listening yet
      input.closest('[data-pick-scope]')?.setAttribute(`data-pick-${name}`, value);
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  let table: V.HomeTable = V.tableOn(D, todayInTaipei());
  const setText = (sel: string, text: string) => $$(sel).forEach((el) => el.textContent !== text && (el.textContent = text));
  const setHtml = (sel: string, html: string) => $$(sel).forEach((el) => el.innerHTML !== html && (el.innerHTML = html));

  function draw(c: V.HomeChoice) {
    const today = todayInTaipei();
    // past the days these figures were worked out for: the two money screens say so, not old figures
    const stale = V.staleOn(D, today);
    $$('[data-hm-stale]').forEach((el) => (el.hidden = !stale));
    $$('#s-12, #s-13').forEach((el) => el.toggleAttribute('data-hm-old', stale));
    // both screens and their sheets: text or HTML per part; a part with nothing to say is hidden
    for (const r of V.redraw(P, table, c, today)) {
      if (r.text) setText(r.sel, r.html);
      else setHtml(r.sel, r.html);
      if (r.sel.startsWith('[data-hm-')) $$(r.sel).forEach((el) => (el.hidden = !r.html));
    }
    $$('[data-hm-box]').forEach((el) => {
      el.removeAttribute('data-hm-cross');
      for (const [k, v] of Object.entries(V.hooks(P, table, c, today))) el.setAttribute(k, v);
    });
    $$('[data-hm-under]').forEach((el) => {
      el.removeAttribute('data-hm-ocross');
      for (const [k, v] of Object.entries(V.underHooks(P, table, c))) el.setAttribute(k, v);
    });
    const price = $('#hm-price');
    if (price) updateHtmlChart(price, renderPriceBars(V.priceBarsProps(P, table, c)));
    // the folded least favorable case: keep it open if the reader opened it
    const worst = $('[data-hm-worst]');
    if (worst && !worst.querySelector('details[open]')) setHtml('[data-hm-worst]', V.worstFold(P, table));
    const month = $('#hm-month');
    if (month) {
      updateHtmlChart(month, renderMonthlyBars(V.monthlyBarsProps(P, table, c.km)));
      month.setAttribute('aria-label', V.chartHead(P, c.km));
    }
    // every way into the calculator carries the choice
    const to = V.calcHref(P.calc, c);
    $$<HTMLAnchorElement>('main a[href], dialog a[href]').forEach((a) => {
      // a link to a part of the page (/electric/#no-socket, #examples) keeps its own #part
      const own = a.getAttribute('href') ?? '';
      const path = own.split(/[?#]/)[0];
      const part = own.includes('#') ? own.slice(own.indexOf('#')) : '';
      if (path === P.calc && !a.hasAttribute('data-hm-own')) a.setAttribute('href', `${to}${part}`);
    });
  }

  // first paint: the reader's remembered choice, on the reader's day
  const first = stored();
  apply(first);
  draw(first);

  const changed = () => {
    const c = read();
    remember(c);
    draw(c);
  };
  select?.addEventListener('change', changed);
  document.addEventListener('sa:pick', (e) => {
    const name = (e as CustomEvent<{ name: string }>).detail?.name;
    if (name === 'scrap' || name === 'km') changed();
  });
  // a sheet opened later moves its panel: fill it again so its working is never the default's
  document.addEventListener('click', (e) => {
    if ((e.target as Element).closest?.('[data-sheet-open], a[href^="#how-"]')) requestAnimationFrame(() => draw(read()));
  });
  // a tab left open across midnight must not keep yesterday's figures or dates
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    table = V.tableOn(D, todayInTaipei());
    draw(read());
  });
}
