/**
 * card-art.ts — the pictures of the share cards (src/pages/[...lang]/print/card/[id].astro,
 * rendered by scripts/build-share-cards.mjs).
 *
 * A share card is a poster seen at thumbnail size: one picture that fills the whole 1200 × 630
 * card, one short headline, the site name small. These are compositions only: every figure,
 * scooter, signal and shopfront is the scenes' own drawing (parts.ts, kit.ts) and the air is
 * the one rule of air.ts, so a card, a page, the poster and the film share one picture grammar.
 * What is new here is the framing: each picture is laid out at the card's shape, with its
 * subject (the people at the kerb, the plume, the nearest tailpipe) inside the central square
 * (x 285 to 915 px), because LINE and some Android previews crop the card to a square or 4:3,
 * and with the top of that square left quiet for the headline.
 *
 * Units: 1 unit = 1 cm, the ground at y = 0, up negative (as parts.ts). Each composition picks
 * its own frame (how close the camera is); `px` turns a frame point into card pixels.
 *
 * Literal, never symbolic (the owner's standing rule): no dashed boxes, dotted lines, arrows,
 * numbered marks or keys. What a card says is drawn as it looks: fume leaving a tailpipe, a hand
 * over nose and mouth, a station's inlet on its mast.
 *
 * Pure strings, relative imports only.
 */
import { air, airPuff, airPuffDefs, airRibbon, airWisp, type AirScenario, type AirSource, type Box } from './air.ts';
import { AIR_EXTRA } from './air-slots.ts';
import { pedSignal, placed, put, shopfronts, tailOf, type Placed } from './kit.ts';
import { MASK_FACE, MOUTH, TAILPIPE, artId, maskHead, maskOn, perfumeBillboard, person, scooter, type PersonKind } from './parts.ts';

/** The card, in pixels. */
export const CARD = { w: 1200, h: 630, edge: 60 } as const;
/** The central square, in pixels: what a square crop keeps. */
export const SQUARE = { x0: (CARD.w - CARD.h) / 2, x1: (CARD.w + CARD.h) / 2 } as const;

/** The pictures. One per card id; a few ids share one (see src/lib/share-cards.ts). */
export type CardArtKind = 'billboard' | 'smell' | 'child' | 'station' | 'signal' | 'rider' | 'distance' | 'mask' | 'pack' | 'electric' | 'fix' | 'film' | 'heights';
export const CARD_ART_KINDS: readonly CardArtKind[] = ['billboard', 'smell', 'child', 'station', 'signal', 'rider', 'distance', 'mask', 'pack', 'electric', 'fix', 'film', 'heights'];

/** Where the words go, in card pixels. All of it lies inside the central square and 60 px from every edge. */
export interface CardLayout {
  /** the headline's box: it is set as large as fits in it */
  head: { x: number; y: number; w: number; h: number; align: 'start' | 'center' | 'end' };
  /** the 示意圖 plate: its top-left corner (or top-right with `end`). It sits at the bottom right
   *  of the central square: X lays the link's title over a card's bottom-left corner */
  tag: { x: number; y: number; end?: boolean };
}

export interface CardArt {
  kind: CardArtKind;
  /** the frame, in drawing units; its shape is the card's */
  box: Box;
  /** everything inside the <svg>, in draw order */
  svg: string;
  layout: CardLayout;
  /** a round play button over the picture (the film card), its centre in card pixels */
  play?: { x: number; y: number; r: number };
  /**
   * The home card's perfume billboard: where its words go, in card pixels (the card page sets them in HTML,
   * from art.hero.billboard, as the home page does): the bottle's label, the product name and the exchanges
   * line under the name; `w` is the board's width.
   */
  board?: { bottle: { x: number; y: number }; name: { x: number; y: number }; swap: { x: number; y: number }; w: number };
}

const n = (v: number) => +v.toFixed(1);
/** A frame of the card's shape: `k` card pixels to one unit, the ground `ground` px from the top. */
function frame(k: number, ground: number, x0 = 0): Box {
  return { x: x0, y: -ground / k, w: CARD.w / k, h: CARD.h / k };
}
/** Card pixels → units, along x, for a frame. */
const ux = (b: Box, px: number) => b.x + (px / CARD.w) * b.w;

/** The wisps are drawn a little larger than on a phone page: a card is seen at about 320 px wide. */
const cardUpp = (b: Box) => b.w / 330;

