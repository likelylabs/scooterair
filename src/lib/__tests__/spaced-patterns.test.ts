// node --test: merge ruling M98. Three claims patterns matched only the unspaced Chinese form, so the site's
// spacing between Han and digits (「33 萬」, 「1 至 4 期」, 「國內 PM2.5 來源」) would have silenced them. Each
// gained the spaced form beside the unspaced one (an added alternative, never a removal). Both forms must fire.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { claimRules, flagCopy } from '../../data/claims-policy.ts';

const fires = (rule: string, text: string) => flagCopy(text, 'zh-TW').some((f) => f.id === rule);

test('M98: the spaced and the unspaced Chinese forms both fire the three widened rules', () => {
  const cases: [string, string[]][] = [
    ['r6-schoolchildren-survey-dated', ['33萬名國中生', '33 萬名國中生（1995–96 年）']],
    ['old-scooter-phase-equivalence', ['出廠的1至4期燃油機車', '出廠的 1 至 4 期燃油機車', '1–4 期']],
    ['traffic-vs-power-wording', ['道路車輛的原生PM2.5與氮氧化物排放多於電力業', '道路車輛的原生 PM2.5 與氮氧化物排放多於電力業']],
  ];
  for (const [rule, texts] of cases) {
    assert.ok(claimRules[rule as keyof typeof claimRules], rule);
    for (const t of texts) assert.ok(fires(rule, t), `${rule} does not fire on 「${t}」`);
  }
});

test('M98: the unspaced pattern of each rule is still there (only added to)', () => {
  const zh = (id: string) => (claimRules[id as keyof typeof claimRules] as { patterns: { 'zh-TW': string[] } }).patterns['zh-TW'];
  assert.ok(zh('r6-schoolchildren-survey-dated').includes('33萬'));
  assert.ok(zh('old-scooter-phase-equivalence').includes('[1一][-–~～至到][4四]期'));
  assert.ok(zh('traffic-vs-power-wording').includes('(交通|車輛).{0,15}(大於|多於|超過).{0,6}(電力|發電|電廠)'));
});
