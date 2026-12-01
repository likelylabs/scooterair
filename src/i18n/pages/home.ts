// Home page copy: one red light in fifteen screens (docs/redesign-brief.md section 3).
// One key per screen, named for its content (s1 … s15 are the Update-4 positions). The reading
// order is set in `src/pages/[...lang]/index.astro`: s1, s2, s3, s8, s9, s4, s5, s7, s6, s10, s11,
// s13, s14, s12, s15. Each screen has: chapter (the short name the rail shows), headline ('|'
// marks where a line may break), body (at most two sentences), an optional quiet line, the text of
// its sheet (怎麼知道的？) and `next`, the question the next screen answers.
//
// Shared words are not retyped here: chip names, the K sentences (the only allowed "not yet
// measured / not shown" wording), the illustration tag and the sheet's buttons are in ../ui.ts;
// the estimate's own sentences are in src/data/estimate.ts; the money headlines and the
// rule-chosen money sentences are `open.*` in ./electric.ts, so the home page and /electric/ say
// the same.
//
// Every number is a {token} filled at build time from the estimate, the registry or the
// calculator. The few figures that are written out are names, not values: 「1967 和 1970 年」,
// 「1 小時參考值」, 「125cc」, 「N95」, 「PM2.5」, and the day-words of the every-day screen (s7), which
// the page checks against time.hoursPerYear at build time and refuses to print if the arithmetic
// moves.

import { copy } from './_copy.ts';