/** The street behind: pale shopfronts, the road, the kerb the people stand on. */
function street(b: Box, kerbTo: number, o: { bay?: number; shift?: number; kerbFrom?: number } = {}): string {
  const x0 = b.x - 10;
  const x1 = b.x + b.w + 10;
  return [
    shopfronts({ x0, x1, base: 0, top: b.y - 4, bay: o.bay ?? 220, shift: o.shift ?? 60 }),
    `<rect class="a-road" x="${n(x0)}" y="0" width="${n(x1 - x0)}" height="${n(b.y + b.h + 4)}"/>`,
    `<path class="a-kerb" d="M${n(o.kerbFrom ?? x0)},-1H${n(kerbTo)}V13H${n(o.kerbFrom ?? x0)}Z"/>`,
  ].join('');
}

const fig = (x: number, kind: PersonKind) => put(x, 0, person(kind), { cls: 'a-figure' });

/** The headline above the picture, across the central square. */
const TOP: CardLayout['head'] = { x: SQUARE.x0 + 10, y: CARD.edge, w: SQUARE.x1 - SQUARE.x0 - 20, h: 215, align: 'center' };
/** A shorter headline box, for a picture whose people stand tall in the frame: no head sits under the headline. */
const TOP_SHORT: CardLayout['head'] = { ...TOP, h: 150 };
/** The plate's height in card pixels: about 70% of the old 58 px plate (27 px type), so it covers less picture
 *  (print/card/[id].astro .card__tag draws it at this height). */
export const TAG_H = 41;
const TAG_LOW: CardLayout['tag'] = { x: SQUARE.x1 - 15, y: CARD.h - CARD.edge - TAG_H, end: true };

/**
 * A rider's face on a card has a neutral mouth: a flat line, not the smile of the shared face (parts.ts rider()),
 * which reads wrong in a picture about breathing exhaust.
 */
const SMILE = 'd="M90.5,-138.6 q2.6,1.8 5,0.2"';
const neutral = (svg: string): string => svg.replaceAll(SMILE, 'd="M90.4,-138.2 h5.4"');

/* ------------------------------------------------------------------------ */
/* The kerb at a red light                                                    */
/* ------------------------------------------------------------------------ */

interface KerbOptions {
  k: number;
  ground: number;
  x0?: number;
  /** people, by their x in units */
  people: [PersonKind, number][];
  /** the front scooter's tail x; rows behind are placed from it */
  front: number;
  /** extra scooters, back rows first */
  rows?: Placed[];
  kind?: 'gas' | 'electric';
  scenario?: AirScenario;
  /** the people's zone of the plume, units */
  zone?: [number, number];
  signal?: { x: number; top: number; scale: number; state: 'red' | 'green'; count?: number };
  seed: number;
  boost?: number;
  cars?: AirSource[];
  /** drawn on the street behind everything else (the home card's billboard) */
  backdrop?: string;
}

function kerbStreet(o: KerbOptions): { box: Box; svg: string } {
  const b = frame(o.k, o.ground, o.x0);
  const kind = o.kind ?? 'gas';
  const front: Placed = { x: o.front, lift: 0, s: 1, row: 1 };
  const rows = o.rows ?? [];
  const all = [...rows, front];
  const gas = kind === 'gas';
  const zone = o.zone ?? [Math.min(...o.people.map((p) => p[1])) - 16, o.front - 8];
  const a = air({
    frame: b,
    upp: cardUpp(b),
    seed: o.seed,
    id: artId('card'),
    scenario: o.scenario ?? 'dozen',
    extra: AIR_EXTRA,
    kerb: gas ? { x0: zone[0], x1: zone[1], sourceX: o.front + TAILPIPE.x } : undefined,
    tailpipes: gas ? all.map((q) => ({ ...tailOf(q), ...(q === front && o.boost ? { boost: o.boost } : {}) })) : [],
    cars: o.cars ?? [],
  });
  const sig = o.signal ? pedSignal({ x: o.signal.x, y: o.signal.top, scale: o.signal.scale, state: o.signal.state, count: o.signal.count, poleTo: 0 }) : '';
  const back = rows.map((q) => placed(q, kind)).join('');
  const fg = o.people.map(([p, x]) => fig(x, p)).join('') + placed(front, kind, { face: true, cls: 'a-figure' });
  return { box: b, svg: a.defs + street(b, o.front - 14) + (o.backdrop ?? '') + sig + a.wash + back + a.cores + a.marks + fg };
}

/**
 * The home card (SPEC-HERO §2.2): home screen 1's street with its joke perfume billboard. The billboard hangs on
 * the building at the left, above the arcade; the headline and its turn line sit in the central square beside
 * it (a square crop keeps the words and the people, never the billboard alone); grandmother, the parent with
 * the stroller and the schoolchild covering their nose stand at the curb, the nearest tailpipe a step away,
 * the pack behind, the red signal at the right. The bottle's liquid is the exhaust's own colour (parts.ts).
 */
