/**
 * film.client.ts — the film's player. Enhancement only: without it the page is the stills in
 * order with their captions, and the transcript. It never starts by itself.
 *
 * ONE CLOCK. `t` (seconds of film) is the only state. Every frame: film.context(t) → each
 * numbered slot's attributes → written to the DOM if they changed. Play advances t with
 * requestAnimationFrame; the scrubber, the keys and the transcript set t. There are no CSS
 * animations or transitions on anything inside the picture, so any t can be shown exactly,
 * and jumping to a second gives the same picture as playing to it.
 *
 * The same page is the source of the MP4: with `?export` in the address the stage fills the
 * window, nothing plays, and scripts/film-export.mjs steps the clock through
 * window.__film.drawAt(t), photographing each frame.
 */
import { createFilm, SVG_LAYERS, type Film, type FilmNode } from './scene.ts';
import { hudApply, hudHTML, type HudMemo, type HudText } from './hud.ts';
import { DURATION, POSTER_T, clock } from './timeline.ts';
// A caption breaks between phrases (zh) or sentences (en) only, and a number keeps its unit
// (「24–36 小時」): one renderer for the player, the stills, the transcript and the MP4.
import { captionHtml } from './caption-html.ts';

interface CaptionData {
  id: string;
  t: number;
  dur: number;
  main: string;
  note?: string;
  foot?: string;
  lead?: string;
  chip?: { kind: string; label: string; glyph: string };
}
interface MoneyData {
  money: HudText['money'];
  cues: { tags: { main: string; note?: string }; monthly: { main: string; note?: string } };
}
interface PageData {
  text: HudText;
  captions: CaptionData[];
  /** the money part for each coming date on which a figure changes, oldest first */
  periods: ({ from: string } & MoneyData)[];
  /** the money part as of the day the prices were checked: what the MP4 shows */
  asChecked: MoneyData;
  extra: { few: number; dozen: number; full: number };
  drawn: number;
  ui: { play: string; pause: string; position: string };
}

const html = document.documentElement;
const root = document.querySelector<HTMLElement>('[data-film]');
const EXPORT = new URLSearchParams(location.search).has('export');

