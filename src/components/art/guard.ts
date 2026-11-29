// The school crossing guard (導護) of the film's curb beat, and the police officer on duty of home
// screen 7 (KerbScene figure="guard"; merge ruling M68: the home screen names those who stay an
// hour, and a crossing guard stands 10 to 30 minutes). Plain TypeScript,
// loadable by Node (the art tests). Figure-local coordinates as parts.ts: feet at the origin,
// facing right (toward the road).
//
// An adult (adultLegs / adultTop) in a plain yellow-green vest, solid, with one lighter band at
// chest height; the front hand holds a short pole with a small rectangular flag. Nothing round is
// added: no paddle, no disc, no ring (the only circle is the head every figure has).

import { adultLegs, adultTop } from './parts.ts';

export function crossingGuard(): string {
  return [
    adultLegs(),
    adultTop([17, -99]),
    '<path class="kerb-vest" d="M-11.5,-128H11.5V-94H-11.5Z"/>',
    '<path class="kerb-vest__band" d="M-11.5,-119H11.5V-114H-11.5Z"/>',
    // the front arm again, over the vest
    '<path class="a-ink-s" stroke-width="8.5" d="M2,-128 L17,-99"/>',
    '<path class="a-metal-s" stroke-width="3" d="M18,-96 L22,-150"/>',
    '<path class="kerb-flag" d="M22,-150 L42,-147 L41,-133 L21,-136Z"/>',
  ].join('');
}

/**
 * A police officer on duty at the curb (home screen 7, merge ruling M68): an adult in the same
 * solid yellow-green reflective vest with one lighter band, a pale peaked cap and the front arm
 * held out toward the road, a pale glove on the hand, as a traffic officer directs traffic. No
 * flag (that is the crossing guard's), nothing round but the head.
 */
export function policeOfficer(): string {
  return [
    adultLegs(),
    adultTop([30, -127]),
    '<path class="kerb-vest" d="M-11.5,-128H11.5V-94H-11.5Z"/>',
    '<path class="kerb-vest__band" d="M-11.5,-119H11.5V-114H-11.5Z"/>',
    // the front arm again, over the vest, held out level toward the road; the glove at its end
    '<path class="a-ink-s" stroke-width="8.5" d="M2,-128 L30,-127"/>',
    '<path class="kerb-glove" d="M29,-132H37V-122H29Z"/>',
    // the peaked cap: a pale crown over the top of the head, a dark band and a short visor forward
    '<path class="kerb-cap" d="M-12,-160 L-10,-170 L13,-171 L14,-160Z"/>',
    '<path class="a-ink" d="M-12,-161H14V-157H-12Z"/>',
    '<path class="a-ink" d="M12,-160 L22,-157 L12,-156Z"/>',
  ].join('');
}