function billboardArt(red: number): CardArt {
  const k = 1.1;
  const ground = 585;
  const b0 = frame(k, ground);
  const front = ux(b0, 700);
  // the board, in units: left of the central square, above the arcade's fascia (the home picture's proportions)
  const BB = { x0: ux(b0, 52), x1: ux(b0, 330), y0: (66 - ground) / k, y1: (266 - ground) / k };
  const fx = (f: number) => BB.x0 + (BB.x1 - BB.x0) * f;
  const fy = (f: number) => BB.y0 + (BB.y1 - BB.y0) * f;
  const bottle = { x0: fx(0.106), x1: fx(0.447), y0: fy(0.298), y1: fy(0.721) };
  const rc = fx(0.725);
  // the card drops the gift line, so no gold rule (it would run over nothing): the exchanges line takes its
  // place under the product name, in the board's right column (SPEC-HERO §1.2's order: bottle, name, exchanges)
  const board = perfumeBillboard(BB, bottle, null, artId('card-bb'));
  const { box, svg } = kerbStreet({
    k,
    ground,
    seed: 4,
    people: [
      ['elder-woman', ux(b0, 375)],
      ['stroller', ux(b0, 450)],
      ['schoolchild-cover', ux(b0, 640)],
    ],
    front,
    rows: [
      { x: front + 150, lift: 64, s: 0.78, row: 3 },
      { x: front + 300, lift: 64, s: 0.78, row: 3 },
      { x: front + 70, lift: 32, s: 0.89, row: 2 },
      { x: front + 230, lift: 32, s: 0.89, row: 2 },
      { x: front + 200, lift: 0, s: 1, row: 1 },
    ],
    signal: { x: ux(b0, 1090), top: -300, scale: 2.2, state: 'red', count: red },
    backdrop: board,
  });
  const bx = (bottle.x0 + bottle.x1) / 2;
  return {
    kind: 'billboard',
    box,
    svg,
    layout: { head: { x: 345, y: CARD.edge, w: SQUARE.x1 - 345 - 10, h: 230, align: 'center' }, tag: TAG_LOW },
    board: {
      bottle: px(box, { x: bx, y: bottle.y0 + (bottle.y1 - bottle.y0) * 0.51 }),
      name: px(box, { x: rc, y: fy(0.4) }),
      swap: px(box, { x: rc, y: fy(0.62) }),
      w: (BB.x1 - BB.x0) * k,
    },
  };
}

/**
 * smell: the one close-up card. The schoolchild at about 1.6 times the other cards' scale, waist up and cropped
 * at the knee, turned a little away from the scooters with a hand over nose and mouth; the wisps from the
 * nearest tailpipe reach the hand.
 */
function smellArt(): CardArt {
  // about 1.6 times the kerb cards' scale (1.62)
  const k = 2.6;
  // the ground below the card's bottom edge: the frame ends at the child's shin (about 20 cm up). The child and
  // the scooter stand close, so the tailpipe and the rear wheel come left of the 示意圖 plate, which sits on the
  // scooter's body between its wheels
  const ground = CARD.h + 20 * k;
  const b0 = frame(k, ground);
  const child = ux(b0, 350);
  const front = child + 68;
  const { box, svg } = kerbStreet({
    k,
    ground,
    seed: 31,
    people: [['schoolchild-cover', child]],
    front,
    rows: [{ x: front + 150, lift: 26, s: 0.9, row: 2 }],
    zone: [child - 40, front - 6],
  });
  // the palm over nose and mouth, in the frame: where the wisps from the nearest tailpipe end
  const palm = { x: child + MOUTH['schoolchild-cover'].x + 3, y: MOUTH['schoolchild-cover'].y + 2 };
  const upp = cardUpp(box);
  const tail = { x: front + TAILPIPE.x, y: TAILPIPE.y };
  let wisps = '';
  for (const [i, dy] of [-3, 6].entries()) wisps += airRibbon(airWisp(tail.x - 3, tail.y - 2 - i * 4, palm.x + 8, palm.y + dy, upp, i % 2 ? -1 : 1), upp, { weight: 1.1 });
  return { kind: 'smell', box, svg: svg + wisps, layout: { head: TOP, tag: TAG_LOW } };
}

/**
 * my-child: a low camera, at stroller height. The stroller and the baby large, left of center; the scooter at
 * the right, cropped to its tailpipe and rear wheel; the fume between them at the baby's face. Behind the
 * stroller stand the parent pushing it and a schoolchild, partly hidden by the stroller, so the baby reads as
 * the lowest of the three.
 */