function start(root: HTMLElement): void {
  const locale = root.dataset.locale === 'en' ? 'en' : 'zh-TW';
  const data = JSON.parse(root.querySelector('[data-film-data]')!.textContent!) as PageData;
  const $ = <T extends Element = HTMLElement>(sel: string): T => root.querySelector<T>(sel)!;
  const pic = $('[data-pic]');
  const svgs = Array.from(root.querySelectorAll<SVGSVGElement>('[data-pic] > [data-layer]'));
  const over = $('[data-over]');
  const hudEl = $('[data-hud]');
  const capBox = $('[data-capbox]');
  const poster = $('[data-poster]');
  const big = $<HTMLButtonElement>('[data-film-big]');
  const endCard = $('[data-end]');
  const toggleBtn = $<HTMLButtonElement>('[data-film-toggle]');
  const restartBtn = $<HTMLButtonElement>('[data-film-restart]');
  const speedBtn = $<HTMLButtonElement>('[data-film-speed]');
  const seek = $<HTMLInputElement>('[data-film-seek]');
  const timeEl = $('[data-film-time]');
  const say = root.querySelector<HTMLElement>('[data-film-say]');
  const lines = Array.from(root.querySelectorAll<HTMLElement>('[data-line]'));

  // money: the figures true today in Taiwan (the page was built on some earlier day); the MP4 shows the day the prices were checked
  const today = new Date(Date.now() + 288e5).toISOString().slice(0, 10);
  let part: MoneyData = data.periods[0] ?? data.asChecked;
  for (const p of data.periods) if (p.from <= today) part = p;
  if (EXPORT) part = data.asChecked;
  const text: HudText = { ...data.text, money: part.money };
  const captions = data.captions.map((c) => (c.id === 'tags' ? { ...c, ...part.cues.tags, note: part.cues.tags.note } : c.id === 'monthly' ? { ...c, ...part.cues.monthly } : c));
  const cueAt = (time: number): CaptionData => {
    let c = captions[0];
    for (const q of captions) if (time >= q.t) c = q;
    return c;
  };

  /** Write a cue's lines into a caption box (the live one, or the probe that sizes the band). */
  function fillCap(box: HTMLElement, cue: CaptionData): void {
    const part = (sel: string) => box.querySelector<HTMLElement>(sel)!;
    part('[data-lead]').innerHTML = captionHtml(cue.lead ?? '', locale);
    part('[data-cap]').innerHTML = captionHtml(cue.main, locale);
    const note = part('[data-note]');
    note.innerHTML = captionHtml(cue.note ?? '', locale);
    part('[data-foot]').innerHTML = captionHtml(cue.foot ?? '', locale);
    if (cue.note && cue.chip) {
      // in the MP4 the chip prints as plain words in parentheses: 「（本站計算）」 / "(our calculation)"
      const chip = EXPORT ? (locale === 'en' ? `(${cue.chip.label.charAt(0).toLowerCase()}${cue.chip.label.slice(1)})` : `（${cue.chip.label}）`) : `${cue.chip.glyph}${cue.chip.label}`;
      note.insertAdjacentHTML('beforeend', `${EXPORT && locale !== 'en' ? '' : ' '}<span class="cap__chip">${chip}</span>`);
    }
  }

  /**
   * The caption band is as tall as the tallest caption of the film at this width (never shorter than
   * its CSS height), measured once per width and text size, so a long cue (a foot line, a lead line)
   * is never cut and the picture never jumps from cue to cue.
   */
  const band = capBox.parentElement as HTMLElement;
  let bandFor = '';
  function fitBand(): void {
    const key = `${Math.round(band.clientWidth)}|${getComputedStyle(html).fontSize}|${html.dataset.text ?? ''}`;
    if (key === bandFor) return;
    bandFor = key;
    // the street tag sits at the top of the stage; the HUD goes under it (Film.astro, --tag-h)
    const tag = root.querySelector<HTMLElement>('.film__pic .film__tag--street');
    if (tag) {
      tag.style.setProperty('display', 'block', 'important');
      root.style.setProperty('--tag-h', `${Math.ceil(tag.getBoundingClientRect().height)}px`);
      tag.style.removeProperty('display');
    }
    root.style.removeProperty('--cap-h');
    const cs = getComputedStyle(band);
    const base = band.clientHeight;
    const probe = capBox.cloneNode(true) as HTMLElement;
    probe.removeAttribute('data-capbox');
    probe.querySelector('[data-headline-dynamic]')?.removeAttribute('data-headline-dynamic');
    probe.setAttribute('aria-hidden', 'true');
    probe.style.cssText = `position:absolute;visibility:hidden;opacity:0;transform:none;inset-block-start:0;inset-inline-start:${cs.paddingLeft};inline-size:${capBox.getBoundingClientRect().width}px`;
    band.style.position = 'relative';
    band.append(probe);
    const all: CaptionData[] = [...captions];
    for (const p of data.periods) for (const id of ['tags', 'monthly'] as const) all.push({ ...captions.find((c) => c.id === id)!, ...p.cues[id], note: p.cues[id].note });
    let tall = 0;
    for (const c of all) {
      fillCap(probe, c);
      tall = Math.max(tall, probe.getBoundingClientRect().height);
    }
    probe.remove();
    const need = Math.ceil(tall + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + 2);
    if (need > base) root.style.setProperty('--cap-h', `${need}px`);
  }

  let film!: Film;
  let nodes: FilmNode[] = [];
  let els: (Element | undefined)[] = [];
  let cache: Record<string, unknown>[] = [];
  let box = pic.getBoundingClientRect();
  let force = true;
  let shownT = -1;
  const hudMemo: HudMemo = {};

  /** Build the picture for the stage's shape. The camera frames each shot for it; nothing is letterboxed. */
  function build(): void {
    film = createFilm({ locale, aspect: box.width / box.height, px: box.width, id: 'live', text, extra: data.extra, drawn: data.drawn });
    for (const s of svgs) {
      s.innerHTML = film.layers[s.dataset.layer as (typeof SVG_LAYERS)[number]];
      s.setAttribute('viewBox', `0 0 ${film.VW} ${film.VH.toFixed(2)}`);
    }
    over.innerHTML = film.layers.over;
    nodes = film.nodes;
    els = new Array(nodes.length);
    pic.querySelectorAll('[data-n]').forEach((e) => (els[Number((e as HTMLElement | SVGElement).dataset.n)] = e));
    cache = nodes.map(() => ({}));
    force = true;
    fitTags();
  }
  /**
   * The money tags: a line of a tag never wraps (SPEC-MEDIA B5.1). Where one would at this width and text
   * size, the tags' font goes down a step (to 90%, then 82%) until every line fits on one row. The tags
   * keep their layout while hidden, so they are measured as built.
   */
  function fitTags(): void {
    over.style.removeProperty('--tag-k');
    for (const k of [0.9, 0.82]) {
      const wraps = [...over.querySelectorAll<HTMLElement>('.fo-tag > span')].some((l) => l.offsetHeight > 1.5 * parseFloat(getComputedStyle(l).lineHeight));
      if (!wraps) return;
      over.style.setProperty('--tag-k', String(k));
    }
  }
  fitBand();
  build();
  hudEl.innerHTML = hudHTML(text, film.hud(POSTER_T));
  // the band is sized in the caption fonts: size it again once they have loaded
  document.fonts?.ready.then(() => {
    bandFor = '';
    fitBand();
    fitTags();
  });
  new MutationObserver(() => {
    fitBand();
    fitTags();
  }).observe(html, { attributes: true, attributeFilter: ['data-text'] });

  let t = 0;
  let playing = false;
  let begun = EXPORT;
  let last = 0;
  let raf = 0;
  let speed = 1;
  let lastCue: CaptionData | null = null;
  const memo: Record<string, unknown> = {};
  const set = <V>(key: string, val: V, fn: (v: V) => void): void => {
    if (memo[key] !== val) {
      memo[key] = val;
      fn(val);
    }
  };

  function draw(time: number): void {
    // slots are constant outside their span of SCENE time (the cold open shows a later moment)
    const c = film.context(time);
    const lo = Math.min(shownT, c.t);
    const hi = Math.max(shownT, c.t);
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!force && (hi < n.a || lo > n.b)) continue;
      const el = els[i];
      if (!el) continue;
      const a = n.fn(c);
      const m = cache[i];
      for (const k in a) {
        const v = a[k];
        if (m[k] === v) continue;
        m[k] = v;
        if (n.css) {
          if (v === null || v === undefined) (el as HTMLElement).style.removeProperty(k);
          else (el as HTMLElement).style.setProperty(k, String(v));
        } else if (v === null || v === undefined) el.removeAttribute(k);
        else el.setAttribute(k, String(v));
      }
    }
    shownT = c.t;
    force = false;
    const h = film.hud(time, c);
    hudApply(hudEl, text, h, hudMemo);
    set('tag', begun ? h.tag : 'street', (v) => (pic.dataset.tag = v));
    set('end', begun && !EXPORT ? Math.round(h.end * 20) / 20 : 0, (v) => {
      endCard.style.opacity = String(v);
      endCard.toggleAttribute('data-on', v > 0.5);
    });
  }

  function render(): void {
    const ended = t >= DURATION;
    const time = begun ? Math.min(t, DURATION) : POSTER_T;
    draw(time);

    // captions: the cue, with a short rise on entry and a fade before the next one; under the poster, the
    // first cue's caption (the poster is a later frame, but the film starts with that line)
    const cue = begun ? cueAt(time) : captions[0];
    if (cue !== lastCue) {
      lastCue = cue;
      fillCap(capBox, cue);
      if (say && begun) say.textContent = [cue.lead, cue.main, cue.note, cue.foot].filter(Boolean).join(' ');
      lines.forEach((li) => li.toggleAttribute('data-now', begun && li.dataset.line === cue.id));
    }
    // in the MP4 the first cue is up from frame 0, so a chat app's thumbnail (the first frame) has its words
    const u = begun && !(EXPORT && cue === captions[0]) ? time - cue.t : 1;
    const out = cue.t + cue.dur - time;
    const k = Math.min(1, u / 0.26) * (begun && out < 0.16 && time < DURATION - 0.2 ? Math.max(0, out / 0.16) : 1);
    set('capO', Math.round(k * 20) / 20, (v) => (capBox.style.opacity = String(v)));
    set('capY', Math.round((1 - Math.min(1, u / 0.3)) * 8), (v) => (capBox.style.transform = `translateY(${v}px)`));

    const at = begun ? time : 0; // the poster shows a later frame, but the film is at 0:00
    set('time', Math.floor(at), (v) => {
      timeEl.textContent = clock(v);
      seek.setAttribute('aria-valuetext', data.ui.position.replace('{time}', clock(v)).replace('{total}', clock(DURATION)));
    });
    if (document.activeElement !== seek || playing) set('seek', Math.round(at * 10) / 10, (v) => (seek.value = String(v)));
    set('pct', Math.round((at / DURATION) * 1000) / 10, (v) => seek.style.setProperty('--pct', v + '%'));
    set('playing', playing, (v) => {
      root.toggleAttribute('data-playing', v);
      toggleBtn.setAttribute('aria-label', v ? data.ui.pause : data.ui.play);
    });
    set('begun', begun, (v) => {
      root.toggleAttribute('data-begun', v);
      poster.hidden = v;
    });
    set('ended', ended, (v) => root.toggleAttribute('data-ended', v));
  }

  function tick(now: number): void {
    if (!playing) return;
    const dt = (now - last) / 1000;
    last = now;
    if (dt > 0 && dt < 0.5) t += dt * speed; // a long gap means the tab slept: do not jump
    if (t >= DURATION) {
      t = DURATION;
      playing = false;
    }
    render();
    if (playing) raf = requestAnimationFrame(tick);
  }
  function play(): void {
    if (playing) return;
    if (t >= DURATION) t = 0;
    begun = true;
    playing = true;
    last = performance.now();
    render();
    raf = requestAnimationFrame(tick);
  }
  function pause(): void {
    playing = false;
    cancelAnimationFrame(raf);
    render();
  }
  const toggle = (): void => (playing ? pause() : play());
  // a film the reader scrolls away from stops where it is, so it is not missed
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      for (const en of entries) if (!en.isIntersecting && playing && !new URLSearchParams(location.search).has('export')) pause();
    }, { threshold: 0.15 }).observe(root);
  }
  function go(to: number): void {
    const next = Math.max(0, Math.min(DURATION, to));
    // a jump redraws every part, so a second reached by seeking is exactly the second reached by playing
    if (Math.abs(next - t) > 0.25) force = true;
    t = next;
    begun = true;
    last = performance.now();
    render();
  }
  function intoView(): void {
    const b = $('[data-stage]').getBoundingClientRect();
    if (b.top < 0 || b.bottom > window.innerHeight) {
      const header = document.querySelector('.site-header');
      const top = header ? header.getBoundingClientRect().bottom : 0;
      window.scrollBy({ top: b.top - Math.max(0, top), behavior: 'auto' });
    }
  }

  big.addEventListener('click', () => {
    play();
    intoView();
    toggleBtn.focus({ preventScroll: true });
  });
  toggleBtn.addEventListener('click', toggle);
  pic.addEventListener('click', (e) => {
    const target = e.target as Element;
    if (target.closest('a, button')) {
      if (target.closest('a')) pause();
      return;
    }
    if (begun) toggle();
  });
  const again = (): void => {
    go(0);
    play();
  };
  restartBtn.addEventListener('click', again);
  root.querySelectorAll('[data-film-again]').forEach((b) =>
    b.addEventListener('click', () => {
      again();
      toggleBtn.focus({ preventScroll: true });
    }),
  );
  speedBtn.addEventListener('click', () => {
    speed = speed === 1 ? 0.75 : 1;
    speedBtn.setAttribute('aria-pressed', String(speed !== 1));
  });
  seek.addEventListener('input', () => go(Number(seek.value)));
  root.querySelectorAll<HTMLElement>('[data-film-jump]').forEach((btn) =>
    btn.addEventListener('click', () => {
      go(Number(btn.dataset.filmJump));
      intoView();
      toggleBtn.focus({ preventScroll: true });
    }),
  );
  root.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const target = e.target as Element;
    if (!target.closest('[data-stage]') && target !== root) return;
    const onSeek = target === seek;
    const onControl = target.closest('button, a, input, summary') !== null;
    // on the seek bar the arrows move 5 seconds, as the keyboard hint says (the range's own step is 0.1 s)
    if (onSeek && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      go(t + (e.key === 'ArrowRight' ? 5 : -5));
      // render() leaves a focused, paused seek bar alone (so it never fights a drag): set it here
      seek.value = String(Math.round(t * 10) / 10);
      return;
    }
    if ((e.key === ' ' || e.key === 'k') && !(onControl && e.key === ' ' && !onSeek)) {
      e.preventDefault();
      toggle();
    } else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !onSeek) {
      e.preventDefault();
      go(t + (e.key === 'ArrowRight' ? 5 : -5));
    } else if (e.key === 'Home' && !onSeek) {
      e.preventDefault();
      go(0);
    } else if (e.key === 'End' && !onSeek) {
      e.preventDefault();
      go(DURATION);
    }
  });
  document.addEventListener('visibilitychange', () => document.hidden && playing && pause());

  // the stage follows its box: the picture is rebuilt for the new shape (a turn of the phone, a resized window)
  let pending = 0;
  new ResizeObserver(() => {
    fitBand();
    const b = pic.getBoundingClientRect();
    if (!b.width || !b.height || (Math.abs(b.width - box.width) < 1 && Math.abs(b.height - box.height) < 1)) return;
    box = b;
    clearTimeout(pending);
    pending = window.setTimeout(() => {
      build();
      render();
    }, 60);
  }).observe(pic);

  // for the MP4 export, the tests and the performance probe
  (window as unknown as { __film: unknown }).__film = {
    go,
    play,
    pause,
    get t() {
      return t;
    },
    get playing() {
      return playing;
    },
    duration: DURATION,
    captions,
    film: () => film,
    nodes: () => nodes.length,
    /**
     * The MP4's end card (export only; scripts/film-export.mjs calls it after the last frame): k 0 → 1 fades
     * it in over the last frame, k < 0 takes it away again.
     */
    drawEndCard(k: number) {
      const card = root.querySelector<HTMLElement>('[data-endcard]');
      if (!card) throw new Error('film: no end card on the page');
      card.hidden = k < 0;
      card.style.opacity = String(Math.max(0, Math.min(1, k)));
    },
    /** Show exactly time `time`, as if it had always been showing. */
    drawAt(time: number) {
      force = true;
      begun = true;
      playing = false;
      t = time;
      render();
    },
  };
  html.setAttribute('data-film-ready', '');
  render();
}

