// Copy for /estimate/ — 怎麼算的 / How we worked it out (redesign brief 7.2). Replaces the old
// /unmeasured/ page. Every number is filled at render time from src/data/estimate.ts, the
// registry or the drawing rule (src/components/art/air-slots.ts): `{name}` marks each one.
// The estimate's own fixed wording (the flow, the cross-check, the limits, the confidence words)
// is lane A's, in src/data/estimate.ts → estimateText; the K sentences are lane B's (ui.ts).
// See ./_copy.ts.

import { copy } from './_copy.ts';

export default copy({
  /** Formats the page builds around numbers (kept here so check-copy reads them). */
  fmt: {
    sheetTitle: { 'zh-TW': '「{v}」|怎麼來的', en: 'Where “{v}” |comes from' },
    metres: { 'zh-TW': '{lo} 到 {hi} 公尺', en: '{lo} to {hi} m' },
    ppmRange: { 'zh-TW': '約 {lo} 到 {hi} ppm', en: 'about {lo} to {hi} ppm' },
  },
  meta: {
    title: { 'zh-TW': '怎麼算的', en: 'How we worked it out' },
    /** = share.og.estimate's description (SPEC-PAGES §E2; lead ruling 7; MERGE-RULINGS M41: no chemical, says what the page is). */
    description: {
      'zh-TW': '等紅燈時，機車旁邊聞得到多久、一年在路邊等紅燈加起來多久：哪些是本站的推估、哪些是實際量到的，一步一步的算法，還有每個數字的出處。',
      en: 'How long you can smell scooter exhaust at a red light and how many hours a year you wait at red lights: which numbers are our estimates and which were measured, worked out step by step, with the source of every input.',
    },
  },

  hero: {
    eyebrow: { 'zh-TW': '怎麼算的', en: 'How we worked it out' },
    title: { 'zh-TW': '機車旁邊|多了多少廢氣，|我們這樣算', en: 'What the scooters add at the curb, |and how we worked it out' },
    lead: {
      'zh-TW': '一排機車停在紅燈前，引擎沒熄火。站在旁邊的人，多吸到什麼？這一頁先放首頁上的答案：聞得到的時間、聞得到時的苯、在路口待一小時的人，還有一年加起來多久；再一步一步說明怎麼算。',
      en: 'A row of scooters waits at a red light with engines running. What more does the person beside them breathe? This page starts with the answers on the home page: how long you can smell it, the benzene when you can, people who stay an hour at the intersection, and what a year adds up to. Then it shows the calculation step by step.',
    },
    /** The home page's answers, as links to where each is worked out: no figures here (a seconds-long level and a 1-hour reference may not share a view). */
    answersTitle: { 'zh-TW': '首頁上的答案，在這一頁哪裡', en: 'The home page’s answers, and where they are worked out' },
    answers: {
      smell: { 'zh-TW': '聞得到多久？', en: 'How long can you smell it?' },
      smellJust: { 'zh-TW': '剛好聞得到時，苯有多少？', en: 'How much benzene is there when it is just noticeable?' },
      smellHour: { 'zh-TW': '在路口待一小時的人呢？', en: 'And people who stay an hour at the intersection?' },
      year: { 'zh-TW': '一年加起來多久？', en: 'What does a year add up to?' },
      co: { 'zh-TW': '我們也查了一氧化碳', en: 'We also checked carbon monoxide' },
    },
    /** The former hero number box, now in #co (its title kept). */
    boxTitle: { 'zh-TW': '一氧化碳：旁邊停了十來輛機車', en: 'Carbon monoxide: a dozen or so scooters beside you' },
    notMeasured: { 'zh-TW': '這是推估，不是實測。', en: 'This is an estimate, not a measurement.' },
    chartLead: {
      'zh-TW': '把算出來的，和真正量到的放在同一把尺上：',
      en: 'What we worked out, on the same scale as what was measured:',
    },
    tocLabel: { 'zh-TW': '這一頁有什麼', en: 'On this page' },
  },

  /** The sheet behind the chart and the number box at the top. */
  sheet: {
    measured: {
      'zh-TW': '交通測站 {year} 年平均約 {bg} ppm。運研所在 {sites} 個路口的行人等候區，量到最高的一分鐘是 {peaks} ppm。',
      en: 'Traffic stations averaged about {bg} ppm in {year}. In pedestrian waiting areas at {sites} intersections, the Institute of Transportation’s highest minute was {peaks} ppm.',
    },
    care: {
      'zh-TW': '圖上算的那一條是總量：機車加上去的，再加上街上原本就有的。',
      en: 'The worked-out band on the chart is the total: what the scooters add plus what the street already holds.',
    },
  },

  /**
   * One name per section (SPEC-PAGES §E1), in page order: the contents list prints it, and the
   * eyebrow of an open section is 「{n}　{name}」 / "{n} · {name}" (built in estimate.astro).
   */
  toc: {
    smell: { 'zh-TW': '聞得到的時候', en: 'When you can smell it' },
    year: { 'zh-TW': '一年加起來', en: 'What a year adds up to' },
    simulation: { 'zh-TW': '電腦模擬的一個紅燈', en: 'One simulated red light' },
    recipe: { 'zh-TW': '怎麼算', en: 'How it is worked out' },
    count: { 'zh-TW': '旁邊停幾輛', en: 'How many scooters' },
    numbers: { 'zh-TW': '90 秒的推估表', en: 'The 90-second table' },
    co: { 'zh-TW': '我們也查了一氧化碳', en: 'We also checked carbon monoxide' },
    check: { 'zh-TW': '跟量到的對得起來嗎', en: 'Does it match what was measured?' },
    range: { 'zh-TW': '為什麼是一個範圍', en: 'Why a range' },
    drawing: { 'zh-TW': '圖是怎麼畫的', en: 'How the pictures are drawn' },
    limits: { 'zh-TW': '這個推估能說的，和不能說的', en: 'What this estimate covers, and what it cannot tell you' },
    answers: { 'zh-TW': '13 個問題的答案', en: 'Answers to 13 questions' },
    measure: { 'zh-TW': '爭取實際量測', en: 'Ask for real measurements' },
  },
  /** The last line of every section (SPEC-PAGES §E1). */
  backToToc: { 'zh-TW': '回到目錄 ↑', en: 'Back to contents ↑' },

  /** #co: carbon monoxide, lower down and labeled as something we also checked (SPEC-PAGES §E1, §E2). Every figure kept. */
  co: {
    title: { 'zh-TW': '我們也查了一氧化碳', en: 'We also checked carbon monoxide' },
    lead: {
      'zh-TW': '為什麼也算一氧化碳？機車定檢量的是它，運研所在路口等候區也量了它，所以我們拿它當廢氣的指標，來檢查推估對不對。推估：等一個紅燈，一氧化碳攤成 15 分鐘的平均，仍低於指引值。例外只有嬰兒車停在排氣管正後方、幾乎沒風、連續 15 分鐘每個紅燈都在。',
      en: 'Why carbon monoxide too? Scooter inspections measure it, and the Institute of Transportation measured it in waiting areas at intersections, so we use it as a marker of the exhaust to check the estimate. Estimate: for one red light, the 15-minute carbon monoxide average stays below the guideline. The only exception is a stroller right behind a tailpipe, in almost no wind, through every red light for 15 minutes.',
    },
    /** Visible, above the chart (until now only in its aria text). */
    takeaway: {
      'zh-TW': '量到的和算出來的，大小差不多；這只是比比看大小，不能證明推估是對的。',
      en: 'What was measured and what we worked out are about the same size. That is a rough size check, not proof the estimate is right.',
    },
  },

  /** #year (SPEC-PAGES §E3). */
  year: {
    title: { 'zh-TW': '一個紅燈很短，|一年加起來多久', en: 'One red light is short. |What does a year add up to?' },
    lead: { 'zh-TW': '每個紅燈算 {secLo} 到 {secHi} 秒，一年算 {days} 天（本站計算）。', en: 'Each red light is counted as {secLo} to {secHi} seconds, and a year as {days} days (our calculation).' },
    /** One worked sum (4 a day), then one table row each for 2, 4 and 6 a day (SPEC-PAGES §E3). */
    colReds: { 'zh-TW': '一天等的紅燈', en: 'Red lights in a day' },
    colHours: { 'zh-TW': '一年在路邊等紅燈的時間', en: 'Time spent waiting at red lights in a year' },
    /** {n} = red lights a day */
    rowReds: { 'zh-TW': '{n} 個', en: '{n}' },
    years: {
      'zh-TW': '很多年吸車子的廢氣，和氣喘、心臟病、肺癌有關；這些研究和它們的限制，在證據鏈第 5 環。',
      en: 'Years of breathing traffic exhaust are linked to asthma, heart disease and lung cancer; those studies and their limits are in link 5 of the evidence chain.',
    },
  },

  numbers: {
    /** Moved here from home screen 7's sheet (decision 2026-11-28); {pct} is dose.dayShare.underPct. */
    dose: {
      'zh-TW': '推估：一天等四個紅燈，你一整天吸到的一氧化碳，會增加不到 {pct}%。',
      en: 'Estimate: four red lights a day raise the carbon monoxide you breathe over a whole day by under {pct}%.',
    },
    title: { 'zh-TW': '90 秒的推估表', en: 'The 90-second table' },
    lead: {
      'zh-TW': '分三種情況：旁邊只有幾輛、十來輛，或是停滿。每一格都是一個範圍，因為風、車子和你站的位置，每個紅燈都不一樣。',
      en: 'There are three cases: a few scooters beside you, a dozen or so, or a full stop box. Every cell is a range, because the wind, the scooters and where you stand differ at every red light.',
    },
    ultrafineTitle: { 'zh-TW': '超細微粒呢？', en: 'What about ultrafine particles?' },
    ultrafineWhy: {
      'zh-TW': '所以表上沒有這一列，我們不寫一個猜的數字。另外，新北中和有一項電腦研究算出：車流會在路邊人行道形成一條超細微粒特別多的窄帶。',
      en: 'So the table has no row for them, and we print no guess. Separately, a computer study in Zhonghe, New Taipei, found that traffic forms a narrow band rich in ultrafine particles along the curb and sidewalk.',
    },
    ultrafineLink: { 'zh-TW': '看這項研究', en: 'See the study' },
    /** The carbon-monoxide row of the table (SPEC-PAGES §E1). */
    coRow: { 'zh-TW': '一氧化碳（我們拿來算的指標）', en: 'Carbon monoxide (the marker we work with)' },
    chartTitle: { 'zh-TW': '畫成圖來看', en: 'See it as a chart' },
    downloads: { 'zh-TW': '下載這張表', en: 'Download this table' },
    csv: { 'zh-TW': 'CSV 檔', en: 'CSV file' },
    json: { 'zh-TW': 'JSON 檔', en: 'JSON file' },
    downloadNote: {
      'zh-TW': '檔案裡每一格都寫了範圍的最低值和最高值，和上面的表一樣。',
      en: 'Each cell in the files is the low and the high end of the range, as in the table above.',
    },
  },

  /** #simulation: the signed 3-D simulation (research/simulation), statements.json `may` only. */
  simulation: {
    title: { 'zh-TW': '我們用電腦，|把一個紅燈算了一遍', en: 'We simulated |one red light on a computer' },
    lead: [
      { 'zh-TW': '我們用電腦，把紅燈時路邊的風和廢氣，一秒一秒算出來。', en: 'On a computer, we worked out the wind and the exhaust at the curb, second by second through a red light.' },
      { 'zh-TW': '算進去的有：機車停在哪裡、排氣管朝哪裡、風從哪裡來。', en: 'We put in where the scooters stop, where the tailpipes point and where the wind comes from.' },
      { 'zh-TW': '我們算了幾種情況，每種算一個紅燈：', en: 'We worked through a few cases, one red light each:' },
    ],
    cases: [
      { 'zh-TW': '一般的街，風從機車吹向人行道', en: 'an ordinary street, with the wind from the scooters to the sidewalk' },
      { 'zh-TW': '有騎樓的街，風很小', en: 'a street with an arcade, in light wind' },
      { 'zh-TW': '一輛機車排氣管後面，幾乎沒風', en: 'right behind one tailpipe, in almost no wind' },
    ],
    gloss: { 'zh-TW': '推估：這是算的，不是量的，所以給一個範圍，也寫出它要在什麼情況下才成立。', en: 'Estimate: worked out, not read off an instrument, so we give a range and the conditions it needs.' },
    askTitle: { 'zh-TW': '一氧化碳：|等一個紅燈，會到指引值嗎？', en: 'Carbon monoxide: |does one red light reach the WHO guideline?' },
    /** A pointer only: `co.lead` above it carries the claim and the exception (merge ruling M20). */
    askLead: { 'zh-TW': '下面是完整的結果。', en: 'The full results follow.' },
    smell: [
      { 'zh-TW': '推估：你聞到的臭味是真的。', en: 'By our estimate, the smell you notice is real.' },
      { 'zh-TW': '風從一群引擎沒熄火的機車吹向你時，紅燈大約一半到幾乎全部的時間，廢氣都濃到一般人聞得到。', en: 'When the wind blows toward you from a group of scooters with their engines running, the exhaust is strong enough for most people to smell for about half to nearly all of the red light.' },
      { 'zh-TW': '「聞得到」的標準，來自 1967 和 1970 年汽車廢氣研究的摘要。', en: 'What counts as “can smell it” comes from abstracts of car-exhaust studies from 1967 and 1970.' },
      { 'zh-TW': '一氧化碳沒有味道。你聞到的味道，比較可能來自燃燒後才產生的東西（推估，只能粗略估計）；這些東西在十億份空氣裡只有幾份時，鼻子就聞得到。', en: 'Carbon monoxide has no smell. The smell you notice more likely comes from substances formed by burning (an estimate, good only to an order of magnitude), and the nose picks these up at a few parts per billion.' },
      { 'zh-TW': '所以很臭，不代表一氧化碳超過指引值。', en: 'So a strong smell does not mean carbon monoxide is over the guideline.' },
    ],
    oneRed: [
      { 'zh-TW': '推估：在一般的街上等一個紅燈，身邊的一氧化碳會變多。', en: 'Estimate: waiting through one red light on an ordinary street adds carbon monoxide to the air around you.' },
      { 'zh-TW': '攤成 15 分鐘的平均，多{range}，比世界衛生組織的 87 ppm 低很多。', en: 'Spread over 15 minutes, it adds {range}, far below the WHO value of 87 ppm.' },
      { 'zh-TW': '排氣管正後方、幾乎沒風時，最多約 {near} ppm。', en: 'Right behind a tailpipe in almost no wind, it is up to about {near} ppm.' },
    ],
    compareTitle: { 'zh-TW': '都換成 15 分鐘的平均來比', en: 'All as 15-minute averages' },
    compareLead: { 'zh-TW': '世界衛生組織的指引值看的是 15 分鐘的平均，所以下面每一列，都先換成 15 分鐘的平均。', en: 'The WHO guideline is about a 15-minute average, so every row below is first turned into a 15-minute average.' },
    /** Why these are higher than the 90-second table's estimate (a reader compares the two); the section is named, not numbered (SPEC-PAGES §E1). */
    compareWhy: { 'zh-TW': '這些數字比「90 秒的推估表」多：這裡離機車只有半公尺、在小孩和嬰兒車的高度，也算了風一直從機車吹來的紅燈；「90 秒的推估表」只算大人鼻子的高度。', en: 'These are higher than the estimate in “The 90-second table” because they are for half a meter from the scooters, at child and stroller height, and include red lights when the wind keeps blowing from the scooters. “The 90-second table” is for an adult’s nose height only.' },
    stay: [
      { 'zh-TW': '推估：就算每個紅燈都站在路邊、站滿 15 分鐘，風又一直從機車吹向你，', en: 'Estimate: even if you stand at the curb through every red light for 15 minutes, with the wind always blowing from the scooters to you,' },
      { 'zh-TW': '一氧化碳的 15 分鐘平均是{range}，還是低於 87 ppm。', en: 'the 15-minute carbon monoxide average is {range}, still below 87 ppm.' },
      { 'zh-TW': '這是小孩和嬰兒車的高度；膝蓋高的地方更多。我們只算了一個紅燈，15 分鐘是照它推出來的。風一直這樣吹，很少見。', en: 'This is at child and stroller height; knee height gets more. We simulated one red light; the 15 minutes are worked out from it. A wind that keeps blowing this way is rare.' },
    ],
    pushchairTitle: { 'zh-TW': '有一個例外', en: 'There is one exception' },
    pushchair: [
      { 'zh-TW': '推估：嬰兒車停在一輛機車排氣管的正後方，約半公尺。', en: 'Estimate: a stroller stands half a meter directly behind one scooter’s tailpipe.' },
      { 'zh-TW': '機車引擎沒熄火，幾乎沒有風，風向也不變。', en: 'The engine is running, there is almost no wind, and it does not change direction.' },
      { 'zh-TW': '每個紅燈都停在那裡，連續 15 分鐘。', en: 'It stays there through every red light for 15 minutes.' },
      { 'zh-TW': '這時嬰兒車裡比較低的位置（約 0.6 公尺），一氧化碳的 15 分鐘平均，可能超過 87 ppm。', en: 'Then, low in the stroller (about 0.6 m), the 15-minute carbon monoxide average can pass 87 ppm.' },
      { 'zh-TW': '這樣的 15 分鐘，每十次約有一到兩次；中間的情形是{middle}。', en: 'That happens in about 1 or 2 of 10 such 15-minute periods; the middle case is {middle}.' },
      { 'zh-TW': '很弱的風剛好從那一邊吹來，大約一百個紅燈才有一次；要連續 15 分鐘，就更少了。', en: 'A very weak wind from that side comes in about 1 red light in 100; for 15 minutes in a row it is rarer still.' },
      { 'zh-TW': '往旁邊移開半公尺，或到小孩站著的高度，就沒有了。', en: 'Move half a meter to the side, or up to a standing child’s height, and it is gone.' },
      { 'zh-TW': '這是我們最沒把握的結果：電腦裡的空氣比真實的街上更靜，所以可能算高了。', en: 'This is our least certain result: the air in the model is stiller than usual, so it may be too high.' },
    ],
    burstsTitle: { 'zh-TW': '一陣一陣的', en: 'In bursts' },
    bursts: [
      { 'zh-TW': '推估：靠近排氣管時，一氧化碳是一陣一陣的。', en: 'Estimate: near a tailpipe, carbon monoxide comes in bursts.' },
      { 'zh-TW': '半公尺處，最多的一秒通常是{usual}。', en: 'At half a meter, the highest second is usually {usual}.' },
      { 'zh-TW': '風從機車吹來，或幾乎沒風時，可到{held}。', en: 'With the wind from the scooters, or almost no wind, it can reach {held}.' },
      { 'zh-TW': '一秒的數字不太準，可能差到三倍；在嬰兒車的高度，可能還算低了。', en: 'One-second numbers are rough and could be off about three-fold; at stroller height they are probably too low.' },
      { 'zh-TW': '指引值看的是 15 分鐘的平均，所以一秒的量，不能拿來和它比。', en: 'The guideline is about a 15-minute average, so a one-second number cannot be set against it.' },
    ],
    heightTitle: { 'zh-TW': '嬰兒車的高度', en: 'Stroller height' },
    height: [
      { 'zh-TW': '推估：風從機車吹來時，嬰兒車高度的廢氣是大人鼻子高度的一到兩倍左右；排氣管正後方又幾乎沒風時更多。換風向就不一定。', en: 'Estimate: when the wind blows from the scooters, the air at stroller height has about as much exhaust as at an adult’s nose, or up to about twice as much, and more right behind a tailpipe in still air. It depends on the wind.' },
      { 'zh-TW': '這說的是那個高度的空氣，不是說小孩吸進的一氧化碳是大人的兩倍。', en: 'This is about the air at that height, not a claim that children breathe twice as much carbon monoxide.' },
    ],
    aboveTitle: { 'zh-TW': '臭味，和待一小時的人吸到的苯', en: 'The smell, and benzene for people who stay an hour' },
    stayers: [
      { 'zh-TW': '推估：在路口待上一小時的人，像攤販、執勤的交通警察，如果風一直從機車吹來，', en: 'Estimate: for people who stay an hour at an intersection, such as street vendors and police officers on duty, if the wind keeps blowing from the scooters,' },
      { 'zh-TW': '苯（ㄅㄣˇ）的一小時平均，可能是美國加州 1 小時參考值的{times}。', en: 'the 1-hour benzene average can be {times} California’s 1-hour reference level.' },
      { 'zh-TW': '這個參考值雖然叫 1 小時，是用 6 小時的資料訂的。機車廢氣裡有多少苯，我們不太確定，可能差到 5 到 10 倍。', en: 'This reference is called a 1-hour value, but it was set from 6-hour data. We are not sure how much benzene scooter exhaust holds; it could be off 5- to 10-fold.' },
      { 'zh-TW': '這不是在說等一個紅燈的人。', en: 'This is not about someone waiting at one red light.' },
    ],
    sureTitle: { 'zh-TW': '可以信多少', en: 'How sure' },
    sure: [
      { 'zh-TW': '每個數字的可信程度，都是低到中。', en: 'Every number has low to moderate confidence.' },
      { 'zh-TW': '每種情況只算了一個紅燈。', en: 'Each case is one simulated red light.' },
      { 'zh-TW': '一秒的數字不太準，可能差到三倍。', en: 'One-second numbers are rough, possibly off about three-fold.' },
      { 'zh-TW': '引擎的熱、排氣的溫度和角度，都是假設的。', en: 'Engine heat, exhaust temperature and exhaust angle are assumptions.' },
      { 'zh-TW': '風整個紅燈都從機車吹來，有多常見並不知道；最多大約八個紅燈有一個。站滿 15 分鐘都這樣，就更少了。', en: 'We do not know exactly how often the wind blows from the scooters for a whole red light; at most about 1 red light in 8. For 15 minutes in a row, rarer still.' },
      { 'zh-TW': '嬰兒車停在排氣管正後方的那個結果，最沒把握。', en: 'The stroller-behind-a-tailpipe result is the least certain.' },
      { 'zh-TW': '電腦算的，沒有拿量到的來比對。', en: 'The simulation was not checked against readings.' },
    ],
    notTitle: { 'zh-TW': '沒有算的', en: 'Not simulated' },
    enclosed: [
      { 'zh-TW': '推估：一般來說，只有封閉的地方，才可能讓一氧化碳的 15 分鐘平均到指引值。', en: 'Estimate: generally, only enclosed places could bring the 15-minute carbon monoxide average up to the WHO value.' },
      { 'zh-TW': '這是用空氣流量粗算的，不是一秒一秒算的。', en: 'This is a rough ventilation calculation, not a second-by-second simulation.' },
      { 'zh-TW': '例如地下停車場、地下道，或不太通風、有屋頂的候車區，裡面有幾十輛機車引擎沒熄火。', en: 'For example an underground parking garage, an underpass, or a stuffy covered waiting area with dozens of scooters idling.' },
      { 'zh-TW': '這些地方我們沒有算，也沒有找到台灣在這些地方的量測。', en: 'We did not simulate these, and we found no Taiwanese measurement of them.' },
    ],
    notList: [
      { 'zh-TW': '綠燈起步的那一陣。', en: 'The burst when the scooters pull away at green.' },
      { 'zh-TW': '很多個紅燈連著會怎樣：15 分鐘和 1 小時的數字，是照一個紅燈推出來的。', en: 'What many red lights in a row do: the 15-minute and 1-hour figures are worked out from one red light.' },
      { 'zh-TW': '微粒。', en: 'Particles.' },
      { 'zh-TW': '兩邊有高樓的街：這次算得不夠準，所以不用。', en: 'A street between tall buildings: the result was not reliable enough, so we do not use it.' },
      { 'zh-TW': '這不是健康評估，也不能拿來說會讓人生什麼病。', en: 'This is not a health assessment: it cannot tell you what illness anyone would get.' },
    ],
    moreTitle: { 'zh-TW': '還算了什麼', en: 'What else we worked out' },
    arcade: [
      { 'zh-TW': '推估：風從機車吹向騎樓時，走進騎樓 1 到 3 公尺，一氧化碳比路邊少，平均是{range}，但不是乾淨的空氣。', en: 'Estimate: with the wind from the scooters toward an arcade (the covered sidewalk in front of the stores), carbon monoxide 1 to 3 meters inside it averages {range}. That is less than at the curb, but the air is not clean.' },
      { 'zh-TW': '這只算了一個風很小的紅燈；很多個紅燈連著會怎樣，沒有算。', en: 'This is one red light in light wind; many red lights in a row were not simulated.' },
    ],
    filesTitle: { 'zh-TW': '數字的檔案', en: 'The numbers as a file' },
    files: {
      'zh-TW': '每個數字的範圍和條件，都在下面這個檔案裡。這是從本站定稿的研究報告裡完整摘出來的，有些數字網頁上沒有印，因為只能和它的條件一起看。',
      en: 'Every number’s range and conditions are in the file below. It is taken in full from the site’s finalized research report; some numbers in it are not printed on these pages, because they only make sense with their conditions.',
    },
    json: { 'zh-TW': '下載完整的摘錄（JSON）', en: 'Download the full extract (JSON)' },
  },

  /** #smell: the signed smell-chemicals step (research/simulation/smell-chemicals), statements-smell.json `may` only. */
  smell: {
    /** The new first block of #smell (simulation.smell[0..2]). */
    howLongTitle: { 'zh-TW': '聞得到多久', en: 'How long you can smell it' },
    title: { 'zh-TW': '聞得到的時候', en: 'When you can smell it' },
    lead: [
      /** alwaysCarry, verbatim */
      { 'zh-TW': '推估，不是實測。數字都有範圍。這是機車另外加進空氣裡的量，不含原本街上的空氣。', en: 'Estimate, not a measurement. Every number has a range. These are amounts the scooters add to the air already there.' },
      { 'zh-TW': '每一種成分占多少，來自台灣（2008 年）、印度、尼泊爾的舊型機車（化油器或沒有觸媒）；其中兩種成分只有汽車的資料；新型、噴射、有觸媒的機車可能不一樣。', en: 'Each chemical’s share of the exhaust comes from studies of older scooters (Taiwan 2008, India, Nepal; with carburetors or without a catalytic converter), and for two chemicals only from studies of cars; modern fuel-injected scooters with a catalytic converter may differ.' },
    ],
    files: { 'zh-TW': '方法和每一個數字（研究檔案，英文）：', en: 'The method and every number (research files):' },
    methodLink: { 'zh-TW': '方法', en: 'Method' },
    resultsLink: { 'zh-TW': '所有數字（JSON）', en: 'Every number (JSON)' },
    withTitle: { 'zh-TW': '聞到的不是苯，|但苯跟著一起來', en: 'What you smell is not benzene, |but benzene comes with it' },
    with: [
      /** smell-comes-with-benzene, verbatim */
      { 'zh-TW': '聞到的不是苯，但苯跟著一起來。只要你聞得到身旁引擎沒熄火的機車廢氣，同一口空氣裡就有苯（推估）。', en: 'What you smell is not benzene, but benzene comes with it. Whenever you can smell the exhaust of the idling scooters beside you, the same breath of air holds benzene (estimate).' },
      /** what-is-in-it, in share order (hydrogen cyanide is named in the table only: its share is of carbon monoxide) */
      { 'zh-TW': '如果你聞到的是身旁機車的廢氣，那口空氣裡也有這些成分（推估），照在廢氣裡占的比例，由多到少是：甲苯、二甲苯、乙苯、苯（ㄅㄣˇ）、1,3-丁二烯（ㄒㄧ）、正己烷（ㄨㄢˊ）、甲醛（ㄑㄩㄢˊ）、乙醛、萘（ㄋㄞˋ）、苯乙烯和丙烯醛。', en: 'If what you smell is the exhaust of the scooters beside you, that air also holds these chemicals (estimate), in order of their share of the exhaust, largest first: toluene, xylenes, ethylbenzene, benzene, 1,3-butadiene, n-hexane, formaldehyde, acetaldehyde, naphthalene, styrene and acrolein.' },
      /** no-smell-not-clean, with the standing wording 小到看不到 */
      { 'zh-TW': '聞不到，不代表空氣乾淨。沒有味道的時候也可能有苯。一氧化碳沒有味道，微粒小到看不見。', en: 'No smell does not mean clean air. Benzene can be there when nothing can be smelled. Carbon monoxide has no smell, and particles are too small to see.' },
    ],
    /** hazard-labels, verbatim, its own paragraph */
    hazard: {
      'zh-TW': '世界衛生組織的癌症研究機構（IARC）把苯、1,3-丁二烯、甲醛列為「確定會讓人致癌」的第1類。這是說「證據有多強」，不是說等一個紅燈會有多少風險。汽油引擎廢氣整體被列為第2B類（「可能致癌」）。',
      en: 'The World Health Organization’s cancer agency (IARC) puts benzene, 1,3-butadiene and formaldehyde in Group 1, “causes cancer in humans.” That describes how strong the evidence is, not the risk from waiting at one red light. Gasoline-engine exhaust as a whole is Group 2B, “possibly causes cancer.”',
    },
    justTitle: { 'zh-TW': '剛好聞得到的時候', en: 'When it is just noticeable' },
    just: [
      { 'zh-TW': '推估：剛好聞得到廢氣味的時候，苯是{just}（範圍約 {lo} 到 {hi}）。ppb＝十億份空氣裡有幾份。', en: 'Estimate: at the moment the exhaust is just noticeable, benzene is {just} (range about {lo} to {hi}). ppb = parts in a billion of air.' },
      { 'zh-TW': '剛好聞得到時，苯通常是這麼多，不是「至少有這麼多」。兩個數字來自 1967 和 1970 年兩個汽車廢氣的嗅覺研究；兩者的門檻差 8.5 倍，是這個數字最大的不確定。', en: 'When you can just smell it, this is a typical amount of benzene, not a minimum: it can be lower. The two numbers come from two smell tests of car exhaust from 1967 and 1970; their smell thresholds differ 8.5-fold, the largest single uncertainty in this number.' },
      { 'zh-TW': '電腦只放一輛機車、換了 10,000 種排放量來算，不管風怎麼吹都一樣。幾秒鐘的量，沒有官方的數值可以比，所以沒辦法說它高或低。', en: 'Worked out 10,000 times, for one scooter at a time; it does not depend on the wind. There is no official value for exposures of only a few seconds, so this cannot be called high or low.' },
    ],
    secondsTitle: { 'zh-TW': '風從機車吹來，|聞得到的那幾秒', en: 'With the wind from the scooters, |while you can smell it' },
    seconds: [
      /** level-in-smellable-seconds */
      { 'zh-TW': '推估：風從機車群吹過來的時候，在離最近一輛機車半公尺、嬰兒車的高度（約 0.7 公尺），聞得到的那幾秒裡，苯平均大約十億分之 {about}，範圍{seconds}。', en: 'Estimate: with the wind blowing from the scooters, half a meter from the nearest one at stroller height (about 0.7 m), benzene averages about {about} parts per billion over the seconds you can smell it, with a range of {seconds}.' },
      /** how-often-wind: both thresholds, the condition, how often */
      { 'zh-TW': '這種風，尖峰時段最多大約八個紅燈有一個。這時聞得到的時間，依中間推估約占紅燈的 {a}%（照 1967 年研究的門檻）到 {b}%（照 1970 年研究的門檻）。', en: 'At rush hour, the wind blows from the scooters for a whole red light no more than about 1 time in 8. Then you can smell it for about {a}% of the red light by the 1967 study’s smell threshold and {b}% by the 1970 study’s (central estimates).' },
      { 'zh-TW': '上面「紅燈裡，多少時間聞得到」那張圖的範圍（照 1967 年門檻 {eLoA} 到 {eHiA}%，照 1970 年門檻 {eLoB} 到 {eHiB}%），只算了機車排多少不一樣；這裡再把廢氣怎麼散開的不確定也算進去，所以範圍更寬：照 1967 年門檻 {aLo} 到 {aHi}%，照 1970 年門檻 {bLo} 到 {bHi}%。', en: 'The ranges in the chart above, “How much of the red light you can smell it” ({eLoA}–{eHiA}% by the 1967 threshold and {eLoB}–{eHiB}% by the 1970 threshold), count only how much the scooters give off; here the uncertainty in how the exhaust spreads is counted as well, so the ranges are wider: {aLo}–{aHi}% by the 1967 threshold and {bLo}–{bHi}% by the 1970 threshold.' },
      { 'zh-TW': '依中間推估，電腦模擬的 1,000 次，每次都有聞得到的秒數。照推估範圍低的那一端、用 1967 年研究的門檻，1,000 次裡有 {lowDraws} 次至少有一秒聞得到。每種情況只算了一個紅燈；可信程度：低到中低。', en: 'In the central estimate, every one of the 1,000 simulated runs has some seconds when you could smell it. At the low end of the estimate, by the 1967 study’s smell threshold, {lowDraws} of the 1,000 runs have at least one second when you could smell it. Each case is one simulated red light. Confidence: low to low-moderate.' },
      { 'zh-TW': '幾秒鐘的量，沒有官方的數值可以比。', en: 'There is no official value for exposures of only a few seconds.' },
    ],
    whatTitle: { 'zh-TW': '那個味道是什麼', en: 'What the smell is' },
    what: [
      /** not-unburnt-petrol */
      { 'zh-TW': '推估：那個味道比較可能來自燃燒後產生的醛（ㄑㄩㄢˊ）類，不是沒燒完的汽油；這只能粗略估計，可能差到十倍左右。', en: 'Estimate: the smell more likely comes from aldehydes formed by burning, not from unburned gasoline; this is only a rough estimate, which could be off by up to about ten times.' },
      { 'zh-TW': '日本的實驗量過，每一種東西至少要多濃，人才聞得到（嗅覺門檻）。苯要百萬分之幾才聞得到；乙醛只要十億分之幾。', en: 'Experiments in Japan measured how little of each substance people can smell (the odor threshold). Benzene needs parts per million; acetaldehyde only parts per billion.' },
      { 'zh-TW': '推估：在每一種電腦模擬的情況裡，聞得到的那幾秒，乙醛在六成到全部的情形下，高過它最低的嗅覺門檻。在一群機車的情況裡，苯一次也沒有到它自己聞得到的量，乙醛也從來沒有濃到「一聞就很清楚」。', en: 'Estimate: in every simulated case, during the seconds you can smell it, acetaldehyde is above its lowest odor threshold in six in ten to all of the runs. In the cases with a group of scooters, benzene never reaches the level at which it can itself be smelled, and acetaldehyde never gets strong enough to be clearly noticeable.' },
      { 'zh-TW': '甲苯、二甲苯、甲醛等，有時也高過它們最低的嗅覺門檻；真正的味道是很多東西混在一起的。沒燒完的汽油蒸氣，我們沒有另外算。', en: 'Toluene, xylenes, formaldehyde and others are sometimes above their lowest odor thresholds too; a real smell is a mixture. Unburned gasoline vapor was not worked out separately.' },
      { 'zh-TW': '嗅覺門檻每個人不一樣，不同來源差到十倍、百倍。乙醛很可能是你聞到的一部分，但我們分不出你聞到的是哪一種。', en: 'Odor thresholds differ from person to person and between sources by ten to a hundred times. Acetaldehyde is probably part of what you smell, but we cannot tell which chemical you smell.' },
    ],
    hourTitle: { 'zh-TW': '換成 30 分鐘或 1 小時的平均', en: 'As 30-minute or 1-hour averages' },
    hourLead: { 'zh-TW': '下面的數字都是平均：30 分鐘或 1 小時，只拿來和同樣時間長度的參考值（衛生單位訂的、用來比的數值）比。幾秒鐘的量不放在這裡。', en: 'Every number below is an average over 30 minutes or 1 hour, set only against a reference level (a level health agencies set for comparison) of the same length. No few-second value appears here.' },
    /** one-red with its mustCarry */
    oneRed: { 'zh-TW': '推估：只等一個紅燈，依我們的中間推估，這些化學物質都不會因此達到 30 分鐘或 1 小時的公共參考值。很少見的情形：幾乎沒有風、站在一根排氣管下風半公尺，最壞的情況可能達到參考值。可信程度低。沒到參考值，不代表「安全」。', en: 'Estimate: waiting through one red light does not, on its own, bring any of these chemicals to a 30-minute or 1-hour public reference level, in our central estimate. In rare, almost windless air, half a meter downwind of one tailpipe, the worst case can reach those reference levels. Confidence is low. Being below a reference level does not mean “safe.”' },
    /** stay-through-benzene, verbatim, then its mustCarry */
    stay: [
      { 'zh-TW': '如果有人整個小時每個紅燈都待在路邊（例如攤販、執勤的警察），而且風一直從機車那邊吹過來，機車加進來的苯推估會超過美國加州的 1 小時參考值。', en: 'For someone who stays at the curb through every red light for an hour (a street vendor, a police officer on duty), with the wind from the scooters the whole time, the benzene the scooters add is estimated to be above California’s 1-hour reference level.' },
      { 'zh-TW': '範圍從低於參考值到好幾倍；風要整整一小時都這樣吹，很少見；每個紅燈都用同一個電腦模擬的紅燈；這個參考值是用比較長時間（6 小時）的資料訂的；超過參考值，不等於證明有害。', en: 'The range runs from below the reference to several times above it; the wind must hold for the whole hour, which is rare; every red light is the same simulated red light; the reference was derived from a longer (6-hour) exposure; being above a reference level is not proof of harm.' },
    ],
    table: {
      caption: { 'zh-TW': '每一種成分在路邊待一小時（或 30 分鐘）、每個紅燈都在的推估平均，和同樣時間長度的參考值比。位置：離最近的機車半公尺、嬰兒車的高度（約 0.7 公尺），風一直從機車吹來；這種風最多約八個紅燈有一個，整整一小時更少。表上寫中間值，括號裡是從低到高的整個範圍，所以和上面那張圖的數字不一樣：那張圖只畫中間到偏高、但還算常見的情形。', en: 'Each chemical: the estimated average for someone who stays through every red light for an hour (or 30 minutes), compared with a reference of the same length. Wind always from the scooters, half a meter from the nearest scooter, at stroller height (about 0.7 m). Such a wind blows in at most about 1 red light in 8, and for a whole hour more rarely. This table gives the middle value with the full low-to-high range in brackets, so its numbers differ from the chart above, which shows the middle to a high but ordinary case.' },
      head: [
        { 'zh-TW': '成分（照在廢氣裡的比例，由多到少排）', en: 'Chemical (in order of their share of the exhaust, largest first)' },
        { 'zh-TW': '推估平均（範圍），µg/m³', en: 'Estimated average (range), µg/m³' },
        { 'zh-TW': '參考值，比一比', en: 'Reference, and how it compares' },
        { 'zh-TW': '可信程度', en: 'Confidence' },
      ],
      /** Below 600 px each chemical is a card; its rows carry these names (x-layout-14). */
      cardLabels: [
        { 'zh-TW': '算出來', en: 'Worked out' },
        { 'zh-TW': '和參考值比', en: 'Against the reference level' },
        { 'zh-TW': '可以信多少', en: 'How far to trust it' },
      ],
      notAveraged: { 'zh-TW': '沒有算平均（沒有同樣時間長度的參考值可以比）', en: 'Not averaged: there is no reference of the same length to compare with' },
      refCell: { 'zh-TW': '{ref} {v}：{verdict}', en: '{ref} {v}: {verdict}' },
      names: {
        toluene: { 'zh-TW': '甲苯', en: 'Toluene' },
        xylenes: { 'zh-TW': '二甲苯', en: 'Xylenes' },
        ethylbenzene: { 'zh-TW': '乙苯', en: 'Ethylbenzene' },
        benzene: { 'zh-TW': '苯', en: 'Benzene' },
        butadiene: { 'zh-TW': '1,3-丁二烯', en: '1,3-Butadiene' },
        hexane: { 'zh-TW': '正己烷', en: 'n-Hexane' },
        formaldehyde: { 'zh-TW': '甲醛', en: 'Formaldehyde' },
        acetaldehyde: { 'zh-TW': '乙醛', en: 'Acetaldehyde' },
        naphthalene: { 'zh-TW': '萘', en: 'Naphthalene' },
        styrene: { 'zh-TW': '苯乙烯', en: 'Styrene' },
        acrolein: { 'zh-TW': '丙烯醛', en: 'Acrolein' },
        hcn: { 'zh-TW': '氰化氫', en: 'Hydrogen cyanide' },
      },
      avg60: { 'zh-TW': '1 小時', en: '1 hour' },
      cell: { 'zh-TW': '{avg}：{c}（{lo} 到 {hi}）', en: '{avg}: {c} ({lo}–{hi})' },
      avg30: { 'zh-TW': '30 分鐘', en: '30 minutes' },
      refs: {
        california: { 'zh-TW': '美國加州 1 小時參考值', en: 'California 1-hour reference' },
        californiaBenzene: { 'zh-TW': '美國加州 1 小時參考值（用 6 小時的資料訂的）', en: 'California 1-hour reference (set from 6-hour data)' },
        taiwanIndoor: { 'zh-TW': '台灣室內空氣品質標準（公共場所）1 小時值', en: 'Taiwan indoor-air quality standard (public places), 1-hour value' },
        who30: { 'zh-TW': '世界衛生組織 30 分鐘指引值', en: 'WHO 30-minute guideline' },
        whoOdour: { 'zh-TW': '世界衛生組織 30 分鐘氣味指引值', en: 'WHO 30-minute odor-annoyance guideline' },
        /** Printed right after the odor guideline's value, so the bracket does not read as part of the number (zh-estimate-about-29). */
        whoOdourNote: { 'zh-TW': '（不是健康上限）', en: ' (not a health limit)' },
        none: { 'zh-TW': '沒有 1 小時或更短的公開參考值', en: 'No public value of 1 hour or shorter' },
      },
      verdict: {
        no: { 'zh-TW': '低於', en: 'Below' },
        yes: { 'zh-TW': '中間推估高於（範圍從低於到好幾倍）', en: 'Above at the central estimate (range from below to several times above)' },
        worst: { 'zh-TW': '低於；只有最壞的情況高於', en: 'Below; above only in the worst case' },
        farBelow: { 'zh-TW': '遠低於，最壞的情況也是', en: 'Far below, even in the worst case' },
      },
      confidence: {
        'low-moderate': { 'zh-TW': '中低', en: 'Low-moderate' },
        low: { 'zh-TW': '低', en: 'Low' },
        'very low': { 'zh-TW': '很低', en: 'Very low' },
      },
      carOnly: { 'zh-TW': '只有汽車的資料，範圍是假設的', en: 'car data only, range assumed' },
      ppb: { 'zh-TW': '約 {c} ppb（{lo} 到 {hi}）', en: 'about {c} ppb ({lo} to {hi})' },
      foot: { 'zh-TW': '超過參考值，不等於證明有害。每個紅燈都是同一個電腦模擬的紅燈，綠燈時不算。很少見、幾乎沒風、站在一根排氣管後面的最壞位置，數字在「所有數字」檔案裡。', en: 'Being above a reference level is not proof of harm. Every red light is the same simulated red light; nothing is counted in green. The rare near-calm worst position, behind one tailpipe, is in the “Every number” file.' },
    },
    sureTitle: { 'zh-TW': '可以信多少', en: 'How sure' },
    sure: [
      { 'zh-TW': '每種情況只算了一個紅燈。', en: 'Each case is a single simulated red light.' },
      { 'zh-TW': '電腦把空氣切成小格子來算；離機車 1 公尺內的數字，受格子大小的限制（可能差 0.3 到 3 倍）。', en: 'Second-by-second values within a meter of the scooters are limited by the model’s grid (they could be 0.3 to 3 times the true value).' },
      { 'zh-TW': '風是固定的。', en: 'The wind is held fixed.' },
      { 'zh-TW': '「聞得到」來自 1967 和 1970 年兩個汽車廢氣研究，相差 8.5 倍。', en: '“Can smell it” comes from two car-exhaust studies of 1967 and 1970, 8.5 times apart.' },
      { 'zh-TW': '每一種成分占多少，不同來源差 2 到 20 倍；其中苯占多少，可信程度中等；丙烯醛和萘占多少，可信程度很低。', en: 'The shares differ 2- to 20-fold between sources; for benzene’s share confidence is moderate, for acrolein’s and naphthalene’s very low.' },
      { 'zh-TW': '有二行程機車的車群，苯可能算少了。', en: 'In a fleet with two-stroke scooters, benzene may be underestimated.' },
    ],
    notTitle: { 'zh-TW': '沒有算的', en: 'Not estimated' },
    not: [
      { 'zh-TW': '苯并[a]芘和其他黏在煙灰上的東西（沒有可用的資料，也沒有味道）。', en: 'Benzo[a]pyrene and other soot-bound chemicals (no usable data, and no smell).' },
      { 'zh-TW': '酚（不同來源差 100 倍）、硫化氫、戴奧辛。', en: 'Phenol (sources differ by a factor of 100), hydrogen sulfide, dioxins.' },
      { 'zh-TW': '新型、有觸媒機車的成分比例。', en: 'The mix from modern scooters with a catalytic converter.' },
      { 'zh-TW': '街上原本空氣裡的量。', en: 'What the street air already holds.' },
      { 'zh-TW': '味道也可能來自別的車或別的地方。', en: 'The smell may come from other traffic or other sources.' },
    ],
  },

  recipe: {
    title: { 'zh-TW': '怎麼算', en: 'How it is worked out' },
    /** After the inspection step: fact moenv-hc-repair-2025 ({drop}); back pages only (SPEC-PAGES §E5). */
    repair: {
      'zh-TW': '修好有用嗎？2025 年定檢時碳氫化合物（大多是油氣）讀數沒過的那一組，修好再驗合格後，平均讀數少了約三分之二（{drop}）。',
      en: 'Does repair help? In 2025, the inspection tests that failed on hydrocarbons (mostly fuel vapor) averaged about two-thirds less ({drop}) once the scooters were repaired and passed the re-test.',
    },
    lead: {
      'zh-TW': '沒有人能在每個人的鼻子前面放一台儀器。所以我們用電腦把紅燈算一遍：算機車停在哪裡、每輛排多少、風把廢氣吹到哪裡。每次換一種風、一批機車和一個站的位置。每種情況算 {runs} 次。',
      en: 'Nobody can put an instrument in front of every nose. So we work through the red light on a computer: where the scooters stop, how much each gives off, and where the wind carries it. Each run draws a new wind, a new set of scooters and a new place to stand. There are {runs} runs for each case.',
    },
    flowTitle: { 'zh-TW': '四個步驟', en: 'Four steps' },
    inputsTitle: { 'zh-TW': '用到的數字，|每一個都有出處', en: 'The inputs, each with its source' },
    source: { 'zh-TW': '出處', en: 'Source' },
    inputs: {
      readings: {
        name: { 'zh-TW': '機車定檢的一氧化碳讀數', en: 'Carbon monoxide readings from scooter inspections' },
        value: { 'zh-TW': '{n} 筆', en: '{n} readings' },
        note: {
          'zh-TW': '環境部公布的 {year} 年全國定檢統計。出廠滿 5 年的機車才要定檢；比較新的車沒有讀數，我們假設它們排得比較少。',
          en: 'The environment ministry’s national inspection table for {year}. Only scooters five or more years old are inspected; newer ones have no reading, so we assume they give off less.',
        },
      },
      fuel: {
        name: { 'zh-TW': '機車停著、引擎沒熄火，每小時燒多少汽油', en: 'How much gasoline a stopped scooter burns an hour, engine running' },
        value: { 'zh-TW': '約 {lo} 到 {hi} 公克', en: 'about {lo} to {hi} g' },
        note: {
          'zh-TW': '這是越南的實驗室量的。台灣沒有這種量測。這是最該在台灣量的一個數字：它一變，每一種廢氣都跟著變。',
          en: 'Measured in laboratories in Vietnam. Taiwan has no such measurement, and it is the figure most worth measuring here: change it and every pollutant changes with it.',
        },
      },
      wind: {
        name: { 'zh-TW': '路邊的風', en: 'Wind at the curb' },
        note: {
          'zh-TW': '從氣象站的平均風速往下調，再對照運研所在路口量到的風。三個紅燈裡，大約有兩個，風不是從機車吹向你。',
          en: 'Scaled down from weather-station averages and checked against the wind the Institute of Transportation measured at its intersections. In about two red lights out of three, the wind does not blow from the scooters toward you.',
        },
      },
      near: {
        name: { 'zh-TW': '最近的排氣管離你多遠', en: 'How far the nearest tailpipe is' },
        note: {
          'zh-TW': '機車從停止線往後停滿停等區，你站在停等區旁邊的人行道上。停等區的大小照道路標線的規定。',
          en: 'The scooters fill the stop box back from the stop line, and you stand on the sidewalk beside it. The size of the box follows the road-marking rules.',
        },
      },
    },
    resultTitle: { 'zh-TW': '算出來：|平均一輛機車停著、引擎沒熄火，|每小時排的一氧化碳', en: 'Result: the carbon monoxide the average stopped scooter gives off in an hour, engine running' },
    perRedTitle: { 'zh-TW': '等一個紅燈呢？', en: 'And through one red light?' },
    perRedNote: {
      'zh-TW': '一小時有 {reds} 個 {red} 秒，所以除以 {reds}。',
      en: 'An hour holds {reds} red lights of {red} seconds, so divide by {reds}.',
    },
  },

  count: {
    title: { 'zh-TW': '旁邊停幾輛', en: 'How many scooters are beside you' },
    lead: {
      'zh-TW': '三種情況，都是用運研所在路口錄影裡數出來的機車算的。',
      en: 'All three cases come from the scooters the Institute of Transportation counted on video at its intersections.',
    },
    count: { 'zh-TW': '{lo} 到 {hi} 輛', en: '{lo} to {hi} scooters' },
    nearest: { 'zh-TW': '最近的排氣管：{lo} 到 {hi} 公尺', en: 'Nearest tailpipe: {lo} to {hi} m' },
    busiestTitle: { 'zh-TW': '最忙的路口，|一個紅燈停幾輛', en: 'The busiest intersection: how many stop at one red light' },
    busiestNote: {
      'zh-TW': '這是把一小時的車流平均分給每個紅燈，不是真的去數一個紅燈。實際的路口，有時多、有時少。',
      en: 'This spreads an hour of traffic evenly over the red lights; it is not a count of one red light. Real intersections have more at some red lights and fewer at others.',
    },
    wait: {
      'zh-TW': '行人大約要等 {lo} 到 {hi} 秒，所以本站用 {red} 秒的紅燈來算。',
      en: 'Pedestrians wait about {lo} to {hi} seconds, so this site works with a {red}-second red light.',
    },
  },

  check: {
    title: { 'zh-TW': '跟量到的對得起來嗎', en: 'Does it match what was measured?' },
    lead: {
      'zh-TW': '運研所（交通部運輸研究所）在{place}的 {sites} 個路口量空氣。儀器放在行人等候區，每個路口連續量 {hours} 小時。這是台灣在路口行人身邊量到的資料。',
      en: 'Taiwan’s Institute of Transportation put instruments in the pedestrian waiting areas of {sites} intersections in {place}, for {hours} hours at each. These are Taiwan’s readings taken beside people waiting at an intersection.',
    },
    coTitle: { 'zh-TW': '一氧化碳', en: 'Carbon monoxide' },
    observed: { 'zh-TW': '運研所量到：最忙的路口，最高那一分鐘比測站高', en: 'Measured by the Institute at the busiest intersection: how far the highest minute rose above the nearby station' },
    model: { 'zh-TW': '我們的算法，放在那支儀器的位置和當時的風', en: 'Our method, run at that sensor’s position and that day’s wind' },
    pmTitle: { 'zh-TW': '細懸浮微粒|（PM2.5）', en: 'Fine particles |(PM2.5)' },
    pmMeasured: {
      'zh-TW': '運研所在等候區量到的 PM2.5，是每立方公尺 {lo} 到 {hi} 微克，看不出機車讓它變多。',
      en: 'The PM2.5 the Institute measured in the waiting areas was {lo} to {hi} µg/m³, with no visible rise from the scooters.',
    },
    pmOurs: {
      'zh-TW': '這和我們算的對得起來。大多數紅燈，機車加上去的 PM2.5，都比街上原本就有的少很多。所以儀器本來就很難看出來。',
      en: 'That fits our calculation: at most red lights, the PM2.5 the scooters put in is much less than the street already holds, so an instrument would hardly see it.',
    },
    taipeiTitle: { 'zh-TW': '台北的路邊測站', en: 'Taipei’s roadside stations' },
    taipei: {
      'zh-TW': '台北市的路邊測站，{year} 年一氧化碳平均 {v} ppm。',
      en: 'Taipei’s roadside stations averaged {v} ppm of carbon monoxide in {year}.',
    },
    taipeiOurs: { 'zh-TW': '我們算的，十來輛機車加上街上原本就有的：', en: 'Our calculation, a dozen or so scooters plus what the street already holds:' },
    taipeiSame: {
      'zh-TW': '兩個差不多大。站在一排機車旁邊，就像站在車很多的大馬路邊。',
      en: 'The two are about the same size. Standing beside a row of scooters is like standing beside a busy main road.',
    },
    benzeneTitle: { 'zh-TW': '苯', en: 'Benzene' },
    /** {scooterLane}, {cyclist}: fact scooter-lane-btex-wu2021; {lo}–{hi}: the 90-second benzene range (est), printed as its EstimateValue. */
    benzene: {
      'zh-TW': '台北的研究（Wu 等，2021）：在車道上騎電動機車的人，途中吸到的苯系物（苯、甲苯、乙苯、二甲苯，BTEX）平均 {scooterLane} ppb，騎腳踏車的 {cyclist} ppb；這是整個空氣裡的量，含街上原本就有的。本站推估的是十來輛機車在路邊多加進來的苯：大人鼻子高度、90 秒平均約 {lo} 到 {hi} ppb。兩者量的東西不一樣，只能看出路上的苯本來就不少，不能證明推估對。',
      en: 'A Taipei study (Wu et al., 2021): people riding electric scooters in the traffic lane breathed on average {scooterLane} ppb of benzene, toluene, ethylbenzene and xylenes (BTEX); cyclists, {cyclist} ppb. That is everything in the air, including what the street already holds. Our estimate is the benzene a dozen or so scooters add at the curb: about {lo} to {hi} ppb at an adult’s nose, averaged over 90 seconds. They measure different things; this shows only that the road already holds a fair amount of benzene, and does not prove the estimate.',
    },
  },

  range: {
    title: { 'zh-TW': '為什麼是一個範圍', en: 'Why the answer is a range' },
    lead: {
      'zh-TW': '同一個路口，每個紅燈都不一樣。下面是最會改變答案的五件事，以旁邊停了十來輛機車為例。每一件從最低調到最高，看答案差幾倍。',
      en: 'No two red lights are alike, even at one intersection. For a dozen or so scooters, these five things change the answer most. Each number shows how many times the answer changes when that thing goes from its low end to its high end.',
    },
    times: { 'zh-TW': '差 {x} 倍', en: '{x} times' },
    spread: {
      wind: { 'zh-TW': '風大還是風小', en: 'How strong the wind is' },
      meander: { 'zh-TW': '風向飄來飄去', en: 'How much the wind changes direction' },
      fuelFlow: { 'zh-TW': '每輛機車燒多少油', en: 'How much fuel each scooter burns' },
      scooters: { 'zh-TW': '旁邊停了幾輛', en: 'How many scooters are beside you' },
      nearest: { 'zh-TW': '最近的排氣管有多近', en: 'How near the nearest tailpipe is' },
    },
    spreadCaption: {
      'zh-TW': '風的影響最大，所以同一個路口，今天和明天可以差好幾倍。',
      en: 'The wind matters most, so the same intersection can differ several-fold from one day to the next.',
    },
    confidenceTitle: { 'zh-TW': '每一種廢氣，|可以信多少', en: 'How far to trust each pollutant' },
    pollutants: {
      co: { 'zh-TW': '一氧化碳', en: 'Carbon monoxide' },
      benzene: { 'zh-TW': '苯', en: 'Benzene' },
      pm25: { 'zh-TW': 'PM2.5', en: 'PM2.5' },
    },
  },

  drawing: {
    title: { 'zh-TW': '圖是怎麼畫的', en: 'How the pictures are drawn' },
    lead: {
      'zh-TW': '網站上的街景，都照同一個規則畫。圖上哪裡多、哪裡少，跟著推估走；怎麼算的，下面都寫出來了，你可以自己驗算。',
      en: 'Every street picture on the site follows one rule. Where a picture shows more exhaust and where it shows less follows the estimate, and you can check the numbers yourself.',
    },
    rules: [
      {
        'zh-TW': '圖上只畫機車排的氣：一團淡淡的煙，從排氣管出來，貼著地面飄到等紅燈的人身上。街上原本就有的空氣不畫，寫在數字裡。',
        en: 'The pictures draw only what the scooters give off: a soft haze of exhaust that leaves the tailpipes, stays low and drifts onto the people waiting. The air the street already holds is not drawn; it is in the numbers.',
      },
      {
        'zh-TW': '圖上沒有需要看圖例才懂的符號。煙裡有什麼，用字寫在圖上：刺鼻的氣體聞得到，苯聞不出來，微粒小到看不見。',
        en: 'There are no symbols to look up in a key. What the fume holds is written on the picture in words: sharp-smelling gases you notice, benzene you cannot smell, particles too small to see.',
      },
      {
        'zh-TW': '人站的地方，煙畫得多濃，照推估：{few}平均蓋住 {a}%，{dozen}蓋住 {b}%，{full}最多蓋住 {c}%。煙最深的一點也只蓋住 {max}%，後面的東西一樣看得到。煙畫在人的後面，不會蓋住臉。',
        en: 'Where people stand, how thick the fume is drawn follows the estimate: on average it covers {a}% for {few}, {b}% for {dozen} and at most {c}% for {full}. Even its darkest point covers only {max}%, so what is behind it still shows. The fume is drawn behind the people, so it never covers a face.',
      },
      {
        'zh-TW': '排氣管後面那一團深色，只是讓你看清楚。每根排氣管都一樣，不跟著推估變。',
        en: 'The dark patch behind each tailpipe is only there so you can see the exhaust: it is the same for every tailpipe and does not follow the estimate.',
      },
      {
        'zh-TW': '推估是一個範圍，圖上畫的是中間的值。範圍有多大，請看上面「為什麼是一個範圍」那一段。',
        en: 'The estimate is a range, and the pictures draw its middle value. For how wide the range is, see the section on the range above.',
      },
    ],
    how: {
      'zh-TW': '煙要畫多濃，是這樣算的：機車加上去的一氧化碳，除以街上原本就有的，再乘以 {steps}，四捨五入，最少 1。每多 1，人站的地方平均多蓋住 {tint}%。',
      en: 'How thick the exhaust is drawn is worked out like this: the carbon monoxide the scooters add, divided by what the street already holds, times {steps}, rounded, with a minimum of 1. Each step of 1 adds, on average, {tint}% more cover where people stand.',
    },
    tryIt: { 'zh-TW': '換換看，圖會跟著變：', en: 'Try it, and the picture changes:' },
  },

  limits: {
    title: { 'zh-TW': '這個推估能說的，和不能說的', en: 'What this estimate covers, and what it cannot tell you' },
    lead: {
      'zh-TW': '一個推估能說的有限。看這些數字時，請記得：',
      en: 'An estimate can only say so much. This one has these limits:',
    },
    more: {
      'zh-TW': '不算綠燈起步的那一陣。',
      en: 'Not the burst when the scooters pull away at green.',
    },
    /** Statement 5 under heightTitle (replaces K4, which the simulation has answered). */
    height: {
      'zh-TW': '推估：風從機車吹來時，嬰兒車高度的廢氣是大人鼻子高度的一到兩倍左右；排氣管正後方又幾乎沒風時更多。換風向就不一定。',
      en: 'Estimate: when the wind blows from the scooters, the air at stroller height has about as much exhaust as at an adult’s nose, or up to about twice as much, and more right behind a tailpipe in still air. It depends on the wind.',
    },
    heightLink: { 'zh-TW': '看「電腦模擬的一個紅燈」', en: 'See “One simulated red light”' },
    heightTitle: { 'zh-TW': '小孩和嬰兒車的|高度呢？', en: 'What about a child’s or a stroller’s height?' },
    health: {
      'zh-TW': '想知道廢氣和身體的關係，請看證據頁「吸廢氣的人怎麼了」那一段。',
      en: 'For what traffic exhaust has to do with health, see “What happens to people who breathe exhaust” on the evidence page.',
    },
    healthLink: { 'zh-TW': '證據：吸車子廢氣的人怎麼了', en: 'Evidence: what happens to people who breathe traffic exhaust' },
  },

  answers: {
    title: { 'zh-TW': '{n} 個問題，現在的答案', en: '{n} questions, and the answers we have now' },
    lead: {
      'zh-TW': '常被問的問題。每一題寫出是量到的、算的，還是研究的結論，也寫出要注意的地方。',
      en: 'Questions people often ask. Each answer says whether it was measured, worked out or found by a study, and what to be careful about.',
    },
  },

  measure: {
    title: { 'zh-TW': '爭取實際量測', en: 'Ask for real measurements' },
    lead: {
      'zh-TW': '推估再仔細，也比不上真的去量。如果環保局或大學願意在路口量，下面是我們建議的量法。還有一封可以直接寄的信。',
      en: 'However carefully an estimate is worked out, it is no substitute for measuring. If an environmental bureau or a university will measure at an intersection, here is how we suggest doing it, and a letter you can send today.',
    },
    promise: { 'zh-TW': '量出來的結果，不管高低，我們都會登出來。', en: 'Whatever the result, high or low, we will publish it.' },
    replace: {
      'zh-TW': '真正的量測出來以後，我們會把它放在推估旁邊；舊的推估也會留在這一頁。',
      en: 'When a real measurement comes in, we will put it beside the estimate, and the old estimate will stay on this page.',
    },
    planTitle: { 'zh-TW': '建議怎麼量', en: 'How we suggest measuring it' },
    /** The plan's own tag (SPEC-PAGES §E7): it shows where the instruments go. */
    planTag: { 'zh-TW': '示意圖：量測儀器放的位置', en: 'Illustration: where the instruments go' },
    letterTitle: { 'zh-TW': '寫信|請環保局來量', en: 'A letter asking your environmental bureau to measure' },
    letterLead: {
      'zh-TW': '填上空格，複製下來，貼到縣市環保局的線上信箱，或用你的電子郵件寄。機關收到署名、有地址和聯絡方式的信，才會回覆。',
      en: 'Fill in the blanks, copy the letter, and paste it into your city or county environmental bureau’s online form, or send it from your own email. An agency answers a letter that is signed and gives an address and a way to reach you.',
    },
    fields: { 'zh-TW': '寄給誰、你是誰', en: 'Who it is to, and who you are' },
    agency: { 'zh-TW': '寄給哪個環保局', en: 'Which environmental bureau' },
    agencyHint: { 'zh-TW': '例如：新北市政府環境保護局', en: 'For example: New Taipei City Environmental Protection Department' },
    place: { 'zh-TW': '想請他們量的路口', en: 'The intersection you want measured' },
    placeHint: { 'zh-TW': '例如：中山路和民生路口', en: 'For example: Zhongshan Road at Minsheng Road' },
    sender: { 'zh-TW': '你的名字', en: 'Your name' },
    address: { 'zh-TW': '你的地址（寫到區就可以）', en: 'Your address (the district is enough)' },
    contact: { 'zh-TW': '聯絡方式（電話或電子郵件）', en: 'How to reach you (phone or email)' },
    letterName: { 'zh-TW': '請環保局量測路口空氣的信', en: 'The letter asking for a measurement' },
    subject: {
      'zh-TW': '請在{place}量測紅燈時行人吸到的空氣',
      en: 'Please measure the air pedestrians breathe at red lights at {place}',
    },
    body: {
      'zh-TW':
        '{agency}承辦人員好：\n\n 我住在{address}。{place}這個路口，紅燈時常常停滿機車，引擎沒熄火，等過馬路的人就站在旁邊。\n\n 交通部運輸研究所在 {sites} 個路口的行人等候區，量過一氧化碳和 PM2.5。「行人呼吸」網站用這些資料，加上全國的機車定檢讀數，做了推估。算法和出處，都公開在網站上。\n\n 照網站的算法，旁邊停了十來輛機車時，大人鼻子高度的一氧化碳會增加。紅燈 {red} 秒的平均，會增加{coAdd}。這個數字要靠實際量測來確認。\n\n 想請貴局在這個路口量測：\n1. 在行人等候區，量大人和嬰兒車兩個高度。\n2. 量一氧化碳、苯和超細微粒。紅燈和綠燈分開記錄，也記下每個紅燈停了幾輛機車。\n3. 在離路口遠一點的地方，放一個對照點。\n4. 公開原始資料。\n\n 不管結果是高是低，都請讓大家知道。謝謝。\n\n{sender} 敬上\n 地址：{address}\n 聯絡方式：{contact}',
      en:
        'Dear {agency},\n\nI live in {address}. At the intersection of {place}, the stop box often fills with scooters at a red light, engines running, while people waiting to cross stand right beside them.\n\nTaiwan’s Institute of Transportation has measured carbon monoxide and PM2.5 in the pedestrian waiting areas of {sites} intersections. The ScooterAir website has used those readings and the national scooter-inspection readings to work out what a pedestrian breathes, and publishes its method and sources.\n\nAccording to the website’s working, with a dozen or so scooters beside you, carbon monoxide at an adult’s nose rises by {coAdd}, averaged over a {red}-second red light. That figure needs a real measurement to confirm it.\n\nI am writing to ask your bureau to measure the air at this intersection:\n1. in the pedestrian waiting area, at an adult’s height and at stroller height;\n2. for carbon monoxide, benzene and ultrafine particles, recording red and green separately and counting the scooters waiting at each red light;\n3. with a comparison point a little way from the intersection.\nI also ask you to publish the raw data.\n\nWhatever the result, high or low, please let the public know. Thank you.\n\nYours sincerely,\n{sender}\nAddress: {address}\nContact: {contact}',
    },
    composer: {
      subject: { 'zh-TW': '主旨：', en: 'Subject: ' },
      copy: { 'zh-TW': '複製這封信', en: 'Copy the letter' },
      copied: { 'zh-TW': '已複製。', en: 'Copied.' },
      failed: { 'zh-TW': '這個瀏覽器不讓我們複製，請自己選取上面的文字。', en: 'This browser would not let us copy. Please select the text above yourself.' },
      mail: { 'zh-TW': '用我的電子郵件寄', en: 'Open in my email' },
      noStore: {
        'zh-TW': '你填的字只留在你的瀏覽器裡。我們不會收到，也不會存下來。',
        en: 'What you type stays in your browser. We do not receive it and nothing is stored.',
      },
    },
    noScript: {
      'zh-TW': '這個瀏覽器沒有開 JavaScript，所以不能自動填空。信還是可以用：把 ○○ 換成你的資料就好。',
      en: 'JavaScript is off in this browser, so the blanks cannot fill themselves. The letter still works: replace each [ … ] with your own details.',
    },
    toWhomTitle: { 'zh-TW': '寄給誰', en: 'Who to send it to' },
    toWhom: {
      'zh-TW': '各縣市政府的環境保護局管空氣品質的量測，大多有線上信箱。也可以寄給附近大學的環境工程系，或寄給運研所。',
      en: 'Each city and county environmental protection bureau is responsible for air-quality monitoring, and most have an online form. You can also send it to an environmental engineering department at a nearby university, or to the Institute of Transportation.',
    },
    brief: { 'zh-TW': '印一頁說明，帶去給里長或議員', en: 'Print a one-page brief for your borough chief or councilor' },
    act: { 'zh-TW': '還能做什麼', en: 'What else you can do' },
  },

  version: {
    title: { 'zh-TW': '版本和修改紀錄', en: 'Version and changes' },
    current: { 'zh-TW': '目前的版本：{stamp}', en: 'Current version: {stamp}' },
    log: [
      {
        version: { 'zh-TW': 'v1', en: 'v1' },
        text: {
          'zh-TW': '第一版。三種情況、三種廢氣，算法和出處全部公開，並和運研所的量測對照。',
          en: 'First version. Three cases and three pollutants, with the calculations and sources in full, checked against the Institute of Transportation’s readings.',
        },
      },
      {
        version: { 'zh-TW': 'v1 補充', en: 'v1, addition' },
        date: '2026-11-27',
        text: {
          'zh-TW': '加上「電腦模擬的一個紅燈」（推估）。90 秒的數字不變；範圍裡最高的數字，是一般紅燈裡偏高的那種，不是最糟的紅燈。',
          en: 'Added “One simulated red light” (estimate). The 90-second figures are unchanged; the top of each range is a high but not unusual red light, not the worst red light.',
        },
      },
    ],
  },
});