function childArt(): CardArt {
  const k = 3.5;
  const ground = 604;
  const b = frame(k, ground);
  const parent = ux(b, 255);
  const kid = ux(b, 345);
  const front: Placed = { x: ux(b, 870), lift: 0, s: 1, row: 1 };
  const tail = tailOf(front);
  const a = air({
    frame: b,
    upp: cardUpp(b),
    seed: 12,
    id: artId('card'),
    scenario: 'dozen',
    extra: AIR_EXTRA,
    kerb: { x0: parent + 60, x1: front.x - 6, sourceX: tail.x, sourceY: tail.y },
    tailpipes: [{ ...tail, boost: 1.2 }],
  });
  const svg =
    a.defs +
    street(b, front.x - 14) +
    a.wash +
    a.cores +
    // the parent's legs and arm, then the schoolchild beside them, behind the stroller (the stroller hides
    // the child's legs): baby, schoolchild, parent, from low to high
    fig(parent, 'stroller') +
    put(kid, 0, person('schoolchild'), { s: 0.92, cls: 'a-figure' }) +
    fig(parent, 'pushchair') +
    placed(front, 'gas', { cls: 'a-figure' }) +
    a.marks;
  return { kind: 'child', box: b, svg, layout: { head: { x: SQUARE.x0 + 70, y: CARD.edge, w: SQUARE.x1 - SQUARE.x0 - 80, h: 150, align: 'center' }, tag: TAG_LOW } };
}

/**
 * estimate: close to the curb. An older woman, a parent with a stroller and the schoolchild covering nose and
 * mouth, the first two rows of the full box beside them (the third row just shows behind), the fume at their
 * knees.
 */
function packArt(): CardArt {
  // a little wider than the other kerb cards and the ground raised, so every head stays under the (shorter)
  // headline box and the front scooter's wheels stand above the 示意圖 plate
  const k = 1.8;
  const ground = 528;
  const b0 = frame(k, ground);
  const front = ux(b0, 660);
  const rows: Placed[] = [];
  for (const [lift, s, row, xs] of [
    [66, 0.78, 3, [60, 180]],
    [33, 0.89, 2, [-10, 110, 230]],
    [0, 1, 1, [200]],
  ] as const)
    for (const dx of xs) rows.push({ x: front + dx, lift, s, row });
  const { box, svg } = kerbStreet({
    k,
    ground,
    seed: 18,
    scenario: 'full',
    people: [
      ['elder-woman', ux(b0, 250)],
      ['stroller', ux(b0, 365)],
      ['schoolchild-cover', ux(b0, 595)],
    ],
    front,
    rows,
  });
  return { kind: 'pack', box, svg, layout: { head: TOP_SHORT, tag: TAG_LOW } };
}

/** money / electric: the same kerb with every scooter electric and the signal green. No exhaust at all: the
 *  car whose puff used to sit at the edge was cropped out, so its puff looked like an electric scooter's. */
function electricArt(): CardArt {
  const k = 1.62;
  const b0 = frame(k, 548);
  const front = ux(b0, 640);
  const { box, svg } = kerbStreet({
    k,
    ground: 548,
    seed: 6,
    kind: 'electric',
    people: [
      ['stroller', ux(b0, 330)],
      ['schoolchild', ux(b0, 560)],
    ],
    front,
    rows: [
      { x: front + 150, lift: 64, s: 0.78, row: 3 },
      { x: front + 70, lift: 32, s: 0.89, row: 2 },
      { x: front + 230, lift: 32, s: 0.89, row: 2 },
      { x: front + 200, lift: 0, s: 1, row: 1 },
    ],
    cars: [],
    signal: { x: ux(b0, 120), top: -300, scale: 2.2, state: 'green' },
  });
  return { kind: 'electric', box, svg, layout: { head: TOP, tag: TAG_LOW } };
}

/**
 * act: a row of scooters at the light, one of them badly kept (G11, 該修就修): its own tailpipe puts out a plume
 * three to four times thicker and darker than the others', which leave a thin wisp. No fume floats free of a
 * tailpipe.
 */
