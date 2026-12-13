// Money-state copy shared by the home money chapter, the timeline (V19) and /electric/
// (blueprint 3.12 and 4.3). The state itself comes from src/lib/site-state.ts.
// Tokens: {city} {date} {n} are filled in the browser by src/lib/site-state.client.ts.

import { copy } from './_copy.ts';

export default copy({
  /** One status line per state. `static` is what a reader without JavaScript sees: true whenever it is read. */
  banner: {
    static: {
      'zh-TW': '2026 年的電動機車補助，最晚要在 2026 年 12 月 31 日前買車、領牌；線上申請多半到 2027 年 1 月 10 日。2027 年的方案，在我們 {date}查證時還沒有一項定案。',
      en: 'Every 2026 electric-scooter subsidy requires purchase and registration by December 31, 2026, at the latest; most online applications close on January 10, 2027. When we checked on {date}, nothing was confirmed for 2027.',
    },
    'A-no-city': {
      'zh-TW': '2026 年的補助最晚到 12 月 31 日。先選縣市，看你那裡還有沒有名額。',
      en: '2026 subsidies end by December 31 at the latest. Choose your city or county to see whether spots are left.',
    },
    'A-city-open': {
      'zh-TW': '{city}：還有名額（{date}查）。最晚 {cityDeadline}前買車、領牌。',
      en: '{city}: spots left (checked {date}). Buy and register by {cityDeadline} at the latest.',
    },
    'A-city-restricted': {
      'zh-TW': '{city}：剩下的名額只限汰舊換新或特定身分（{date}查）。最晚 {cityDeadline}前買車、領牌。',
      en: '{city}: the spots left are for scrap-and-replace or certain groups only (checked {date}). Buy and register by {cityDeadline} at the latest.',
    },
    // SPEC-MONEY §12.1: the two kinds of "not known" (quota.why), each with that county's own check date
    'A-city-unpublished': {
      'zh-TW': '{city}：補助還在受理；環保局沒有公布還剩多少名額（{date}）。最晚 {cityDeadline}前要買車、領牌。',
      en: '{city}: the subsidy is still open; the bureau does not publish how many spots are left (as of {date}). Buy and register by {cityDeadline} at the latest.',
    },
    'A-city-notchecked': {
      'zh-TW': '{city}：補助還在受理；還剩多少名額，我們查不到（{date}），可能已經用完，買之前先打電話問。最晚 {cityDeadline}前要買車、領牌。',
      en: '{city}: the subsidy is still open. We could not find out how many spots are left (as of {date}); they may be gone, so call before you buy. Buy and register by {cityDeadline} at the latest.',
    },
    'A-city-exhausted': {
      'zh-TW': '{city}的補助已在 {date}用完。中央補助到 12 月 31 日。',
      en: '{city}’s subsidy ran out on {date}. Central subsidies run to December 31.',
    },
    'A-city-ended': {
      'zh-TW': '{city}的補助已在 {date}截止。中央補助到 12 月 31 日。',
      en: '{city}’s subsidy closed on {date}. Central subsidies run to December 31.',
    },
    'A-city-unknown': {
      // SPEC-MONEY §12.2: lead with what is counted
      'zh-TW': '{city}：中央補助已經算進去。縣裡今年有沒有補助，我們查不到；請打電話問當地的環保局或縣市政府。',
      en: '{city}: central subsidies are already counted. We could not find out whether the county has its own subsidy this year; please call the local environmental protection bureau or county government.',
    },
    B: {
      'zh-TW': '買車期限過了。12 月 31 日前買車的人，線上申請多半到 1 月 10 日。',
      en: 'The purchase deadline has passed. If you bought by December 31, most online applications are open until January 10.',
    },
    C: {
      'zh-TW': '2026 年的補助結束了。2027 年的方案，還沒有一項定案（{date}查）。',
      en: 'The 2026 subsidies have ended. Nothing is confirmed for 2027 (checked {date}).',
    },
    D: {
      'zh-TW': '2027 年方案公布了（{date}查）。',
      en: 'A 2027 program has been announced (checked {date}).',
    },
  },
  /** Added to a city status once its check date is more than three weeks old. */
  stale: {
    'zh-TW': '這是 {date}查到的狀態，可能已經變了。下單前請再看一次官方頁面。',
    en: 'This was the status on {date} and it may have changed. Look at the official page again before you order.',
  },
  /** R10: only inside a verdict A panel, with the city status beside it. */
  dayCount: {
    'zh-TW': '{city}還有名額（{date}查）。最晚 12 月 31 日前買車、領牌，還有 {n} 天。',
    en: '{city} still has spots (checked {date}). Buy and register by December 31 at the latest: {n} days left.',
  },
  lastDay: {
    'zh-TW': '{city}還有名額（{date}查）。今天是買車、領牌的最後一天。',
    en: '{city} still has spots (checked {date}). Today is the last day to buy and register.',
  },
  /** The timeline strip (V19). */
  timeline: {
    label: { 'zh-TW': '補助時間軸', en: 'Subsidy timeline' },
    today: { 'zh-TW': '今天', en: 'Today' },
    purchaseDate: { 'zh-TW': '12 月 31 日', en: 'December 31' },
    purchase: { 'zh-TW': '中央補助：買車、領牌的最後期限', en: 'Central subsidy: last day to buy and register' },
    filingDate: { 'zh-TW': '1 月 10 日', en: 'January 10' },
    filing: { 'zh-TW': '線上申請截止（各縣市不同）', en: 'Online applications close (varies by city)' },
    nextDate: { 'zh-TW': '2027', en: '2027' },
    next: { 'zh-TW': '還沒有一項定案', en: 'Nothing confirmed' },
    nextConfirmed: { 'zh-TW': '新方案公布了', en: 'A new program is announced' },
    daysWithout: { 'zh-TW': '已經 {n} 天沒有定案', en: '{n} days with nothing confirmed' },
    past: { 'zh-TW': '已過', en: 'passed' },
    checked: { 'zh-TW': '{date}查', en: 'checked {date}' },
  },
  /** Home's price screen and /electric/: the dated list (SPEC-MONEY §10). */
  home: {
    /**
     * The dated list (SPEC-MONEY §10), which replaces the strip: one item per DateItem of
     * src/lib/money-answer.ts, in the wording true on the reader's day (datesOn()). {date} {apply}
     * by formatDate(); {county} the county's name; {month} the month number, {monthName} its
     * English name. The /electric/ opening prints all items; home's price screen prints them in its sheet.
     */
    dates: {
      'local-early': { 'zh-TW': '{date}：{county}自己的補助到這天；買車（要報廢的話，連報廢）都要在這天前完成', en: '{date}: {county}’s own subsidy ends. Buy (and scrap the scooter you are replacing, if any) by this date.' },
      'local-ended-papers': { 'zh-TW': '{county}自己的補助，買車期限已在 {date}結束；已經買了的人，文件要在 {apply}前送到。中央的補助還在。', en: '{county}’s own subsidy closed to new purchases on {date}; if you already bought, send the papers by {apply}. Central subsidies are still open.' },
      'local-ended': { 'zh-TW': '{county}自己的補助已在 {date}結束；中央的補助還在。', en: '{county}’s own subsidy closed on {date}. Central subsidies are still open.' },
      'gogoro-filing': { 'zh-TW': '{date}：Gogoro 說只幫忙申請經濟部補助到這天；要用今年的補助，現在就問車行。', en: '{date}: Gogoro says it will file the MOEA subsidy for you only until this date. To get this year’s subsidy, ask your dealer now.' },
      'gogoro-filing-after': { 'zh-TW': 'Gogoro 說 {date}以後不再幫忙申請經濟部補助；這裡還是算進去了，買之前先問車行由誰申請。', en: 'Gogoro says it stopped filing the MOEA subsidy for buyers on {date}. It is still counted here; before you buy, ask the dealer who will file it.' },
      // home's price screen prints one item under its figure (SPEC-MONEY §7.2), in one clause where the
      // list's sentence is longer; the full sentence stays in the screen's sheet
      'screen-local-early': { 'zh-TW': '{date}：{county}自己的補助到這天', en: '{date}: {county}’s subsidy ends' },
      'screen-local-ended': { 'zh-TW': '{county}自己的補助已在 {date}結束', en: '{county}’s subsidy ended {date}' },
      'screen-gogoro-filing': { 'zh-TW': '{date}：Gogoro 幫忙申請經濟部補助到這天', en: '{date}: Gogoro stops filing MOEA claims' },
      'screen-gogoro-filing-after': { 'zh-TW': 'Gogoro {date}起不再幫忙申請經濟部補助', en: 'Gogoro stopped MOEA filing on {date}' },
      // December 2026 re-check: with the dealer offers checked, the purchase deadline is often the screen's
      // one date; the en sentence wrapped to two lines at 360 px and grew the screen past site check 9
      'screen-purchase': { 'zh-TW': '{date}前買車、領牌，才領得到補助', en: 'Buy and register by {date} for subsidies' },
      'screen-purchase-others': { 'zh-TW': '{date}前買車、領牌，才領得到其他補助', en: 'Other subsidies: buy and register by {date}' },
      foreign: { 'zh-TW': '{date}：外籍人士申請經濟部補助的最後一天', en: '{date}: last day for foreign nationals to apply for the MOEA subsidy' },
      'promo-end': { 'zh-TW': '{date}：燃油機車的車行優惠結束', en: '{date}: gasoline-scooter dealer offers end' },
      'purchase-others': { 'zh-TW': '{date}前買車、領牌，才領得到其他補助', en: 'Buy and register by {date} to get the other subsidies.' },
      purchase: { 'zh-TW': '{date}前買車、領牌，才領得到補助', en: 'Buy and register by {date} to get the subsidies.' },
      // §10.4: from 1 December, while the gasoline scooter's dealer offers are not re-checked (sign of the price gap)
      promoLess: { 'zh-TW': '燃油機車 {month} 月的車行優惠我們還沒查，這裡先不算。車行的燃油機車可能更便宜，電動機車省下的錢可能比這裡少。', en: 'We have not checked gasoline-scooter dealer offers for {monthName} yet, so none are counted here. A dealer may sell the gasoline scooter for less, so the electric scooter’s saving may be smaller than shown.' },
      promoMore: { 'zh-TW': '燃油機車 {month} 月的車行優惠我們還沒查，這裡先不算。車行的燃油機車可能更便宜，電動機車多付的錢可能比這裡多。', en: 'We have not checked gasoline-scooter dealer offers for {monthName} yet, so none are counted here. A dealer may sell the gasoline scooter for less, so the electric scooter’s extra cost may be larger than shown.' },
      // en cut to one line at 360 px (home's price screen must stay within site check 9's 1020 px); the
      // full sentence (promoLess / promoMore) is in the screen's sheet
      promoShort: { 'zh-TW': '燃油機車 {month} 月的車行優惠還沒查，這裡先不算。', en: 'Not counted: {monthName} gasoline-scooter offers.' },
      // en kept short: home's monthly screen may not grow on the first day of a period (site check 9)
      promoUnder: { 'zh-TW': '（燃油機車 {month} 月的車行優惠還沒查）', en: ' ({monthName} dealer offers not checked)' },
      // §10.5: foreign nationals, with a link that ticks the box in the calculator
      foreignLine: { 'zh-TW': '外籍人士：經濟部補助要在 {date}前申請，有些縣市的補助只給本國籍；勾「我是外籍人士」再算一次。', en: 'Not a Taiwan (ROC) national? Apply for the MOEA subsidy by {date}. Some local subsidies are for nationals only, so check “I am a foreign national” and work it out again.' },
      foreignLineAfter: { 'zh-TW': '外籍人士：有些縣市的補助只給本國籍；勾「我是外籍人士」再算一次。', en: 'Not a Taiwan (ROC) national? Some local subsidies are for nationals only, so check “I am a foreign national” and work it out again.' },
    },
  },
});
