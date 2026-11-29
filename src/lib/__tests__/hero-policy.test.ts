// node --test: the policy record behind the home page's opener (SPEC-HERO §1.3).
//  - every number, date and URL the record added to src/data is the checked research's, character
//    for character (scripts/compare-hero-policy.mjs, the same comparison the report prints);
//  - the facts the site already held for the same figures say the same thing;
//  - the guards: no lobbying, pressure or cause beside the record (claims-policy
//    policy-record-no-cause), and no scooter company on the home page's copy or in the record
//    (main-path.ts homeCompanyWord, claims-policy policy-record-no-company). Each guard is shown to
//    catch a planted sentence first.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { facts } from '../../data/facts.ts';
import { sources } from '../../data/sources.ts';
import { policyRecord } from '../../data/facts-policy.ts';
import { policySources } from '../../data/sources-policy.ts';
import { claimRules, flagCopy } from '../../data/claims-policy.ts';
import home from '../../i18n/pages/home.ts';
import share from '../../i18n/pages/share.ts';
import film from '../../i18n/pages/film.ts';
import { art } from '../../i18n/art.ts';
import act from '../../i18n/pages/act.ts';
import { HOME_NO_COMPANY_PREFIXES, homeCompanyWord, onHomeNoCompany } from '../main-path.ts';
import { compareHeroPolicy } from '../hero-policy-compare.ts';

const root = new URL('../../../', import.meta.url);
type L = { 'zh-TW': string; en: string };
const LOCALES = ['zh-TW', 'en'] as const;

function leaves(v: unknown, id: string, out: { id: string; text: L }[] = []): { id: string; text: L }[] {
  if (!v || typeof v !== 'object') return out;
  const o = v as Record<string, unknown>;
  if (typeof o['zh-TW'] === 'string' && typeof o.en === 'string' && Object.keys(o).length === 2) {
    out.push({ id, text: o as unknown as L });
    return out;
  }
  for (const [k, x] of Object.entries(o)) leaves(x, `${id}.${k}`, out);
  return out;
}
const recordTexts = Object.entries(policyRecord).flatMap(([id, f]) => (['display', 'statement', 'caveat', 'period'] as const).map((k) => ({ id: `fact ${id}.${k}`, text: f[k] as L })));