export default copy({
  meta: {
    /** <title> on the home page is site.homeTitle (Base, `home`); this is the fallback. */
    title: { 'zh-TW': '一個紅燈', en: 'One red light' },
    /**
     * No cancer word beside the smell; "linked to" is the HEI wording; no 怠速 (no-arcade-or-idling-measurements).
     * The search snippet opens on the plain subject, not on home's old opener (那個味道，你也聞過) nor on the new joke
     * (SPEC-HERO §2.2: a snippet has no picture and no deck to carry the turn).
     */
    description: {
      'zh-TW': '等紅燈時，我們吸進旁邊機車的廢氣。廢氣裡有什麼、長年吸下來和哪些病有關、換電動要多少錢、還沒換車能做什麼，一張圖講一件事。',
      en: 'At a red light, we breathe the exhaust of the scooters beside us. What comes with it, what years of traffic exhaust are linked to, what going electric costs in Taiwan, and what you can do now.',
    },
    /** Read by screen readers before the fifteen screens. */
    story: { 'zh-TW': '一個紅燈的故事，共 {total} 張圖', en: 'The story of one red light, in {total} pictures' },
  },

  /** Words several screens share. */
  common: {
    film: { 'zh-TW': '看短片（約 {length}）', en: 'Watch the film (about {length})' },
    filmShort: { 'zh-TW': '看短片', en: 'Watch the film' },
    minutes: { 'zh-TW': '{n} 分鐘', en: '{n} minutes' },
    minute: { 'zh-TW': '1 分鐘', en: '1 minute' },
    halfMinutes: { 'zh-TW': '{n} 分半', en: '{n}½ minutes' },
    minSec: { 'zh-TW': '{m} 分 {s} 秒', en: '{m} min {s} s' },
    /** screens 12 and 13 when the reader's day is past the days their figures were worked out for (money-view staleOn; r3b finding 82) */
    stale: { 'zh-TW': '這裡的價格已經過期。', en: 'These prices are out of date.' },
    staleLink: { 'zh-TW': '最新的請看「換電動」那一頁', en: 'See today’s on the Going electric page' },
    secondsOnly: { 'zh-TW': '{s} 秒', en: '{s} seconds' },
    // only the scooter prices and dealer offers were re-checked on 1 December 2026; the rest keeps its day
    checked: { 'zh-TW': '車價 {prices}查；補助、油價、電費和換電費 {date}查', en: 'Scooter prices checked {prices}; subsidies, fuel, electricity and swap fees {date}' },
    ugm3: { 'zh-TW': '微克／立方公尺', en: 'µg/m³' },
  },

  // screen 1 ───────────────────────────────────────────────────────────────────────────────────
  s1: {
    /** The kicker then reads 紅燈｜我們吸進了什麼 / Red light · What we breathe (site.tagline). */
    chapter: { 'zh-TW': '我們吸進了什麼', en: 'What we breathe' },
    /**
     * SPEC-HERO §1.1: the tone-setting opener. The owner's own label plus the judges' line. The joke is a
     * joke about how often (every red light), never a dose; the deck is sincere: we (riders included) have
     * lived with it, and keeping or changing it is ours to choose, because this is a democracy.
     */
    headline: { 'zh-TW': '民主的味道，|每個紅燈免費試香', en: 'The smell of democracy. |Free samples at every red light.' },
    body: {
      'zh-TW': '這一味，我們聞了好多年。要繼續聞，還是換掉，我們自己選。',
      en: 'We’ve all been breathing this one for years. Keep breathing it, or trade it in? In a democracy, that’s our call.',
    },
    /** The picture's tag (an IllustrationTag with its own text): it still says 示意圖 / Illustration. */
    caption: { 'zh-TW': '示意圖｜看板是玩笑，廢氣是真的', en: 'Illustration: the billboard is a joke. The exhaust is real.' },
    sheet: {
      /** The counts first and then the joke's record, in the order of the sheet's blocks (SPEC-HERO §1.3). */
      title: { 'zh-TW': '{s} 秒、{n} 輛，|還有為什麼開這個玩笑', en: 'The {s} seconds, the {n} scooters |and the record behind the joke' },
      /** The screen's body sentence before Update 5's opener, now the first line of the sheet's "what" block (SPEC-HERO §1.1). */
      street: {
        'zh-TW': '紅燈 {s} 秒，一整排機車停在旁邊，引擎沒熄火。騎車的、走路的，都在同一個路口呼吸。',
        en: 'For {s} seconds at a red light, a whole row of scooters waits beside you, engines running. Riders and people on foot breathe the same air at the intersection.',
      },
      who: { 'zh-TW': '交通部運輸研究所（運研所）在路口做的調查。', en: 'An intersection survey by Taiwan’s Institute of Transportation, part of the transport ministry.' },
      what: {
        'zh-TW': '{s} 秒是常見的紅燈長度；運研所量的路口，行人大約要等 {lo} 到 {hi} 秒。',
        en: '{s} seconds is a common length for a red light. At the intersections the Institute timed, people on foot wait about {lo} to {hi} seconds.',
      },
      care: {
        'zh-TW': '圖上畫 {n} 輛，是「{name}」（{clo} 到 {chi} 輛）的情境。每個路口、每個時段都不一樣。',
        en: 'The picture shows {n} scooters: the “{name}” case ({clo} to {chi} scooters). Every intersection and every hour is different.',
      },
      count: { 'zh-TW': '幾輛是怎麼定的', en: 'How the counts were chosen' },
      /** ui.aboutData, the site's own definition of 推估 (the en avoids the K trigger "not measured"). Was the screen's quiet line; moved here to keep the page in its height budget (merge ruling M2). */
      estimate: { 'zh-TW': '標著「推估」的，是我們自己算的，不是量到的。', en: 'Anything marked “Estimate” was worked out by us. It is not a measurement.' },
      /**
       * SPEC-HERO §1.3, the block "Why the joke": the dated record as a sequence, never a cause. Items 1 to 4
       * are the registry's own statements and caveats (src/data/facts-policy.ts); item 5 is ev-share-2025's
       * figure by token. Then one line in the site's own voice. No company, party or person; no lobbying
       * (claims-policy policy-record-no-cause, policy-record-no-company).
       */
      why: {
        title: { 'zh-TW': '為什麼開這個玩笑', en: 'Why the joke' },
        lead: { 'zh-TW': '照日期排的紀錄：', en: 'The record, by date:' },
        /** {year} and {share} from ev-share-2025; 新領牌 as on /act/, /evidence/ and the print brief (r3b). Each item ends with its {source} link (index.astro). */
        share: { 'zh-TW': '{year} 年，新領牌的機車只有 {share} 是電動的。', en: 'In {year}, only {share} of newly registered scooters were electric.' },
        /** The link at the end of each item, to the item's entry on /evidence/ (its sources are listed there). */
        source: { 'zh-TW': '出處', en: 'Source' },
        close: {
          'zh-TW': '所以才開這個玩笑：在自由的台灣，這個味道是我們一直忍著、沒去換的；要不要換掉，也由我們自己決定。',
          en: 'That’s the joke: as a free country, we have so far chosen to live with this smell, and we can choose to change it.',
        },
      },
    },
    next: { 'zh-TW': '這些機車排出什麼？', en: 'What comes out of these scooters?' },
  },

  // screen 2 ───────────────────────────────────────────────────────────────────────────────────
  s2: {
    chapter: { 'zh-TW': '排出什麼', en: 'What comes out' },
    /** statements-smell smell-comes-with-benzene: the strongest allowed line. Its 推估 and its condition are body line 1; no-smell-not-clean is body line 2 (same view). The zhuyin is set in the body font (Phrased, .zy). */
    headline: { 'zh-TW': '聞到的不是苯（ㄅㄣˇ），|但苯跟著一起來', en: 'What you smell is not benzene, |but benzene comes with it' },
    /** One idea per line (printed as separate lines). */
    body: [
      /** what-is-in-it, short form: the "if", 推估, the first names in the signed statement's own order. */
      { 'zh-TW': '推估：若聞到的是旁邊機車的廢氣，那口空氣裡也有苯、甲醛（ㄑㄩㄢˊ）等十幾種成分。', en: 'Estimate: if what you smell is the exhaust of the scooters beside you, that air also holds benzene, formaldehyde and about ten other exhaust chemicals.' },
      /** no-smell-not-clean, first sentence only (its carbon-monoxide sentence stays off the main path). */
      { 'zh-TW': '聞不到，不代表空氣乾淨。', en: 'No smell does not mean clean air.' },
    ],
    /** alwaysCarry plus[2] (smell-chem-no-modern-levels instead): the body names chemicals, so it stays on the screen. */
    quiet: { 'zh-TW': '成分比例來自舊型機車，新型可能不同。', en: 'The mix of chemicals comes from tests of older scooters; newer ones may differ.' },
    sheet: {
      title: { 'zh-TW': '那個味道，|和跟著它來的', en: 'That smell, |and what comes with it' },
      /** ui words.benzene. "Later" is screens 6, 7 and 9. Was the first sentence of the screen's quiet line (merge ruling M2). */
      benzene: { 'zh-TW': '苯：廢氣裡的一種氣體，在後面幾張還會講到。', en: 'Benzene is one of the gases in exhaust; the next few screens come back to it.' },
      /** alwaysCarry plus[2], with the detail table's car-only rows (acrolein, naphthalene). */
      measured: {
        'zh-TW': '每一種成分占多少，來自台灣、印度、尼泊爾的舊型機車（化油器或沒有觸媒）；其中兩種成分只有汽車的資料；新型、噴射、有觸媒的機車可能不一樣。',
        en: 'The share of each chemical comes from older scooters in Taiwan, India and Nepal (carbureted or without a catalytic converter), and for two of them only from cars; newer, fuel-injected scooters with a catalytic converter may differ.',
      },
      /** statements-smell not-unburnt-petrol and the basis of smell-comes-with-benzene. No cancer word anywhere in this sheet (D6). */
      smell: {
        'zh-TW': '推估：聞到的不是苯。苯要濃很多才聞得到，路邊的苯遠遠不到那麼濃。那個刺鼻的味道，有一部分比較可能來自燃燒時產生的醛（ㄑㄩㄢˊ）類，不是沒燒完的汽油；這只能粗略估計，可能差到十倍左右。味道和苯是從同一團廢氣出來的，所以只要那個味道來自身旁的機車，苯就在同一口空氣裡。',
        en: 'Estimate: what you smell is not benzene. Benzene can only be smelled at levels far higher than anything at the curb. Part of the sharp smell more likely comes from aldehydes formed by burning, not from unburned gasoline; this is only a rough estimate and could be off by up to about ten times. The smell and the benzene come out of the same exhaust, so whenever the smell comes from the scooters beside you, benzene is in the same breath of air.',
      },
      /** what-is-in-it: the names in order of their share of the exhaust, never by hazard (the order of fact smell-what-is-in-it). */
      list: {
        'zh-TW': '照在廢氣裡占的比例，由多到少是：甲苯、二甲苯、乙苯、苯、1,3-丁二烯（ㄒㄧ）、正己烷、甲醛（ㄑㄩㄢˊ）、乙醛、萘（ㄋㄞˋ）、苯乙烯和丙烯醛（推估）。',
        en: 'In order of their share of the exhaust: toluene, xylenes, ethylbenzene, benzene, 1,3-butadiene, n-hexane, formaldehyde, acetaldehyde, naphthalene, styrene and acrolein (estimate).',
      },
      /** The link to /questions/smell/. The screen's own link line (bodyLink) is gone: this one, first in block 3, is the same link (merge ruling M2, page height). */
      smellLink: { 'zh-TW': '完整的說明：那個味道是什麼？', en: 'The full answer: what is that smell?' },
      method: { 'zh-TW': '味道推估的方法（研究檔案，英文）', en: 'How the smell was estimated (research file)' },
    },
    next: { 'zh-TW': '排出來以後，去哪裡？', en: 'Where does it go?' },
  },

  // screen 3 ───────────────────────────────────────────────────────────────────────────────────
  s3: {
    chapter: { 'zh-TW': '排在哪裡', en: 'Where it comes out' },
    headline: { 'zh-TW': '待轉區的機車，|排氣管就對著斑馬線', en: 'In the scooter turn box, |the tailpipes point straight at the crosswalk' },
    /** iot-exhaust-height-assumption (50 cm ≈ an adult's knee; the parenthesis keeps exhaust-height-is-assumption's "model assumption"); marking-rules-turn-box. */
    body: {
      'zh-TW': '排氣管大約在膝蓋的高度（官方估算時設 {h} 公分），廢氣排得很低。待轉區和斑馬線之間，規定只要留 {gap} 公分以上。',
      en: 'Scooters waiting to make a two-stage left turn stop in a painted box, tails toward the crosswalk. A tailpipe sits at about knee height (the Institute of Transportation’s model puts it at {h} cm), so the exhaust comes out low, and the rules leave as little as {gap} cm between the box and the crosswalk.',
    },
    sheet: {
      title: { 'zh-TW': '這兩個 {gap} 公分，|是誰說的', en: 'The two {gap} cm figures: |who says so' },
      who: {
        'zh-TW': '交通部的標線規則；排氣管的高度，是交通部運輸研究所（運研所）算路口空氣的時候設定的。',
        en: 'The transport ministry’s road-marking rules. The tailpipe height is what the Institute of Transportation set when it modeled intersection air.',
      },
      what: {
        'zh-TW': '待轉區的後緣，離斑馬線至少 {gap} 公分。運研所把汽機車的排氣管，設在離地 {h} 公分。',
        en: 'The rear edge of the turn box must be at least {gap} cm from the crosswalk. The Institute set car and scooter tailpipes {h} cm above the ground.',
      },
      care: {
        'zh-TW': '{gap} 公分是最少要留的，每個路口不一樣；排氣管的高度每款車也不同。怠速規定是停車等候超過 {min} 分鐘才要熄火，一般的紅燈比這短。',
        en: 'The {gap} cm is a minimum, and intersections differ; tailpipe height differs by model too. The idling rule asks for engines off only after more than {min} minutes of waiting, and an ordinary red light is shorter than that.',
      },
    },
    next: { 'zh-TW': '同一個路口，誰的鼻子最低？', en: 'At the same intersection, whose nose is lowest?' },
  },

  // the every-day screen (s7, screen 8), the years screen (s6, screen 9) and the smell screens
  // (s4, s5: screens 6 and 7) follow the child (s8, screen 4) and the rider (s9, screen 5) in the
  // reading order; the keys keep their Update-4 names.

  // screen 6 (s4) ──────────────────────────────────────────────────────────────────────────────
  // statements-smell how-often-wind and how-much-just-smellable: how long you smell it with the
  // wind from a group of scooters (D2: no number on the screen). Seconds-long levels only: no
  // 30-minute, 1-hour or yearly value and no reference level on this screen or in its sheet
  // (must-not 3).
  s4: {
    chapter: { 'zh-TW': '聞得到多久', en: 'How long you smell it' },
    headline: { 'zh-TW': '風從一群機車吹來，|紅燈大半時間都聞得到', en: 'When the wind blows from a group of scooters, |you can smell it for most of the red light' },
    /** how-often-wind (second half) and no-smell-not-clean's 「沒有味道的時候也可能有苯」 (hence 可能); never "canyons lower exposure". No number on this screen (D2). */
    body: {
      'zh-TW': '推估：聞不聞得到，要看風。兩邊都是高樓、風順著街吹的時候，很多紅燈根本聞不到，可是苯可能還在。',
      en: 'Estimate: whether you can smell it depends on the wind. On a street between tall buildings, with the wind blowing along it, you may smell nothing at many red lights, yet benzene can still be there.',
    },
    /** how-often-wind mustCarry (the wind held: at most 1 in 8 peak-hour red lights); alwaysCarry plus[2] (the body names 苯). */
    quiet: {
      'zh-TW': '尖峰時，八個紅燈最多約一個有這種風；成分來自舊型機車，新型可能不同。',
      en: 'At rush hour, at most about one red light in eight gets this wind. The mix of chemicals comes from tests of older scooters; newer ones may differ.',
    },
    /** how-often-wind mustCarry "low to low-moderate confidence", after the quiet line. */
    caption: { 'zh-TW': '推估的可信程度：低到中低。', en: 'How sure we are of this estimate: low to low-moderate.' },
    sheet: {
      title: { 'zh-TW': '聞得到多久、|苯有多少，是怎麼算的', en: 'How long you can smell it, |and how much benzene: how we worked it out' },
      how: {
        'zh-TW': '我們用電腦，一秒一秒算了紅燈時路邊的風和廢氣。每種情況算一個紅燈：機車排多少、每種成分占多少，換著不同的數字算了 {draws} 次；風整個紅燈都從機車吹來。剛好聞得到時的苯，另外算了 {single} 次，每次只算一輛機車的排放，和風無關。',
        en: 'On a computer we worked out the wind and the exhaust at the curb, second by second, through a red light. Each case is one red light, run {draws} times with different likely values for what the scooters give off and for each chemical’s share, with the wind blowing from the scooters for the whole red light. The benzene at a just-noticeable smell was worked out separately, {single} times, each time for the exhaust of a single scooter; it does not depend on the wind.',
      },
      /** statements.json must-not (canyons lower exposure); smell must-not 11. */
      canyon: {
        'zh-TW': '推估：在兩邊高樓、風順著街吹的街上，只有部分時間聞得到，很多紅燈根本聞不到，可是苯可能整個紅燈都在。這種街上算出來的廢氣量可能偏低，聞得到的次數也可能算少了；不是說這種街的空氣比較好。',
        en: 'Estimate: on a street between tall buildings, with the wind blowing along it, you can smell it only some of the time, and at many red lights not at all, yet benzene can be there through the whole red light. On streets like this our numbers are probably too low, both for how much exhaust there is and for how often you could smell it; that does not mean the air there is better.',
      },
      /** statements-smell how-much-just-smellable with all its carries (推估, the range, typical-not-minimum, 1967–70, no official value for seconds). Tokens from simSmellShares: justLo/justHi 2 and 15, lo/hi 0.4 and 60. */
      just: {
        'zh-TW': '剛好聞得到廢氣味的時候，苯大約是 {justLo} 到 {justHi} ppb（十億分之 {justLo} 到 {justHi}），範圍約 {lo} 到 {hi} ppb（推估）。剛好聞得到時，苯通常是這麼多，不是「至少有這麼多」；兩個數字來自 1967 和 1970 年兩個汽車廢氣的嗅覺研究。幾秒鐘的量沒有官方數值可比，說不上高或低。',
        en: 'At the moment the exhaust is just noticeable, benzene is about {justLo} to {justHi} parts per billion (range about {lo} to {hi} ppb; estimate). When you can just smell it, this is a typical amount of benzene, not a minimum: it can be lower. The two numbers come from two smell tests of car exhaust from 1967 and 1970. There is no official value for a few seconds of air, so it cannot be called high or low.',
      },
      numbers: { 'zh-TW': '數字和範圍', en: 'The numbers and ranges' },
    },
    next: { 'zh-TW': '待上一小時的人呢？', en: 'And people who stay an hour?' },
  },

  // screen 7 (s5) ──────────────────────────────────────────────────────────────────────────────
  // statements-smell stay-through-benzene and one-red; statements.json may[7] (the 1–4 times, its
  // 6-hour basis and 5–10-fold emission doubt). The people and the point first, then the
  // condition, then the caveats (D3). No ppb on the visible screen: the benzene chart, with the
  // reference level, is in the sheet. Nothing about cancer here (stay-through-benzene mustCarry).
  s5: {
    chapter: { 'zh-TW': '待一小時', en: 'An hour at the curb' },
    /** Merge ruling M68: those who stay hours are named as the checked research gives them (street vendors, police on duty); crossing guards stand 10 to 30 minutes, so they are not named here. */
    headline: { 'zh-TW': '攤販、警察|在路口待一小時，|苯可能超過參考值', en: 'For street vendors and police who stay an hour, |benzene can go above a reference level' },
    /**
     * What the reference level is. Printed before `caption` on /print/brief/. On the home screen the
     * sheet's `oneRed` gives it (merge ruling M2, page height); the not-safe half stays in `caption`.
     */
    captionRef: {
      'zh-TW': '參考值：衛生單位訂的、用來比的數值。',
      en: 'Reference level: a value health agencies set for comparison.',
    },
    /** After the quiet line: one-red's "below does not mean safe" (beside the quiet line's "below the reference level"), S#7's carries (6-hour basis, 5–10-fold), stay-through's range, one-red's low confidence (in English said once, in the quiet line: merge ruling M26) and alwaysCarry plus[2]. Every sentence is a signed carry, so all stay on the screen. */
    caption: {
      'zh-TW': '沒到參考值，也不代表安全。這裡用的是美國加州的苯 1 小時數值，是根據 {h} 小時的資料訂的；機車廢氣裡有多少苯，我們估的可能差到 {lo} 到 {hi} 倍。把所有不確定都算進去，範圍從低於參考值到好幾倍。只等一個紅燈的推估，可信程度低。成分比例來自舊型機車，新型機車可能不一樣。',
      en: 'Being below a reference level does not mean safe. This one is California’s 1-hour benzene value, set from {h}-hour data. Our figure for benzene in scooter exhaust could be off {lo}- to {hi}-fold. Counting every uncertainty, the range runs from below the reference level to several times above it. The mix of chemicals comes from tests of older scooters; newer ones may differ.',
    },
    /** {times} is the EstimateValue of sim.benzene.stay1hTimes, which prints its own 推估 chip, so the sentence has no 推估 prefix (one 推估 per sentence). */
    body: {
      'zh-TW': '風一直從機車吹來（少見）時，苯可能是參考值的{times}。超過不等於證明有害。',
      en: 'With the wind from the scooters the whole time (rare), benzene can be {times} the reference level. Being above it does not prove harm.',
    },
    /** statements-smell one-red, with its mustCarry (the rare near-calm worst case). */
    quiet: {
      'zh-TW': '只等一個紅燈：照中間推估，到不了參考值；少見、幾乎沒風時，最壞可能碰到。',
      en: 'One red light on its own: below the reference level in our central estimate (low confidence); in rare, almost windless air, the worst case can reach it.',
    },
    sheet: {
      title: { 'zh-TW': '待一小時，|和一個紅燈', en: 'An hour at the curb, |and one red light' },
      how: {
        'zh-TW': '我們用電腦，一秒一秒算了紅燈時路邊的風和廢氣。每種情況算一個紅燈；「待一小時」，是把同一個電腦模擬的紅燈，一個接一個排起來。',
        en: 'On a computer we worked out the wind and the exhaust at the curb, second by second, through a red light. Each case is one red light; “an hour at the curb” is the same simulated red light, one after another.',
      },
      /**
       * stay-through-benzene (the en as signed, with the American spelling of 2026-11-28), except the
       * examples in the parenthesis: merge ruling M68 names a street vendor and a police officer on duty
       * (the checked hours); the signed statement's crossing guard stands 10 to 30 minutes. No claim changed.
       */
      stay: {
        'zh-TW': '如果有人整個小時每個紅燈都待在路邊（例如攤販、執勤的警察），而且風一直從機車那邊吹過來，機車加進來的苯推估會超過美國加州的 1 小時參考值。',
        en: 'For someone who stays at the curb through every red light for an hour (a street vendor, a police officer on duty), with the wind from the scooters the whole time, the benzene the scooters add is estimated to be above California’s 1-hour reference level.',
      },
      /**
       * SPEC-FACTS §2 (people-at-junctions; MERGE-RULINGS M37: sheet only): the hours of people who
       * stay, from street-vendor-hours-2023 {open} {vendor} and police-duty-hours-rule {police} {lo} {hi}.
       * Their caveats print through the sheet's `facts`. Merge ruling M68: the crossing guard is named
       * only where no duration is stated or implied, so crossing-guard-duty-times is not used here.
       */
      hours: {
        'zh-TW': '有些人真的會在路邊待上好幾個小時：主計總處 2023 年的攤販調查，攤販平均一天營業 {open} 小時，加上準備和收攤是 {vendor} 小時；依警察勤務條例，警察每天勤務以 {police} 小時為原則，各種勤務每 {lo} 到 {hi} 小時輪流換。',
        en: 'Some people really do spend hours at the roadside: in the 2023 street-vendor survey by the government statistics office (DGBAS), stalls are open {open} hours a day on average, {vendor} counting setting up and packing up; under the Police Duty Act, officers work {police} hours a day as a rule, swapping duties every {lo} to {hi} hours.',
      },
      /** S#7 and stay-through-benzene mustCarry; {times} is the EstimateValue of sim.benzene.stay1hTimes. */
      stayCare: {
        'zh-TW': '畫面上的{times}，是從中間的情形，到偏高但不算少見的情形，不是最糟的；把所有不確定都算進去，範圍從低於參考值到好幾倍。這個參考值雖然叫 1 小時，是用 {h} 小時的資料訂的。機車廢氣裡有多少苯，我們不太確定，可能差到 {lo} 到 {hi} 倍。風要整整一小時都這樣吹，很少見。超過參考值，不等於證明有害。這不是在說等一個紅燈的人。',
        en: 'The range on the screen, {times}, runs from the middle case to a high but not unusual case, not the worst; counting every uncertainty, the range runs from below the reference level to several times above it. This reference is called a 1-hour value, but it was set from {h}-hour data. We are not sure how much benzene scooter exhaust holds; it could be off {lo}- to {hi}-fold. The wind must hold for the whole hour, which is rare. Being above a reference level does not prove harm. This is not about someone waiting at one red light.',
      },
      /** statements-smell one-red, verbatim with its mustCarry. */
      oneRed: {
        'zh-TW': '推估：只等一個紅燈，依我們的中間推估，這些化學物質都不會因此達到 30 分鐘或 1 小時的公共參考值（衛生單位訂的、用來比的數值）。很少見的情形：幾乎沒有風、站在一根排氣管下風半公尺，最壞的情況可能達到參考值。可信程度低。沒到參考值，不代表「安全」。',
        en: 'Estimate: waiting through one red light does not, on its own, bring any of these chemicals to a 30-minute or 1-hour public reference level (a value health agencies set for comparison), in our central estimate. In rare, almost windless air, half a meter downwind of one tailpipe, the worst case can reach those reference levels. Confidence is low. Being below a reference level does not mean “safe.”',
      },
      others: {
        'zh-TW': '其他每一種成分，都和它自己的 1 小時或 30 分鐘參考值比過，放在「怎麼算的」那一頁的詳細表裡。',
        en: 'Every other chemical is set against its own 1-hour or 30-minute reference in the detail table on the “How we worked it out” page.',
      },
      care: {
        'zh-TW': '推估，可信程度低：每種情況只算了一個紅燈。成分比例來自台灣、印度、尼泊爾的舊型機車；新型機車可能不一樣。這些是機車另外加進空氣裡的量，不含街上原本的空氣。',
        en: 'Estimate, low confidence: each case is one simulated red light. The mix of chemicals comes from older scooters in Taiwan, India and Nepal; newer scooters may differ. These are amounts the scooters add to the air already there.',
      },
      tableLink: { 'zh-TW': '每一種成分的詳細表', en: 'The detail table for every chemical' },
    },
    next: { 'zh-TW': '天天等紅燈，一年加起來有多久？', en: 'If you wait every day, how long does a year add up to?' },
  },

  // screen 9 (s6) ──────────────────────────────────────────────────────────────────────────────
  // D6: the signed IARC sentence is a card in this screen's sheet, so nothing under home.s6 names a smell
  // (smell.test.ts, check-site check 28).
  s6: {
    chapter: { 'zh-TW': '很多年以後', en: 'Years later' },
    headline: { 'zh-TW': '長年吸車子的廢氣，|和氣喘、|心臟病、|肺癌有關', en: 'Years of breathing traffic exhaust |are linked to asthma, heart disease |and lung cancer' },
    /** hei-sr23-trap-associations. "Not one red light" is said by K5 and by the card. */
    body: {
      'zh-TW': '{n} 篇長期研究，看的是長年住在車多地方的人。講的是所有車輛的廢氣，不只機車。',
      en: '{n} long-term studies looked at people who lived near heavy traffic for years. The exhaust was from all traffic, not scooters alone.',
    },
    // quiet: kSentences.K5
    /** statements-smell hazard-labels, verbatim: a bordered card in a band of its own right after screen 9 (merge ruling M24), with the chip of iarc-group1-three. */
    hazard: {
      'zh-TW': '世界衛生組織的癌症研究機構（IARC）把苯、1,3-丁二烯、甲醛列為「確定會讓人致癌」的第1類。這是說「證據有多強」，不是說等一個紅燈會有多少風險。汽油引擎廢氣整體被列為第2B類（「可能致癌」）。',
      en: 'The World Health Organization’s cancer agency (IARC) puts benzene, 1,3-butadiene and formaldehyde in Group 1, “causes cancer in humans.” That describes how strong the evidence is, not the risk from waiting at one red light. Gasoline-engine exhaust as a whole is Group 2B, “possibly causes cancer.”',
    },
    /** alwaysCarry plus[2]: the card names three chemicals (smell-chem-no-modern-levels instead). */
    hazardFoot: { 'zh-TW': '成分比例來自舊型機車，新型可能不同。', en: 'The mix of chemicals comes from tests of older scooters; newer ones may differ.' },
    /** Each prints only while its registry fact (route-…) is verified. No smell word (D6). */
    pins: {
      nose: { 'zh-TW': '鼻子、喉嚨：廢氣裡有些氣體，吸得夠多會刺激眼睛、鼻子和喉嚨。', en: 'Nose and throat: some gases in exhaust irritate the eyes, nose and throat when breathed in large enough amounts.' },
      lungs: { 'zh-TW': '肺：微粒（PM2.5、PM10）可以深入肺部。', en: 'Lungs: particles (PM2.5 and PM10) can reach deep into the lungs.' },
      blood: { 'zh-TW': '血液：PM2.5 甚至能進到血液裡。', en: 'Blood: PM2.5 can even get into the blood.' },
    },
    sheet: {
      /** The caveat of hei-sr23-trap-associations: we used HEI's executive summary. */
      who: {
        'zh-TW': '美國健康效應研究所整理了 {n} 篇長期研究（我們讀的是摘要，不是全文）。研究的是長年住在車多的地方、吸車子廢氣的人。',
        en: 'The Health Effects Institute, in the United States, reviewed {n} long-term studies of people who lived for years with traffic exhaust (we read its summary, not the whole report).',
      },
      /** Ischemic heart disease glossed as narrowed, not blocked (lead ruling 6). */
      what: {
        'zh-TW': '新得到氣喘的人比較多；因為心臟病（心臟的血管變窄、血流不夠的那種）、肺癌過世的也比較多。',
        en: 'More people developed asthma for the first time; more died of heart disease (the kind where the heart’s arteries narrow and too little blood gets through) and of lung cancer.',
      },
      /** SPEC-FACTS §2 (hei-sr23-traffic-markers): one clause on the markers and that none separated scooters. */
      care: {
        'zh-TW': '這是「有關」，研究沒有判定因果。講的是所有車輛的廢氣（研究最常用二氧化氮當指標），報告裡沒有只看機車的結果，而且研究大多在歐美做的。',
        en: 'This shows a link; the review did not decide whether exhaust is the reason. It covers all traffic (nitrogen dioxide was the marker studied most often), the report has no results for scooters alone, and most of the studies were done in Europe and North America.',
      },
      markersLink: { 'zh-TW': '研究用什麼代表交通污染', en: 'What the studies measured as traffic pollution' },
      /** Printed with the pins that ship: what the three places do and do not say. */
      routes: {
        'zh-TW': '圖上三個地方，是這些東西進到身體以後去的地方。',
        en: 'The three places in the picture show where these things go in the body.',
      },
      /** route-particles-deep-lung: the WHO's words are about particles from every source. */
      routesNote: {
        'zh-TW': '肺和血液那兩點，是世界衛生組織說的；它說的是所有來源的微粒，不是專指機車廢氣，也沒有說要多少量。',
        en: 'The points about the lungs and the blood come from the World Health Organization, which is describing particles from every source, not scooter exhaust alone, and gives no amount.',
      },
    },
    next: { 'zh-TW': '戴口罩，擋得住嗎？', en: 'Would a mask stop it?' },
  },

  // screen 8 (s7) ──────────────────────────────────────────────────────────────────────────────
  // D4: one signpost (many years, all traffic); the minutes and hours posts are on
  // /questions/one-red-light/ and /evidence/.
  s7: {
    chapter: { 'zh-TW': '天天等', en: 'Every day' },
    headline: { 'zh-TW': '一個紅燈很短，|可是天天都要等', en: 'One red light is short. |But you wait at red lights every day' },
    /**
     * By the stepper. The day-words are checked against time.hoursPerYear at build time
     * (12–18, 24–36 and 36–55 hours); if the arithmetic changes the build stops here.
     * The hours themselves are printed on the picture (RoadOfTime); the second sentence is the
     * assumption, ui.ts redHoursSentence, the same words as the film's transcript.
     */
    body: {
      2: { 'zh-TW': '一天等兩個紅燈，一年就在路邊站了半天到快一天。', en: 'Two red lights a day: half a day to nearly a whole day at the curb each year.' },
      4: { 'zh-TW': '一天等四個紅燈，一年就在路邊站了一整天到一天半。', en: 'Four red lights a day: one to one and a half whole days at the curb each year.' },
      6: { 'zh-TW': '一天等六個紅燈，一年就在路邊站了一天半到兩天多。', en: 'Six red lights a day: one and a half to more than two whole days at the curb each year.' },
    },
    stepper: { 'zh-TW': '一天等幾個紅燈？', en: 'How many red lights a day?' },
    stepperOption: { 'zh-TW': '一天 {n} 個', en: '{n} a day' },
    posts: {
      /** hei-sr23-trap-associations; studies-do-not-isolate-scooters on the view. */
      years: {
        when: { 'zh-TW': '很多年', en: 'Many years' },
        text: { 'zh-TW': '所有車輛的廢氣：氣喘、心臟病、肺癌比較多（{n} 篇研究）', en: 'Exhaust from all traffic: more asthma, heart disease and lung cancer ({n} studies)' },
      },
    },
    sheet: {
      /** True by construction of time.hoursPerYear (red lights × 60–90 s × 365). Was the screen's quiet line; after the working sum (merge ruling M2). */
      only: { 'zh-TW': '這只算等紅燈的時間，走在車多的路上沒有算進去。', en: 'This counts only the time waiting at red lights, not the time walking along busy streets.' },
      /** The third heading is the shared caveat heading (ui.ts how.heads). */
      heads: [
        { 'zh-TW': '很多年的研究', en: 'Many years of studies' },
        { 'zh-TW': '加起來是多少', en: 'What it adds up to' },
      ],
      years: {
        'zh-TW': '很多年：{n} 篇長期研究，講的是所有車輛的廢氣。',
        en: 'Many years: {n} long-term studies of exhaust from all traffic.',
      },
      workers: {
        // merge ruling M68: those who stay hours are a street vendor and a police officer on duty
        'zh-TW': '整天在路邊工作的人就不一樣，像攤販、執勤的交通警察：一個紅燈接一個紅燈，整天都在機車旁邊。',
        en: 'It is different for people who work at the curb, such as street vendors and police officers on duty: they stay beside the scooters red light after red light, all day.',
      },
      /** A link to #how-7, the sheet of the screen before (an hour at the curb). */
      stayLink: {
        'zh-TW': '待一小時的人吸到多少苯？請看上一張的「怎麼知道的？」',
        en: 'How much benzene does someone who stays an hour breathe? See “How do we know?” on the previous screen.',
      },
      /** Lead-in to the caveat of sim-benzene-stayers-1h (registry text), printed right after stayLink,
       *  so its 「這個參考值」 / "That reference" has something to point back to. */
      stayRef: { 'zh-TW': '待一小時用的參考值：', en: 'The reference used for an hour at the curb.' },
    },
    next: { 'zh-TW': '很多年下來，身體會怎樣？', en: 'And after many years, what happens in the body?' },
  },

  // screen 4 (s8) ──────────────────────────────────────────────────────────────────────────────
  s8: {
    chapter: { 'zh-TW': '誰最低', en: 'Who is lowest' },
    /** It answers screen 3's next question directly, baby first; the heights picture (ruler); iot-exhaust-height-assumption. */
    headline: { 'zh-TW': '最低的，是嬰兒車裡的寶寶：|和排氣管一樣不到一公尺', en: 'Lowest of all: the baby in the stroller, |under a meter, like the tailpipe' },
    /** child-air-per-kg (estimate.ts airPerKg). */
    body: {
      'zh-TW': '小孩每公斤體重吸進的空氣，是大人的 {lo} 到 {hi} 倍；年紀越小，倍數越大。',
      en: 'For each kilogram they weigh, children breathe {lo} to {hi} times as much air as adults, and the younger the child, the bigger the difference.',
    },
    /** Statement 5 with its carry. {lo}/{hi} are plain digits (sim.height.ratio, 1 and 2), not an EstimateValue: the chip carries 推估. */
    quiet: {
      'zh-TW': '推估：風從機車吹來，嬰兒車高度的廢氣是大人鼻子的 {lo} 到 {hi} 倍；換風向不一定。',
      en: 'Estimate: when the wind blows from the scooters, the air at stroller height has about as much exhaust as at an adult’s nose, or up to about twice as much. It depends on the wind.',
    },
    sheet: {
      who: {
        'zh-TW': '美國環保署的手冊，整理了各個年齡每天吸進多少空氣。',
        en: 'A handbook from the US Environmental Protection Agency that sets out how much air people of each age breathe in a day.',
      },
      what: {
        'zh-TW': '照體重算，小孩每天吸進的空氣，是大人的 {lo} 到 {hi} 倍；年紀越小，倍數越大。',
        en: 'For their body weight, children breathe {lo} to {hi} times as much air a day as adults; the younger the child, the bigger the difference.',
      },
      /** sim-pushchair-height; its caveat prints after this line from the registry (requiresCaveat). */
      care: {
        'zh-TW': '這是一整天的平均，用美國的資料算的，不是在路口量的。那個高度的空氣呢？本站的電腦推估：風從機車吹來時，嬰兒車高度的廢氣是大人鼻子高度的一到兩倍左右；排氣管正後方又幾乎沒風時更多。換風向就不一定。',
        en: 'These are whole-day averages from US data, not readings at an intersection. And the air at that height? Estimate (our simulation): when the wind blows from the scooters, the air at stroller height has about as much exhaust as at an adult’s nose, or up to about twice as much, and more right behind a tailpipe in still air. It depends on the wind.',
      },
      /** Followed in the same paragraph by the statement of guo2019-lung-function, from the registry. */
      taiwanLead: { 'zh-TW': '在台灣：', en: 'In Taiwan:' },
      /** The inline link after the Taiwan study (the sheet's own button goes to child breathing). */
      taiwanLink: { 'zh-TW': '這項台灣研究', en: 'About this Taiwan study' },
    },
    next: { 'zh-TW': '那騎車的人呢？', en: 'And the rider?' },
  },

  // screen 5 (s9) ──────────────────────────────────────────────────────────────────────────────
  s9: {
    chapter: { 'zh-TW': '騎士也在裡面', en: 'The rider too' },
    headline: { 'zh-TW': '騎車的人，|也在這一團裡', en: 'The rider is in the cloud too' },
    body: {
      'zh-TW': '排在後面的騎士，前面就是別人的排氣管。這不是誰的錯，大家都泡在同一團廢氣裡。',
      en: 'A rider in the second row sits right behind someone else’s tailpipe. This is nobody’s fault: everyone at the intersection is in the same cloud.',
    },
    quiet: {
      'zh-TW': '台北量過：騎機車和走路的人，吸到的細懸浮微粒（PM2.5）平均都比搭捷運的多。',
      en: 'Measured in Taipei: people on scooters and people on foot both breathed more fine particles (PM2.5), on average, than people on the MRT.',
    },
    sheet: {
      who: {
        'zh-TW': '台北的研究人員找了一群健康的年輕人。他們在早上通勤的一個小時裡，身上帶著儀器。',
        en: 'Researchers in Taipei asked a group of healthy young adults to carry a monitor through one hour of the morning commute.',
      },
      what: { 'zh-TW': '每個人身邊的 PM2.5，平均是：', en: 'Average PM2.5 around each person:' },
      modes: {
        scooter: { 'zh-TW': '騎燃油機車', en: 'On a gasoline scooter' },
        walking: { 'zh-TW': '走路', en: 'On foot' },
        bus: { 'zh-TW': '搭公車', en: 'By bus' },
        car: { 'zh-TW': '坐汽車', en: 'By car' },
        metro: { 'zh-TW': '搭捷運', en: 'On the MRT' },
      },
      care: {
        'zh-TW': '量的是各種來源的 PM2.5，只有早上的一個小時。騎機車和走路的差別，可能只是巧合，研究分不出來。量的是騎士自己吸到的，不是站在機車旁邊的行人。',
        en: 'It is PM2.5 from all sources, over one morning hour only. The gap between riding a scooter and walking could be chance; the study could not tell them apart. It is what riders themselves breathed, not what someone on foot beside the scooters breathes.',
      },
    },
    /** Opens the ladder: one red light (6), an hour (7), a year (8), many years (9). */
    next: { 'zh-TW': '一個紅燈裡，那個味道聞得到多久？', en: 'How long can you smell it during one red light?' },
  },

  // screen 10 ──────────────────────────────────────────────────────────────────────────────────
  // Brief 12.2, from research/masks/VERIFIED.json. Obey its must-not-say list: never "masks are
  // useless", never a filter-material percentage, never that activated carbon blocks exhaust or
  // carbon monoxide, no advice to put an N95 on a child.
  s10: {
    chapter: { 'zh-TW': '口罩擋得住嗎', en: 'Do masks help?' },
    headline: { 'zh-TW': '口罩|擋不住廢氣裡的氣體', en: 'A mask |won’t stop the gases in exhaust' },
    body: {
      'zh-TW': '廢氣裡的苯這類氣體，一般口罩擋不住。細小的微粒，也會從口罩邊緣漏進去。',
      en: 'Ordinary masks do not stop the gases in exhaust, such as benzene. Fine particles also leak in around the edges.',
    },
    /** The free thing to do: brief-no-distance-rule's instead, verbatim. */
    quiet: { 'zh-TW': '口罩防感冒、流感還是有用。等紅燈時，離機車遠一點，別站在車陣正後方。', en: 'A mask still helps against colds and flu. At a red light, stand farther from the scooters, not right behind them.' },
    switch: { 'zh-TW': '換一種口罩看看', en: 'Try another mask' },
    /** The switch's short labels: the distinguishing word, then the noun underneath. */
    masks: {
      cloth: { label: { 'zh-TW': '布', en: 'Cloth' }, sub: { 'zh-TW': '口罩', en: 'mask' } },
      surgical: { label: { 'zh-TW': '醫用', en: 'Surgical' }, sub: { 'zh-TW': '口罩', en: 'mask' } },
      carbon: { label: { 'zh-TW': '活性碳', en: 'Activated-carbon' }, sub: { 'zh-TW': '口罩', en: 'mask' } },
      n95: { label: { 'zh-TW': '密合的', en: 'Fitted' }, sub: { 'zh-TW': 'N95', en: 'N95' } },
    },
    sheet: {
      heads: [
        { 'zh-TW': '誰說的', en: 'Who says so' },
        { 'zh-TW': '四種口罩，擋得住什麼', en: 'Four masks: what each one stops' },
        // the third heading is the shared caveat heading (ui.ts how.heads)
      ],
      who: {
        'zh-TW': '美國職業安全衛生研究所說明：N95 這類口罩擋不住氣體，也擋不住汽油、溶劑的蒸氣，因為它只過濾微粒。照同樣的道理，醫用口罩和布口罩也沒有吸附氣體的材料；這一句是我們的推論。',
        en: 'The US occupational-safety institute, NIOSH, states that N95 masks filter particles only: they do not stop gases, or gasoline and solvent vapor. By the same reasoning, surgical and cloth masks have no gas-absorbing layer either; that part is our inference.',
      },
      cols: {
        mask: { 'zh-TW': '口罩', en: 'Mask' },
        gases: { 'zh-TW': '氣體和油氣', en: 'Gases and fuel vapor' },
        ultrafine: { 'zh-TW': '最小的微粒（超細微粒）', en: 'The smallest particles (ultrafine)' },
        pm25: { 'zh-TW': 'PM2.5', en: 'PM2.5' },
      },
      /** The four rows of VERIFIED.json → tableRows, in the same order, cell for cell. */
      rows: {
        cloth: {
          mask: { 'zh-TW': '布口罩', en: 'Cloth mask' },
          gases: { 'zh-TW': '擋不住', en: 'None' },
          ultrafine: { 'zh-TW': '幾乎擋不住（大多穿過布，或從邊緣進去）', en: 'Very little (most passes through the cloth and around the edges)' },
          pm25: { 'zh-TW': '擋住一點，漏很多', en: 'A little; it leaks a lot' },
        },
        surgical: {
          mask: { 'zh-TW': '醫用口罩', en: 'Surgical mask' },
          gases: { 'zh-TW': '擋不住', en: 'None' },
          ultrafine: { 'zh-TW': '擋住一些，邊緣會漏', en: 'Some; it leaks at the edges' },
          pm25: { 'zh-TW': '擋住一些，邊緣會漏', en: 'Some; it leaks at the edges' },
        },
        carbon: {
          mask: { 'zh-TW': '活性碳口罩', en: 'Activated-carbon mask' },
          gases: { 'zh-TW': '苯和其他油氣：吸住一點，撐不久（常常只有幾分鐘）', en: 'Benzene and other vapors: a little, briefly (often minutes)' },
          ultrafine: { 'zh-TW': '和醫用口罩一樣：擋住一些，邊緣會漏', en: 'The same as a surgical mask: some; it leaks at the edges' },
          pm25: { 'zh-TW': '和醫用口罩一樣：擋住一些，邊緣會漏', en: 'The same as a surgical mask: some; it leaks at the edges' },
        },
        n95: {
          mask: { 'zh-TW': '密合的 N95', en: 'Fitted N95' },
          gases: { 'zh-TW': '擋不住', en: 'None' },
          ultrafine: { 'zh-TW': '戴得密合的話，擋住大部分', en: 'Most, if it fits' },
          pm25: { 'zh-TW': '戴得密合的話，擋住大部分', en: 'Most, if it fits' },
        },
      },
      taiwan: { 'zh-TW': '台灣做過的兩個測試', en: 'Two tests done in Taiwan' },
      /** Always with its year (must-not-say: never as if it described today's products). mask-carbon-mol-2005. */
      mol: {
        'zh-TW': '2005 年，勞委會的勞工安全衛生研究所測了 {tested} 款拋棄式活性碳口罩。國家標準要求，要擋得住有機溶劑的蒸氣 {min} 分鐘：{result}。',
        en: 'In 2005 the Institute of Occupational Safety and Health, then under the Council of Labor Affairs, tested {tested} disposable activated-carbon masks against the national standard of {min} minutes’ protection from organic solvent vapor: {result}.',
      },
      molNone: { 'zh-TW': '沒有一款做到', en: 'none met it' },
      molSome: { 'zh-TW': '有 {passed} 款做到', en: '{passed} met it' },
      /** A comparison between masks, never a percentage. mask-ilosh-taiwan. */
      ilosh: {
        'zh-TW': '勞動部勞動及職業安全衛生研究所（勞安所）找 {people} 位大人實測。他們給每種口罩一個防護分數：頭帶式 N95 是 {n95}，一般醫用口罩是 {medical}。這是拿來互相比較的分數，不是百分比。',
        en: 'The Ministry of Labor’s Institute of Labor, Occupational Safety and Health (ILOSH) tested {people} adults and gave each mask a protection score: {n95} for a headband N95, {medical} for an ordinary surgical mask. The scores compare masks with each other; they are not percentages.',
      },
      care: {
        'zh-TW': '口罩防感冒、流感還是有用，戴得密合的 N95 也能少吸一些微粒。只是日常戴的口罩，都擋不住廢氣裡的氣體。',
        en: 'Masks still help against colds and flu, and an N95 that fits cuts the particles you breathe. But no everyday mask stops the gases in exhaust.',
      },
      more: { 'zh-TW': '口罩的完整說明', en: 'More about masks' },
    },
    next: { 'zh-TW': '那這一團，可以變小嗎？', en: 'So can the cloud be made smaller?' },
  },

  // screen 11 ──────────────────────────────────────────────────────────────────────────────────
  s11: {
    chapter: { 'zh-TW': '換電動', en: 'Go electric' },
    /** The same English as site.sentence. */
    headline: { 'zh-TW': '換一輛電動的，|就少一根排氣管', en: 'Every electric scooter |means one fewer tailpipe' },
    /** ev-emissions-not-zero. */
    body: {
      'zh-TW': '電動機車沒有排氣管。輪胎和煞車的粉塵還在，汽車的廢氣也還在。',
      en: 'An electric scooter has no tailpipe. Tire and brake dust remain, and so does the exhaust from the cars beside it.',
    },
    /** The chip under the slider: the number is rewritten by the slider (n × 10); then the label 本站計算 and the assumption. */
    assume: { 'zh-TW': '假設每輛機車排得一樣多', en: 'assuming every scooter emits the same' },
    chipBefore: { 'zh-TW': '機車排的廢氣：少 ', en: 'Scooter exhaust: ' },
    chipAfter: { 'zh-TW': '%', en: '% less' },
    /** The chip when every scooter is electric (the slider's end value, and the picture without scripting). */
    chipAll: { 'zh-TW': '機車排的廢氣：全部沒有了', en: 'Scooter exhaust: none left' },
    sheet: {
      /** fleet-fuel-mix-may-2026: {period} the fact's period, {total} 1,467 萬 / 14.67 million, {gasolineShare} 94%. Its caveat prints in block 3 (a media report). Was the screen's quiet line; it moved with its chip (merge ruling M2). */
      fleet: {
        'zh-TW': '{period}，全國約有 {total}輛機車，{gasolineShare} 加汽油。',
        en: '{period}: Taiwan had about {total} scooters and motorcycles, and {gasolineShare} ran on gasoline.',
      },
      used: {
        'zh-TW': '圖上的 {total} 輛機車，先當成每一輛排的廢氣一樣多。',
        en: 'The {total} scooters in the picture, each taken to give off the same amount of exhaust.',
      },
      how: {
        'zh-TW': '每換一輛電動機車，這一排機車排的廢氣就少十分之一。全部換完，機車排的廢氣就沒有了。',
        en: 'Each scooter that goes electric takes a tenth off what this row gives off. Swap them all and the scooters’ exhaust is gone.',
      },
      care: {
        'zh-TW': '其實每輛排得不一樣多，後面「還沒要換車？」那一張會講。輪胎和煞車的粉塵、旁邊汽車的廢氣都還在；發電也有排放，只是不在路口。',
        en: 'In fact scooters do not all emit the same, as the “Not switching yet?” screen shows. Tire and brake dust and the cars’ exhaust remain; generating the electricity has emissions too, but not at the intersection.',
      },
      /** Followed in the same paragraph by the statement of ev-vs-gasoline-ef-hsieh2018, from the registry; its caveat through `caveats`. */
      powerLead: { 'zh-TW': '把發電廠算進去呢？', en: 'And counting the power stations?' },
    },
    next: { 'zh-TW': '換一輛，要多少錢？', en: 'What does switching cost?' },
  },

  // screen 14 (s12) ────────────────────────────────────────────────────────────────────────────
  // D7: no carbon monoxide anywhere on this screen or in its sheet (main-path.ts, check 27).
  s12: {
    /** Beside the chip: what the percentage is. */
    shareLabel: { 'zh-TW': '占全部讀數{share}', en: '{share} of all the readings' },
    chapter: { 'zh-TW': '還沒要換車', en: 'Not switching yet' },
    headline: { 'zh-TW': '還沒要換車？|準時定檢、該修就修', en: 'Not switching yet? |Get your scooter inspected on time, and fix what fails' },
    /** inspection-top-tenth-co-share: the count is per reading, not per scooter (hence 讀數最高的那一成). 「三成到快一半」 is checked against inspect.top10share at build time. */
    body: {
      'zh-TW': '定檢時，排氣讀數最高的那一成，加起來占全部讀數的三成到快一半。這些車修好，路口就少一大團廢氣。',
      en: 'At inspections, the highest tenth of exhaust readings adds up to 30% to nearly half of all the readings. Fix the scooters behind them, and a big cloud of exhaust leaves the intersection.',
    },
    sheet: {
      /** src/data/econ/running.ts fees.inspection ({age} = gasolineFromAgeYears, its note: free, a fine if missed). "Take", not "pass": the law requires the check, not the result. Was the screen's quiet line; in block 2 before noShow (merge ruling M2, page height). */
      rule: {
        'zh-TW': '出廠滿 {age} 年的燃油機車每年要定檢，不用錢；逾期沒驗會被罰。',
        en: 'Gasoline scooters {age} or more years old need a yearly check. It is free, and missing it brings a fine.',
      },
      used: {
        'zh-TW': '環境部的機車定檢紀錄：一年大約 {readings} 萬筆排氣讀數。用的是哪一種讀數、怎麼算，在「怎麼算的」那一頁。',
        en: 'The environment ministry’s scooter inspection records: about {readings} million exhaust readings a year. Which reading we used, and how we worked it out, is on the “How we worked it out” page.',
      },
      how: {
        'zh-TW': '把讀數從高排到低，最高的一成加起來，占全部讀數的{share}。',
        en: 'Rank the readings from highest to lowest: the top tenth together hold {share} of all the readings.',
      },
      /** inspection-2025-per-100: {period} 2025 年 / 2025, {passed}/{failed}/{absent} from its data. Its caveat through `caveats`. */
      noShow: {
        'zh-TW': '{period}，每 100 輛接到定檢通知的四行程機車：約 {passed} 輛來檢驗並合格，{failed} 輛不合格，另外 {absent} 輛沒有來（本站計算）。',
        en: 'In {period}, of every 100 four-stroke scooters called for inspection, about {passed} came and passed, {failed} failed and {absent} did not come (our calculation).',
      },
      /** apca-inspection-and-reporting (its statement; 烏賊車 is its display word; 排煙: four-stroke smoke is often blue or white). Its caveat through `caveats`. Which agency, app or phone line is N4 (not built). */
      /** SPEC-FACTS §2 (report-smoky-how-to; SPEC-HOME N4): the route named, linking /act/#report. */
      report: {
        'zh-TW': '走路的人也能做：看到排煙的機車（烏賊車），任何人都可以上環境部的「烏賊車檢舉網站」檢舉；被檢舉的車一定要去檢驗，檢舉人的身分保密。',
        en: 'Something people on foot can do too: anyone can report a smoky scooter on the Ministry of Environment’s smoky vehicle reporting site (烏賊車檢舉網站). A reported scooter must then be inspected, and the local environmental protection bureau keeps the reporter’s identity confidential.',
      },
      reportLink: { 'zh-TW': '怎麼檢舉，一步一步看', en: 'How to report it, step by step' },
      care: {
        'zh-TW': '圖上那一輛沒有畫騎士：這說的是車該修了，不是在說誰。',
        en: 'The scooter in the picture has no rider on it: this is about a machine that needs repair, not about a person.',
      },
      ride: { 'zh-TW': '我騎車，可以做什麼', en: 'I ride: what I can do' },
    },
    next: { 'zh-TW': '下一個紅燈，會是什麼樣子？', en: 'What could the next red light look like?' },
  },

  // 12 · the price after subsidies (key s13) ───────────────────────────────────────────────────
  // SPEC-MONEY §7. The headline is moneyHeadline() of src/lib/money-answer.ts with the open.* words
  // of ./electric.ts (the same call as the /electric/ answer title and summary line); the figure,
  // body, quiet line and dates are chosen by rule from the same money answer
  // (src/components/pages/home/money-view.ts). {n} is a money() amount, {km} a number.
  s13: {
    chapter: { 'zh-TW': '扣完補助的車價', en: 'Price after subsidies' },
    county: { 'zh-TW': '縣市', en: 'City or county' },
    scrap: { 'zh-TW': '有沒有滿 10 年的機車可以報廢？', en: 'A scooter 10 or more years old to scrap?' },
    scrapYes: { 'zh-TW': '可報廢', en: 'One to scrap' },
    scrapYesSub: { 'zh-TW': '有滿 10 年的機車', en: '10 or more years old' },
    scrapNo: { 'zh-TW': '沒有', en: 'Nothing' },
    scrapNoSub: { 'zh-TW': '可報廢的機車', en: 'to scrap' },
    /** Without scripting the page shows the default case only. */
    fixed: { 'zh-TW': '{county}‧{scrap}', en: '{county}, {scrap}' },
    /** The figure under the headline: 扣完補助，電動機車 便宜 2,120 元 (figTie replaces both when the prices are equal). */
    figWho: { 'zh-TW': '扣完補助，電動機車', en: 'After subsidies, the electric scooter costs' },
    figLess: { 'zh-TW': '便宜 {n}', en: '{n} less' },
    figMore: { 'zh-TW': '貴 {n}', en: '{n} more' },
    figTie: { 'zh-TW': '扣完補助，電動機車和燃油機車價錢一樣', en: 'After subsidies, both cost the same' },
    /**
     * The body by the pick's plate (every pick here runs only on swapped batteries: the reader cannot
     * charge). The monthly swap fee is the next screen's subject and in this screen's sheet (`sheet.swapFee`):
     * the screen must not grow (site check 9).
     */
    bodyGreenSwap: { 'zh-TW': '這輛是綠牌，比 125cc 小一級，只能換電池。', en: 'It has a green plate, one class below a 125cc, and runs only on swapped batteries.' },
    bodySmallSwap: { 'zh-TW': '這輛是小型輕型，比綠牌再小一級，只能換電池。', en: 'It is in the small light class, one class below a green plate, and runs only on swapped batteries.' },
    bodyWhiteSwap: { 'zh-TW': '這輛和 125cc 一樣掛白牌，只能換電池。', en: 'It has a white plate, like a 125cc, and runs only on swapped batteries.' },
    /** Added to a green or small light-class body, by the band of the white-plate case's price after subsidies. */
    whiteLineMore: { 'zh-TW': '和 125cc 一樣掛白牌的電動機車，車價比燃油機車貴 {n}。', en: 'An electric scooter with a white plate, like a 125cc, costs {n} more to buy than the gasoline scooter.' },
    whiteLineLess: { 'zh-TW': '和 125cc 一樣掛白牌的電動機車，車價比燃油機車便宜 {n}。', en: 'An electric scooter with a white plate, like a 125cc, costs {n} less to buy than the gasoline scooter.' },
    whiteLineSame: { 'zh-TW': '和 125cc 一樣掛白牌的電動機車，車價和燃油機車差不多。', en: 'An electric scooter with a white plate, like a 125cc, costs about the same to buy as the gasoline scooter.' },
    /** The quiet line, by the five-year verdict. {same} is the "about the same" amount. */
    quiet: { 'zh-TW': '以每月騎 {km} 公里算，五年下來電動機車多花約 {n}。', en: 'Assuming {km} km a month: over five years the electric scooter costs about {n} more.' },
    quietLess: { 'zh-TW': '以每月騎 {km} 公里算，五年下來電動機車少花約 {n}。', en: 'Assuming {km} km a month: over five years the electric scooter costs about {n} less.' },
    quietSame: { 'zh-TW': '以每月騎 {km} 公里算，五年下來兩種相差不到 {same}。', en: 'Assuming {km} km a month, the two come within {same} of each other over five years.' },
    /**
     * Under the electric bar (which names the model) when the pick is not confirmed on the MOEA list
     * (SPEC-MONEY §11), cut to one line at 360 px for the screen (site check 9 in every county); the full sentence, with the model,
     * the list's date and the dealer's approval papers or the vehicle class, is beside the working in the sheet.
     */
    moeaShort: { 'zh-TW': '不在經濟部認可檔案，經濟部和縣市補助沒扣', en: 'Not in the MOEA file: no MOEA or local subsidy.' },
    moeaShortChecked: { 'zh-TW': '沒查證到經濟部認可，經濟部和縣市補助沒扣', en: 'MOEA list not checked: no MOEA or local subsidy.' },
    sheet: {
      title: { 'zh-TW': '這個價錢，|是怎麼算的', en: 'How this price |was worked out' },
      used: {
        'zh-TW': '車廠公布的原價，扣掉中央和這個縣市的補助、車廠折扣和減稅。兩邊都挑扣完以後最便宜的一輛。',
        en: 'The makers’ list prices, with central and local subsidies, makers’ discounts and tax cuts. On each side we take the scooter that is cheapest once everything is taken off.',
      },
      electric: { 'zh-TW': '電動機車（{plate}）', en: 'Electric scooter ({plate})' },
      petrol: { 'zh-TW': '125cc 燃油機車', en: '125cc gasoline scooter' },
      list: { 'zh-TW': '原價', en: 'List price' },
      paid: { 'zh-TW': '扣完補助的車價', en: 'Price after subsidies' },
      none: { 'zh-TW': '沒有可以扣的補助或優惠', en: 'No subsidy or offer to take off' },
      upTo: { 'zh-TW': '（最多）', en: ' (up to)' },
      care: {
        'zh-TW': '每一筆補助都有條件，名額用完就沒有；大多要到車行先付，核准以後才領到。環境部的減碳獎勵和空污補助能不能一起領，買之前先跟車行確認。牌照和保險另外算。',
        en: 'Every subsidy has conditions and ends when its spots run out; for most, you pay up front at the dealer and get it back after approval. Check with the dealer before you buy whether the Ministry of Environment’s carbon-reduction reward and its air-pollution subsidy can both be claimed. Plates and insurance are extra.',
      },
      /** The body's swap fee, moved off the screen. */
      swapFee: { 'zh-TW': '這輛只能換電池，每月要付換電費；換電費多少，看下一張。', en: 'This scooter runs only on swapped batteries, so it has a monthly swap fee; the next screen shows how much.' },
      /** How the quiet line's five years add up (SPEC-MONEY §7.3). */
      how: {
        'zh-TW': '五年下來怎麼算：扣完補助的車價，加上五年的油錢或換電費、保養、強制險和燃料使用費，開通電池的設定費和換電優惠也算進去。兩輛車五年後還值多少錢，兩邊都沒算。',
        en: 'How the five years add up: the price after subsidies, plus five years of gasoline or swap fees, maintenance, compulsory insurance and the road-use fee; the battery activation fee and swap-plan discounts are counted too. What either scooter is worth after five years is not counted, on either side.',
      },
      /** The least favorable case of the table, folded: another city or county and a white plate, never the reader's case. */
      worstSummary: { 'zh-TW': '有時候電動機車比較貴', en: 'Sometimes the electric scooter costs more' },
      worst: {
        'zh-TW': '例如在{county}，{scrap}，要買{plate}的話，電動機車的車價比燃油機車貴 {n}。這已經是兩邊最便宜的車款，選貴一點的電動機車，差得更多。',
        en: 'For example, in {county} with {scrap}, the cheapest electric scooter with a {plate} costs {n} more to buy than the cheapest gasoline scooter. A pricier electric scooter widens the gap.',
      },
      worstScrapYes: { 'zh-TW': '有滿 10 年的機車可報廢', en: 'a scooter 10 or more years old to scrap' },
      worstScrapNo: { 'zh-TW': '沒有機車可報廢', en: 'nothing to scrap' },
      worstNone: { 'zh-TW': '我們算的每個縣市，電動機車的車價都沒有比燃油機車貴。', en: 'In every city and county we worked out, the electric scooter costs no more to buy than the gasoline scooter.' },
    },
    next: { 'zh-TW': '能在家充電的話呢？', en: 'And if you can charge at home?' },
  },

  // 13 · each month (key s14) ───────────────────────────────────────────────────────────────────
  // SPEC-MONEY §8. Fuel, electricity or swap fees only, at the chosen distance; the line under the
  // bars is open.be* of ./electric.ts, from the price screen's case with home charging.
  s14: {
    chapter: { 'zh-TW': '每個月', en: 'Each month' },
    km: { 'zh-TW': '每個月騎多遠？', en: 'How far do you ride a month?' },
    /** zh {lo} a bare number and {hi} with 元; en {lo} with NT$ and {hi} a bare number. headlineOne when the two are equal. */
    headline: { 'zh-TW': '能在家充電的話，|電費每月約 {lo} 到 {hi}，|油錢約 {gasMonth}', en: 'If you can charge at home: |about {lo}–{hi} a month in electricity. |Gasoline: about {gasMonth}' },
    headlineOne: { 'zh-TW': '能在家充電的話，|電費每月約 {n}，|油錢約 {gasMonth}', en: 'If you can charge at home: |about {n} a month in electricity. |Gasoline: about {gasMonth}' },
    kmUnit: { 'zh-TW': '公里', en: 'km' },
    /**
     * {n}: the cheaper of the two cheapest swap rows; chosen by how it compares with the gasoline bar.
     * SPEC-MONEY §8.1's second sentence (no outlet where you park) is in the sheet (`sheet.noOutlet`):
     * the screen must not grow (site checks 9 and 10).
     */
    // the body names the measure (換電費 against 油錢 / swap fees against gasoline), so the screen says
    // in words what the chart counts (SPEC-MONEY §4.4); the chart's heading is its spoken name
    bodyMore: { 'zh-TW': '只能換電池的話，換電費最便宜每月約 {n}，比油錢貴。', en: 'Swapping only: swap fees from about {n} a month, more than gasoline.' },
    bodyLess: { 'zh-TW': '只能換電池的話，換電費最便宜每月約 {n}，比油錢便宜。', en: 'Swapping only: swap fees from about {n} a month, less than gasoline.' },
    bodySame: { 'zh-TW': '只能換電池的話，換電費最便宜每月約 {n}，和油錢差不多。', en: 'Swapping only: swap fees from about {n} a month, about the same as gasoline.' },
    /** The chart's name (SPEC-MONEY §4.4: this is not the all-in monthly figure of /electric/); the sheet's monthNote says it in words. */
    chartHead: { 'zh-TW': '每月騎 {km} 公里：只算油錢、電費或換電費', en: 'At {km} km a month: gasoline, electricity or swap fees only' },
    sheet: {
      title: { 'zh-TW': '每個月的錢，|是怎麼算的', en: 'How the monthly cost |was worked out' },
      used: {
        'zh-TW': '油價、電價、每公里用掉多少油和電，還有各家換電方案的月租。每一個都有出處。',
        en: 'The gasoline price, the electricity price, the gasoline and electricity used per kilometer, and each battery-swap plan’s monthly fee. Each has a source.',
      },
      how: {
        'zh-TW': '每個月騎的公里數，乘上每公里的油錢或電費；換電再加上月租。',
        en: 'The kilometers you ride in a month times the gasoline or electricity cost per kilometer; battery swapping adds the plan’s fee.',
      },
      /** The gasoline and swap bars' scooters, maker and model in full (merge ruling M39: the English bars name the model only); the charging-at-home bar is a range over several models and names none. */
      names: { 'zh-TW': '圖上加油和換電的長條：加油的是 {gas}；換電的是 {plan}和 {payg}。', en: 'The gasoline and battery-swap bars: the gasoline one is the {gas}; the battery-swap ones are the {plan} and the {payg}.' },
      nameSwap: { 'zh-TW': '{model}‧{plan}', en: '{model} on the {plan}' },
      /** One sentence: noOutlet, then socket as the link to /electric/#no-socket that ends it. */
      noOutlet: { 'zh-TW': '停車處沒插座，也有電池拆得下來、帶進屋裡充的車；', en: 'No outlet where you park? Some models have a battery you can take inside to charge;' },
      socket: { 'zh-TW': '有哪幾款，看「停車的地方沒有插座」。', en: 'see “No outlet where you park” for which ones.' },
    },
    next: { 'zh-TW': '還沒要換車呢？', en: 'Not switching yet?' },
  },

  // screen 15 ──────────────────────────────────────────────────────────────────────────────────
  s15: {
    chapter: { 'zh-TW': '下一個紅燈', en: 'The next red light' },
    headline: { 'zh-TW': '下一個紅燈，|可以少掉這團廢氣', en: 'The next red light |could be free of this cloud of exhaust' },
    body: {
      'zh-TW': '差別只在旁邊有沒有排氣管。騎車的人，選縣市，半分鐘算出換車要多少錢。',
      en: 'The only difference is whether the row beside you has tailpipes. If you ride, pick your city or county, and in half a minute you will see what switching costs.',
    },
    /** brief-no-distance-rule's instead, verbatim. */
    quiet: { 'zh-TW': '走路的人：等紅燈時，離機車遠一點，別站在車陣正後方。', en: 'If you walk: at a red light, stand farther from the scooters, not right behind them.' },
    /** The two primary buttons, the same size and weight: the calculator, and /act/#walk. */
    start: { 'zh-TW': '算我換電動要多少錢', en: 'Calculate my cost' },
    walk: { 'zh-TW': '我走路：|現在能做什麼', en: 'I walk: |what I can do now' },
    /** '|' marks where a button's words may break. */
    line: { 'zh-TW': '傳給家人|（LINE）', en: 'Send to family |(LINE)' },
    act: { 'zh-TW': '騎車、還沒要換車：|可以做什麼', en: 'I ride but am not switching yet: |what I can do' },
    more: { 'zh-TW': '看完以後', en: 'After the story' },
    sheet: {
      title: { 'zh-TW': '這張圖，|是怎麼畫的', en: 'How this picture |was drawn' },
      used: {
        'zh-TW': '同一個路口、同樣的 {n} 輛機車，全部換成電動機車。',
        en: 'The same intersection and the same {n} scooters, every one of them electric.',
      },
      how: {
        'zh-TW': '機車排的廢氣沒有了，所以機車那一團氣都不畫了。汽車的廢氣還在，圖上有畫。輪胎和煞車的粉塵也還在，只是看不到，所以沒有畫。街上原本就有的空氣，圖上本來就沒畫。',
        en: 'With no scooter exhaust, the scooters’ cloud of fumes is gone from the picture. The car’s exhaust remains, and it is drawn. Dust from tires and brakes remains too, but it is too fine to see, so it is not drawn. The air the street already holds is never drawn.',
      },
      care: {
        'zh-TW': '這是示意圖，不是預測：要每一輛都換，才是圖上的樣子。發電也有排放，只是不在路口。',
        en: 'This is an illustration, not a forecast: it looks like this only when every scooter has switched. Generating the electricity has emissions too, but not at the intersection.',
      },
    },
  },
});
