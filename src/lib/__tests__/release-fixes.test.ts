// node --test: the release fix pass of Update 5 (the six reviews of the finished release). Each test
// holds one fix so a later edit cannot quietly undo it.
import { register } from 'node:module';
import { test } from 'node:test';
import assert from 'node:assert/strict';

register(
  'data:text/javascript,' +
    encodeURIComponent(`export async function resolve(s, c, n) { try { return await n(s, c); } catch (e) { if (s.startsWith('.')) { for (const x of ['.ts', '/index.ts']) { try { return await n(s + x, c); } catch {} } } throw e; } }`),
);

const questions = (await import('../../i18n/pages/questions.ts')).default;
const estimate = (await import('../../i18n/pages/estimate.ts')).default;
const { simSmellShares } = await import('../../data/simulation.ts');
const { fill } = await import('../../i18n/pages/_copy.ts');
const { staleOn, HOME_MONEY_DAYS } = await import('../../components/pages/home/money-view.ts');
const { MONEY_LOOK_AHEAD_DAYS } = await import('../money-answer.ts');
const { listAnd, t } = await import('../calc/text.ts');

test('the benzene average while you can smell it carries its unit, in the words of the signed statement: 十億分之 30 / 30 parts per billion (r3b findings 1, 18, 30, 81)', () => {
  for (const loc of ['zh-TW', 'en'] as const) {
    const v = simSmellShares(loc) as unknown as Record<string, string>;
    for (const [where, line] of [
      ['questions.smell.howMuch.lines[2]', questions.smell.howMuch.lines[2][loc]],
      ['estimate.smell.seconds[0]', estimate.smell.seconds[0][loc]],
    ] as const) {
      const unit = loc === 'en' ? `${v.about} parts per billion` : `十億分之 ${v.about}`;
      assert.ok(fill(line, v).includes(unit), `${loc} ${where}: the filled line has no “${unit}”`);
    }
  }
});

test('home money screens: 15 days past the build day they give way to the /electric/ line (r3b finding 82)', () => {
  assert.equal(HOME_MONEY_DAYS, MONEY_LOOK_AHEAD_DAYS);
  const D = { built: '2026-11-29' };
  assert.equal(staleOn(D, '2026-11-29'), false);
  assert.equal(staleOn(D, '2026-12-13'), false);
  assert.equal(staleOn(D, '2026-12-14'), true);
  assert.equal(staleOn(D, '2027-01-02'), true);
});

test('a list in running English prose joins its last two items with “and” (r3b finding 5)', () => {
  assert.equal(listAnd([t('甲', 'A'), t('乙', 'B')]).en, 'A and B');
  assert.equal(listAnd([t('甲', 'A'), t('乙', 'B'), t('丙', 'C')]).en, 'A, B, and C');
  assert.equal(listAnd([t('甲', 'A'), t('乙', 'B')])['zh-TW'], '甲、乙');
});