if (root) {
  if (EXPORT) {
    html.classList.add('film-live', 'film-export');
    start(root);
  } else if (!matchMedia('(prefers-reduced-motion: reduce)').matches || html.dataset.motion === 'on') {
    if (html.dataset.motion === 'off') {
      // the reader switched animation off in the menu: the film stays laid out as stills, and can still be asked for
      html.classList.remove('film-live');
      offer(root);
    } else {
      html.classList.add('film-live');
      start(root);
    }
  } else offer(root);
}

/** Reduced motion: the film stays laid out as stills. The reader may still ask for it to play. */
function offer(root: HTMLElement): void {
  // the transcript's time buttons go to the still nearest that second (the player is not running)
  root.querySelectorAll<HTMLElement>('[data-film-jump]').forEach((btn) =>
    btn.addEventListener('click', () => {
      if (html.classList.contains('film-live')) return;
      const at = Number(btn.dataset.filmJump);
      let best: HTMLElement | null = null;
      root.querySelectorAll<HTMLElement>('[data-still-t]').forEach((li) => {
        if (Number(li.dataset.stillT) <= at + 0.01) best = li;
      });
      const target = (best ?? root.querySelector<HTMLElement>('[data-still-t]')) as HTMLElement | null;
      if (!target) return;
      target.scrollIntoView({ block: 'start' });
      target.focus({ preventScroll: true });
    }),
  );
  const optIn = root.querySelector<HTMLButtonElement>('[data-film-optin]');
  if (!optIn) return;
  optIn.hidden = false;
  optIn.addEventListener('click', () => {
    html.classList.add('film-live');
    start(root);
    root.querySelector<HTMLElement>('[data-film-big]')?.focus();
  });
}
