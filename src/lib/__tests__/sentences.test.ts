// The sentence dedupe (src/lib/sentences.ts): no sentence twice in one view, and the two languages
// drop the same sentences (SPEC-PAGES §Q0.6, §V4, §E7).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dropSaid, dropSaidAs, sentencesOf } from '../sentences.ts';

test('sentencesOf splits Chinese and English sentences', () => {
  assert.deepEqual(sentencesOf('一。二！三？'), ['一。', '二！', '三？']);
  assert.deepEqual(sentencesOf('One. Two! Three?'), ['One.', 'Two!', 'Three?']);
});

test('dropSaid drops a sentence the other text already says', () => {
  assert.equal(dropSaid('這是常見的量，不是最少的量。兩個數字來自兩個研究。', ['推估。這是常見的量，不是最少的量。']), '兩個數字來自兩個研究。');
});

test('dropSaidAs drops the same sentences in English as the zh-TW decision', () => {
  const zh = '這是常見的量，不是最少的量。幾秒鐘的量，沒有官方的數值可以比，所以沒辦法說它高或低。';
  const en = 'A typical value, not a minimum. No official value exists for a few seconds, so it cannot be called high or low.';
  const zhSaid = ['上面一條是常見的量，不是最少的量；幾秒鐘的量，沒有官方的數值可以比，所以沒辦法說它高或低。'];
  // the English caption holds "a typical value, not a minimum" but words the second sentence differently
  const enSaid = ['The top band is a typical value, not a minimum. No official value exists for a few seconds, so they cannot be called high or low.'];
  const kept = dropSaidAs(en, enSaid, 'en', { text: zh, said: zhSaid });
  assert.equal(kept, 'A typical value, not a minimum.');
  assert.equal(dropSaidAs(zh, zhSaid, 'zh-TW', { text: zh, said: zhSaid }), '這是常見的量，不是最少的量。');
});

test('dropSaidAs falls back to its own language when the sentence counts differ', () => {
  assert.equal(dropSaidAs('The first sentence stays. The second sentence goes.', ['The second sentence goes.'], 'en', { text: '只有一句。', said: [] }), 'The first sentence stays.');
});