function fixArt(): CardArt {
  const k = 1.5;
  const b = frame(k, 552);
  const parent = ux(b, 250);
  const child = ux(b, 430);
  const row: Placed[] = [470, 700, 930, 1160].map((px) => ({ x: ux(b, px), lift: 0, s: 1, row: 1 as const }));
  const back: Placed[] = [600, 830, 1060].map((px) => ({ x: ux(b, px), lift: 36, s: 0.88, row: 2 as const }));
  const big = tailOf(row[1]);
  const wisp = { ribbons: 1, scale: 0.62 };
  const a = air({
    frame: b,
    upp: cardUpp(b),
    seed: 23,
    id: artId('card'),
   
    tailpipes: [
      ...back.map((q) => ({ ...tailOf(q), ...wisp, scale: 0.55 })),
      ...row.filter((_, i) => i !== 1).map((q) => ({ ...tailOf(q), ...wisp })),
      { ...big, boost: 2.0, ribbons: 3 },
    ],
  });
  // the badly kept scooter's plume is darker too: the soot it leaves, drawn from its own tailpipe back over the curb
  const pid = artId('card');
  const soot = airPuff(pid, [
    { cx: big.x - 34, cy: big.y - 8, rx: 46, ry: 22 },
    { cx: big.x - 96, cy: big.y - 20, rx: 62, ry: 32 },
  ], { strength: 0.55, tone: 'soot' });
  const svg =
    a.defs +
    airPuffDefs(pid) +
    street(b, row[0].x - 14) +
    back.map((q) => placed(q, 'gas')).join('') +
    a.cores +
    soot +
    fig(parent, 'stroller') +
    fig(child, 'schoolchild') +
    row.map((q, i) => placed(q, 'gas', { face: i === 0, cls: 'a-figure' })).join('') +
    a.marks;
  return { kind: 'fix', box: b, svg, layout: { head: TOP, tag: TAG_LOW } };
}

/**
 * beside-me: an older woman at the tailpipe in dense fume, with three or four wisps; an adult and a child who
 * stand back get one thin, lighter wisp and much less haze, never none.
 */
function distanceArt(): CardArt {
  const k = 1.62;
  const b0 = frame(k, 548);
  const front = ux(b0, 700);
  const elder = ux(b0, 610);
  const pair = ux(b0, 340);
  const { box, svg } = kerbStreet({
    k,
    ground: 548,
    seed: 9,
    people: [
      ['adult-with-child', pair],
      ['elder-woman', elder],
    ],
    front,
    rows: [
      { x: front + 80, lift: 32, s: 0.89, row: 2 },
      { x: front + 200, lift: 0, s: 1, row: 1 },
    ],
    zone: [elder - 36, front - 6],
    boost: 1.25,
  });
  // farther back: a thin haze and one light wisp reach the adult and the child (thinner, never zero)
  const pid = artId('card');
  const upp = cardUpp(box);
  const thin =
    airPuffDefs(pid) +
    airPuff(pid, [
      { cx: pair + 20, cy: -62, rx: 70, ry: 48 },
      { cx: (pair + elder) / 2, cy: -50, rx: 80, ry: 40 },
    ], { strength: 0.2 }) +
    airRibbon(airWisp(elder - 30, -46, pair + 44, -98, upp), upp, { weight: 0.7, attrs: ' opacity="0.4"' });
  // drawn under the people: the figures stay in front of the thin fume, as of the dense
  const at = svg.indexOf('<g class="a-figure"');
  return { kind: 'distance', box, svg: svg.slice(0, at) + thin + svg.slice(at), layout: { head: TOP, tag: TAG_LOW } };
}

/** one-red-light: the red signal, large, counting down 90, and the people waiting under it. */
function signalArt(red: number): CardArt {
  const k = 1.5;
  const b0 = frame(k, 552);
  const front = ux(b0, 720);
  const { box, svg } = kerbStreet({
    k,
    ground: 552,
    seed: 15,
    people: [
      ['adult', ux(b0, 470)],
      ['schoolchild', ux(b0, 560)],
      ['elder-woman', ux(b0, 640)],
    ],
    front,
    rows: [
      { x: front + 100, lift: 36, s: 0.88, row: 2 },
      { x: front + 190, lift: 0, s: 1, row: 1 },
    ],
    zone: [ux(b0, 450), front - 6],
    // the signal much larger than before (as large as the card's left third holds beside the headline):
    // the countdown is the card's subject
    signal: { x: ux(b0, 52), top: -340, scale: 5.2, state: 'red', count: red },
  });
  return { kind: 'signal', box, svg, layout: { head: { x: 330, y: CARD.edge, w: SQUARE.x1 - 330 - 10, h: 250, align: 'start' }, tag: TAG_LOW } };
}

/** film: the opening street at red, the pack three rows deep, and a play button. */
function filmArt(red: number): CardArt {
  const k = 1.38;
  const b0 = frame(k, 556);
  const front = ux(b0, 640);
  const rows: Placed[] = [];
  for (const [lift, s, row, xs] of [
    [74, 0.74, 3, [10, 130, 250, 370, 490]],
    [38, 0.87, 2, [60, 190, 320, 450]],
    [0, 1, 1, [200, 400]],
  ] as const)
    for (const dx of xs) rows.push({ x: front + dx, lift, s, row });
  const { box, svg } = kerbStreet({
    k,
    ground: 556,
    seed: 2,
    people: [
      ['elder-woman', ux(b0, 340)],
      ['stroller', ux(b0, 400)],
      ['schoolchild-cover', ux(b0, 590)],
    ],
    front,
    rows,
    signal: { x: ux(b0, 110), top: -330, scale: 2.3, state: 'red', count: red },
  });
  // the play button over empty street, between the headline and the people (print/card/[id].astro draws it);
  // its top clears the headline's box
  return { kind: 'film', box, svg, layout: { head: { ...TOP, h: 150 }, tag: TAG_LOW }, play: { x: 600, y: 266, r: 48 } };
}