test('the research is copied into src/data/checked unchanged', () => {
  const pairs = [
    ['src/data/checked/hero-policy.checked.md', 'research.checked.md'],
    ['src/data/checked/hero-policy.found.md', 'research.found.md'],
  ];
  for (const [copy] of pairs) assert.ok(readFileSync(new URL(copy, root), 'utf8').length > 10000, `${copy} is there`);
  assert.match(readFileSync(new URL(pairs[0][0], root), 'utf8'), /## WHAT THE HERO MAY REST ON/);
});

test('every number, date and URL of the record is the checked research’s, character for character', () => {
  const rows = compareHeroPolicy();
  assert.ok(rows.length >= 30, `expected the record's numbers, dates and URLs (found ${rows.length})`);
  const bad = rows.filter((r) => !r.ok).map((r) => `${r.where}: ${r.value} (${r.why})`);
  assert.deepEqual(bad, []);
});

test('each record fact rests on a confirmed item of the checked file, says what it is not, and is wired into the registry', () => {
  const checked = readFileSync(new URL('src/data/checked/hero-policy.checked.md', root), 'utf8');
  for (const [id, f] of Object.entries(policyRecord)) {
    assert.ok(facts[id as keyof typeof facts], `${id} is in the registry`);
    assert.equal(facts[id as keyof typeof facts].topic, 'policy', `${id} is in the policy group`);
    assert.ok(f.caveat && f.requiresCaveat, `${id} carries a caveat that prints beside it`);
    for (const m of f.research.matchAll(/hero-policy\.checked\.md#(F\d+)/g)) {
      const line = checked.split('\n').find((l) => l.startsWith(`**${m[1]}.`));
      assert.ok(line, `${id}: ${m[1]} is in the checked file`);
      assert.match(line!, /\bCONFIRMED\b/, `${id}: ${m[1]} is confirmed`);
    }
  }
  for (const id of Object.keys(policySources)) assert.ok(sources[id as keyof typeof sources], `${id} is in the sources list`);
  // the caveats say what each item is NOT (SPEC-HERO §1.3)
  assert.match(policyRecord['policy-2017-goal-2035'].caveat.en, /goal, not a law/);
  assert.match(policyRecord['policy-2019-2035-on-hold'].caveat.en, /does not say the cabinet’s instruction came because of the meeting/);
  assert.match(policyRecord['policy-2020-tradein-gasoline'].caveat.en, /aim was cleaner air/);
  assert.match(policyRecord['policy-2022-goal-2040-no-ban'].caveat.en, /goal too, not a rule/);
});

test('the facts the site already held for the same figures say the same (no second, different fact)', () => {
  // item 5 of the record: 2025, 6.94% of new scooters sold were electric
  assert.equal(facts['ev-share-2025'].data.share.value, 6.94);
  assert.ok(facts['ev-share-2025'].sources.includes('pts-2026-07-scooter-fleet'), 'ev-share-2025 rests on the same PTS page as the record');
  // item 4: the 2040 goal
  assert.equal(facts['netzero-ev-sales-targets'].data.target2040.value, 100);
  assert.equal(policyRecord['policy-2022-goal-2040-no-ban'].data.goalYear.value, 2040);
  // no record fact repeats a held figure under a new id
  for (const [id, f] of Object.entries(policyRecord)) assert.ok(!('share' in f.data), `${id} holds no sales share`);
});

test('planted: lobbying, pressure or cause beside the record is caught (policy-record-no-cause)', () => {
  const planted = {
    'zh-TW': [
      '2019 年，在機車業者遊說下，2035 年的目標暫緩。',
      '車廠施壓之後，補助也給了燃油機車。',
      '財團讓政策轉彎。',
      // the record names objections before the hold: the likeliest way a later edit would state a cause
      '在業者反彈下，行政院讓政策暫緩。',
      '因為機車業者反對，2035 年的目標暫緩。',
      '機車大廠一反對，政策就轉彎。',
      '由於車廠不同意，政策暫緩。',
    ],
    en: [
      'After lobbying by the scooter makers, the 2035 plan was put on hold.',
      'Under pressure from the industry, the subsidy paid for gasoline scooters.',
      'The cabinet bowed to the makers.',
      'The cabinet bows to the makers.',
      'The ministry was pressured by the industry.',
      'After the makers objected, the plan was put on hold.',
      'Because the scooter makers pushed back, the plan was shelved.',
      'Once the industry complained, the goal was dropped.',
    ],
  };
  for (const l of LOCALES)
    for (const s of planted[l]) assert.ok(flagCopy(s, l).some((f) => f.id === 'policy-record-no-cause'), `not caught (${l}): ${s}`);
  // the record itself and the home page's copy pass
  const mine = [...recordTexts, ...leaves(home, 'home'), ...leaves(art.hero, 'art.hero')];
  const hits = mine.flatMap((s) => LOCALES.flatMap((l) => flagCopy(s.text[l], l).filter((f) => f.id === 'policy-record-no-cause').map((f) => `${s.id} (${l}): 「${f.match}」`)));
  assert.deepEqual(hits, []);
  // ordinary words stay clear
  for (const s of ['blood pressure', 'tyre pressure', 'Air pressure was normal.']) assert.equal(flagCopy(s, 'en').filter((f) => f.id === 'policy-record-no-cause').length, 0, s);
  assert.ok(claimRules['policy-record-no-cause'].facts?.includes('policy-2019-2035-on-hold'));
});

test('planted: a scooter company on the home page’s copy is caught (policy-record-no-company)', () => {
  for (const s of ['這一味是光陽和三陽給的。', 'SYM and Kymco lobbied for it.', '山葉、睿能、宏佳騰', 'a Gogoro or a Yamaha', 'a gogoro', 'kymco and sym', 'GOGORO', 'an Aeon Motor'])
    assert.notEqual(homeCompanyWord(s), null, `not caught: ${s}`);
  for (const s of ['symbol', 'symmetry', '民主之香', 'Eau de Scooter', 'a democracy', '中華民國']) assert.equal(homeCompanyWord(s), null, s);
  // the planted string sits on the home page: the check-copy scope covers it
  assert.ok(onHomeNoCompany('home.s1.sheet.why.close'));
  assert.ok(onHomeNoCompany('art.art.hero.billboard.name'));
  assert.ok(!onHomeNoCompany('electric.rows.gas'), '/electric/ names makers and models by necessity');
  // the places that echo the opener: the home card (headline, turn line, alt, link preview) and the film's cold open
  for (const id of ['share.title.home', 'share.line.home', 'share.picture.billboard', 'share.og.home.title', 'share.og.home.description', 'film.cues.smell.main', 'film.cues.smell.note', 'film.cues.smell.turn', 'film.beats.smell', 'film.transcript.drawn.cold'])
    assert.ok(onHomeNoCompany(id), `${id} is read for company names`);
  assert.ok(!onHomeNoCompany('share.title.electric'), 'the other cards are not the home page');
  assert.ok(HOME_NO_COMPANY_PREFIXES.includes('home.'));
  // the home page's copy and the record name none
  const echoes = [...leaves(share, 'share'), ...leaves(film, 'film')].filter((s) => onHomeNoCompany(s.id));
  assert.ok(echoes.length >= 8, `the home card and the cold open are read (found ${echoes.length})`);
  const mine = [...recordTexts, ...leaves(home, 'home'), ...leaves(art.hero, 'art.art.hero'), ...echoes];
  const hits = mine.flatMap((s) => LOCALES.map((l) => [l, homeCompanyWord(s.text[l])] as const).filter(([, w]) => w).map(([l, w]) => `${s.id} (${l}): 「${w}」`));
  assert.deepEqual(hits, []);
  assert.equal(claimRules['policy-record-no-company'].kind, 'do-not-claim');
});

test('the record names no person, party or president, and never calls the 2035 goal a law or a ban', () => {
  const NAMES = /賴|林佳龍|蘇貞昌|龔明鑫|張子敬|李應元|蔡|總統|President|Lai\b|Su Tseng|Kung|民進黨|國民黨|DPP|KMT|Kuomintang/;
  for (const s of recordTexts)
    for (const l of LOCALES) {
      assert.doesNotMatch(s.text[l], NAMES, `${s.id} (${l})`);
      assert.doesNotMatch(s.text[l], /禁售|repeal|廢除|\bbanned\b/i, `${s.id} (${l})`);
    }
});

test('the /act/ LINE message is the reader’s own plain sentence and the link: no old opener, no joke (merge ruling M88)', () => {
  const OLD = /那個味道|那股|聞過|you know (that|the)|that smell/i;
  const JOKE = /民主|試香|香水|免費|democracy|free samples?|perfume|eau de/i;
  for (const l of LOCALES) {
    const line = (act as unknown as { walk: { line: L } }).walk.line[l];
    assert.doesNotMatch(line, OLD, `act.walk.line (${l}) echoes the old opener`);
    assert.doesNotMatch(line, JOKE, `act.walk.line (${l}) carries the opener's joke`);
    assert.ok(line.endsWith('{url}'), `act.walk.line (${l}) ends on the link`);
    assert.equal((line.replace('{url}', '').match(/[。？！.?!]/g) ?? []).length, 0, `act.walk.line (${l}) is one sentence before the link`);
  }
});
