// The dated policy record behind the home page's opener (SPEC-HERO §1.3, the sheet's block
// "Why the joke"): a goal, a meeting, a hold, a subsidy, a later goal. A SEQUENCE, never a cause.
//
// Every statement follows "WHAT THE HERO MAY REST ON" in src/data/checked/hero-policy.checked.md
// (items 1 to 4; the checker's corrections applied), and every caveat says what the item is NOT,
// from that file's "WHAT THE HERO MAY NOT IMPLY". No company, party or person is named, and no
// item says or implies that anyone's lobbying caused anything (claims-policy policy-record-*).
// Every number, date and URL is copied character for character from the checked file; the test
// src/lib/__tests__/hero-policy.test.ts and scripts/compare-hero-policy.mjs hold them to it.
//
// Item 5 of the record (2025: 6.94% of new scooters sold were electric) is the registry's own
// ev-share-2025, which says the same figure: no second fact is added for it (SPEC-HERO §1.3).
// The 2040 goal of item 4 is the same 100% by 2040 as netzero-ev-sales-targets; item 4 adds what
// that fact does not hold: the year it was set and that the government said it would not ban sales.
//
// Merged into the `policy` topic of facts.ts.

import type { FactInput } from './facts.ts';
import { t, v } from './types.ts';

const TW = t('台灣（全國）', 'Taiwan (national)');
const ref = (...items: string[]) => items.map((i) => `checked/hero-policy.checked.md#${i}`).join('; ');

