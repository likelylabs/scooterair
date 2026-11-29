// node --test: short citations keep the whole family name (SPEC-PAGES §S2: "van der Sande 等，2008",
// not "van 等，2008"), and every title not in a reader's language carries a gloss (§S1).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { familyName, getSource, shortCitation, sourceIds, titleGloss } from '../../data/sources.ts';

test('shortCitation keeps multi-word and particle family names', () => {
  assert.equal(shortCitation('vandersande-2008-plosone', 'zh-TW'), 'van der Sande 等，2008');
  assert.equal(shortCitation('vandersande-2008-plosone', 'en'), 'van der Sande et al., 2008');
  assert.equal(familyName('van der Sande M'), 'van der Sande');
  assert.equal(familyName('El Haddad I'), 'El Haddad');
  assert.equal(familyName('von Klot S'), 'von Klot');
  assert.equal(familyName('Nguyen Y-LT'), 'Nguyen');
  assert.equal(familyName('Lung S-CC'), 'Lung');
  assert.equal(familyName('Chou CC-K'), 'Chou');
  assert.equal(familyName('洪珮瑜'), '洪珮瑜');
});

test('shortCitation: Nguyen, Chou and HEI', () => {
  const nguyen = sourceIds.find((id) => getSource(id).authors?.[0]?.startsWith('Nguyen '));
  assert.ok(nguyen, 'a source with a first author Nguyen');
  assert.match(shortCitation(nguyen!, 'en'), /^Nguyen( et al\.| & \S+)?, \d{4}$/);
  // Chou is never a first author in the registry; the second-author form of a two-author source
  // uses the same rule (familyName('Chou CC-K') above)
  assert.equal(shortCitation('nguyen-2021-ijus', 'en'), 'Nguyen et al., 2021');
  assert.equal(shortCitation('hei-sr23-2022', 'zh-TW'), 'HEI，2022');
  assert.equal(shortCitation('hei-sr23-2022', 'en'), 'HEI, 2022');
});

test('no family name in a short citation is longer than 25 characters', () => {
  for (const id of sourceIds) {
    const s = getSource(id);
    if (s.citeAs || !s.authors?.length || s.kind === 'government') continue;
    for (const a of s.authors.slice(0, 2)) {
      const f = familyName(a);
      assert.ok([...f].length <= 25, `${id}: family name "${f}" is ${[...f].length} characters`);
    }
  }
});

test('every title not in a reader language has a gloss in that language', () => {
  const cjk = /[㐀-鿿豈-﫿]/;
  for (const id of sourceIds) {
    const s = getSource(id);
    if (s.language !== 'zh-TW') {
      const g = titleGloss(s, 'zh-TW');
      assert.ok(g && cjk.test(g), `${id}: no Chinese gloss`);
    }
    if (s.language !== 'en' && cjk.test(s.title)) {
      const g = titleGloss(s, 'en');
      assert.ok(g && !cjk.test(g), `${id}: no English gloss`);
    }
    if (s.language === 'th') assert.ok(titleGloss(s, 'en'), `${id}: Thai source without an English gloss`);
  }
  assert.equal(titleGloss('chula-2001-2stroke-btex', 'zh-TW'), '機車排出的揮發性有機物：排放量估計和成分種類');
});