/* ------------------------------------------------------------------------ */
/* Pictures of their own                                                      */
/* ------------------------------------------------------------------------ */

/**
 * rider: two scooters at the light, one behind the other. The front scooter's plume wraps the rear rider's
 * front wheel and shins; the rear scooter's own plume is small (half) and stays on the card. Riders' mouths are
 * neutral (see neutral()).
 */
function riderArt(): CardArt {
  // the rear rider's helmet stays clear of the (shorter) headline box, and the wheels stand above the 示意圖 plate
  const k = 1.8;
  const b = frame(k, 522);
  const behind: Placed = { x: ux(b, 300), lift: 0, s: 1, row: 1 };
  const ahead: Placed = { x: behind.x + 214, lift: 0, s: 1, row: 1 };
  const far: Placed = { x: ahead.x + 40, lift: 34, s: 0.89, row: 2 };
  const upp = cardUpp(b);
  const a = air({
    frame: b,
    upp,
    seed: 21,
    id: artId('card'),
    scenario: 'dozen',
    extra: AIR_EXTRA,
    kerb: { x0: behind.x + 104, x1: ahead.x - 6, top: 92, sourceX: ahead.x + TAILPIPE.x },
    tailpipes: [tailOf(far), { ...tailOf(ahead), boost: 1.2 }, { ...tailOf(behind), boost: 0.5, ribbons: 1 }],
  });
  // the front scooter's wisps reach round the rear rider's front wheel and up the shins
  const tail = tailOf(ahead);
  let wrap = '';
  for (const [i, [x, y]] of ([[behind.x + 150, -30], [behind.x + 118, -58], [behind.x + 112, -76]] as const).entries())
    wrap += airRibbon(airWisp(tail.x - 2, tail.y - i * 3, x, y, upp, i % 2 ? -1 : 1), upp, { weight: 1 });
  const svg =
    a.defs +
    shopfronts({ x0: b.x - 10, x1: b.x + b.w + 10, base: -40, top: b.y - 4, bay: 230, shift: 20 }) +
    `<rect class="a-road" x="${n(b.x - 10)}" y="-40" width="${n(b.w + 20)}" height="${n(b.y + b.h + 44)}"/>` +
    a.wash +
    placed(far, 'gas') +
    a.cores +
    placed(behind, 'gas', { face: true, cls: 'a-figure' }) +
    a.marks +
    wrap +
    placed(ahead, 'gas', { cls: 'a-figure' });
  return { kind: 'rider', box: b, svg, layout: { head: TOP_SHORT, tag: TAG_LOW } };
}

/**
 * app: an air-quality station inside the central square, its inlet a louvered head high on a tall mast; the
 * fume low at the people beside the scooters. No box or band marks the inlet's height: the mast shows it.
 */