export const policyRecord = {
  'policy-2017-goal-2035': {
    data: { announced: v(2017, 'year'), goalYear: v(2035, 'year') },
    display: t('2035 年新賣的機車全部電動（2017 年宣布的目標）', 'Every new scooter electric by 2035 (a goal announced in 2017)'),
    statement: t(
      '2017 年 12 月，行政院長宣布目標：2035 年起新售機車全面電動化。',
      'In December 2017, the Premier announced a goal: every new scooter sold would be electric by 2035.',
    ),
    period: t('2017 年 12 月 21 日宣布', 'Announced December 21, 2017'),
    place: TW,
    sources: ['newtalk-2017-12-21-ev-goals', 'ey-2018-09-04-2035-goal'],
    locator: 'Newtalk 發布 2017.12.21: 「2035年新售機車全面電動化」 (「指標性政策目標」); EY 日期：107-09-04: 「將2035年新售機車改電動化納為4項政策目標之一」',
    confidence: 'verified',
    evidence: 'official-tw',
    caveat: t('這是政策目標，不是法律。', 'It was a policy goal, not a law.'),
    requiresCaveat: true,
    editorNote: 'Hero record item 1 (research F1, F2, F11). Never call it a ban that was repealed: it was a goal, still under discussion in November 2018. No Premier is named on the site.',
    chainLink: 7,
    research: ref('F1', 'F2', 'F11'),
  },
  'policy-2019-2035-on-hold': {
    data: { year: v(2019, 'year') },
    display: t('2019 年 3 月：暫緩', 'March 2019: put on hold'),
    statement: t(
      '2019 年 3 月，交通部長和八大機車業者見面時表示，行政院已指示這項政策暫緩。',
      'In March 2019, at a meeting with the eight big scooter makers, the transportation minister said the cabinet had told the ministry to put the 2035 plan on hold.',
    ),
    period: t('2019 年 3 月', 'March 2019'),
    place: TW,
    sources: ['pts-2019-03-19-2035-turn'],
    locator: 'PTS 發布時間： 2019/3/19: 「交通部長林佳龍周一和國內八大機車業者見面溝通，林佳龍透露空汙法將修正，行政院已經指示2035年禁售燃油機車的政策要暫緩」',
    confidence: 'secondary',
    evidence: 'official-tw',
    caveat: t(
      '這是公視新聞報導的部長說法。報導只寫了事情的先後，沒有說行政院的指示是因為這場見面才下的。',
      'This is how PTS News reported the minister’s words. The report gives only the order of events; it does not say the cabinet’s instruction came because of the meeting.',
    ),
    requiresCaveat: true,
    editorNote: 'Hero record item 2 (research F4, with its precision). A sequence, not a cause: never put lobbying, pressure or any company beside it (claims-policy policy-record-no-cause). No minister or company is named on the site.',
    chainLink: 7,
    research: ref('F4'),
  },
  'policy-2020-tradein-gasoline': {
    data: {
      gasoline: v(267000, 'vehicles', { bound: 'gt' }),
      electric: v(32000, 'vehicles'),
      year: v(2020, 'year'),
      stopFrom: v(2022, 'year'),
    },
    display: t('超過 26.7 萬輛燃油機車', 'more than 267,000 gasoline scooters'),
    statement: t(
      '2020 年，政府的汰舊換新補助，幫忙買了超過 26.7 萬輛新的燃油機車；電動機車則是 3.2 萬輛。',
      'In 2020, the government’s trade-in subsidy helped pay for more than 267,000 new gasoline scooters and 32,000 electric ones.',
    ),
    period: t('2020 年', '2020'),
    place: TW,
    sources: ['pts-2021-03-22-phase7-subsidy-end', 'ey-2019-08-08-scooter-industry'],
    locator: 'PTS 發布時間： 2021/3/22: 「根據環保署資料，去年補助七期燃油機車，超過26.7萬台……至於電動機車，去年補助3.2萬台」; 「環保署決定從明年開始，將全面停止七期燃油機車的汰換補助」; EY 日期：108-08-08: 「考量明年出產的七期燃油車在降低空污的效果上也有相當效果」',
    confidence: 'secondary',
    evidence: 'official-tw',
    caveat: t(
      '政府說，補助新的燃油機車是為了讓空氣變好，因為符合第七期排放標準的新引擎比較乾淨。環保署在 2021 年 3 月說，因為 2022 年起新車都要符合七期標準，2022 年起不再補助。數字是公視新聞引用的環保署資料。',
      'The government said the aim was cleaner air, because new engines that meet the Phase 7 emission standard pollute less. In March 2021 the environmental agency said that, because every new scooter must meet that standard from 2022, it would stop the subsidy from 2022. The figures are the agency’s, as reported by PTS News.',
    ),
    requiresCaveat: true,
    editorNote: 'Hero record item 3 (research F12, F13). Not a deliberate giveaway: the stated aim was cleaner air. Not that criticism ended it: the stated reason for stopping was the phase-7 standard becoming mandatory. Do not use the legislators’ 87% or NT$1.33 billion here.',
    chainLink: 7,
    research: ref('F12', 'F13'),
  },
  'policy-2022-goal-2040-no-ban': {
    data: { year: v(2022, 'year'), goalYear: v(2040, 'year') },
    display: t('2040 年新賣的機車全部電動（2022 年訂的目標）', 'Every new scooter electric by 2040 (a goal set in 2022)'),
    statement: t(
      '2022 年，政府把目標改為 2040 年新售機車全部電動，並表示不會用禁止販賣的方式達成。',
      'In 2022, the government set a new goal of all-electric new scooter sales by 2040, and said it would not ban gasoline scooter sales to get there.',
    ),
    period: t('2022 年 3 月', 'March 2022'),
    place: TW,
    sources: ['technews-2022-03-30-netzero-qa', 'technews-2022-03-31-smat-50'],
    locator: 'TechNews/CNA 2022 年 03 月 30 日: 「政府力拚2040年新售的車款不再有燃油車……但不會採取「禁售」手段，而是透過補貼讓外部成本內部化」; 2022 年 03 月 31 日: 「國發會 30 日公布「台灣 2050 淨零排放路徑」」, 「2040年時，力拚電動車、電動機車市售比達100%」',
    confidence: 'secondary',
    evidence: 'official-tw',
    caveat: t(
      '這也是目標，不是規定。出自科技新報轉載的中央社報導；國家發展委員會的原始文件，我們沒能打開。',
      'This is a goal too, not a rule. From a CNA report carried by TechNews; we could not open the National Development Council’s own document.',
    ),
    requiresCaveat: true,
    editorNote: 'Hero record item 4 (research F9, F10, F11). The 2040 goal is the same as netzero-ev-sales-targets (100% in 2040). Not binding: the government said there would be no sales ban. Never name the council chair.',
    chainLink: 7,
    research: ref('F9', 'F10', 'F11'),
  },
} satisfies Record<string, FactInput>;
