// Copy for /electric/ — 換電動，把帳攤開 / Going electric: the full bill (blueprint 4.3).
//
// Every number on the page comes from the calculator engine or the fact registry and is filled
// in at render time ({token}); nothing here carries a price, a subsidy amount, a rate or a date.
// The money voice: 「先講結論：不一定」, 「免得你到車行才發現」, 「我們不會叫你硬換」,
// 「值不值得，由你決定」. R8: "zero" only for a scooter's own exhaust. R10: a day count only inside a
// verdict A result, with the reader's city status. R12: 出廠滿 10 年的機車, never the bare word for
// "old scooter"; the engine applies each place's own cut-off.
// Date-state copy shared with the home page and the timeline lives in ./money.ts.

import { copy } from './_copy.ts';

export default copy({
  /** Number formats the page builds (kept here so check-copy reads them). */
  fmt: {
    perKm: { 'zh-TW': '{n} 元', en: 'NT${n}' },
  },
  meta: {
    title: { 'zh-TW': '2026 電動機車補助怎麼算？各縣市車價和每月花費', en: 'Electric scooter subsidies 2026: price and monthly cost by city and county' },
    description: {
      'zh-TW': '2026 各縣市的電動機車補助和報廢補助，加上電費、換電費和油錢。選你的縣市，看扣完補助的車價、每月差多少、五年下來誰比較省。',
      en: '2026 electric scooter subsidies in every city and county, with scrapping, electricity, swap fees and gasoline. Pick yours: price after subsidies, the monthly difference, and which costs less over five years.',
    },
  },

  head: {
    eyebrow: { 'zh-TW': '電動機車補助與花費', en: 'Electric scooter subsidies and running costs' },
    // ruling 3: one English wording for the H1 and its og title
    title: { 'zh-TW': '換電動，|把帳攤開', en: 'Going electric: |all the numbers' },
    lead: {
      'zh-TW': '換電動省不省，要看你住哪裡、騎多遠、能不能在家充電、有沒有滿 10 年的機車可以報廢。選好了，算給你看。',
      en: 'Whether going electric saves you money depends on where you live, how far you ride, whether you can charge at home, and whether you have a scooter 10 or more years old to scrap. Pick yours and we will work it out.',
    },
  },

  /**
   * The opening (brief 7.7) and the calculator's answer: one money answer (src/lib/money-answer.ts,
   * SPEC-MONEY §4) printed by src/components/pages/electric/opening-view.ts. Home's two money
   * screens read the shared sentences of this block too (money-view.ts HOME_OPEN_KEYS).
   */
  open: {
    title: { 'zh-TW': '換一輛電動機車，要多少錢？', en: 'What does an electric scooter cost?' },
    // The money headline (SPEC-MONEY §6.2), assembled by moneyHeadline() in src/lib/money-answer.ts.
    // `|` marks phrase breaks.
    hFrame: { 'zh-TW': '{power}{plate}：|車價{day}，|{five}', en: '{power} {plate} {day}{five}' },
    hSameSame: { 'zh-TW': '{power}{plate}：|車價、騎{h}，|都和燃油機車差不多', en: '{power} {plate} costs about the same as a gasoline scooter, both to buy and over {h}' },
    hPower_swap: { 'zh-TW': '換電池的', en: 'On swapped batteries,' },
    hPower_home: { 'zh-TW': '在家充的', en: 'Charged at home,' },
    hPlate_green: { 'zh-TW': '綠牌車', en: 'a green-plate electric scooter' },
    hPlate_white: { 'zh-TW': '白牌車', en: 'a white-plate electric scooter' },
    hPlate_small: { 'zh-TW': '紅字牌', en: 'a small light-class electric scooter' },
    hDay_less: { 'zh-TW': '比燃油機車便宜', en: 'costs less to buy than a gasoline scooter' },
    hDay_same: { 'zh-TW': '和燃油機車差不多', en: 'costs about the same to buy as a gasoline scooter' },
    hDay_more: { 'zh-TW': '比燃油機車貴', en: 'costs more to buy than a gasoline scooter' },
    hFive_opp_less: { 'zh-TW': '騎{h}反而省', en: ', but less over {h}' },
    hFive_opp_more: { 'zh-TW': '騎{h}反而貴', en: ', but more over {h}' },
    hFive_also_less: { 'zh-TW': '騎{h}也省', en: ', and less over {h} too' },
    hFive_also_more: { 'zh-TW': '騎{h}也貴', en: ', and more over {h} too' },
    hFive_same: { 'zh-TW': '騎{h}差不多', en: ', but about the same over {h}' },
    hFive_afterSame_less: { 'zh-TW': '騎{h}較省', en: ', and less over {h}' },
    hFive_afterSame_more: { 'zh-TW': '騎{h}較貴', en: ', and more over {h}' },
    five: { 'zh-TW': '五年', en: 'five years' },
    chosenNow: { 'zh-TW': '現在算的是：{case}', en: 'Worked out for: {case}' },
    caseScrapYes: { 'zh-TW': '有滿 10 年的機車可報廢', en: 'a scooter 10+ years old to scrap' },
    caseScrapNo: { 'zh-TW': '沒有機車可報廢', en: 'nothing to scrap' },
    caseKm: { 'zh-TW': '每月 {km} 公里', en: '{km} km a month' },
    caseChargeYes: { 'zh-TW': '能在家充電', en: 'can charge at home' },
    caseChargeNo: { 'zh-TW': '不能在家充電', en: 'cannot charge at home' },
    county: { 'zh-TW': '你住哪個縣市？', en: 'Where do you live?' },
    countyStatic: { 'zh-TW': '如果下面的計算沒有反應，這裡只能看{county}；其他縣市，請看下面「各縣市補助」的表。', en: 'If the calculator below does not respond, this shows {county} only; for other cities and counties, see “Subsidies by city and county” below.' },
    scrapLegend: { 'zh-TW': '有沒有出廠滿 10 年的機車可以報廢？', en: 'Do you have a scooter 10 or more years old to scrap?' },
    scrapYes: { 'zh-TW': '有', en: 'Yes' },
    scrapNo: { 'zh-TW': '沒有', en: 'No' },
    chargeLegend: { 'zh-TW': '停車的地方能充電嗎？', en: 'Can you charge where you park?' },
    chargeYes: { 'zh-TW': '能', en: 'Yes' },
    chargeYesSub: { 'zh-TW': '有插座', en: 'there is an outlet' },
    chargeNo: { 'zh-TW': '不能', en: 'No' },
    chargeNoSub: { 'zh-TW': '用換電站', en: 'swap batteries' },
    kmLegend: { 'zh-TW': '一個月騎多遠？', en: 'How far do you ride a month?' },
    kmSub: { 'zh-TW': '公里', en: 'km' },
    // the date chip and the price working (opening-view workSide)
    // December 2026 re-check: only the scooter prices and dealer offers were re-checked; the subsidies,
    // fuel, electricity and swap fees keep the earlier check day, so each date says what it covers
    chipChecked: { 'zh-TW': '車價 {prices}查；補助、油價、電費和換電費 {date}查', en: 'scooter prices checked {prices}; subsidies, fuel, electricity and swap fees {date}' },
    workSummary: { 'zh-TW': '怎麼算出來的', en: 'How this was worked out' },
    workList: { 'zh-TW': '原價', en: 'List price' },
    workNone: { 'zh-TW': '沒有可以扣的補助或優惠', en: 'No subsidy or offer to take off' },
    // the working's side titles: 「電動機車：Gogoro EZZY」 (SPEC-MONEY §14)
    workEvKind: { 'zh-TW': '電動機車', en: 'Electric scooter' },
    upTo: { 'zh-TW': '（最多）', en: ' (up to)' },
    more: { 'zh-TW': '照我家的情況細算', en: 'Work it out in detail' },
    moreSub: { 'zh-TW': '家裡有小孩、低收入、指定車款、五年總帳', en: 'children, low income, a model you have in mind, five years of costs' },
    examplesLink: { 'zh-TW': '先看別人算出來的例子', en: 'See worked examples' },
    notNowLink: { 'zh-TW': '我現在不打算換車', en: 'I’m not switching now' },

    // ---- the case line, the summary under the lead and the dated list (SPEC-MONEY §9.1, §9.2, §10)
    caseNew: { 'zh-TW': '這裡比的是買一輛新車：新的電動機車和新的燃油機車。', en: 'These sums compare buying new: a new electric scooter against a new gasoline one.' },
    summary: { 'zh-TW': '{county}‧{scrapShort}‧每月騎 {km} 公里——{headline}', en: '{county} · {scrapShort} · {km} km a month: {headline}' },
    // the summary line carries the example's framing while it is still the example (one line, not two)
    summaryLead: { 'zh-TW': '先用一個例子算：', en: 'One example to start: ' },
    summaryLeadHome: { 'zh-TW': '你在首頁選的：', en: 'What you chose on the home page: ' },
    summaryTail: { 'zh-TW': '。下面都可以改成你的情況。', en: '. You can change any of it below.' },
    questionsTitle: { 'zh-TW': '先回答幾個問題', en: 'A few quick questions' },

    // ---- the three answers: the same words above the calculator and in its result (opening-view moneyCardsHtml)
    // card 1: the price after subsidies (§9.3)
    ansDayQ: { 'zh-TW': '扣完補助，車價差多少', en: 'Price after subsidies' },
    ansDayLess: { 'zh-TW': '電動機車便宜 {n}', en: 'The electric scooter costs {n} less' },
    ansDayMore: { 'zh-TW': '電動機車貴 {n}', en: 'The electric scooter costs {n} more' },
    ansDaySameLess: { 'zh-TW': '差不多：電動機車便宜 {n}', en: 'About the same: the electric scooter costs {n} less' },
    ansDaySameMore: { 'zh-TW': '差不多：電動機車貴 {n}', en: 'About the same: the electric scooter costs {n} more' },
    ansDayTie: { 'zh-TW': '兩種價錢一樣', en: 'Both cost the same' },
    ansDayPaid: { 'zh-TW': '電動的 {ev}，扣完補助是 {evNet}；燃油的 {gas}，扣完優惠和減稅是 {gasNet}。', en: 'The {ev} (electric) comes to {evNet} after subsidies; the {gas} (gasoline) comes to {gasNet} after offers and tax cuts.' },
    ansDayShop: { 'zh-TW': '到車行要先付：電動機車 {evShop}，燃油機車 {gasShop}。', en: 'At the dealer you pay {evShop} up front for the electric scooter and {gasShop} for the gasoline scooter.' },
    ansDayLater: { 'zh-TW': '核准以後，電動機車再領到 {evLater}，燃油機車再領到 {gasLater}。', en: 'After approval you get {evLater} back on the electric scooter and {gasLater} on the gasoline scooter.' },
    ansDayLaterEv: { 'zh-TW': '核准以後，電動機車再領到 {evLater}。', en: 'After approval you get {evLater} back on the electric scooter.' },
    ansDayLaterGas: { 'zh-TW': '核准以後，燃油機車再領到 {gasLater}。', en: 'After approval you get {gasLater} back on the gasoline scooter.' },
    ansDayIncl: { 'zh-TW': '掛牌和保險的錢另外算。', en: 'Plates and insurance are extra.' },
    ansDayFeeLess: { 'zh-TW': '這天還要付開通電池的設定費 {fee}，已經算進去。只看車價，電動機車少 {car}。', en: 'That day you also pay a {fee} battery activation fee; it is counted. On the price alone, the electric scooter costs {car} less.' },
    ansDayFeeMore: { 'zh-TW': '這天還要付開通電池的設定費 {fee}，已經算進去。只看車價，電動機車多 {car}。', en: 'That day you also pay a {fee} battery activation fee; it is counted. On the price alone, the electric scooter costs {car} more.' },
    // the model is not confirmed on the MOEA approved list (§11)
    moeaNotInFile: { 'zh-TW': '{model} 在經濟部 {listDate}的認可車款檔案裡找不到，所以經濟部和縣市補助都沒有扣；買之前請車行拿出核定文件。', en: 'The {model} is not in the Ministry of Economic Affairs (MOEA) file of approved models dated {listDate}, so MOEA and local subsidies are not taken off its price; ask the dealer to show the approval before you buy.' },
    moeaNotChecked: { 'zh-TW': '{model} 有沒有在經濟部的認可車款名單上，我們沒有查證到，所以經濟部和縣市補助都沒有扣；車種也請向車行確認。', en: 'We could not check whether the {model} is on the MOEA list of approved models, so MOEA and local subsidies are not taken off its price; also confirm its vehicle class with the dealer.' },
    // card 2: each month after that (§9.4)
    ansMonthQ: { 'zh-TW': '之後每個月差多少', en: 'Each month after that' },
    ansMonthMore: { 'zh-TW': '電動機車每個月多花約 {n}', en: 'The electric scooter costs about {n} more a month' },
    ansMonthLess: { 'zh-TW': '電動機車每個月少花約 {n}', en: 'The electric scooter costs about {n} less a month' },
    ansMonthSame: { 'zh-TW': '每個月差不多', en: 'About the same each month' },
    ansMonthAvg: { 'zh-TW': '這是{h}平均：油錢或電費、換電費、保養、強制險和每年的燃料使用費都算進去了；油價用每公升 {fuel}算。買車的錢不在這裡。', en: 'This is the average over {h}: gasoline or electricity, swap fees, maintenance, compulsory insurance and the yearly road-use fee are all included, with gasoline at {fuel} a liter. Buying the scooter is not in this figure.' },
    ansMonthFuelHeld: { 'zh-TW': '這個油價是政府和中油暫時壓低的。', en: 'That pump price is held down for now by the government and CPC, the state oil company.' },
    ansMonthFuelAfter: { 'zh-TW': '這是 {week}那一週的油價；之後有沒有變，請看現在的油價。', en: 'That is the price in the week of {week}; check today’s pump price.' },
    ansMore: { 'zh-TW': '多', en: 'more' },
    ansLess: { 'zh-TW': '少', en: 'less' },
    ansMonthPhase: { 'zh-TW': '頭 {n} 個月有新車的換電優惠，電動機車每月{dir1}花 {now}；之後每月{dir2}花 {later}。', en: 'For the first {n} months a new-scooter swap discount applies: {now} {dir1} a month. After that, {later} {dir2} a month.' },
    /** after ansMonthPhase when the plan has an activation fee: the two phase figures leave it out (model.ts monthlyPhases), the five-year average spreads it in (r3b finding 3) */
    ansMonthPhaseFee: { 'zh-TW': '這兩個數字不含開通費，五年平均裡有攤進去。', en: 'These two figures leave out the activation fee, which the five-year average spreads in.' },
    ansMonthPlan: { 'zh-TW': '換電方案：{plan}，是這輛車能選的方案裡，照你騎的里程，{h}最省的。', en: 'Swap plan: {plan}, the cheapest over {h} at your distance among the plans this scooter can use.' },
    ansMonthFee: { 'zh-TW': '開通電池的設定費也平均攤在這裡。買的那一天付的那一筆也在裡面，不要加兩次。', en: 'The battery activation fee is spread over this average too. The one you pay when you buy is part of it, so do not add it twice.' },
    /** r3b finding 89: what the sums leave out, said plainly (no figure: the site has no source for one) */
    ansMonthResale: { 'zh-TW': '兩輛車{h}後還值多少錢，兩邊都沒算；在家充電的車款{h}內要不要換電池、換要多少錢，也沒算。', en: 'What either scooter is worth after {h} is not counted, on either side, and neither is a new battery for a home-charged model within {h}.' },
    // card 3: five years in total (§9.5); the lead before the first colon follows the five-year verdict
    ansPayQ: { 'zh-TW': '{h}加起來，哪一種比較省', en: 'Over {h}, which costs less' },
    ansFiveMore: { 'zh-TW': '{h}加起來，電動機車多花約 {n}', en: 'Over {h}, the electric scooter costs about {n} more' },
    ansFiveLess: { 'zh-TW': '{h}加起來，電動機車少花約 {n}', en: 'Over {h}, the electric scooter costs about {n} less' },
    ansFiveSame: { 'zh-TW': '{h}加起來，兩種相差不到 {same}', en: 'Over {h}, the two come within {same} of each other' },
    ansPayLeadEv: { 'zh-TW': '電動機車比較省：', en: 'The electric scooter costs less: ' },
    ansPayLeadGas: { 'zh-TW': '燃油機車比較省：', en: 'The gasoline scooter costs less: ' },
    ansPaySame: { 'zh-TW': '兩種差不多：', en: 'About the same: ' },
    // when the five-year totals are within the band, the kind's own body would say less / more: these
    // say it as "only slightly", with the scooter named
    ansPaySameAhead: { 'zh-TW': '兩種差不多：{h}加起來，電動機車只少一點。', en: 'About the same: over {h} the electric scooter costs only slightly less in total.' },
    ansPaySameCatch: { 'zh-TW': '兩種差不多：從第 {m} 個月起{years}，電動機車加起來稍微貴一點。', en: 'About the same: from month {m}{years} on, the electric scooter costs slightly more in total.' },
    ansYears: { 'zh-TW': '{y} 年', en: '{y} years' },
    ansYearsMonths: { 'zh-TW': '{y} 年 {m} 個月', en: '{y} years {m} months' },
    ansAbout: { 'zh-TW': '（約 {t}）', en: ' (about {t})' },
    ansPayParity: { 'zh-TW': '電動機車比較省：車價便宜，每個月也沒有比較貴。', en: 'The electric scooter costs less: less to buy, and no more each month.' },
    ansPayMonth: { 'zh-TW': '電動機車比較省：第 {m} 個月{years}打平。', en: 'The electric scooter costs less: it breaks even in month {m}{years}.' },
    ansPayMonthWhy: { 'zh-TW': '車價多付的錢，靠每個月省下的錢慢慢補上，到這個月兩邊一樣多。', en: 'What you paid extra is covered, a little each month, by what you save; by this month the totals are equal.' },
    ansPayCatch: { 'zh-TW': '燃油機車比較省：從第 {m} 個月起{years}，電動機車加起來比較貴。', en: 'The gasoline scooter costs less: from month {m}{years} on, the electric scooter costs more in total.' },
    ansPayCatchWhy: { 'zh-TW': '電動機車車價便宜，但每個月花得比較多，燃油機車的總花費就慢慢追上來。', en: 'The electric scooter costs less to buy but more each month, so the gasoline scooter’s total slowly catches up.' },
    ansPayAhead: { 'zh-TW': '電動機車比較省：{h}加起來還是比較少。', en: 'The electric scooter costs less: over {h} it still costs less in total.' },
    ansPayAheadWhy: { 'zh-TW': '電動機車每個月花得比較多，但車價省下的錢更多。', en: 'The electric scooter costs more each month, but the saving on the price is bigger.' },
    ansPayNever: { 'zh-TW': '燃油機車比較省：{h}內打不平。', en: 'The gasoline scooter costs less: it does not break even within {h}.' },
    ansPayNeverWhy: { 'zh-TW': '電動機車車價比較貴，每個月也沒有比較省。', en: 'The electric scooter costs more to buy and no less each month.' },
    ansPaySlowKm: { 'zh-TW': '每個月是比較省，可是省得太慢。要騎到每月約 {km} 公里，才會打平。', en: 'It costs less each month, but too slowly. At about {km} km a month it would break even.' },
    ansPaySlowNever: { 'zh-TW': '每個月是比較省，可是省得太慢。照現在的資料，騎再多也打不平。', en: 'It costs less each month, but too slowly. On current figures it would not break even at any distance.' },
    ansPayBriefly: { 'zh-TW': '第 {m} 個月兩邊一度打平，但{h}下來，電動機車還是多花 {gap}。', en: 'The totals are level for a moment in month {m}, but over {h} the electric scooter still costs {gap} more.' },
    ansPayWhat: { 'zh-TW': '「打平」是說：車價加上每個月的錢，兩邊加起來一樣多。', en: '“Break even” means the price plus all the monthly costs so far add up to the same on both sides.' },
    // under card 3: "Ways to pay less" (§9.6), text lines only, in this order
    leversTitle: { 'zh-TW': '怎樣可以更省', en: 'Ways to pay less' },
    socketLink: { 'zh-TW': '哪幾款車的電池拆得下來 ↓', en: 'Which models have a battery you can take inside ↓' },
    leverScrap: { 'zh-TW': '有滿 10 年的機車可以報廢的話：電動機車的車價會降到 {e1}，燃油機車降到 {g1}。', en: 'If you have a scooter 10 or more years old to scrap: the electric scooter’s price drops to {e1}, and the gasoline scooter’s to {g1}.' },
    leverDeadline: { 'zh-TW': '{date}前買車、領牌，才領得到今年的補助。', en: 'Buy and register by {date} to get this year’s subsidies.' },
    /** when an earlier deadline is on the date list (a county's own end, Gogoro's filing cut-off): {date} is only the last one (r3b finding 14) */
    leverDeadlineOthers: { 'zh-TW': '今年的補助最晚到 {date}；有些更早截止，日期寫在上面。', en: 'This year’s subsidies run to {date} at the latest; some end sooner, as dated above.' },
    leverDelivery: { 'zh-TW': '跑外送的話，{county}另外有給外送員的加碼（{cond}）；勾「我在跑外送」再算一次。', en: 'If you do delivery work, {county} adds money for delivery riders ({cond}); check “I do delivery work” and work it out again.' },
    deliveryOrders: { 'zh-TW': '至少 {orders} 筆外送接單', en: 'at least {orders} completed delivery orders' },
    deliveryProof: { 'zh-TW': '要附外送證明', en: 'with proof of delivery work' },
    // one template for every "other scooter" line, always against the gasoline scooter of the same case
    otherLine: { 'zh-TW': '{cond}：{model}（{plate}）{dayP}，{fiveP}。', en: '{cond}: the {model} ({plate}) {dayP}, {fiveP}.' },
    condHome: { 'zh-TW': '能在家充電（或電池拆得下來、帶進屋裡充）的話', en: 'If you can charge at home (or take the battery inside)' },
    condSwap: { 'zh-TW': '只能換電池的話', en: 'If you can only swap batteries' },
    condWhite: { 'zh-TW': '要和 125cc 一樣掛白牌的話', en: 'If you want a white plate, like a 125cc' },
    condFive: { 'zh-TW': '電動機車裡騎{h}最省的一輛', en: 'The electric scooter cheapest over {h}' },
    dayPLess: { 'zh-TW': '比燃油機車便宜 {car}', en: 'costs {car} less to buy than the gasoline scooter' },
    dayPMore: { 'zh-TW': '比燃油機車貴 {car}', en: 'costs {car} more to buy than the gasoline scooter' },
    dayPSame: { 'zh-TW': '和燃油機車價錢差不多', en: 'costs about the same to buy as the gasoline scooter' },
    fivePOppLess: { 'zh-TW': '但騎{h}少花約 {five}', en: 'but about {five} less over {h}' },
    fivePOppMore: { 'zh-TW': '但騎{h}多花約 {five}', en: 'but about {five} more over {h}' },
    fivePAlsoLess: { 'zh-TW': '騎{h}也少花約 {five}', en: 'and about {five} less over {h} too' },
    fivePAlsoMore: { 'zh-TW': '騎{h}也多花約 {five}', en: 'and about {five} more over {h} too' },
    fivePAfterLess: { 'zh-TW': '騎{h}少花約 {five}', en: 'and about {five} less over {h}' },
    fivePAfterMore: { 'zh-TW': '騎{h}多花約 {five}', en: 'and about {five} more over {h}' },
    fivePSame: { 'zh-TW': '騎{h}兩種差不多', en: 'and about the same over {h}' },
    otherBtnCharge: { 'zh-TW': '改成能充電，再算一次', en: 'Switch to “can charge” and work it out' },
    otherBtnSwap: { 'zh-TW': '改成只能換電池，再算一次', en: 'Switch to “swap only” and work it out' },
    fiveBtn: { 'zh-TW': '改用這一輛算', en: 'Use this one instead' },
    plateLight: { 'zh-TW': '綠牌', en: 'green plate' },
    plateHeavy: { 'zh-TW': '白牌', en: 'white plate' },
    plateSmall: { 'zh-TW': '小型輕型', en: 'small light class' },
    barEvShort: { 'zh-TW': '電動機車（{plate}）', en: 'Electric scooter ({plate})' },
    barGasShort: { 'zh-TW': '燃油機車', en: 'Gasoline scooter' },
    barsAltNew: { 'zh-TW': '長條圖：燃油機車扣完優惠和減稅 {gas}；電動機車扣完補助 {ev}，原價 {list}，顏色淡的部分是補助和優惠扣掉的。', en: 'Bar chart: gasoline scooter, {gas} after offers and tax cuts; electric scooter, {ev} after subsidies from a list price of {list}; the paler part is what subsidies and offers take off.' },
    /** M44: the alt text says the paler part only when one is drawn (nothing comes off the electric scooter's list price). */
    barsAltNoOff: { 'zh-TW': '長條圖：燃油機車扣完優惠和減稅 {gas}；電動機車 {ev}，原價就是這個價錢，沒有可以扣的。', en: 'Bar chart: gasoline scooter, {gas} after offers and tax cuts; electric scooter, {ev}, its list price, with nothing taken off.' },
    barOffNew: { 'zh-TW': '補助和優惠扣掉 {off}，原價 {list}', en: '{off} off in subsidies and offers; list price {list}' },
    workPaidNew: { 'zh-TW': '扣完補助的車價', en: 'Price after subsidies' },
    workNoteNew: {
      'zh-TW': '兩邊都是這個縣市、這個條件下，扣完補助和優惠以後車價最便宜的一輛。掛牌和保險的錢另外算。',
      en: 'On each side, the cheapest scooter in this city or county on these terms once subsidies and offers are taken off. Plates and insurance are extra.',
    },
    ansWho: { 'zh-TW': '比的是電動的 {ev}（{plate}）和燃油的 {gas}。', en: 'Compared: the electric {ev} ({plate}) and the gasoline {gas}.' },
    ansWhoAuto: { 'zh-TW': '兩輛都是照你的答案，扣完補助以後車價最便宜的。', en: 'Each is the cheapest after subsidies, based on your answers.' },
    ansPlateLight: { 'zh-TW': '綠牌是普通輕型機車：比 125cc 小一級，比較便宜，跑得比較慢。', en: 'A green plate is the light class: one class below a 125cc, cheaper and slower.' },
    ansPlateHeavy: { 'zh-TW': '白牌是普通重型機車，和 125cc 一樣掛白牌。', en: 'A white plate is the heavy class, like a 125cc.' },
    ansSwapOnly: { 'zh-TW': '這一款只能換電池，每個月要付換電費。', en: 'This model works only with battery swapping, so there is a monthly swap fee.' },
    // what scrapping does (§13): next to the scrap question; the numbers carry the direction
    scrapPricesYes: { 'zh-TW': '沒有機車可報廢時，最便宜的電動機車 {e0}，燃油機車 {g0}。有滿 10 年的機車可報廢時，分別降到 {e1} 和 {g1}。', en: 'With nothing to scrap, the cheapest electric scooter is {e0} and the cheapest gasoline scooter {g0}. With a scooter 10 or more years old to scrap, they drop to {e1} and {g1}.' },
    /** the same, when the scooter the reader would scrap is under 10 years old (r3b finding 29) */
    scrapPricesYesYoung: { 'zh-TW': '沒有機車可報廢時，最便宜的電動機車 {e0}，燃油機車 {g0}。報廢你這輛機車時，分別降到 {e1} 和 {g1}。', en: 'With nothing to scrap, the cheapest electric scooter is {e0} and the cheapest gasoline scooter {g0}. Scrapping the scooter you have, they drop to {e1} and {g1}.' },
    scrapPricesNo: { 'zh-TW': '有滿 10 年的機車可報廢的話，最便宜的電動機車會降到 {e1}，燃油機車降到 {g1}。', en: 'With a scooter 10 or more years old to scrap, the cheapest electric scooter would drop to {e1}, and the gasoline scooter to {g1}.' },
    scrapLead: { 'zh-TW': '電動機車少付的錢，從 {a} 變成 {b}。', en: 'The electric scooter’s saving goes from {a} to {b}.' },
    scrapExtra: { 'zh-TW': '電動機車多付的錢，從 {a} 變成 {b}。', en: 'The electric scooter’s extra cost goes from {a} to {b}.' },
    scrapFlipLess: { 'zh-TW': '報廢以後，變成電動機車少付 {b}。', en: 'After scrapping, the electric scooter costs {b} less.' },
    scrapFlipMore: { 'zh-TW': '報廢以後，變成電動機車多付 {b}。', en: 'After scrapping, the electric scooter costs {b} more.' },

    // ---- home's monthly screen (SPEC-MONEY §8): the line under the bars, from the price screen's
    // case with home charging (MoneyAnswer.otherCharge). {spec} is beSpec, or beSpecPlate when no
    // top speed is held; {years} is ansAbout around the years (empty under 12 months); beClass is
    // added when the plate class is not verified; {pu} is money.ts promoUnder while the gasoline
    // scooter's offers are not checked (else empty), right after the price clause it qualifies.
    beMonth: { 'zh-TW': '能在家充電的車，最便宜的是 {model}{spec}：車價比燃油機車貴 {gap}{pu}，第 {m} 個月{years}打平。', en: 'The cheapest scooter you can charge at home is the {model}{spec}: it costs {gap} more to buy than the gasoline scooter{pu} and breaks even in month {m}{years}.' },
    beNever: { 'zh-TW': '能在家充電的車，最便宜的是 {model}{spec}：車價比燃油機車貴 {gap}{pu}，{h}內打不平。', en: 'The cheapest scooter you can charge at home is the {model}{spec}: it costs {gap} more to buy than the gasoline scooter{pu} and does not break even within {h}.' },
    // the totals are level for a moment (crossMonth) but more at the end of the span
    beBriefly: { 'zh-TW': '能在家充電的車，最便宜的是 {model}{spec}：車價比燃油機車貴 {gap}{pu}，第 {m} 個月{years}曾一度打平，但{h}下來還是比較貴。', en: 'The cheapest scooter you can charge at home is the {model}{spec}: it costs {gap} more to buy than the gasoline scooter{pu}; it briefly breaks even in month {m}{years} but costs more over {h}.' },
    beAhead: { 'zh-TW': '能在家充電的車，最便宜的是 {model}{spec}：車價比燃油機車便宜 {gap}{pu}，每個月也比較省。', en: 'The cheapest scooter you can charge at home is the {model}{spec}: it costs {gap} less to buy than the gasoline scooter{pu}, and less each month too.' },
    beCatch: { 'zh-TW': '能在家充電的車，最便宜的是 {model}{spec}：車價比燃油機車便宜 {gap}{pu}，但第 {m} 個月{years}起，加起來反而比較貴。', en: 'The cheapest scooter you can charge at home is the {model}{spec}: it costs {gap} less to buy than the gasoline scooter{pu}, but from month {m}{years} it has cost more in total.' },
    beSpec: { 'zh-TW': '（{plate}，最高時速 {kmh}\u00a0公里）', en: ' ({plate}, top speed {kmh}\u00a0km/h)' },
    beSpecPlate: { 'zh-TW': '（{plate}）', en: ' ({plate})' },
    beClass: { 'zh-TW': '車種請向車行確認。', en: 'Confirm the vehicle class with the dealer.' },
    // the monthly screen's sheet and /electric/ (§8.2), and the break-even note (§8.3)
    monthNote: { 'zh-TW': '每月騎 {km} 公里，只算油錢、電費或換電費；保養、保險和燃料使用費不在這裡，新車的換電優惠也不算。換電那幾行寫著是哪一款車、幾顆電池、哪一個方案。', en: 'At {km} km a month: gasoline, electricity or swap fees only. Maintenance, insurance, the road-use fee and new-scooter swap discounts are not included. Each swap row names its scooter, battery count and plan.' },
    beNote: { 'zh-TW': '打平是看{h}的總帳：電費、保養、強制險和燃料使用費都算進去。', en: 'Breaking even counts {h} of every running cost: electricity, maintenance, compulsory insurance and the road-use fee.' },
  },

  /** The answer, before any input. */
  answer: {
    boughtLink: { 'zh-TW': '我已經買了：申請清單', en: 'I have already bought: what to file' },
    askLink: { 'zh-TW': '要求公布 2027 年的補助', en: 'Ask for the 2027 subsidies' },
  },

  status: {
    title: { 'zh-TW': '你那裡還有沒有補助', en: 'Is there still money where you live?' },
    lead: { 'zh-TW': '每個縣市不一樣。選了縣市，下面的計算也會用同一個。', en: 'It differs by city and county. The calculator below uses the city or county you choose here.' },
    cityLabel: { 'zh-TW': '你住在哪個縣市？', en: 'Which city or county do you live in?' },
    cityHint: { 'zh-TW': '括號裡是我們查證的程度；縣市自己的補助用完了也會標出來。', en: 'In brackets: how far we could check it, and whether the local money has run out.' },
    cityStatus: {
      verified: { 'zh-TW': '已查證', en: 'verified' },
      'partly-verified': { 'zh-TW': '部分查證', en: 'partly verified' },
      // SPEC-MONEY §12.2: a county we could not verify is still costed with the central money
      'not-verified': { 'zh-TW': '只算中央補助', en: 'central subsidies only' },
      exhausted: { 'zh-TW': '地方補助已用完', en: 'local money used up' },
      ended: { 'zh-TW': '地方補助已截止', en: 'local subsidy closed' },
    },
    moneyWords: {
      available: { 'zh-TW': '有名額', en: 'spots left' },
      restricted: { 'zh-TW': '只剩汰舊或特定身分的名額', en: 'spots left for scrap-and-replace or certain groups only' },
      unpublished: { 'zh-TW': '補助還在受理，環保局沒有公布還剩多少名額', en: 'still open; the bureau does not publish how many spots are left' },
      notchecked: { 'zh-TW': '補助還在受理，還剩多少名額我們查不到', en: 'still open; we could not find out how many spots are left' },
      exhausted: { 'zh-TW': '地方補助已用完', en: 'local money used up' },
      ended: { 'zh-TW': '地方補助已截止', en: 'local subsidy closed' },
      unknown: { 'zh-TW': '只算中央補助', en: 'central subsidies only' },
    },
    statusNote: { 'zh-TW': '我們查到的：', en: 'What we could check: ' },
    // under the county question of the opening (§12.1): the status line, then a way to ask
    contactCall: { 'zh-TW': '還有沒有名額，打給{bureau}：{phone}', en: 'To ask if spots are left, call the {bureau}: {phone}' },
    contactExt: { 'zh-TW': '分機 {ext}', en: 'ext. {ext}' },
    contactPage: { 'zh-TW': '還有沒有名額，看{county}的官方頁面', en: 'To check for spots, see {county}’s official page' },
    // merge ruling M66: a line by its Contact.purpose: to check an application already made, and a
    // switchboard after the county's subsidy line (a switchboard printed first takes closedCall)
    contactStatus: { 'zh-TW': '已經申請的，查進度打給{bureau}：{phone}', en: 'Already applied? To check on it, call the {bureau}: {phone}' },
    contactBoard: { 'zh-TW': '也可以打給{bureau}：{phone}', en: 'You can also call the {bureau}: {phone}' },
    // the same, once the county's own subsidy has closed or its money is used up (no spots to ask about)
    closedCall: { 'zh-TW': '有問題可以打給{bureau}：{phone}', en: 'Questions? Call the {bureau}: {phone}' },
    closedPage: { 'zh-TW': '詳情看{county}的官方頁面', en: 'Details: see {county}’s official page' },
    // §12.2: a county we could not verify; the way to ask follows the 「；」 in the same sentence
    unknownLead: { 'zh-TW': '{city}：中央補助已經算進去。縣裡今年有沒有補助，我們查不到；', en: '{city}: central subsidies are already counted. We could not find out whether the county has its own subsidy this year;' },
    unknownCall: { 'zh-TW': '打給{bureau}問：{phone}', en: 'call the {bureau} to ask: {phone}' },
    unknownPage: { 'zh-TW': '請看{county}的官方頁面', en: 'see {county}’s official page' },
    details: { 'zh-TW': '看{county}補助的細節 ↓', en: 'Details for {county} ↓' },
    officialLinks: { 'zh-TW': '官方頁面', en: 'Official pages' },
    /**
     * SPEC-FACTS §1 rules 9 and 10: the county's phone lines in the #status note and the checklist,
     * each as a tel: link with the hours its page gives; what each line is for comes from its
     * `purpose` (econ jurisdictions); a county whose page lists no subsidy line says so, dated.
     */
    phoneSpots: { 'zh-TW': '問補助：{bureau}　{phone}', en: 'Subsidy questions: {bureau}, {phone}' },
    phoneStatus: { 'zh-TW': '已經申請的：{bureau}　{phone}', en: 'Already applied: {bureau}, {phone}' },
    phoneBoard: { 'zh-TW': '{bureau}　{phone}', en: '{bureau}, {phone}' },
    phoneHours: { 'zh-TW': '，服務時間：{hours}', en: '; hours: {hours}' },
    noLine: { 'zh-TW': '{county}的補助頁面沒有列補助專線；{instead}（{date}查）。', en: '{county}’s subsidy page lists no phone line for the subsidy; {instead} (checked {date}).' },
  },

  calc: {
    title: { 'zh-TW': '五個問題，|算給你看', en: 'Five questions, |and we do the math' },
    carried: { 'zh-TW': '上面答過的已經幫你填好，只要補上其他的。', en: 'What you answered above is already filled in; just add the rest.' },
    carriedQ: { 'zh-TW': '已從上面帶入', en: 'Carried over from above' },
    lead: {
      'zh-TW': '每改一個答案，結果就馬上重算。算的是 {date}買車，車價是 {prices}查的，補助、油價、電費和換電費是 {checked}查的。',
      en: 'Change any answer and the result is worked out again, for buying on {date}, with the scooter prices we checked on {prices} and the subsidies, fuel, electricity and swap fees we checked on {checked}.',
    },
    noscript: {
      'zh-TW': '這個計算要開 JavaScript 才會算。沒有也沒關係：下面有幾個預先算好的例子，每一個都有結論，第一個還列出完整的算法。',
      en: 'This calculator needs JavaScript. Without it, the worked examples below each give their answer, and the first shows the full working.',
    },
    q1: { 'zh-TW': '你住在哪個縣市？', en: 'Which city or county do you live in?' },
    bar: {
      label: { 'zh-TW': '目前的答案', en: 'Your answer so far' },
      empty: { 'zh-TW': '正在用上面的條件算…', en: 'Working it out with the answers above…' },
      fix: { 'zh-TW': '有一題要再看一下。', en: 'One answer needs another look.' },
      see: { 'zh-TW': '看完整結果', en: 'See the full result' },
    },
    q1Hint: { 'zh-TW': '選了以後，上面「你那裡還有沒有補助」也會跟著換成同一個地方。', en: 'The section above, “Is there still money where you live?”, follows your choice.' },
    q2: {
      legend: { 'zh-TW': '有沒有一輛燃油機車要報廢？', en: 'Do you have a gasoline scooter to scrap?' },
      hint: {
        'zh-TW': '報廢一輛機車、再買一輛新的，叫做「汰舊換新」。多數補助要報廢出廠滿 10 年的機車。各縣市規定不同，我們照你的出廠年月幫你對。',
        en: 'Scrapping one scooter and buying a new one is called scrap-and-replace. Most subsidies need a scooter built 10 or more years ago. Cities and counties set their own cut-offs; we check yours from its build date.',
      },
      yes: { 'zh-TW': '有', en: 'Yes' },
      no: { 'zh-TW': '沒有車可以報廢', en: 'Nothing to scrap' },
      year: { 'zh-TW': '出廠年', en: 'Year built' },
      month: { 'zh-TW': '出廠月', en: 'Month built' },
      builtHint: { 'zh-TW': '看行車執照上的「出廠年月」，不是領牌的日期。', en: 'It is the build date (出廠年月) on the registration certificate, not the date it was first plated.' },
      engine: { 'zh-TW': '引擎', en: 'Engine' },
      fourStroke: { 'zh-TW': '四行程', en: 'Four-stroke' },
      twoStroke: { 'zh-TW': '二行程', en: 'Two-stroke' },
      engineHint: { 'zh-TW': '不確定的話，問車行或修車行。', en: 'If you are not sure, ask a dealer or a mechanic.' },
    },
    q3: {
      legend: { 'zh-TW': '家裡的狀況', en: 'Your household' },
      hint: { 'zh-TW': '只列出{city}和中央的補助會看的項目。不勾就當作沒有。', en: 'Only what {city}’s and the central subsidies ask about. Anything left unticked counts as no.' },
      hintNoCity: { 'zh-TW': '選了縣市以後，這裡只會列出那裡的補助會看的項目。', en: 'Once you choose a city or county, only what its subsidies ask about is listed here.' },
      flags: {
        childUnder12: { 'zh-TW': '家裡有 12 歲以下的孩子', en: 'A child aged 12 or under in the household' },
        schoolChild: { 'zh-TW': '孩子在讀國小到高中職', en: 'A child at primary to senior high school' },
        deliveryRider: { 'zh-TW': '我在跑外送', en: 'I do delivery work' },
        indigenous: { 'zh-TW': '原住民身分', en: 'Indigenous status' },
        medicalWorker: { 'zh-TW': '我在醫療或護理機構工作', en: 'I work at a medical or nursing institution' },
        neighbourhoodWatch: { 'zh-TW': '我是守望相助隊隊員', en: 'I am in a neighborhood watch team' },
        disasterAffected: { 'zh-TW': '天然災害災損戶', en: 'A household hit by a natural disaster' },
        remoteDistrict: { 'zh-TW': '住在{district}', en: 'I live in {district}' },
        previousLocalSubsidy: { 'zh-TW': '以前在這裡領過機車補助（各縣市往回看的年數不同）', en: 'I have had a scooter subsidy here before (each city or county looks back a different number of years)' },
        foreignNational: { 'zh-TW': '我是外籍人士', en: 'I am a foreign national' },
      },
      income: { 'zh-TW': '有沒有低收或中低收入戶證明？', en: 'Do you hold a low-income or lower-middle-income household certificate?' },
      incomeNone: { 'zh-TW': '沒有', en: 'No' },
      incomeMiddle: { 'zh-TW': '中低收入戶', en: 'Middle-to-low income' },
      incomeLow: { 'zh-TW': '低收入戶', en: 'Low income' },
      age: { 'zh-TW': '你的年齡', en: 'Your age' },
      ageHint: { 'zh-TW': '{city}有依年齡加碼的補助；不填就不算。', en: '{city} has age-band top-ups; leave it blank and they are not counted.' },
      ageUnit: { 'zh-TW': '歲', en: 'years' },
    },
    q4: {
      label: { 'zh-TW': '一個月大概騎多少公里？', en: 'About how far do you ride a month?' },
      hint: { 'zh-TW': '不確定就看里程表：這個月的數字減掉上個月的。', en: 'Not sure? Subtract last month’s odometer reading from this month’s.' },
      unit: { 'zh-TW': '公里／月', en: 'km / month' },
      error: { 'zh-TW': '請填一個月大概騎幾公里，例如 400。', en: 'Please enter about how far you ride a month, for example 400.' },
      overMax: { 'zh-TW': '滑桿最多到 {max} 公里；你填的數字照樣會算。', en: 'The slider stops at {max} km; the number you typed is still used.' },
      underMin: { 'zh-TW': '滑桿從 {min} 公里起；你填的數字照樣會算。', en: 'The slider starts at {min} km; the number you typed is still used.' },
    },
    q5: {
      legend: { 'zh-TW': '停車的地方能不能充電？', en: 'Can you charge where you park?' },
      yes: { 'zh-TW': '能：有插座、有自己的車位', en: 'Yes: an outlet and a space of my own' },
      no: { 'zh-TW': '不能，或不確定', en: 'No, or not sure' },
      noHint: { 'zh-TW': '住公寓、沒有自己車位的人，多半選這個。', en: 'If you live in an apartment with no parking space of your own, this is probably you.' },
      noSocket: { 'zh-TW': '停車的地方不能充電，還有兩條路：用換電，或買電池拆得下來、提回家充的車。這種車我們只查到兩款，都查不到能取代 125cc 的根據。請看', en: 'With nowhere to charge where you park, there are two ways: battery swapping, or a model whose battery lifts out and charges indoors (we found only two, and nothing showing that either can replace a 125cc). More under' },
      noSocketLink: { 'zh-TW': '「停車的地方沒有插座」', en: '“No outlet where you park”' },
      power: { 'zh-TW': '電池怎麼來？', en: 'How would you power it?' },
      sub: { 'zh-TW': '換電，月租', en: 'Battery swaps, monthly swap plan' },
      subHint: { 'zh-TW': '每個月付一筆固定的錢，多半要綁約。', en: 'A fixed monthly fee, usually on a contract.' },
      payg: { 'zh-TW': '換電，用多少付多少', en: 'Pay-per-use swapping' },
      paygHint: { 'zh-TW': '沒有月租，用多少電付多少錢。開通時要先付開通電池的設定費，金額看方案。', en: 'No monthly fee; you pay for what you use, plus a one-off battery activation fee (the amount depends on the plan).' },
      home: { 'zh-TW': '在家充電', en: 'Charge at home' },
      homeHint: { 'zh-TW': '電池拆下來，提回家插插座充電，不付換電月租。', en: 'Take the battery out and charge it from an outlet at home; no swap plan.' },
      plate: { 'zh-TW': '要哪一種車？', en: 'What kind of scooter?' },
      heavy: { 'zh-TW': '白牌（普通重型）', en: 'White plate (heavy class)' },
      heavyHint: { 'zh-TW': '和 125cc 一樣掛白牌。掛一樣的牌，不等於一樣快：多數白牌電動機車，我們查不到可靠的性能數字。', en: 'A white plate, like a 125cc. The same plate is not the same performance: for most white-plate electric models no verified figures exist.' },
      light: { 'zh-TW': '綠牌也可以（普通輕型）', en: 'Green plate is fine (light class)' },
      lightHint: { 'zh-TW': '比較便宜，跑得比較慢，比 125cc 小一級。', en: 'Cheaper and slower; one class below a 125cc.' },
    },
    advanced: {
      summary: { 'zh-TW': '換車款或方案', en: 'Choose the models yourself' },
      ev: { 'zh-TW': '電動機車和換電方案', en: 'Electric scooter and swap plan' },
      evAuto: { 'zh-TW': '照計算建議', en: 'The calculator’s pick' },
      gas: { 'zh-TW': '拿來比的燃油機車', en: 'The gasoline scooter to compare with' },
      gasAuto: { 'zh-TW': '照計算建議', en: 'The calculator’s pick' },
      chosen: { 'zh-TW': '目前選的：{text}', en: 'Chosen: {text}' },
      note: {
        'zh-TW': '「照計算建議」的電動機車，是符合你的答案、扣完補助以後車價最便宜的一輛。上面和首頁也是這樣挑。燃油機車是照你的條件，扣完優惠和減稅以後最便宜的 125cc。計算只看錢，不看品牌。每一款都寫出車種、最高時速和怎麼充電。寫出廠牌只是照實寫，不是推薦。',
        en: 'The calculator’s pick is the electric scooter that is cheapest after subsidies and fits your answers (the same rule as above and on the home page), and the cheapest 125cc after offers and tax cuts on your details. It looks only at money, never at brand. Every model is described by class, top speed and how it is powered; naming the maker is a plain fact, not a recommendation.',
      },
    },
  },

  /** The result (live, and each worked example). */
  result: {
    title: { 'zh-TW': '結果', en: 'Your result' },
    placeholder: { 'zh-TW': '上面有一題要再看一下；改好了，結果就會出現在這裡。', en: 'One answer above needs another look; once it is fixed, your result appears here.' },
    working: { 'zh-TW': '計算中…', en: 'Working it out…' },
    invalid: { 'zh-TW': '這組答案有地方要改一下，才能算：{issues}', en: 'Some answers need changing before we can work this out: {issues}' },
    /**
     * What a screen reader hears after the reader changes an answer (SPEC-MONEY §9.7; never on first
     * load): {day} and {five} are the parts below, chosen by the two verdicts of the money answer.
     */
    spoken: {
      line: { 'zh-TW': '結果已更新：扣完補助，{day}；{h}加起來，{five}。', en: 'Result updated: {day}; over {h}, {five}.' },
      dayLess: { 'zh-TW': '車價便宜 {d}', en: '{d} less after subsidies' },
      dayMore: { 'zh-TW': '車價貴 {d}', en: '{d} more after subsidies' },
      daySame: { 'zh-TW': '車價差不多', en: 'about the same after subsidies' },
      fiveLess: { 'zh-TW': '電動機車少花約 {f}', en: 'the electric scooter costs about {f} less' },
      fiveMore: { 'zh-TW': '電動機車多花約 {f}', en: 'the electric scooter costs about {f} more' },
      fiveSame: { 'zh-TW': '兩種差不多', en: 'the two cost about the same' },
    },
    /** The same answer, short enough for the bar that stays at the bottom of the screen (§9.7). */
    barShort: {
      dayLess: { 'zh-TW': '車價便宜 {d}', en: '{d} less to buy' },
      dayMore: { 'zh-TW': '車價貴 {d}', en: '{d} more to buy' },
      daySame: { 'zh-TW': '車價差不多', en: 'About the same to buy' },
      fiveLess: { 'zh-TW': '{h}少花約 {f}', en: 'about {f} less over {h}' },
      fiveMore: { 'zh-TW': '{h}多花約 {f}', en: 'about {f} more over {h}' },
      fiveSame: { 'zh-TW': '{h}差不多', en: 'about the same over {h}' },
      join: { 'zh-TW': '‧', en: ' · ' },
    },
    newTab: { 'zh-TW': '（另開新分頁）', en: ' (opens in a new tab)' },
    fellBack: { 'zh-TW': '照你的答案，找不到在家充電的車款，所以改用換電月租來算。', en: 'No home-charged model fits your answers, so this uses a monthly swap plan instead.' },
    plateAny: { 'zh-TW': '白牌或綠牌', en: 'white- or green-plate' },
    powerInline: {
      subscription: { 'zh-TW': '換電月租', en: 'on a monthly swap plan' },
      payg: { 'zh-TW': '換電、用多少付多少', en: 'on pay-per-use swapping' },
      home: { 'zh-TW': '在家充電', en: 'charged at home' },
    },
    jump: {
      label: { 'zh-TW': '直接看', en: 'Jump to' },
      buy: { 'zh-TW': '買的時候', en: 'The purchase' },
      month: { 'zh-TW': '每個月', en: 'Each month' },
      warn: { 'zh-TW': '提醒', en: 'Warnings' },
    },
    asOf: { 'zh-TW': '算的是 {date}買車。車價是 {prices}查的，補助、油價、電費和換電費是 {checked}查的；名額的查證日期，寫在每個縣市旁邊。', en: 'For a purchase on {date}; scooter prices as checked on {prices}; subsidies, fuel, electricity and swap fees on {checked}. Each city or county’s spots show their own check date.' },
    summary: {
      'zh-TW': '{city}，{scrap}，每月 {km} 公里，{plan}。電動：{ev}；燃油：{gas}。',
      en: '{city}, {scrap}, {km} km a month, {plan}. Electric: {ev}. Gasoline: {gas}.',
    },
    scrapYes: { 'zh-TW': '報廢一輛 {year} 年 {month} 月出廠的{engine}機車', en: 'scrapping a {engine} scooter built in {monthName} {year}' },
    scrapNo: { 'zh-TW': '沒有車可以報廢', en: 'nothing to scrap' },
    verdict: {
      bBuys: {
        'zh-TW': '多花的錢換到的是：你騎過的每個路口，少一根排氣管。值不值得，由你決定。',
        en: 'What the extra money buys: one fewer tailpipe at every intersection you ride through. Whether that is worth it is up to you.',
      },
      cClose: {
        'zh-TW': '我們不會叫你硬換。下面有更省的做法，也有今年不換可以先做的事。',
        en: 'We will not push you to switch. Below are ways to pay less, and things to do if you wait.',
      },
    },
    panel: {
      note: { 'zh-TW': '每月 {km} 公里、{plan}。比較的燃油機車：{gas}。', en: '{km} km a month on {plan}. Compared with: {gas}.' },
    },
    dayCount: {
      'zh-TW': '{city}還有名額（{date}查）。最晚 {deadline}前買車、領牌，還有 {n} 天。',
      en: '{city} still has spots (checked {date}). Buy and register by {deadline} at the latest: {n} days left.',
    },
    dayCountLast: {
      'zh-TW': '{city}還有名額（{date}查）。今天是買車、領牌的最後一天。',
      en: '{city} still has spots (checked {date}). Today is the last day to buy and register.',
    },
    deadlineOnly: { 'zh-TW': '最晚 {deadline}前買車、領牌。', en: 'Buy and register by {deadline} at the latest.' },
    side: { electric: { 'zh-TW': '電動', en: 'Electric' }, gasoline: { 'zh-TW': '燃油', en: 'Gasoline' } },
    monthsFor: { 'zh-TW': '{n} 個月', en: '{n} months' },
    dayCountNone: {
      'zh-TW': '最晚 {deadline}前買車、領牌。{city}的名額狀態：{status}（{date}查）。',
      en: 'Buy and register by {deadline} at the latest. {city}: {status} (checked {date}).',
    },
    upToRange: {
      'zh-TW': '其中有「最高」金額：扣完補助的車價可能在 {low} 到 {high} 之間。',
      en: 'Some amounts are maximums (“up to”): you could pay anywhere from {low} to {high}.',
    },
    likeForLike: { 'zh-TW': '比的是不是同一級車：', en: 'Is this like for like? ' },
    sections: {
      picked: { 'zh-TW': '這兩輛車是怎麼挑的', en: 'How these two scooters were chosen' },
      evenMore: { 'zh-TW': '打平怎麼算，再多看一點', en: 'More on when it breaks even' },
      purchase: { 'zh-TW': '扣完補助的車價，一行一行算', en: 'The price after subsidies, line by line' },
      waterfall: { 'zh-TW': '補助一層層扣下來之後，|還差多少', en: 'After each subsidy comes off, |what is left' },
      waterfallSub: { 'zh-TW': '單位：元。最後一行是和燃油機車差多少。', en: 'NT$. The last row is the gap to the gasoline scooter.' },
      excluded: { 'zh-TW': '算過，但沒有算進去的', en: 'Considered, but not counted' },
      excludedLead: { 'zh-TW': '每一項都寫了原因。有些你可能領得到，只是規定寫得不清楚，所以沒算。這種的，「我們要先提醒你的」會寫出可能多領多少。', en: 'Each with its reason. Where a rule is unclear and you might still qualify, the notes under “What we want you to know first” say how much more you could get.' },
      monthly: { 'zh-TW': '每個月，一行一行算', en: 'Each month, line by line' },
      monthlyLead: { 'zh-TW': '照你每月騎 {km} 公里算的中間值。金額下面的小字，是可能的範圍。', en: 'Middle estimates at your {km} km a month; the small figures under an amount are the likely range.' },
      breakeven: { 'zh-TW': '兩條線在哪裡交叉，|就是哪時候打平', en: 'Where the lines cross, |the totals are equal' },
      breakevenSub: { 'zh-TW': '加起來的總花費：買車的錢加上每個月的錢，單位是元', en: 'Total so far: the purchase plus every month, NT$' },
      breakevenAnswer: { 'zh-TW': '計算的答案：{answer}。', en: 'The calculator’s answer: {answer}.' },
      breakevenRange: { 'zh-TW': '最好的情況：{best}；最差的情況：{worst}。', en: 'Best case: {best}. Worst case: {worst}.' },
      breakevenCrossings: { 'zh-TW': '兩條線交錯的月份：{months}。', en: 'Months in which the lines change order: {months}.' },
      // tied to the scooter and plan it was worked out for: another scooter (the five-year pick, the
      // home-charged one) can give another answer on the same page
      parityKm: { 'zh-TW': '用 {who}的話，每個月騎 {from} 到 {to} 公里，五年總花費電動比較少。', en: 'With {who}, the electric scooter costs less in total over five years at {from} to {to} km a month.' },
      parityKmOpen: { 'zh-TW': '用 {who}的話，每個月騎 {from} 公里以上，五年總花費電動比較少。', en: 'With {who}, the electric scooter costs less in total over five years from {from} km a month.' },
      parityKmNone: { 'zh-TW': '照這組條件、用 {who}，不管每個月騎多少公里，五年總花費都是燃油機車比較少。', en: 'With {who}, the gasoline scooter costs less in total over five years at any monthly distance.' },
      parityWho: { 'zh-TW': '{model}、{plan}', en: 'the {model} on {plan}' },
      parityWhoHome: { 'zh-TW': '{model}（在家充電）', en: 'the {model} charged at home' },
      smoothing: { 'zh-TW': '如果油價沒有被壓低', en: 'If gasoline were not held down' },
      smoothingLine: {
        'zh-TW': '如果沒有這個暫時壓低油價的做法，燃油機車每個月約多 {delta}。結果會變成：{answer}。',
        en: 'Without the temporary measure the gasoline scooter would cost roughly {delta} more a month, and the result would be: {answer}.',
      },
      warnings: { 'zh-TW': '其他要注意的', en: 'Other things to note' },
      nearMiss: { 'zh-TW': '你的車還差幾個月才滿年限', en: 'Your scooter is a few months short of the age rule' },
      next: { 'zh-TW': '接下來', en: 'What next' },
    },
    nearMiss: {
      'zh-TW': '你的車出廠還不到 {years} 年，今年不算汰舊。它要到 {date}才滿 {years} 年，還要 {n} 個月。可是 2026 年的補助，都要在 {deadline}前買車。到那時候有什麼補助，還沒有一項確定。',
      en: 'Your scooter is under {years} years old, so it does not count for scrap-and-replace this year. It reaches {years} years on {date}, {n} months from now, but every 2026 subsidy needs purchase by {deadline}, and nothing is confirmed for after that.',
    },
    nearMissCutoff: {
      'zh-TW': '{name}只收 {date}以前出廠的車，你的車不符合。',
      en: '{name} takes only scooters built on or before {date}; yours does not qualify.',
    },
    ledger: {
      item: { 'zh-TW': '項目', en: 'Item' },
      amount: { 'zh-TW': '金額', en: 'Amount' },
      list: { 'zh-TW': '原價', en: 'List price' },
      net: { 'zh-TW': '扣完補助的車價', en: 'Price after subsidies' },
      netRange: { 'zh-TW': '「最高」金額如果一毛都沒領到：{high}', en: 'If none of the “up to” amounts is paid: {high}' },
      condition: { 'zh-TW': '條件', en: 'Conditions' },
      deadline: { 'zh-TW': '期限', en: 'Deadline' },
      deadlineLast: { 'zh-TW': '今天（{date}）是最後一天', en: 'Today ({date}) is the last day' },
      application: { 'zh-TW': '申請期限 {date}', en: 'Apply by {date}' },
      quota: { 'zh-TW': '名額', en: 'Spots' },
      payer: { 'zh-TW': '誰付', en: 'Paid by' },
      paidAt: { 'zh-TW': '到車行時直接扣掉', en: 'taken off at the dealer' },
      paidLater: { 'zh-TW': '買車後申請，核准以後再領到', en: 'claimed after purchase; you get it back after approval' },
      source: { 'zh-TW': '出處', en: 'Source' },
      upTo: { 'zh-TW': '公告寫「最高」，可能領得比較少', en: 'Published as “up to”: you may get less' },
      capped: { 'zh-TW': '受上限限制', en: 'Reduced by a cap' },
      gap: { 'zh-TW': '和燃油機車的差距', en: 'Gap to the gasoline scooter' },
      gasNet: { 'zh-TW': '燃油機車扣完優惠和減稅', en: 'Gasoline scooter after offers and tax cuts' },
      evNet: { 'zh-TW': '電動機車扣完補助', en: 'Electric scooter after subsidies' },
      noLines: { 'zh-TW': '這一邊沒有可以算進去的補助或優惠。', en: 'Nothing to take off on this side.' },
      reason: { 'zh-TW': '原因', en: 'Why' },
      wouldPay: { 'zh-TW': '公告金額 {amount}', en: 'Published amount {amount}' },
      more: { 'zh-TW': '條件、期限、名額與出處', en: 'Conditions, deadline, quota and sources' },
      setupFee: { 'zh-TW': '開通電池的設定費（用多少付多少方案）', en: 'Battery activation fee (pay-per-use plan)' },
      gapAtStart: { 'zh-TW': '連同開通電池的設定費，一開始一共差', en: 'Gap at the start, battery activation fee included' },
    },
    monthlyTable: {
      item: { 'zh-TW': '每個月', en: 'Each month' },
      none: { 'zh-TW': '不用付', en: 'nothing to pay' },
      total: { 'zh-TW': '合計（上面幾列加起來）', en: 'Total of the rows above' },
      average: { 'zh-TW': '{h}平均，每個月', en: 'Monthly average over {h}' },
      averageNote: { 'zh-TW': '「平均」那一列，把優惠到期和開通電池的設定費都算進去。上面「每個月差多少」和打平的圖，用的就是它。', en: 'The average row counts the discount ending and the battery activation fee. “Each month” above and the break-even chart use it.' },
      creditNote: { 'zh-TW': '新車資費優惠只有前 {n} 個月；優惠結束後，電動每個月是 {after}。', en: 'The new-scooter plan discount lasts only the first {n} months; after that, electric costs {after} a month.' },
      setupNote: { 'zh-TW': '開通電池的設定費 {fee} 在開通時付；表格把它攤在 {n} 個月裡。', en: 'The {fee} battery activation fee is paid when the battery is switched on; the table spreads it over {n} months.' },
      range: { 'zh-TW': '可能 {low}–{high}', en: 'likely {low}–{high}' },
      rowLabel: {
        energy: { 'zh-TW': '油錢、電費或換電費', en: 'Gasoline, electricity or swap fees' },
        maintenance: { 'zh-TW': '定期保養', en: 'Scheduled maintenance' },
      },
      aboutRow: { 'zh-TW': '「{label}」的說明', en: 'About “{label}”' },
      // SPEC-MONEY §9.8: the word beside the note button's glyph
      why: { 'zh-TW': '為什麼？', en: 'Why?' },
      perKm: { 'zh-TW': '每公里', en: 'Per km' },
      plan: { 'zh-TW': '換電方案：{plan}', en: 'Swap plan: {plan}' },
      setupFee: { 'zh-TW': '開通電池的設定費 {fee}', en: 'Battery activation fee {fee}' },
      noSetupFee: { 'zh-TW': '沒有開通電池的設定費', en: 'No battery activation fee' },
      terms: { 'zh-TW': '合約與提前解約：', en: 'Contract and early termination: ' },
      survey: {
        'zh-TW': '對照：交通部問過車主一年花多少。電動機車車主說 {ev}，白牌燃油機車車主說 {gas}。這是不同里程、不同方案的平均，不是同條件比出來的。',
        en: 'For reference: in the Ministry of Transportation and Communications (MOTC) survey, electric owners reported spending {ev} a year and owners of white-plate gasoline scooters {gas}. These are averages across distances and plans, not a like-for-like comparison.',
      },
    },
    severity: {
      critical: { 'zh-TW': '一定要知道', en: 'Must know' },
      warning: { 'zh-TW': '注意', en: 'Note' },
      info: { 'zh-TW': '說明', en: 'Background' },
    },
    confidence: {
      verified: { 'zh-TW': '已查證', en: 'Verified' },
      secondary: { 'zh-TW': '出處：只在轉述中看到', en: 'Source: second-hand only' },
    },
    plate: {
      heavy: { 'zh-TW': '白牌（普通重型）', en: 'white plate (heavy class)' },
      light: { 'zh-TW': '綠牌（普通輕型）', en: 'green plate (light class)' },
      small: { 'zh-TW': '小型輕型（白底紅字的車牌）', en: 'small light class (red characters on a white plate)' },
    },
    power: {
      gogoro: { 'zh-TW': '換電（Gogoro 換電站）', en: 'battery swap (Gogoro stations)' },
      ionex: { 'zh-TW': '換電（Ionex 換電站）', en: 'battery swap (Ionex stations)' },
      home: { 'zh-TW': '在家充電，不付換電月租', en: 'charged at home, no swap plan' },
    },
    // SPEC-MONEY §14: maker and short name once, then the class
    model: { 'zh-TW': '{maker} {shortName}：{plate}，{power}。{performance}', en: '{maker} {shortName}: {plate}, {power}. {performance}' },
    gasModel: { 'zh-TW': '{maker} {name}（{cc}cc）', en: '{maker} {name} ({cc}cc)' },
    whyModel: {
      'zh-TW': '這一輛是照你的答案挑的：{rule}。想換別輛，打開「換車款或方案」。',
      en: 'Chosen from your answers: {rule}. To compare another, open “Choose the models yourself.”',
    },
    whyModelRule: { 'zh-TW': '在{plate}、{power}的車款裡，扣完補助以後車價最便宜的一輛；{h}最省的那一輛如果不一樣，會寫在答案下面', en: 'the cheapest after subsidies among {plate} models {power}; if a different one is cheapest over {h}, it is shown under the answer' },
    whyGasRule: { 'zh-TW': '燃油機車是以你的條件，扣完優惠和減稅以後最便宜的 125cc：拿最便宜的來比，對電動最不利，也最老實。', en: 'The gasoline scooter is the cheapest 125cc after offers and tax cuts on your details: comparing with the cheapest is the hardest test for electric, and the honest one.' },
    nextA: {
      'zh-TW': '照下面的「補助清單」一步一步做。名額先到先得，下單前再看一次官方名額。',
      en: 'Follow the subsidy checklist below, step by step. Spots go in order of application, so check the official count again before you order.',
    },
    nextB: {
      'zh-TW': '如果決定買，照下面的「補助清單」做；如果先不買，可以看「今年不換，也有事可以做」。',
      en: 'If you decide to buy, follow the subsidy checklist below; if not yet, see “Not switching this year.”',
    },
    nextC: [
      { 'zh-TW': '看「還有哪些條件能讓車價再少一點」：各少多少。', en: 'See “What else could lower the price” for how much each one would save.' },
      { 'zh-TW': '準時定檢，該修就修。', en: 'Have your scooter inspected on time, and fix what fails.' },
      { 'zh-TW': '寄信要求政府公布 2027 年的補助。', en: 'Write to ask the government to publish the 2027 subsidies.' },
      { 'zh-TW': '看「今年不換，也有事可以做」。', en: 'See “Not switching this year?”' },
    ],
    checklistLink: { 'zh-TW': '補助清單', en: 'Subsidy checklist' },
    notYetLink: { 'zh-TW': '今年不換，也有事可以做', en: 'Not switching this year' },
    closerLink: { 'zh-TW': '還有哪些條件能讓車價再少一點', en: 'What else could lower the price' },
    officialLinks: { 'zh-TW': '官方頁面：', en: 'Official pages: ' },
    sourcesLabel: { 'zh-TW': '出處：', en: 'Sources: ' },
    print: { 'zh-TW': '印出這個結果', en: 'Print this result' },
  },

  /** Worked examples, pre-rendered at build time. */
  examples: {
    title: { 'zh-TW': '先看別人算出來的結果', en: 'Worked examples' },
    lead: {
      'zh-TW': '這幾個人的條件不一樣，結果也不一樣，每一個都是完整的計算。打不平的排在前面。',
      en: 'Different people, different results, each a complete calculation. The ones where it does not add up come first.',
    },
    tabsLabel: { 'zh-TW': '計算例子', en: 'Worked examples' },
    before: { 'zh-TW': '在 {deadline}前買車、領牌（車價 {prices}、其他資料 {checked}查證）', en: 'Buying and registering by {deadline} (scooter prices checked {prices}, everything else {checked})' },
    after: { 'zh-TW': '{from}以後買，2027 年沒有方案時', en: 'Buying from {from}, with no 2027 program' },
    people: {
      judge: {
        tab: { 'zh-TW': '高雄，車齡差幾個月', en: 'Kaohsiung, scooter just under 10 years' },
        who: {
          'zh-TW': '住高雄五樓公寓，停車的地方沒有插座。一輛 {year} 年出廠的 125cc 四行程，一個月騎 {km} 公里，要白牌。',
          en: 'Lives on the fifth floor in Kaohsiung with nowhere to charge. Has a four-stroke 125cc built in {year}, rides {km} km a month and wants a white plate.',
        },
      },
      ntpc: {
        tab: { 'zh-TW': '新北，沒有車報廢', en: 'New Taipei, nothing to scrap' },
        who: { 'zh-TW': '住新北，沒有車可以報廢，一個月騎 {km} 公里，要白牌，用換電月租。', en: 'Lives in New Taipei and has nothing to scrap. Rides {km} km a month, wants a white plate and uses a monthly swap plan.' },
      },
      yilan: {
        tab: { 'zh-TW': '宜蘭，沒有車報廢', en: 'Yilan, nothing to scrap' },
        who: { 'zh-TW': '住宜蘭，沒有車可以報廢，一個月騎 {km} 公里，要白牌，用換電月租。', en: 'Lives in Yilan and has nothing to scrap. Rides {km} km a month, wants a white plate and uses a monthly swap plan.' },
      },
      low: {
        tab: { 'zh-TW': '台北，騎得少', en: 'Taipei, low mileage' },
        who: { 'zh-TW': '住台北，報廢一輛 {year} 年出廠的四行程，一個月只騎 {km} 公里，要白牌，用換電月租。', en: 'Lives in Taipei and is scrapping a four-stroke built in {year}. Rides only {km} km a month, wants a white plate and uses a monthly swap plan.' },
      },
      close: {
        tab: { 'zh-TW': '台北，差一點打平', en: 'Taipei, almost breaks even' },
        who: { 'zh-TW': '住台北，沒有車可以報廢，一個月騎 {km} 公里，要白牌，用換電月租。', en: 'Lives in Taipei and has nothing to scrap. Rides {km} km a month, wants a white plate and uses a monthly swap plan.' },
      },
      parent: {
        tab: { 'zh-TW': '台北，報廢二行程', en: 'Taipei, scrapping a two-stroke' },
        who: { 'zh-TW': '住台北，家裡有 12 歲以下的小孩。報廢一輛 {year} 年出廠的二行程機車。一個月騎 {km} 公里，要白牌，用換電月租。', en: 'Lives in Taipei with a child of 12 or under and is scrapping a two-stroke built in {year}. Rides {km} km a month, wants a white plate and uses a monthly swap plan.' },
      },
      delivery: {
        tab: { 'zh-TW': '台南，跑外送（每月 {km} 公里）', en: 'Tainan, delivery work ({km} km a month)' },
        who: { 'zh-TW': '在台南跑外送，沒有車可以報廢。一個月騎 {km} 公里，要白牌，用換電月租。', en: 'Does delivery work in Tainan and has nothing to scrap. Rides {km} km a month, wants a white plate and uses a monthly swap plan.' },
      },
    },
    useThis: { 'zh-TW': '用這組條件開始算', en: 'Start the calculator from this' },
    voice: { 'zh-TW': '下面是這個人用上面的計算，會看到的結果。', en: 'Below is the result this person would see in the calculator above.' },
    deliveryNote: {
      'zh-TW': '騎到飽方案只有指定時段換電免費，其他時段每安時（Ah）{rate}；連續兩個月超過 {fair} 安時，可能被當成商業使用。台南要有至少 {orders} 筆外送接單、桃園要附外送證明，才有給外送員的加碼。宜蘭的外送員專案另有自己的金額，接單至少 {ilOrders} 筆，和一般補助只能選一種。計算時勾「我在跑外送」。業者有沒有專給外送員的方案，我們沒有查。',
      en: 'Ride-all-you-want plans are free only in set swap windows; other swaps cost {rate} per amp-hour (Ah), and more than {fair} Ah two months running may count as commercial use. Tainan adds money for delivery riders with at least {orders} completed orders, and Taoyuan for those who can show proof. Yilan’s delivery-rider project has its own amounts, for at least {ilOrders} orders, paid instead of the general amounts. Check “I do delivery work” in the calculator. We have not checked whether operators offer plans for delivery riders.',
    },
    /** SPEC-FACTS §2 (econ-delivery-survey-2024): what the ministry survey measured; the distance stays our example. */
    deliverySurvey: {
      'zh-TW': '交通部 2024 年的機車使用調查：主要拿來跑外送的機車，平均一週騎 {days} 天、一天 {trips} 趟、一趟 {minutes} 分鐘。調查沒有問騎多少公里，所以每月 {km} 公里是我們舉的例子。主要跑外送的機車只占 {share}，樣本不多。',
      en: 'The transport ministry’s 2024 scooter-use survey: scooters used mainly for delivery are ridden on average {days} days a week, {trips} trips a day and {minutes} minutes a trip. It did not ask how far, so the {km} km a month is our own example. Only {share} of scooters are used mainly for delivery, so the sample is small.',
    },
    more: { 'zh-TW': '打開這個例子時，才會算出一行一行的算法：買車明細、每月花費和打平的圖。', en: 'The line-by-line working (purchase, monthly costs, break-even chart) is worked out when you open this example.' },
    moreNoJs: { 'zh-TW': '一行一行的算法要開 JavaScript 才會出現；第一個例子已經完整列出。', en: 'The line-by-line working needs JavaScript; the first example shows it in full.' },
  },

  /** Levers, largest first, with the amount for the chosen city (from the engine). */
  closer: {
    title: { 'zh-TW': '還有哪些條件能讓車價再少一點', en: 'What else could lower the price' },
    lead: {
      'zh-TW': '這些條件能讓扣完補助的車價再少一點，照金額大小排。金額照你選的縣市算。不符合的條件，不要為了補助硬湊。',
      en: 'What would bring the price after subsidies down, largest first, worked out for the city or county you chose. Do not change your plans just to qualify for a subsidy.',
    },
    noCity: { 'zh-TW': '選了縣市，這裡會列出每一項在你那裡差多少。', en: 'Choose a city or county and this lists what each would be worth there.' },
    noJs: { 'zh-TW': '開啟 JavaScript 後，這裡會用你選的縣市算出每一項的金額。沒有的話，看下面第一個例子裡每一行補助的條件。', en: 'With JavaScript on, this works out each amount for the city or county you choose. Without it, see the conditions on each subsidy line in the first worked example below.' },
    worth: { 'zh-TW': '少 {amount}', en: '{amount} less' },
    nothing: { 'zh-TW': '在{city}，下面這些條件都不會讓車價再少。', en: 'In {city}, none of these would lower the price.' },
    levers: {
      scrapFour: { 'zh-TW': '報廢一輛出廠滿 10 年的四行程機車', en: 'Scrap a four-stroke scooter built 10 or more years ago' },
      scrapTwo: { 'zh-TW': '報廢一輛二行程機車', en: 'Scrap a two-stroke scooter' },
      child: { 'zh-TW': '家裡有 12 歲以下的孩子', en: 'A child aged 12 or under in the household' },
      lowIncome: { 'zh-TW': '低收或中低收入戶', en: 'A low-income or lower-middle-income household' },
      plate: { 'zh-TW': '改買綠牌（比 125cc 小一級，跑得比較慢）', en: 'A green-plate model instead (one class below a 125cc, and slower)' },
      plan: { 'zh-TW': '換一個換電方案：照你的里程選最便宜的', en: 'A different swap plan: the cheapest at your distance' },
    },
    leverNote: { 'zh-TW': '每一項都是和你目前的結果比，車價少多少；幾項的金額不能直接相加。', en: 'Each amount is compared with your current result; the amounts cannot be added together.' },
    leverPlanNote: { 'zh-TW': '每個月少 {amount}', en: '{amount} less a month' },
    pitfallsTitle: { 'zh-TW': '容易踩到的坑', en: 'Easy ways to lose money' },
    pitfalls: [
      { 'zh-TW': '設籍年限：有些縣市要你在當地設籍滿一段時間，計算會寫出它假設了什麼。', en: 'Residency: some cities and counties require household registration for a set time; the result says what it assumed.' },
      { 'zh-TW': '要報廢的車通常要登記在同一個縣市。', en: 'The scooter you scrap usually has to be registered in the same city or county.' },
      { 'zh-TW': '要領環境部的獎勵，得先在媒合平台登錄，再買車；順序反了，那筆錢就沒了。', en: 'Register on the Ministry of Environment (MOENV) matching platform before you buy; do it the other way around and that money is gone.' },
      { 'zh-TW': '發票和領牌都要在期限內；有些車廠優惠看的是領牌日，不是發票日。', en: 'Invoice and plate registration must both fall inside the window; some maker offers count the plate date, not the invoice.' },
      { 'zh-TW': '線上申請的截止日跟買車期限不同，各縣市也不同。', en: 'The online filing deadline is not the purchase deadline, and differs by city and county.' },
      { 'zh-TW': '名額先到先得。結果寫名額「沒有公布」或「沒有查證」的，可能已經沒了。', en: 'Spots go in order of application; where the result says the count was not published or not checked, they may already be gone.' },
      { 'zh-TW': '汰舊換新和其他優惠不一定能一起領；計算只算能一起領的那一組。', en: 'Scrap-and-replace money and other offers do not always stack; the result counts only the combination that can be claimed together.' },
    ],
  },

  /** What to do next: the dated checklist (printable). */
  checklist: {
    title: { 'zh-TW': '補助清單：照順序做', en: 'Subsidy checklist, in order' },
    lead: { 'zh-TW': '帶去車行。順序很重要：有一步要在買車之前做。', en: 'Take it to the dealer. The order matters: one step comes before you buy.' },
    phaseB: {
      'zh-TW': '買車期限已經過了。如果你在 {deadline}前買了車，下面是申請要做的事；線上申請多半到 {filing}，各縣市不同。',
      en: 'The purchase deadline has passed. If you bought by {deadline}, here is what to file; most online applications close on {filing}, and it varies by city or county.',
    },
    phaseC: {
      'zh-TW': '2026 年的補助和申請都結束了。2027 年的方案確定後，我們會照新的規定改寫這份清單。',
      en: 'The 2026 subsidies and their filing windows have closed. When a 2027 program is confirmed we will rewrite this checklist for its rules.',
    },
    steps: [
      { title: { 'zh-TW': '先算', en: 'Work it out first' }, body: { 'zh-TW': '用上面的計算，確定你能領哪些、各要什麼條件。把結果印下來。', en: 'Use the calculator to see what you can claim and on what conditions. Print the result.' } },
      { title: { 'zh-TW': '看官方名額', en: 'Check the official count' }, body: { 'zh-TW': '打開你縣市的官方頁面，看名額還有沒有。名額先到先得。', en: 'Open your city or county’s official page and check that spots remain. They go in order of application.' } },
      { title: { 'zh-TW': '買車之前：到環境部媒合平台登錄', en: 'Before you buy: register on the Ministry of Environment (MOENV) platform' }, body: { 'zh-TW': '要領環境部汰舊獎勵的人，這一步一定要在買車前做。', en: 'If you will claim the MOENV scrap reward, this has to happen before you buy.' } },
      // SPEC-FACTS §2 (central-claims-2, -4, -7): who files each payment
      { title: { 'zh-TW': '買車、開發票、領牌', en: 'Buy, get the invoice, register the plate' }, body: { 'zh-TW': '三件事都要在期限內。經濟部的補助，透過認可的車廠或它授權的車行申請（經濟部 2025 年的說法；2026 年的規定我們沒能查）。環境部的兩筆錢，由買車的人自己申請；空污補助也可以請車廠或車行代辦。', en: 'All three inside the window. The Ministry of Economic Affairs (MOEA) subsidy is claimed through the approved maker or its authorized dealer (MOEA’s word in 2025; we could not check the 2026 rules). MOENV’s two payments are claimed by the buyer; the maker or dealer can file the air-pollution subsidy for you.' } },
      { title: { 'zh-TW': '報廢、回收', en: 'Scrap and recycle' }, body: { 'zh-TW': '要報廢的車也有期限，留好報廢證明。環境部的減碳獎勵，要在報廢和買車都完成的那天起 {carbonYears} 年內上平台申請。', en: 'Scrapping has its own deadline. Keep the scrapping certificate. Claim MOENV’s carbon reward on its platform within {carbonYears} years of the day both the scrapping and the purchase are done.' } },
      { title: { 'zh-TW': '線上申請', en: 'File online' }, body: { 'zh-TW': '縣市補助多半要自己上網申請，截止日各地不同；核准以後才領到。', en: 'You usually apply for local subsidies online yourself. Deadlines vary by city and county, and the money arrives after approval.' } },
    ],
    // under steps 2 and 3 (§12.3): the county's own page and phone; the MOENV platform's phones
    platformPhones: { 'zh-TW': '有問題可以打：減碳獎勵 {carbonPhone}，空污補助 {airPhone}。', en: 'Questions: carbon reward {carbonPhone}; air-pollution subsidy {airPhone}.' },
    bringDocs: { 'zh-TW': '要帶哪些文件，照你縣市官方頁面寫的準備。', en: 'Bring the documents your city or county’s official page lists.' },
    officialFor: { 'zh-TW': '{county}的官方頁面：', en: '{county}’s official page: ' },
    /** SPEC-FACTS §2: to the foreign-residents box above the calculator. */
    foreignLink: { 'zh-TW': '外籍人士要交哪些文件，請看計算上方的「外籍人士」說明', en: 'Foreign residents: the papers to give are listed above the calculator' },
    datesTitle: { 'zh-TW': '哪個日期是哪件事', en: 'Which date is which' },
    dates: {
      purchase: { 'zh-TW': '{date}：買車、開發票、領牌的最後一天（2026 年方案）', en: '{date}: last day to buy, invoice and register (2026 subsidies)' },
      filing: { 'zh-TW': '{date}：多數縣市線上申請截止（各縣市不同）', en: '{date}: most online applications close (varies by city and county)' },
      foreign: { 'zh-TW': '{date}：外籍人士向經濟部申請的期限', en: '{date}: deadline for foreign nationals to apply to the Ministry of Economic Affairs (MOEA)' },
      /** SPEC-FACTS §2 (central-claims-5): the air subsidy's own claim deadline. */
      airClaim: { 'zh-TW': '{date}：環境部空污補助申請的最後一天（逾期不受理）', en: '{date}: last day to claim MOENV’s air-pollution subsidy (late claims are refused)' },
      /** SPEC-FACTS §1 rule 5: right after the 31 December line it qualifies. */
      airDraft: { 'zh-TW': '環境部 {announced}預告了一份草案，想把空污補助延長到 {to}；草案還沒有生效，不要先當作已經延長。', en: 'On {announced}, MOENV pre-announced a draft that would extend the air-pollution subsidy to {to}; the draft is not yet in force, so do not plan on it.' },
      next: { 'zh-TW': '2027 年：還沒有一項定案（{date}查）', en: '2027: nothing confirmed (checked {date})' },
    },
    yourDates: { 'zh-TW': '你的計算裡，每一行補助都有自己的期限，寫在結果的「扣完補助的車價，一行一行算」。', en: 'Each subsidy line in your result carries its own deadline, under “The price after subsidies, line by line.”' },
    print: { 'zh-TW': '印出清單', en: 'Print the checklist' },
  },

  /** Running costs: a section that stands on its own. */
  monthly: {
    title: { 'zh-TW': '騎起來|要花多少', en: 'What it costs |to run' },
    opener: { 'zh-TW': '騎起來比較省嗎？不一定。', en: 'Does it cost less to run? Not necessarily.' },
    lead: {
      'zh-TW': '電動機車每個月省不省，看電池怎麼來。照現在的油價，我們算的每一種里程，白牌換電月租都比油錢貴。能在家充電，電費才明顯比油錢少。電動機車的保養費比較少，所以騎得很多的人，差距會縮小。',
      en: 'Whether an electric scooter costs less each month depends on how you power it. At today’s pump price, a white-plate monthly swap plan costs more than gasoline at every distance we worked out; charging at home costs far less than gasoline. Maintenance costs less on electric, which narrows the gap for people who ride a lot.',
    },
    leadFrom: {
      'zh-TW': '電動機車每個月省不省，看你騎多遠、電池怎麼來。照現在的油價，每月騎到 {km} 公里以上，白牌換電月租才比油錢便宜。能在家充電，電費明顯比油錢少。',
      en: 'Whether an electric scooter costs less each month depends on how far you ride and how you power it. At today’s pump price, a white-plate monthly swap plan only costs less than gasoline from {km} km a month; charging at home costs far less than gasoline.',
    },
    tableTitle: { 'zh-TW': '每公里要多少錢，|看你一個月騎多遠', en: 'What a kilometer costs |depends on how far you ride' },
    tableSub: { 'zh-TW': '油錢、電費或換電費（月租和開通電池的設定費也攤進去），每月和每公里，單位是元', en: 'Gasoline, electricity or swap fees (plan fee and battery activation fee spread in), per month and per km, NT$' },
    tableCaption: {
      'zh-TW': '照 {checked}查的油價、電池方案和電價算。月租用的是那個里程最便宜的白牌換電方案。保養和規費不算在內，新車的暫時優惠也不算。',
      en: 'Worked out from fuel prices, plans and tariffs checked on {checked}. The monthly-plan row takes the cheapest white-plate swap plan at each distance; maintenance and fees are not included. Temporary new-buyer plan credits are left out.',
    },
    km: { 'zh-TW': '每月 {km} 公里', en: '{km} km a month' },
    perMonth: { 'zh-TW': '每月', en: 'a month' },
    perKm: { 'zh-TW': '每公里 {v}', en: '{v} per km' },
    rows: {
      // SPEC-MONEY §4.4: the gasoline row names its scooter
      petrol: { 'zh-TW': '加油（{model}）', en: 'Gasoline ({model})' },
      sub: { 'zh-TW': '換電，月租（最便宜的方案）', en: 'Battery swaps, cheapest monthly swap plan' },
      payg: { 'zh-TW': '換電，用多少付多少', en: 'Pay-per-use swapping' },
      home: { 'zh-TW': '在家充電', en: 'Charging at home' },
      subPlan: { 'zh-TW': '方案：{plan}', en: 'Plan: {plan}' },
    },
    cheaperThanPetrol: { 'zh-TW': '比加油便宜', en: 'less than gasoline' },
    dearerThanPetrol: { 'zh-TW': '比加油貴', en: 'more than gasoline' },
    rangeTitle: { 'zh-TW': '每公里的錢，|各種方式差多少', en: 'Cost per kilometer, |by how you power it' },
    rangeSub: { 'zh-TW': '每公里多少元；點是中間值，線是範圍', en: 'NT$ per km; the dot is the middle estimate, the bar the range' },
    rangeLabels: { min: { 'zh-TW': '低', en: 'Low' }, mid: { 'zh-TW': '中間值', en: 'Middle' }, max: { 'zh-TW': '高', en: 'High' } },
    rangeAt: { 'zh-TW': '以每月 {km} 公里計', en: 'At {km} km a month' },
    rangeCategory: { 'zh-TW': '方式', en: 'How it is powered' },
    rangeDescOne: { 'zh-TW': '{label}每公里 {v}', en: '{label}: {v} per km' },
    rangeUnit: { 'zh-TW': '元／公里', en: 'NT$/km' },
    rangeDescItem: { 'zh-TW': '{label}每公里約 {mid}（{min} 到 {max}）', en: '{label}: about {mid} per km ({min} to {max})' },
    statementsTitle: { 'zh-TW': '每一種方式，簡單講', en: 'Each way of powering it, in brief' },
    statements: {
      petrol: { 'zh-TW': '加油：', en: 'Gasoline: ' },
      swap: { 'zh-TW': '換電月租：', en: 'Monthly swap plans: ' },
      payg: { 'zh-TW': '換電，用多少付多少：', en: 'Pay-per-use swapping: ' },
      home: { 'zh-TW': '在家充電：', en: 'Charging at home: ' },
    },
    whoTitle: { 'zh-TW': '換電月租會不會比油錢便宜？', en: 'Does a monthly swap plan ever cost less than gasoline?' },
    whoLead: { 'zh-TW': '照計算在不同里程算出來的結果（白牌車）。', en: 'From the calculator at different distances (white-plate models).' },
    whoSuits: { 'zh-TW': '每月 {km} 公里以上：最便宜的月租開始比加油便宜（油價照現在算）。', en: 'From {km} km a month, the cheapest monthly swap plan costs less than gasoline (at today’s pump price).' },
    whoSuitsNone: { 'zh-TW': '照現在的油價，每月騎到 {km} 公里，白牌換電月租都還是比加油貴。', en: 'At today’s pump price, a white-plate monthly swap plan costs more than gasoline at every distance up to {km} km a month.' },
    whoNot: { 'zh-TW': '每月 {km} 公里以下：月租比加油貴。用多少付多少的方案比較接近油錢，但要付開通電池的設定費。', en: 'Below {km} km a month, a monthly swap plan costs more than gasoline. Pay-per-use swapping comes closer to gasoline, but carries a battery activation fee.' },
    fixedTitle: { 'zh-TW': '保養、燃料使用費、定檢、保險', en: 'Maintenance, road-use fee, inspection, insurance' },
    fixedLead: { 'zh-TW': '以每月 {km} 公里、白牌車計算的中間值（每年）。', en: 'Middle estimates per year at {km} km a month, white-plate models.' },
    fixedCols: { item: { 'zh-TW': '項目', en: 'Item' }, ev: { 'zh-TW': '電動', en: 'Electric' }, gas: { 'zh-TW': '燃油', en: 'Gasoline' } },
    perYear: { 'zh-TW': '{v}／年', en: '{v} a year' },
    unitYear: { 'zh-TW': '元／年', en: 'NT$ a year' },
    smoothingTitle: { 'zh-TW': '油價現在被壓低了', en: 'The gasoline price is being held down' },
    smoothingBody: {
      'zh-TW': '每月騎 {km} 公里，這個暫時壓低油價的做法，讓燃油機車每月少花約 {delta}。做法停掉時，每個月就要多付這麼多。',
      en: 'At {km} km a month, the temporary measure saves a gasoline-scooter rider about {delta} a month; if it ends, that is the extra each month.',
    },
    surveyTitle: { 'zh-TW': '車主自己說花了多少', en: 'What owners say they spend' },
    surveySub: { 'zh-TW': '每輛機車一年花在油錢或電費、保養和停車的錢，單位是元', en: 'Yearly spend per scooter on energy, maintenance and parking, NT$' },
    electricityNote: { 'zh-TW': '電價：', en: 'Electricity: ' },
  },

  noSocket: {
    title: { 'zh-TW': '停車的地方|沒有插座', en: 'No outlet |where you park' },
    body: {
      'zh-TW': '先講清楚：住公寓、沒有自己的車位，車停的地方通常沒辦法充電。剩下兩條路：買電池拆得下來、可以提回家充的車（下面是我們查到的），或是用換電。寫信給管委會，幫得到有車位的人，幫不到沒有車位的人。所以我們把「公寓也能充電」列進對政府的要求。',
      en: 'To be plain: in an apartment with no parking space of your own, you usually cannot charge where the scooter stands. That leaves two ways: a model whose battery lifts out and charges indoors (the ones we found are below), or battery swapping. A letter to the building committee helps people who have a space, not people who do not. So charging in apartment buildings is on our list of asks to government.',
    },
    modelsTitle: { 'zh-TW': '電池拆下來在家充、不用換電月租的車，我們查到的', en: 'Models whose battery you take out and charge at home, with no swap plan, that we could check' },
    modelsLead: {
      'zh-TW': '計算資料裡只有這幾款。沒有一款經查證可以取代 125cc：',
      en: 'These are the only ones in our data. None is verified as a substitute for a 125cc:',
    },
    modelLine: { 'zh-TW': '{name}（{maker}）：{plate}，{price}起。{performance}', en: '{name} ({maker}): {plate}, from {price}. {performance}' },
    plateNote: { 'zh-TW': '車種：{text}', en: 'Class: {text}' },
    swapNote: {
      'zh-TW': '不想提電池上樓，就是用換電：換電費照方案付，照現在的油價多半比油錢貴。上面「騎起來要花多少」有每一種里程的數字。',
      en: 'If carrying a battery indoors is not for you, that leaves swapping: you pay swap fees on a plan, and at today’s pump price that mostly costs more than gasoline. “What it costs to run” above has the figures for each distance.',
    },
    askLink: { 'zh-TW': '我們對政府的要求', en: 'Our asks of government' },
  },

  who: {
    title: { 'zh-TW': '誰划算，|誰打不平', en: 'Who it adds up for, |and who it does not' },
    caption: { 'zh-TW': '誰划算，誰打不平', en: 'Who it adds up for, and who it does not' },
    rowHeader: { 'zh-TW': '條件', en: 'Factor' },
    cols: { good: { 'zh-TW': '比較划算', en: 'Adds up more often' }, bad: { 'zh-TW': '比較打不平', en: 'Adds up less often' } },
    rows: [
      { label: { 'zh-TW': '里程', en: 'Distance' }, good: { 'zh-TW': '每月里程高', en: 'High monthly mileage' }, bad: { 'zh-TW': '低里程又用月租', en: 'Low mileage on a monthly swap plan' } },
      { label: { 'zh-TW': '要報廢的車', en: 'Something to scrap' }, good: { 'zh-TW': '有出廠滿 10 年的機車可以報廢', en: 'A scooter built 10 or more years ago to scrap' }, bad: { 'zh-TW': '沒有車可以報廢', en: 'Nothing to scrap' } },
      { label: { 'zh-TW': '縣市', en: 'Where you live' }, good: { 'zh-TW': '住在還有名額的縣市', en: 'A city or county with money left' }, bad: { 'zh-TW': '縣市補助用完了', en: 'Local money used up' } },
      { label: { 'zh-TW': '充電', en: 'Charging' }, good: { 'zh-TW': '停車的地方能充電', en: 'You can charge where you park' }, bad: { 'zh-TW': '只能換電', en: 'Swapping only' } },
      { label: { 'zh-TW': '車種', en: 'Class' }, good: { 'zh-TW': '綠牌也可以', en: 'A green plate will do' }, bad: { 'zh-TW': '一定要白牌', en: 'It must be a white plate' } },
    ],
    note: { 'zh-TW': '里程、要報廢的車和縣市這三列，是上面例子算出來的方向。充電和車種兩列，來自「騎起來要花多少」的數字，和補助怎麼分車種。都不是保證。', en: 'Distance, scrapping and city or county are the direction the calculator finds in the examples above; charging and class follow from the running-cost figures and the subsidy classes. None is a guarantee.' },
    youLink: { 'zh-TW': '你也是這種情況？看「今年不換，也有事可以做」', en: 'Sound like you? See “Not switching this year”' },
  },

  risks: {
    title: { 'zh-TW': '買之前|要知道', en: 'Before you buy' },
    class: {
      'zh-TW': '便宜的電動機車多半是綠牌，比 125cc 小一級。多數白牌電動機車，我們查不到可靠的性能數字。計算每一次都會寫出，比的是不是同一級車。',
      en: 'The less expensive electric scooters are mostly green-plate models, one class below a 125cc; for most white-plate models no verified performance figures exist. Every result says whether the comparison is like for like.',
    },
    network: {
      'zh-TW': '{month}新領牌的電動機車，有 {share} 是同一家公司的車。',
      en: 'One company’s scooters made up {share} of the electric scooters newly registered in {month}.',
    },
    stations: {
      'zh-TW': '這家公司官網的資料（{date}）顯示，它有 {stations} 座換電站，包括還在蓋的；這是公司自己的數字，不是獨立清點。',
      en: 'The company’s own website data ({date}) shows {stations} swap stations, including some still being built; that is the company’s own figure, not an independent count.',
    },
    finance: { 'zh-TW': '這家公司的財務：', en: 'The company’s finances: ' },
    networkTail: { 'zh-TW': '買換電式機車，換電費就跟著這家公司的資費走。資費方案可能調整；計算用的是 {checked}查到的方案。', en: 'Buying a swap scooter ties your swap fees to that company’s plans, which can change; the calculator uses the plans we checked on {checked}.' },
    next: { 'zh-TW': '2027 年：', en: '2027: ' },
    nextCaveat: {
      'zh-TW': '「沒有後續方案」是我們查出來的，不是政府說的。環境部要延長補助，現在只是預告的草案，還沒有生效。',
      en: '“No successor” is the result of our searches, not an official statement; the Ministry of Environment (MOENV) extension is only a pre-announced draft, not yet in force.',
    },
    early: { 'zh-TW': '{places}的地方補助，購車期限是 {date}，比其他地方早。', en: '{places}: the local subsidy’s purchase deadline is {date}, earlier than elsewhere.' },
  },

  notYet: {
    title: { 'zh-TW': '今年不換，|也有事可以做', en: 'Not switching this year? |There is still plenty to do' },
    lead: { 'zh-TW': '我們不會叫你硬換。這些事今天就能做。', en: 'We will not push you to switch. These you can do today.' },
    // SPEC-MONEY §16.3: the first line of the section (moved here from the page head)
    keep: { 'zh-TW': '你的機車還能騎，就先準時定檢、該修就修；要換的時候再回來算。', en: 'If yours still runs, keep it inspected and fixed, and come back when it is time to replace it.' },
    items: [
      // the body is act.ts ride.inspect, with {age} and {fine} from the fee data (SPEC-MONEY §16.2)
      { title: { 'zh-TW': '準時定檢', en: 'Have it inspected on time' }, body: { 'zh-TW': '定檢的檢驗費不用你出：出廠滿 {age} 年的燃油機車每年驗一次，費用由環境部空污基金付；過期沒驗，罰 {fine}。', en: 'Your inspection fee is covered: gasoline scooters {age} or more years old are inspected once a year, and the Ministry of Environment’s air-pollution fund pays the fee. Skip it and the fine is {fine}.' }, badge: 'official-tw' },
      { title: { 'zh-TW': '該修就修', en: 'Fix what fails' }, body: { 'zh-TW': '定檢沒過就修，不要拖。', en: 'If it fails, get it fixed rather than waiting.' }, badge: 'inference' },
      { title: { 'zh-TW': '家裡那輛二行程，拿去報廢', en: 'Scrap the household’s two-stroke' }, body: { 'zh-TW': '單純報廢有沒有獎勵，看縣市；計算的燃油那一欄會列出來。', en: 'Whether you get money for scrapping alone, without buying a new scooter, depends on where you live; the calculator shows it on the gasoline side.' }, badge: 'official-tw' },
      { title: { 'zh-TW': '短程試試共享電動機車', en: 'Try a shared electric scooter for short trips' }, body: { 'zh-TW': '先騎騎看，再決定要不要換。', en: 'Ride one before deciding.' }, badge: 'inference' },
      { title: { 'zh-TW': '要求公布 2027 年的補助', en: 'Ask for the 2027 subsidies' }, body: { 'zh-TW': '把要求公布 2027 年補助的信寄出去。', en: 'Send the letter asking for the 2027 subsidies.' }, badge: 'inference' },
    ],
    act: { 'zh-TW': '看「我能做什麼」：騎車的人可以做的事', en: 'See “What you can do”: things for people who ride' },
    /** SPEC-FACTS §2 (report-smoky-19, SPEC-MONEY N12): under the inspection item. */
    findLink: { 'zh-TW': '找最近的定檢站（環境部「定檢站查詢」）', en: 'Find a test station (MOENV’s finder, in Chinese)' },
    /** SPEC-FACTS §2 (report-smoky): the walker card's how-to on /act/. */
    report: { 'zh-TW': '看到排煙的機車，可以檢舉：怎麼檢舉，一步一步看', en: 'Seen a smoky scooter? How to report it, step by step' },
  },
  /**
   * SPEC-FACTS §2 (central-claims-8 to -10): foreign residents, shown above the calculator in both
   * languages, not in a fold (econ-moenv-foreign-nationals, with its caveat).
   */
  foreign: {
    title: { 'zh-TW': '外籍人士', en: 'Foreign residents' },
    body: {
      'zh-TW': '持中華民國居留證的外籍人士，也能申請環境部的減碳獎勵和空污補助。申請空污補助，交居留證影本和所得稅納稅證明影本，代替身分證影本；持外僑永久居留證、而且是拿到以後才買車的（看發票日期），不用附納稅證明。',
      en: 'With an ROC residence permit (居留證) you can also claim MOENV’s carbon reward and its air-pollution subsidy. For the air-pollution subsidy, give a copy of your residence permit and of an income-tax payment certificate (所得稅納稅證明) instead of an ID card copy. If you hold an alien permanent residence permit (外僑永久居留證) and bought on or after the day it was issued (by the invoice date), you do not need the tax certificate.',
    },
    /** {date} = the MOEA applicant deadline for foreign nationals (central.ts foreignApplyBy, read on the MEID portal). */
    deadline: { 'zh-TW': '經濟部的購車補助，外籍人士要在 {date}前申請。', en: 'Foreign nationals must apply for the MOEA purchase subsidy by {date}.' },
    calc: { 'zh-TW': '有些縣市的補助只給本國籍：在下面的計算勾「我是外籍人士」。', en: 'Some local subsidies are for ROC nationals only: check “I am a foreign national” in the calculator below.' },
  },
  /** /en/electric/ only, where NT$ amounts first appear (SPEC-FACTS §2, central bank rate): {ntd} = NT$1,000. */
  scale: {
    'zh-TW': '換算參考：{ntd}約 {usd} 美元（中央銀行 {date}的匯率）。',
    en: 'For scale: {ntd} is about US${usd}, at the Central Bank’s rate on {date}.',
  },

  cities: {
    title: { 'zh-TW': '各縣市|補助', en: 'Subsidies |by city and county' },
    lead: {
      'zh-TW': '每個金額都寫了查證日。查不到的縣市，會寫「今年補助查不到，請打電話問」，可以打給當地環保局。我們不會把它寫成沒有補助。',
      en: 'Every amount carries its check date. Cities and counties we could not check say so (ask the local environmental protection bureau); they are never shown as having no subsidy.',
    },
    linesTitle: { 'zh-TW': '{city}的補助（{date}查）', en: '{city}’s subsidies (checked {date})' },
    line: { 'zh-TW': '{name}：{amount}', en: '{name}: {amount}' },
    upTo: { 'zh-TW': '最高 {amount}', en: 'up to {amount}' },
    amountUnknown: { 'zh-TW': '金額沒有公布，請問環保局', en: 'amount not published: ask the bureau' },
    perBattery: { 'zh-TW': '每顆電池 {single}，雙電池 {double}', en: '{single} per battery, {double} for two' },
    goodsTax: { 'zh-TW': '依車款，最高 {amount}', en: 'by model, up to {amount}' },
    quota: { 'zh-TW': '名額：', en: 'Spots: ' },
    to: { 'zh-TW': '購車期限 {date}', en: 'buy by {date}' },
    toScrap: { 'zh-TW': '報廢回收期限 {date}', en: 'scrap and recycle by {date}' },
    toListed: { 'zh-TW': '官方表列到 {listed}，但辦法只確認到 {confirmed}', en: 'listed to {listed}, but the rule is confirmed only to {confirmed}' },
    notCounted: { 'zh-TW': '（未計入計算）', en: '(not counted)' },
    notCountedWhy: { 'zh-TW': '沒有計入計算：', en: 'Not counted: ' },
    centralTitle: { 'zh-TW': '中央的補助（全台都適用）', en: 'Central subsidies (all of Taiwan)' },
    none: { 'zh-TW': '資料裡沒有這裡的地方補助。', en: 'No local subsidy is in our data for this city or county.' },
  },

  asks: {
    title: { 'zh-TW': '我們對政府的要求', en: 'What we ask of government' },
    lead: { 'zh-TW': '這些是本站的立場，不是研究結論。', en: 'These are our positions, not research findings.' },
    items: [
      // ask 1 is date-aware: asks.first below, rendered by phase (SPEC-MONEY §16.1); this item is its no-JavaScript form
      { 'zh-TW': '公布 {nextYear} 年的補助，而且一次講清楚好幾年。', en: 'Publish the {nextYear} subsidies, and lay out several years at once.' },
      { 'zh-TW': '讓電動的每月開銷不輸加油：補助要照顧到騎得少的人。', en: 'Make an electric scooter cost no more a month than a gasoline scooter: support that reaches people who ride little.' },
      { 'zh-TW': '公寓也充得到電：給沒有自己車位的人一條路。', en: 'A clear way to charge in apartment buildings, including for people without a space of their own.' },
    ],
    /** ask 1 by money phase (site-state.ts): A before the deadline; B and C after it, nothing settled; D a later programme published */
    first: {
      A: { 'zh-TW': '在 {deadline}之前，公布 {nextYear} 年的補助，而且一次講清楚好幾年。', en: 'Before {deadline}, publish the {nextYear} subsidies, and lay out several years at once.' },
      BC: { 'zh-TW': '{nextYear} 年已經開始，購車補助還沒有定案（{checked}查）。請盡快公布，而且一次講清楚好幾年。', en: '{nextYear} has begun and the purchase subsidy is still not settled (checked {checked}). Publish it now, and lay out several years at once.' },
      D: { 'zh-TW': '{nextYear} 年已經有補助方案公布（{checked}查）。請一次講清楚之後幾年。', en: 'Some {nextYear} subsidies have been published (checked {checked}). Now lay out the years after that.' },
    },
    link: { 'zh-TW': '到「我能做什麼」寄信', en: 'Send the letter from “What you can do”' },
  },

  faq: {
    title: { 'zh-TW': '常見問題', en: 'Questions people ask' },
    items: [
      {
        q: { 'zh-TW': '綠牌和白牌差在哪？', en: 'What is the difference between a green and a white plate?' },
        a: {
          'zh-TW': '白牌是普通重型，和 125cc 燃油機車一樣掛白牌；綠牌是普通輕型，比 125cc 小一級，比較便宜、跑得比較慢。中央補助的金額也依車種分級。計算會寫出你選的車是哪一種，和 125cc 是不是同一級。',
          en: 'A white plate is the heavy class, like a 125cc gasoline scooter; a green plate is the light class, one class below, cheaper and slower. Central subsidies are graded by class too. Every result says which class the model is and whether it matches a 125cc.',
        },
      },
      {
        q: { 'zh-TW': '補助什麼時候入帳？', en: 'When is the subsidy paid?' },
        a: {
          'zh-TW': '多數補助是買車以後申請、核准才匯進帳戶，買車當下可能要先付比較多。計算的每一行都寫了是在車行折抵，還是核准後入帳。',
          en: 'Most are claimed after purchase and paid into your account once approved, so you may pay more at the dealer first. Each line in a result says whether it comes off at the dealer or after approval.',
        },
      },
      {
        q: { 'zh-TW': '要報廢的車怎麼處理？', en: 'How do I scrap the scooter I am replacing?' },
        a: {
          'zh-TW': '通常由車行或回收業者代辦，報廢也有期限，留好報廢證明。要領環境部的獎勵，得先在媒合平台登錄，再買車。各縣市對出廠年月和設籍的規定不同，計算照你的出廠年月對。',
          en: 'A dealer or recycler usually handles it; scrapping has its own deadline, so keep the certificate. For the Ministry of Environment (MOENV) reward, register on its matching platform before buying. Cities and counties set their own rules on build date and registration; the calculator checks yours from the build date.',
        },
      },
      {
        q: { 'zh-TW': '換電的車，電池是誰的？', en: 'Who owns the battery on a swap scooter?' },
        a: {
          'zh-TW': '換電的車，電池是公司的：Gogoro 的電池服務合約（2025 年 7 月版）寫明，電池的所有權是公司的，你沒有所有權；Ionex 把方案叫「電池租賃」，電池是租來的。如果方案改了，或公司經營有變，你的車會怎樣，買之前請車行說清楚。',
          en: 'On a swap scooter the battery belongs to the company. Gogoro’s battery service contract (July 2025 version) says the company is the battery’s sole owner and you have no ownership of it; Ionex calls its plans battery leasing (電池租賃), so the battery is leased. Before buying, ask the dealer what happens to your scooter if plans change or the company runs into trouble.',
        },
      },
      {
        q: { 'zh-TW': '五年後兩輛車還值多少？', en: 'What are they worth after five years?' },
        a: { 'zh-TW': '二手價沒有算，兩種車都沒算。', en: 'We did not count resale value for either one.' },
      },
      {
        q: { 'zh-TW': '換電站離我近嗎？', en: 'Is there a swap station near me?' },
        a: { 'zh-TW': '買換電的車以前，先打開業者的換電站地圖，看家裡、公司和常走的路上有沒有站。各縣市有幾座站，我們沒有查。', en: 'Before buying a swap scooter, open the operator’s station map and check home, work and your usual route. We have not checked how many stations each county has.' },
        /** SPEC-FACTS §2 (econ-gogoro-stations-2026-11, econ-swap-station-maps): the count with its day, then the two maps. */
        count: { 'zh-TW': 'Gogoro 官網的資料（{date}）：一共 {stations} 座換電站，其中 {building} 個還在蓋。這是公司自己的數字。Ionex 有幾站，我們沒能讀到。', en: 'Gogoro’s own website data ({date}): {stations} swap stations, {building} of them still being built. That is the company’s own figure. We could not read how many stations Ionex has.' },
        gogoroMap: { 'zh-TW': 'Gogoro 換電站地圖', en: 'Gogoro station map (in Chinese)' },
        ionexMap: { 'zh-TW': 'Ionex 換電站地圖', en: 'Ionex station map (in Chinese)' },
      },
      {
        q: { 'zh-TW': '合約可以提前解約嗎？', en: 'Can I end a battery contract early?' },
        a: { 'zh-TW': '看方案。每個方案的綁約月數、開通電池的設定費和提前解約的代價，照業者公布的寫在下面：', en: 'It depends on the plan. Each plan’s contract length, battery activation fee and early-termination terms, as published:' },
      },
    ],
    /**
     * SPEC-FACTS §2 (license-plates-1 to -10, -15): which licence each electric class needs and its
     * plate, as a three-row table after items[0]; the plate colors are the Highway Bureau's 2017 table.
     */
    licence: {
      q: { 'zh-TW': '要考哪一種駕照？', en: 'Which license do I need?' },
      lead: { 'zh-TW': '電動機車照馬達的最大輸出馬力分級，駕照和車牌跟著級別走。', en: 'Electric scooters are classed by the motor’s maximum output; the license and the plate follow the class.' },
      cols: { cls: { 'zh-TW': '車種', en: 'Class' }, licence: { 'zh-TW': '可以騎的駕照', en: 'Licenses that cover it' }, plate: { 'zh-TW': '車牌', en: 'Plate' } },
      rows: [
        {
          cls: { 'zh-TW': '普通重型（白牌）：超過 {hpHeavy} 馬力、{hpLarge} 馬力以下', en: 'Ordinary heavy (white plate): over {hpHeavy} hp, up to {hpLarge} hp' },
          licence: { 'zh-TW': '普通重型機車駕照；大型重型的也可以', en: 'An ordinary heavy scooter license, or a large heavy one' },
          plate: { 'zh-TW': '白底黑字', en: 'Black on white' },
        },
        {
          cls: { 'zh-TW': '普通輕型（綠牌）：{hpLight} 到 {hpHeavy} 馬力；或不到 {hpLight} 馬力，但最高時速超過 {kmh} 公里', en: 'Ordinary light (green plate): {hpLight} to {hpHeavy} hp, or under {hpLight} hp with a top speed over {kmh} km/h' },
          licence: { 'zh-TW': '輕型機車或普通輕型機車駕照；普通重型、大型重型的也可以', en: 'A light or ordinary light scooter license, or an ordinary or large heavy one' },
          plate: { 'zh-TW': '綠底白字', en: 'White on green' },
        },
        {
          cls: { 'zh-TW': '小型輕型：不到 {hpLight} 馬力，最高時速 {kmh} 公里以下', en: 'Small light: under {hpLight} hp, top speed {kmh} km/h or less' },
          licence: { 'zh-TW': '小型輕型機車駕照；輕型、普通輕型、普通重型、大型重型的也可以', en: 'A small light scooter license, or any of the licenses above' },
          plate: { 'zh-TW': '白底紅字', en: 'Red on white' },
        },
      ],
      notes: [
        { 'zh-TW': '超過 {hpLarge} 馬力的是大型重型，要大型重型機車駕照；2017 年的號牌表上，電動大型重型機車是黃底黑字。', en: 'Over {hpLarge} hp is the large heavy class. It needs a large heavy scooter license, and in the 2017 plate table an electric large heavy scooter has black characters on yellow.' },
        { 'zh-TW': '只有小型輕型機車駕照的人，不能騎普通輕型。{carFrom}起新考到的汽車駕照，不能騎輕型機車。', en: 'A rider with only a small light license may not ride an ordinary light scooter. A car license first obtained on or after {carFrom} does not cover light scooters.' },
        { 'zh-TW': '外國人申請考駕照，要附經許可停留或居留 {months} 個月以上的證明；考輕型或普通重型機車駕照，不用做體能測驗。外國人登記新車要帶什麼證件，我們沒能查到。', en: 'A foreign national who applies to take the test must show permission to stay or reside for {months} months or more; the physical test is skipped for light and ordinary heavy scooter licenses. We could not find what papers a foreign national shows to register a new scooter.' },
      ],
    },
    /** rendered after items[1] (SPEC-MONEY §15.2): one line per calculator model with a held range */
    range: {
      q: { 'zh-TW': '電池能騎多遠？維修找誰？', en: 'How far does a battery go, and who services it?' },
      line: { 'zh-TW': '{model}：{range}', en: '{model}: {range}' },
      es1000: { 'zh-TW': 'ES-1000：電池 {kg} 公斤，可以提上樓充電；服務據點約 {outlets} 處。', en: 'ES-1000: the {kg} kg battery can be carried upstairs to charge; about {outlets} service outlets.' },
      other: { 'zh-TW': '其他車款的續航、電池重量和維修據點，我們沒有查。', en: 'For the other models we have not checked range, battery weight or service outlets.' },
    },
    /** the fact ev-vs-gasoline-ef-hsieh2018 with its short caveat (owner item O5) */
    plant: { q: { 'zh-TW': '把發電廠算進去呢？', en: 'And if you count the power plant?' } },
  },

  sources: {
    title: { 'zh-TW': '這一頁的出處', en: 'Sources for this page' },
    lead: { 'zh-TW': '計算用到的每一個數字，出處都在結果裡那一行旁邊。這裡列的是這一頁其他段落用到的資料。', en: 'Every figure the calculator uses has its source beside its line in the result. These are the facts and datasets on the page.' },
  },
});