function stationArt(inlet: { lo: number; hi: number }): CardArt {
  const k = 1.28;
  const b = frame(k, 552);
  const ST = { x: ux(b, 322), w: 62, h: 118 };
  const pipeX = ST.x + ST.w / 2;
  // the inlet's head at the top of the range the registry gives (the mast is drawn to it)
  const inletY = -inlet.hi * 100;
  const parent = ux(b, 530);
  const child = ux(b, 710);
  const front: Placed = { x: ux(b, 790), lift: 0, s: 1, row: 1 };
  const rows: Placed[] = [{ x: front.x + 120, lift: 36, s: 0.88, row: 2 }];
  const a = air({
    frame: b,
    upp: cardUpp(b),
    seed: 27,
    id: artId('card'),
    scenario: 'dozen',
    extra: AIR_EXTRA,
    kerb: { x0: parent - 10, x1: front.x - 8, sourceX: front.x + TAILPIPE.x },
    tailpipes: [...rows, front].map(tailOf),
  });
  // a louvered inlet head: a cap, three slats with gaps, a base collar
  const head = [
    `<path class="a-ink" d="M${n(pipeX - 24)},${n(inletY)}h48l-6,-9h-36Z"/>`,
    ...[0, 1, 2].map((i) => `<rect class="a-ink" x="${n(pipeX - 19)}" y="${n(inletY + 4 + i * 8)}" width="38" height="4" rx="1.5"/>`),
    `<rect class="a-ink" x="${n(pipeX - 9)}" y="${n(inletY + 28)}" width="18" height="8"/>`,
  ].join('');
  const station = [
    `<path class="a-metal-s" stroke-width="7" d="M${n(pipeX)},${-ST.h}V${n(inletY + 34)}"/>`,
    head,
    `<rect class="st-cabinet" x="${n(ST.x)}" y="${-ST.h}" width="${ST.w}" height="${ST.h}" rx="5"/>`,
    `<path class="a-line" stroke-width="2" d="M${n(ST.x + 10)},${-ST.h + 22}h${ST.w - 20}M${n(ST.x + 10)},${-ST.h + 38}h${ST.w - 20}M${n(ST.x + 10)},${-ST.h + 54}h${ST.w - 20}"/>`,
  ].join('');
  const svg =
    a.defs +
    street(b, front.x - 14) +
    a.wash +
    placed(rows[0], 'gas') +
    a.cores +
    a.marks +
    station +
    fig(parent, 'stroller') +
    fig(child, 'schoolchild-cover') +
    placed(front, 'gas', { face: true, cls: 'a-figure' });
  return { kind: 'station', box: b, svg, layout: { head: { x: 420, y: CARD.edge, w: SQUARE.x1 - 420 - 10, h: 270, align: 'start' }, tag: TAG_LOW } };
}

/**
 * brief: the heights, in the order of home's HeightsScene: from the scooter outward, the stroller with the baby,
 * the schoolchild, the adult. The tailpipe and the baby are both low beside the fume; the picture needs no line
 * to say it.
 */
function heightsArt(): CardArt {
  const k = 1.75;
  const b = frame(k, 556);
  const X = { adult: ux(b, 300), child: ux(b, 400), pushchair: ux(b, 440), scooter: ux(b, 680) };
  const tail = { x: X.scooter + TAILPIPE.x, y: TAILPIPE.y };
  const a = air({
    frame: b,
    upp: cardUpp(b),
    seed: 7,
    id: artId('card'),
    scenario: 'dozen',
    extra: AIR_EXTRA,
    kerb: { x0: X.child - 10, x1: X.scooter - 6, sourceX: tail.x, sourceY: tail.y },
    tailpipes: [{ x: tail.x, y: tail.y, row: 1 }],
  });
  const left = b.x - 10;
  const right = b.x + b.w + 10;
  const ground = [
    `<rect class="a-plane" x="${n(left)}" y="${n(b.y - 4)}" width="${n(right - left)}" height="${n(-b.y + 4)}"/>`,
    `<rect class="a-road" x="${n(left)}" y="0" width="${n(right - left)}" height="${n(b.y + b.h + 4)}"/>`,
  ].join('');
  const fg = [
    fig(X.adult, 'adult'),
    fig(X.child, 'schoolchild'),
    fig(X.pushchair, 'pushchair'),
    placed({ x: X.scooter, lift: 0, s: 1, row: 1 }, 'gas', { face: true, cls: 'a-figure' }),
  ].join('');
  return { kind: 'heights', box: b, svg: a.defs + ground + a.wash + a.cores + a.marks + fg, layout: { head: { ...TOP, h: 205 }, tag: TAG_LOW } };
}

/** mask: a face in profile with a surgical mask; a cloud of fume from the tailpipe of a scooter at the left (its back and rear wheel show). The gases go through the mask and in at its edges (thinner, lighter wisps across it and in at the cheek), soot gathers on the mask's front. */
function maskArt(): CardArt {
  const k = 2.2;
  const b = frame(k, 700);
  const K = 1.3; // maskFace units → frame units
  const TX = ux(b, 590);
  const F = (p: { x: number; y: number }) => ({ x: TX + p.x * K, y: p.y * K });
  const noseIn = F(MASK_FACE.inside);
  const front = TX + MASK_FACE.front.x * K - 3;
  // the back of a scooter facing left, standing on the ground: its tailpipe mouth is PIPE (a bare pipe read as a cigarette)
  const SC = 1.1;
  const PIPE = { x: ux(b, 230), y: (TAILPIPE.y - 2) * SC };
  const upp = cardUpp(b);
  const pid = artId('card');
  const a = air({ frame: b, upp, id: artId('card'), tailpipes: [{ ...PIPE, dir: 1, scale: 0.7, ribbons: 0 }] });
  const span = front - PIPE.x;
  const cloud = airPuff(pid, [
    { cx: PIPE.x + span * 0.3, cy: PIPE.y - 12, rx: span * 0.3, ry: 30 },
    { cx: PIPE.x + span * 0.62, cy: PIPE.y - 30, rx: span * 0.3, ry: 40 },
    { cx: front - 14, cy: -100, rx: 26, ry: 40 },
  ], { strength: 0.62 });
  const soot = airPuff(pid, [F({ x: 14, y: -86 }), F({ x: 18, y: -66 })].map((p) => ({ cx: p.x - 2, cy: p.y, rx: 14, ry: 22 })), { strength: 0.6, tone: 'soot' });
  // the gases: three wisps to the mask's front; two thinner, lighter ones go on across the mask to the nose
  // (60% where they cross it); one slips under the chin and in at the cheek gap, toward the nostril
  const maskFront = F({ x: MASK_FACE.front.x, y: -90 }).x;
  let wisps = '';
  for (const [i, y] of [-122, -114, -106].entries()) wisps += airRibbon(airWisp(PIPE.x + 6, PIPE.y - 4 - i * 3, maskFront - 2, y, upp), upp, { weight: 1.1 });
  let through = '';
  for (const [i, y] of [-118, -108].entries()) {
    through += airRibbon(airWisp(PIPE.x + 8, PIPE.y - 6 - i * 3, maskFront, y + 2, upp, -1), upp, { weight: 0.7, attrs: ' opacity="0.85"' });
    through += airRibbon(airWisp(maskFront, y + 2, noseIn.x - 2, F(MASK_FACE.nose).y + 4 + i * 4, upp), upp, { weight: 0.7, attrs: ' opacity="0.6"' });
  }
  const chin = F({ x: 40, y: -40 });
  const cheek = F(MASK_FACE.gaps.cheek);
  const nostril = F(MASK_FACE.nose);
  const slip =
    airRibbon(airWisp(PIPE.x + 4, PIPE.y + 2, chin.x, chin.y, upp, -1), upp, { weight: 0.7, attrs: ' opacity="0.85"' }) +
    airRibbon(airWisp(chin.x, chin.y, cheek.x + 3, cheek.y + 4, upp), upp, { weight: 0.7, attrs: ' opacity="0.85"' }) +
    airRibbon(airWisp(cheek.x + 3, cheek.y + 4, nostril.x + 4, nostril.y + 2, upp, -1), upp, { weight: 0.7, attrs: ' opacity="0.6"' });
  const svg = [
    `<rect class="a-plane" x="${n(b.x - 10)}" y="${n(b.y - 4)}" width="${n(b.w + 20)}" height="${n(b.h + 8)}"/>`,
    airPuffDefs(pid) + a.defs,
    a.cores,
    put(PIPE.x + (TAILPIPE.x + 2) * SC, 0, scooter({ kind: 'gas' }), { s: SC, flip: true, cls: 'a-figure' }),
    cloud,
    `<g class="a-figure" transform="translate(${n(TX)} 0) scale(${K})">${maskHead()}${maskOn('surgical')}</g>`,
    soot,
    wisps,
    through,
    slip,
  ].join('');
  // the tag at the bottom, in the right half (X lays the link's title over the bottom left) but left of the
  // neck, over the fume: never under the mask, where it read as part of the face (r3b finding 78)
  return { kind: 'mask', box: b, svg, layout: { head: TOP, tag: { x: 660, y: CARD.h - CARD.edge - TAG_H, end: true } } };
}

/** Every picture, by kind. `inlet`: the station's inlet range in metres (the registry's taipei-roadside-co-2024); `red`: the number on the signal (est.signal.redLength_s). */
export function cardArt(kind: CardArtKind, o: { inlet: { lo: number; hi: number }; red: number }): CardArt {
  const a = pick(kind, o);
  return { ...a, svg: neutral(a.svg) };
}
function pick(kind: CardArtKind, o: { inlet: { lo: number; hi: number }; red: number }): CardArt {
  switch (kind) {
    case 'billboard':
      return billboardArt(o.red);
    case 'smell':
      return smellArt();
    case 'child':
      return childArt();
    case 'station':
      return stationArt(o.inlet);
    case 'signal':
      return signalArt(o.red);
    case 'rider':
      return riderArt();
    case 'distance':
      return distanceArt();
    case 'mask':
      return maskArt();
    case 'pack':
      return packArt();
    case 'electric':
      return electricArt();
    case 'fix':
      return fixArt();
    case 'film':
      return filmArt(o.red);
    case 'heights':
      return heightsArt();
  }
}

/** Card pixels of a frame point (for checks and labels). */
export function px(b: Box, p: { x: number; y: number }): { x: number; y: number } {
  return { x: ((p.x - b.x) / b.w) * CARD.w, y: ((p.y - b.y) / b.h) * CARD.h };
}
