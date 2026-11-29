// /act/ — 我能做什麼 / What you can do (redesign brief 7.6, amendment 12.2; SPEC-PAGES §T). Six
// cards by who you are, one action on top of each; the measurement card; the letters below. Also the copy of
// the two print pages (brief 7.9): the school-gate poster (/print/poster/) and the one-page
// brief (/print/brief/), and the words drawn in lane J's pictures.
//
// Every number is a {token} filled from the registry or src/data/estimate.ts: never type one.
// Distance advice is qualitative only (brief 12.3). Riders are never blamed. The mask line on
// the walkers' card is the brief's own (12.2).

import { copy } from './_copy.ts';

export default copy({
  meta: {
    title: { 'zh-TW': '我能做什麼', en: 'What you can do' },
    /** The same text as share.og.act's description (SPEC-PAGES §T1). */
    description: {
      'zh-TW': '走路的人、家長和老師、騎車的人、在路口工作的人、學校和社區、民意代表：各自先做的一件事，還有寫好的信。',
      en: 'One first thing each for people who walk, parents and teachers, riders, people who work at intersections, schools and neighborhoods, and officials, with letters ready to send.',
    },
  },
  hero: {
    eyebrow: { 'zh-TW': '我能做什麼', en: 'What you can do' },
    title: { 'zh-TW': '從你站的地方|做起', en: 'Start from |where you stand' },
    deck: {
      'zh-TW': '找到適合你的卡片。每張卡片最上面那一件，最值得先做；不買車，也有事可以做。',
      en: 'Find the card that fits you. The first thing on each card is the one most worth doing, and even if you are not buying a scooter, there is something you can do.',
    },
    jump: { 'zh-TW': '我是', en: 'Find your card' },
  },
  /** Number formats used by the page (kept here so check-copy reads them). */
  fmt: {
    /** an amount of money (SPEC-MONEY §16.2) */
    ntd: { 'zh-TW': '{n} 元', en: 'NT${n}' },
    wan: { 'zh-TW': '{n} 萬', en: '{n}' },
    target: { 'zh-TW': '{year} 年 {pct}%', en: '{pct}% by {year}' },
    listSep: { 'zh-TW': '、', en: ', ' },
    ppbRange: { 'zh-TW': '約 {lo} 到 {hi} ppb', en: 'about {lo} to {hi} ppb' },
  },
  first: { 'zh-TW': '先做這一件', en: 'Do this first' },
  more: { 'zh-TW': '還可以做', en: 'You can also' },
  why: { 'zh-TW': '為什麼', en: 'Why' },
  /** The sheet heading SPEC-GLOSSARY §5 fixes for every "keep in mind" block. */
  careful: { 'zh-TW': '要注意的地方', en: 'Keep in mind' },

  walk: {
    title: { 'zh-TW': '我走路', en: 'I walk' },
    jump: { 'zh-TW': '走路的人', en: 'I walk' },
    top: {
      'zh-TW': '等紅燈的時候，離機車遠一點，別站在車陣正後方。',
      en: 'At a red light, stand farther from the scooters, not right behind them.',
    },
    topWhy: {
      'zh-TW': '排氣管離地很低（交通部運輸研究所的電腦模擬，設在離地 {cm} 公分），廢氣就排在腳邊。離排氣管遠一點，通常比較淡；差多少要看風，沒有準確的數字。',
      en: 'Tailpipes sit low (the Institute of Transportation’s computer simulation puts them {cm} cm off the ground), so the exhaust comes out by your feet. Farther from the tailpipe it is usually thinner; how much depends on the wind, and there is no exact figure.',
    },
    mask: {
      'zh-TW': '日常的口罩擋不住廢氣裡的氣體；能做的是別站在車陣正後方。',
      en: 'No everyday mask stops the gases in exhaust; what you can do is not stand right behind the scooters.',
    },
    maskLink: { 'zh-TW': '口罩擋得住廢氣嗎？', en: 'Does a mask stop exhaust?' },
    route: { 'zh-TW': '有得選的時候，走車少一點的路。', en: 'Where you have a choice, take the street with less traffic.' },
    routeWhy: {
      'zh-TW': '台北一項研究裡，走巷弄小路的那條路線，尖峰時段的苯少了 {benzene}%，PM2.5 少了 {pm25}%。',
      en: 'In a Taipei study, the route along side streets and alleys had {benzene}% less benzene and {pm25}% less PM2.5 at rush hour.',
    },
    keepWalking: { 'zh-TW': '繼續走路。我們沒有要你少走。', en: 'Keep walking. We are not asking you to walk less.' },
    keepWalkingWhy: {
      'zh-TW': '有一項研究追蹤台灣的大人：不管 PM2.5 高或低，有規律運動的人，死亡風險都比較低（各種來源的 PM2.5 都算在內）。',
      en: 'In a study of Taiwanese adults, people who exercised regularly had a lower risk of death at every level of PM2.5 (from all sources).',
    },
    smoky: {
      'zh-TW': '看到排煙的機車（烏賊車），任何人都可以檢舉；被檢舉的車一定要去檢驗，檢舉人的身分保密。',
      en: 'Anyone can report a smoky scooter. A reported scooter must then be inspected, and the local environmental protection bureau keeps the reporter’s identity confidential.',
    },
    smokyLink: { 'zh-TW': '看法條', en: 'See the law' },
    /**
     * SPEC-FACTS §2 (report-smoky): the national route as a short how-to, in the order a reader
     * does it. {mb} report-smoky-what-to-send, {days} report-smoky-how-to, the rewards
     * report-smoky-taipei and -kaohsiung, {phone} Penghu's bureau (econ jurisdictions penghu).
     */
    report: {
      title: { 'zh-TW': '怎麼檢舉，一步一步來', en: 'How to report one, step by step' },
      steps: [
        {
          'zh-TW': '拍下來：照片或影片要拍清楚車牌，也拍到路標、門牌或招牌，看得出在哪裡。想領獎金，要拍到車子正在騎，不要拍停著不動、或剛起步的時候。不要在橋上拍。',
          en: 'Take a photo or a video. The plate must be clear, and a road sign, house number or store sign should show where you were. For a reward, film the scooter while it is moving, not while it is standing still or just pulling away. Do not film from a bridge.',
        },
        {
          'zh-TW': '上環境部的「烏賊車檢舉網站」，按「我要檢舉」，在網路上填。每段影片不能超過 {mb}MB。',
          en: 'Go to the Ministry of Environment’s smoky vehicle reporting site (烏賊車檢舉網站), choose 我要檢舉 (file a report) and fill it in online. Each video can be up to {mb} MB.',
        },
        {
          'zh-TW': '寫上你的名字和聯絡方式。你的身分會保密，但匿名的不一定算：台北市不受理匿名檢舉，高雄市匿名的不發獎金。',
          en: 'Give your name and a way to reach you. Your identity is kept confidential, but an anonymous report may not count: Taipei does not accept them, and Kaohsiung pays no reward for them.',
        },
        {
          'zh-TW': '看到排煙的那個縣市的環保局會處理，通知車主去驗車。審查、通知、發獎金，一般大約要 {days} 個工作天。',
          en: 'The environmental bureau of the city or county where you saw the smoke handles it and tells the owner to have the scooter tested. Review, the notice and any reward usually take about {days} working days.',
        },
      ],
      link: { 'zh-TW': '打開烏賊車檢舉網站', en: 'Open the reporting site (in Chinese)' },
      reward: {
        'zh-TW': '有些縣市發獎金。台北市：被檢舉的車接到通知去檢驗，你的照片或影片也符合規定，每件發 {taipei}。高雄市：要等罰款確定、收到以後，每件發 {kaohsiung}。兩市都要在看到的那天起 {days} 天內檢舉，也要提供身分證字號。其他縣市的金額，我們沒有查。',
        en: 'Some places pay a reward. Taipei pays {taipei} a case once the scooter is called in for a test and your photos or video meet its rules. Kaohsiung pays {kaohsiung} once the fine is final and paid. In both, report within {days} days of seeing the scooter and give your national ID number. We have not checked the amounts elsewhere.',
      },
      penghu: {
        'zh-TW': '在澎湖：澎湖縣還沒有公告檢舉辦法，請直接打電話給澎湖縣環保局。',
        en: 'Penghu has not published reporting rules yet, so call the Penghu County Environmental Protection Bureau.',
      },
    },
    /** /en/act/ only, after the first NT$ amount (SPEC-FACTS §2, central bank rate): {ntd} = NT$1,000, {usd} rounded to the dollar, {date} the rate's day. */
    scale: {
      'zh-TW': '換算參考：{ntd}約 {usd} 美元（中央銀行 {date}的匯率）。',
      en: 'For scale: {ntd} is about US${usd}, at the Central Bank’s rate on {date}.',
    },
    share: { 'zh-TW': '把這個網站傳到 LINE 群組。', en: 'Send this site to a LINE group.' },
    lineTitle: { 'zh-TW': '可以直接傳的一段話', en: 'A message you can send as it is' },
    /**
     * The reader's own message to family (merge ruling M88): one plain, warm sentence on what the site helps
     * with, then the link. It no longer echoes home's old opener (那個味道，你也聞過) and does not carry the
     * opener's joke either; main-path rules bind it.
     */
    line: {
      'zh-TW': '這個網站用圖講清楚等紅燈時我們吸進了什麼、可以怎麼做，還有換電動機車要花多少錢，有空看看：{url}',
      en: 'This site shows in pictures what we breathe at a red light, what we can do about it, and what an electric scooter costs — take a look when you have a minute: {url}',
    },
    lineShare: { 'zh-TW': '用 LINE 傳', en: 'Send with LINE' },
    copy: { 'zh-TW': '複製這段話', en: 'Copy the message' },
    /** /en/act/ only: the Chinese message, with the Chinese site's address (SPEC-PAGES §T5). */
    copyZh: { 'zh-TW': '複製中文版的訊息（連到中文網站）', en: 'Copy the Chinese message (links to the Chinese site)' },
  },

  parents: {
    title: { 'zh-TW': '我是家長或老師', en: 'I’m a parent or teacher' },
    jump: { 'zh-TW': '家長或老師', en: 'I’m a parent or teacher' },
    top: {
      'zh-TW': '帶小孩等紅燈的時候，離機車遠一點，別站在車陣正後方。',
      en: 'With a child at a red light, stand farther from the scooters, not right behind them.',
    },
    topWhy: {
      'zh-TW': '排氣管和嬰兒車裡的寶寶，都不到一公尺高。照體重算，小孩吸進的空氣是大人的 {lo} 到 {hi} 倍。',
      en: 'The tailpipe and a baby in a stroller are both less than a meter off the ground. For their body weight, children breathe {lo} to {hi} times as much air as adults.',
    },
    poster: { 'zh-TW': '把校門口海報印出來，貼在接送孩子的地方。', en: 'Print the school-gate poster and put it up where children are dropped off.' },
    posterLink: { 'zh-TW': '打開海報', en: 'Open the poster' },
    /** /en/act/ only, under each "Open the poster" (SPEC-PAGES §T5). */
    posterZh: { 'zh-TW': '打開中文海報（給台灣的校門口）', en: 'Open the Chinese poster (for a Taiwanese school gate)' },
    film: { 'zh-TW': '和孩子一起看短片，看廢氣排在多高的地方。', en: 'Watch the film with your children and see how low the exhaust comes out.' },
    filmLink: { 'zh-TW': '看短片', en: 'Watch the film' },
    /** SPEC-FACTS §2 (idling-school): the school letter below, with the idling rule told honestly. */
    school: {
      'zh-TW': '請學校在接送的地方立一塊牌子，提醒家長停著等的時候熄火；寫好的信在下面。',
      en: 'Ask the school for a sign where children are picked up, reminding parents to switch off while they wait; there is a letter ready below.',
    },
    schoolLink: { 'zh-TW': '給學校的信', en: 'The letter to the school' },
    child: { 'zh-TW': '想多知道一點：小孩在路口吸到什麼。', en: 'To find out more: what a child breathes at the intersection.' },
    childLink: { 'zh-TW': '我的小孩呢？', en: 'What about my child?' },
    /** SPEC-PAGES §T4: a lesson for teachers. {cm} as walk.topWhy (iot-exhaust-height-assumption). */
    classTitle: { 'zh-TW': '給老師：一堂量一量的課', en: 'For teachers: a measuring lesson' },
    class: {
      'zh-TW': '帶學生拿捲尺量一量：停好的機車，排氣管離地多高？你的鼻子多高？嬰兒車裡的寶寶多高？',
      en: 'Take a tape measure with your class: how high off the ground is the tailpipe of a parked scooter? Your nose? A baby in a stroller?',
    },
    classAnswer: {
      'zh-TW': '量完對照看看：交通部運輸研究所的電腦模擬，把排氣管設在離地 {cm} 公分；嬰兒車裡的寶寶，也不到一公尺高。',
      en: 'Then compare: the Institute of Transportation’s computer simulation puts a tailpipe {cm} cm off the ground, and a baby in a stroller is under a meter high too.',
    },
    takeHome: {
      'zh-TW': '回家作業：等紅燈的時候，離機車遠一點，別站在車陣正後方；把校門口海報給家人看。',
      en: 'Homework: at a red light, stand farther from the scooters, not right behind them, and show your family the school-gate poster.',
    },
  },

  /** SPEC-PAGES §T2: people who work at an intersection all day. */
  work: {
    title: { 'zh-TW': '我整天在路口工作', en: 'I work at an intersection all day' },
    jump: { 'zh-TW': '在路口工作的人', en: 'I work at an intersection' },
    sub: { 'zh-TW': '攤販、執勤的交通警察', en: 'Street vendors, police officers on duty' },
    top: {
      'zh-TW': '站崗、擺攤的位置，離機車遠一點，別站在車陣正後方。',
      en: 'Wherever you stand or set up, keep farther from the scooters, not right behind them.',
    },
    /** {times} = the EstimateValue of sim.benzene.stay1hTimes; topCare carries the rest, directly under it. */
    topWhy: {
      'zh-TW': '推估：在路口待上一小時、風一直從機車吹來（很少見）時，機車加進來的苯，一小時平均可能是美國加州 1 小時參考值的{times}。這不是在說等一個紅燈的人。',
      en: 'Estimate: for someone who stays an hour at the intersection with the wind from the scooters the whole time (rare), the benzene the scooters add can average {times} California’s 1-hour reference level. This is not about someone waiting at one red light.',
    },
    /** {h} {eLo} {eHi}: sim.benzene.referenceBasis_h and emissionUncertain. */
    topCare: {
      'zh-TW': '這個參考值是用 {h} 小時的資料訂的；機車廢氣裡有多少苯，可能差到 {eLo} 到 {eHi} 倍；把所有不確定都算進去，範圍從低於參考值到好幾倍。「待一小時」是同一個電腦模擬的紅燈，一個接一個算的；成分比例來自舊型機車，新型可能不同。超過參考值，不等於證明有害。',
      en: 'That reference was set from {h}-hour data, and the amount of benzene in scooter exhaust could be off {eLo}- to {eHi}-fold; counting every uncertainty, the range runs from below the reference level to several times above it. “An hour” is the same simulated red light, one after another, and the mix of chemicals comes from tests of older scooters; newer ones may differ. Being above a reference level is not proof of harm.',
    },
    more: [
      {
        /** {people} {n95} {medical}: mask-ilosh-taiwan, so its caveat (the score is not a percentage) has its numbers beside it (r3b finding 9) */
        'zh-TW': '日常的口罩擋不住廢氣裡的氣體。想少吸一點微粒，選頭帶式、戴得密合的 N95：勞安所找 {people} 位大人實測，頭帶式 N95 的防護分數是 {n95}，一般醫用口罩是 {medical}。',
        en: 'No everyday mask stops the gases in exhaust. To breathe fewer particles, choose a headband N95 that seals well: in a test of {people} adults by Taiwan’s occupational-safety institute, a headband N95 scored {n95} and an ordinary surgical mask {medical}.',
      },
      {
        'zh-TW': '請你的工作單位或議員，請人在你站的路口量一次；下面有寫好的信。',
        en: 'Ask your employer, or your councilor, to have the intersection where you stand measured; there is a letter ready below.',
      },
    ],
  },

  ride: {
    title: { 'zh-TW': '我騎車', en: 'I ride a scooter' },
    jump: { 'zh-TW': '騎車的人', en: 'I ride a scooter' },
    // SPEC-MONEY §16.2
    top: { 'zh-TW': '準時定檢、該修就修。換下一輛之前，先算算電動機車要花多少。', en: 'Have your scooter inspected on time and fix what fails. Before you buy your next one, work out what an electric scooter would cost.' },
    /** badge 官方: {age} and {fine} from the fee data (fees.inspection); it says "fee", not "free": repairs are not covered */
    inspect: {
      'zh-TW': '定檢的檢驗費不用你出：出廠滿 {age} 年的燃油機車每年驗一次，費用由環境部空污基金付；過期沒驗，罰 {fine}。',
      en: 'Your inspection fee is covered: gasoline scooters {age} or more years old are inspected once a year, and the Ministry of Environment’s air-pollution fund pays the fee. Skip it and the fine is {fine}.',
    },
    /**
     * SPEC-FACTS §2 (report-smoky-19 to -21, SPEC-MONEY N12): the official station finder and the
     * email reminder, under the inspection line (scooter-inspection-finders, scooter-inspection-rules).
     */
    inspectFind: {
      'zh-TW': '沒收到通知，也可以帶行車執照直接去驗。最近的定檢站，在環境部的「定檢站查詢」找；想在該驗以前收到電子郵件提醒，可以登記「使用中車輛 E 定通」。',
      en: 'No notice in the mail? You can still take your scooter’s registration (行車執照) to a test station. Find the nearest one with MOENV’s station finder (定檢站查詢), and to get an email before your test is due, sign up for its reminder service (使用中車輛 E 定通).',
    },
    inspectFindLink: { 'zh-TW': '定檢站查詢', en: 'Find a test station (in Chinese)' },
    inspectNoticeLink: { 'zh-TW': '使用中車輛 E 定通', en: 'Email reminders (in Chinese)' },
    topWhy: {
      'zh-TW': '定檢時排氣讀數最高的一成機車，讀數加起來占了全部的{share}。修好一輛，路口就少一大團。',
      en: 'At inspection, the highest tenth of exhaust readings adds up to {share} of all the readings. Fix one of those scooters, and a big cloud leaves the intersection.',
    },
    calc: { 'zh-TW': '去車行之前，先到「換電動」算一次。', en: 'Before you go to the dealer, work it out on Go electric.' },
    calcLink: { 'zh-TW': '算算看', en: 'Calculate my cost' },
    twoStroke: {
      'zh-TW': '家裡如果還有二行程機車，把它報廢。全台灣的二行程機車，在 {year} 年已降到 {count}輛以下。',
      en: 'If your household still has a two-stroke scooter, scrap it. By {year}, Taiwan had {count} or fewer two-strokes left.',
    },
    idle: {
      'zh-TW': '我們不要求你在紅燈時熄火：熄火再發動，廢氣是多是少，研究結果不一致。',
      en: 'We don’t ask you to switch off at red lights: studies disagree on whether restarting gives off more than switching off saves.',
    },
    /** SPEC-PAGES §T8 (x-comprehensive-22): {n} {hc} from phase-ratios-tsai2017, {y} {pct} from inspection-2025. */
    older: {
      'zh-TW': '排放標準比較早的機車，排得比較多：台灣實驗室測了 {n} 輛四行程機車，比較新的五期車，每公里排的碳氫化合物（大多是油氣），約是三期車的 {hc} 倍。{y} 年以前出廠的二行程機車，接到定檢通知，只有 {pct}% 來驗。',
      en: 'Scooters built to older emission standards give off more: in Taiwanese lab tests of {n} four-stroke scooters, the newer Phase 5 machines gave off about {hc} times the hydrocarbons (mostly fuel vapor) per kilometer of Phase 3 ones. Of two-strokes built in {y} or earlier, only {pct}% came in when called for inspection.',
    },
    olderLink: { 'zh-TW': '算算看換電動', en: 'Work out the cost of going electric' },
    rider: {
      'zh-TW': '你也在這一團裡：排在後面的時候，前面就是別人的排氣管。這不是誰的錯。',
      en: 'You are in the exhaust too: when you wait behind other scooters, someone else’s tailpipe is right in front of you. This is nobody’s fault.',
    },
    riderLink: { 'zh-TW': '騎車的人呢？', en: 'What about the rider?' },
  },

  community: {
    title: { 'zh-TW': '我在學校或社區', en: 'I’m with a school or neighborhood' },
    jump: { 'zh-TW': '學校或社區', en: 'I’m with a school or neighborhood' },
    top: { 'zh-TW': '在校門口貼一張海報，讓等紅燈的家長和孩子看到。', en: 'Put a poster up at the school gate, where parents and children wait at the light.' },
    topLink: { 'zh-TW': '打開海報', en: 'Open the poster' },
    charge: { 'zh-TW': '請管委會讓住戶在停車場幫電動機車充電。', en: 'Ask your building committee to let residents charge electric scooters in the parking garage.' },
    chargeLink: { 'zh-TW': '給管委會的信', en: 'The note to the committee' },
    crossing: {
      'zh-TW': '請縣市把學校旁的路口，列入行人友善區。也請試辦把待轉區退得更遠，改之前、改之後都量一次路口的空氣。',
      en: 'Ask the city to include the intersection by the school in a pedestrian-friendly zone, and to trial moving the turn box farther back, measuring before and after.',
    },
    crossingWhy: {
      'zh-TW': '標線規則寫的是待轉區和斑馬線之間要留 {gap} 公分以上；在不影響行人安全的時候，路口可以調整。',
      en: 'The marking rules ask for at least {gap} cm between the turn box and the crosswalk; an intersection may adjust this where it does not affect pedestrian safety.',
    },
    /** SPEC-FACTS §2 (idling-school-13 to -19): the 1999 lines of the five cities whose own pages were confirmed; {line} = 1999. */
    city1999: {
      'zh-TW': '也可以打 {line}：台北市、新北市、台中市、台南市、高雄市的 {line}，都受理陳情，也能請市府派人處理。其他縣市，我們沒有查。',
      en: 'You can ask by phone: in Taipei, New Taipei, Taichung, Tainan and Kaohsiung, call {line} to make a request or ask the city to send someone. We have not checked other places.',
    },
    /**
     * SPEC-FACTS §2 (idling-school, SPEC-PAGES N-P9): the idling rule, honestly: what it covers at
     * the school gate and what it does not (the red light). {min} {hot} idling-regulation, {lo} {hi}
     * apca-idling-fine, the heavier fine apca-school-heavier-fines. Never "legal" or "against the
     * rules" for a red light (claims rule r1-idling-legality).
     */
    call1999: { 'zh-TW': '打 {line}', en: 'Call {line}' },
    /** The ask, above the rule (fix pass, reader finding 18): the rule itself is the detail below it. */
    idleDo: { 'zh-TW': '請學校提醒接送的家長：停著等的時候要熄火。', en: 'Ask the school to remind parents to switch off while they wait at pick-up.' },
    idle: {
      'zh-TW': '校門口停著等孩子的時候，有一條規定可以用：車子停著等、引擎一直開著超過 {min} 分鐘，就要熄火，燃油機車也算。不熄火，可以罰 {lo}到 {hi}；影響到學校的，法律說要從重處罰。這條規定不是為紅燈寫的：在車道上因為交通管制或塞車停下來的，不算在內；預報超過攝氏 {hot} 度的熱天、下雨，或有人正在上下車的時候，也不算。',
      en: 'At the school gate, where parents wait for their children with the engine running, there is a rule you can point to: a vehicle parked and waiting with its engine running for more than {min} minutes must switch it off, and gasoline scooters count. The fine is {lo} to {hi}, and the law says fines must be heavier where a school is affected. The rule is not written for red lights: vehicles stopped in the road by traffic control or congestion are left out, and so are days forecast above {hot} °C, rain, and moments when someone is getting on or off.',
    },
    idleLink: { 'zh-TW': '給學校的信：請學校立熄火提醒牌', en: 'A letter asking the school for a switch-off sign' },
    notice: {
      'zh-TW': '在公布欄貼上定檢的日期，辦一場二行程機車報廢活動。',
      en: 'Post the inspection dates on the bulletin board, and hold a scrapping drive for old two-stroke scooters.',
    },
  },

  policy: {
    title: { 'zh-TW': '我是民意代表或公務員', en: 'I’m a councilor or an official' },
    jump: { 'zh-TW': '民意代表或公務員', en: 'I’m a councilor or official' },
    top: { 'zh-TW': '公布 {nextYear} 年的補助方案，一次講清楚好幾年。', en: 'Publish the {nextYear} subsidy program, setting out several years at a time.' },
    // SPEC-MONEY §16.1: by money phase (static: true whenever it is read, for readers without JavaScript)
    topWhy: {
      static: {
        'zh-TW': '我們 {checked}查證時，{nextYear} 年的補助還沒有一項定案。想換車的人，要先拿到數字才能算。',
        en: 'When we checked on {checked}, nothing was confirmed for {nextYear}. People thinking of switching need the figures before they can do the math.',
      },
      A: {
        'zh-TW': '{nextYear} 年的補助，還沒有一項定案；環境部只預告了一份草案，還沒有生效。想換車的人，要先拿到數字才能算。',
        en: 'Nothing is confirmed for {nextYear} yet; the Ministry of Environment (MOENV) has only pre-announced a draft, which is not yet in force. People thinking of switching need the figures before they can do the math.',
      },
      BC: {
        'zh-TW': '{nextYear} 年已經開始，購車補助還沒有定案（{checked}查）。想換車的人，要先拿到數字才能算。',
        en: '{nextYear} has begun and the purchase subsidy is still not settled (checked {checked}). People thinking of switching need the figures before they can do the math.',
      },
      D: { 'zh-TW': '{nextYear} 年已經有補助公布；想換車的人，可以先算算看。', en: 'Some {nextYear} subsidies have been published; if you are thinking of switching, you can work out the sums now.' },
    },
    /** ask 1 by money phase (SPEC-MONEY §16.1); the wording of the asks themselves is owner item O3 */
    askFirst: {
      A: { 'zh-TW': '在 {deadline}之前，公布 {nextYear} 年的補助，而且一次講清楚好幾年。', en: 'Before {deadline}, publish the {nextYear} subsidies, and lay out several years at once.' },
      BC: { 'zh-TW': '{nextYear} 年已經開始，購車補助還沒有定案（{checked}查）。請盡快公布，而且一次講清楚好幾年。', en: '{nextYear} has begun and the purchase subsidy is still not settled (checked {checked}). Publish it now, and lay out several years at once.' },
      D: { 'zh-TW': '{nextYear} 年已經有補助方案公布（{checked}查）。請一次講清楚之後幾年。', en: 'Some {nextYear} subsidies have been published (checked {checked}). Now lay out the years after that.' },
    },
    asksTitle: { 'zh-TW': '我們對政府的六個要求', en: 'Six asks of government' },
    asksLead: {
      'zh-TW': '依急迫程度排列。每一項後面，是我們建議負責的機關。',
      en: 'In order of urgency. After each one is the agency we suggest should lead.',
    },
    to: { 'zh-TW': '建議找', en: 'Suggested agency' },
    position: { 'zh-TW': '這是我們的立場，不是研究發現。', en: 'This is our position, not a research finding.' },
    asks: [
      {
        // ask 1 is printed by phase from askFirst below; this is its no-JavaScript form (true on any date)
        ask: { 'zh-TW': '公布 {nextYear} 年的補助，而且一次講清楚好幾年。', en: 'Publish the {nextYear} subsidies, and lay out several years at once.' },
        to: { 'zh-TW': '經濟部產業發展署（購車補助）、環境部（汰舊）、各縣市環保局', en: 'Industrial Development Administration, Ministry of Economic Affairs (purchase subsidy); Ministry of Environment (scrapping); city environmental protection bureaus' },
      },
      {
        ask: {
          'zh-TW': '到紅燈路口量行人吸到的空氣。在大人和嬰兒車的高度，分紅燈和綠燈，量苯（ㄅㄣˇ）等苯系物和超細微粒。原始資料要公開。本站的推估可以拿來對照。',
          en: 'Measure what pedestrians breathe at red lights: at adult and stroller height, by red and green, for benzene, toluene, ethylbenzene and xylenes (BTEX) and ultrafine particles, and publish the raw data. Our estimate is there to compare against.',
        },
        to: { 'zh-TW': '環境部、各縣市環保局、交通部運輸研究所', en: 'Ministry of Environment, city environmental protection bureaus, the Institute of Transportation' },
      },
      {
        ask: {
          'zh-TW': '找到每 {total} 輛接到通知、卻沒來定檢的那 {absent} 輛，也讓剩下的二行程機車退場。',
          en: 'Follow up the {absent} in every {total} scooters that are called for inspection and do not come, and retire the two-strokes still left.',
        },
        to: { 'zh-TW': '環境部、各縣市環保局', en: 'Ministry of Environment, city environmental protection bureaus' },
      },
      {
        ask: {
          'zh-TW': '回到自己訂的目標：{year} 年新領牌的機車，只有 {share}% 是電動的，目標是 {target}%。請說清楚差距怎麼補。',
          en: 'Get back on track for the target you set: in {year}, {share}% of newly registered scooters were electric, against a target of {target}%. Say how the gap will close.',
        },
        to: { 'zh-TW': '行政院、國家發展委員會（淨零路徑）', en: 'The Executive Yuan; the National Development Council (net-zero pathway)' },
      },
      {
        ask: {
          'zh-TW': '學校旁的路口先改。試辦把待轉區退得更遠，改之前、改之後都量一次路口的空氣。量到了，再說有沒有好處。',
          en: 'Start with the intersections by schools: trial moving the turn box farther back, measure before and after, and claim a benefit only once it is measured.',
        },
        to: { 'zh-TW': '交通部（道路交通標誌標線號誌設置規則）、各縣市交通局', en: 'Ministry of Transportation and Communications (road marking rules); city transport departments' },
      },
      {
        ask: {
          'zh-TW': '讓電動機車每個月的開銷也划算，公寓也充得到電。補助不只補買車，也照顧騎得少的人。公寓大廈要有清楚的充電辦法。',
          en: 'Make running an electric scooter good value each month too, and make charging possible in apartments. Subsidies should not only cover buying the scooter but also help people who ride little. Apartment buildings need clear rules for charging.',
        },
        to: { 'zh-TW': '經濟部、內政部國土管理署（公寓大廈管理條例）', en: 'Ministry of Economic Affairs; Ministry of the Interior, National Land Management Agency (apartment buildings)' },
      },
    ],
    chart: {
      title: { 'zh-TW': '新領牌的機車裡，|電動的有多少', en: 'How many new scooters |are electric' },
      subtitle: { 'zh-TW': '每年新領牌機車中電動機車的比例，和淨零路徑的目標', en: 'Electric share of newly registered scooters each year, against the net-zero pathway’s targets' },
      chart: { 'zh-TW': '電動機車占新領牌機車的比例', en: 'Electric share of new scooter registrations' },
      desc: {
        'zh-TW': '{y1} 年是 {s1}%，{y2} 年只剩 {s2}%；目標是 {targets}。',
        en: '{s1}% in {y1}, down to {s2}% in {y2}; the targets are {targets}.',
      },
      actual: { 'zh-TW': '實際的比例', en: 'Actual share' },
      target: { 'zh-TW': '目標', en: 'Target' },
      year: { 'zh-TW': '年份', en: 'Year' },
    },
  },

  measure: {
    title: { 'zh-TW': '爭取實際量測', en: 'Ask for real measurements' },
    jump: { 'zh-TW': '想請人來量', en: 'I want it measured' },
    body: {
      'zh-TW': '本站的數字是推估。請環保局或大學，在機車多的路口量。要在大人和嬰兒車的高度，分紅燈和綠燈量。量出來的結果，不管高低，我們都會登出來。',
      en: 'Our figures are an estimate. Ask an environmental bureau or a university to measure at a busy intersection, at adult and stroller height, by red and green. Whatever it shows, high or low, we will publish it.',
    },
    link: { 'zh-TW': '要量什麼、寫信請人來量', en: 'What to measure, and a letter asking for it' },
  },

  letters: {
    title: { 'zh-TW': '可以直接寄的信', en: 'Letters ready to send' },
    lead: { 'zh-TW': '填上幾個空格，複製下來，貼進機關的線上信箱，或用你的電子郵件寄。', en: 'Fill in a few blanks, then copy the letter into an agency’s online form, or send it from your own email.' },
  },
  letter: {
    title: { 'zh-TW': '寫給議員的信', en: 'A letter to your councilor' },
    lead: {
      'zh-TW': '這封信放的是六個要求裡最急的兩個。議員的服務處多半收電子郵件，也可以印出來寄。',
      en: 'This letter carries the two most urgent of the six asks. Most councilors’ offices take email; you can also print it and mail it.',
    },
    /** SPEC-PAGES §T7, above the fields. No address is given: none is in src/data (N-P4). */
    find: {
      'zh-TW': '不知道你的議員是誰？到你住的縣市議會網站，找「議員」名單，照你住的選區找。',
      en: 'Don’t know who your councilor is? On your city or county council’s website, open the list of councilors and find your district.',
    },
    /**
     * SPEC-FACTS §2 (idling-school-20, -21; SPEC-PAGES N-P4): the two council list pages that were
     * confirmed, with what each lists; {date} = the end of the council term (lines-checked).
     */
    findExamples: {
      'zh-TW': '兩個例子：高雄市議會的「本屆議員聯絡資訊」，列了每位議員的電話和通訊地址，有些也列了電子郵件；台中市議會的議員一覽表，只列名字。這一屆的任期到 {date}，選舉以後名單會換。',
      en: 'Two examples: the Kaohsiung City Council’s contact page gives each councilor’s phone and mailing address, and an email for some; the Taichung City Council’s list gives names only. This council term ends on {date}, and the lists change after the elections.',
    },
    findKaohsiung: { 'zh-TW': '高雄市議會：本屆議員聯絡資訊', en: 'Kaohsiung City Council: contact page' },
    findTaichung: { 'zh-TW': '台中市議會：議員一覽表', en: 'Taichung City Council: list of councilors' },
    /** /en/act/ only (SPEC-PAGES §T5): the Chinese letter is the one to send. */
    sendChinese: {
      'zh-TW': '寄中文版：議員服務處用中文辦公。',
      en: 'Send the Chinese version: councilors’ offices work in Chinese. The English below says the same thing.',
    },
    cityHintSend: { 'zh-TW': '例如：新北市', en: 'In Chinese if you can, for example 新北市' },
    readingTitle: { 'zh-TW': '中文信的內容', en: 'What the Chinese letter says' },
    copyZh: { 'zh-TW': '複製中文版的信', en: 'Copy the Chinese letter' },
    mailZh: { 'zh-TW': '用我的電子郵件寄（中文版）', en: 'Open in my email (Chinese letter)' },
    fields: { 'zh-TW': '寄給誰、你是誰', en: 'Who it is to, and who you are' },
    name: { 'zh-TW': '議員姓名', en: 'Councilor’s name' },
    city: { 'zh-TW': '你住的縣市', en: 'Your city or county' },
    cityHint: { 'zh-TW': '例如：新北市', en: 'For example: New Taipei' },
    sender: { 'zh-TW': '你的名字', en: 'Your name' },
    contact: { 'zh-TW': '聯絡方式（電話或電子郵件）', en: 'How to reach you (phone or email)' },
    subject: { 'zh-TW': '請關心 {nextYear} 年電動機車補助，以及紅燈路口的空氣', en: 'The {nextYear} electric-scooter subsidy, and the air at our red lights' },
    body: {
      'zh-TW':
        '{name}議員您好：\n\n 我是{city}的居民，想請您在議會關心兩件事。\n\n 一、{nextYear} 年的電動機車補助。請督促{city}政府和中央，在年底前公布方案。也請一次公布好幾年的金額和期限，讓想換車的人來得及算。\n\n 二、紅燈路口的空氣。交通部運輸研究所在 {sites} 個路口，量過行人等候區的空氣。「行人呼吸」網站用這些資料，推估紅燈時機車旁邊的空氣，算法全部公開。推估還要實測來確認。請{city}政府環保局委託量測，並公開原始資料。量的時候，要在大人和嬰兒車的高度，分紅燈和綠燈。量苯系物（苯、甲苯、乙苯、二甲苯，BTEX）和超細微粒。\n\n 敬請回覆，謝謝您。\n\n{city}居民 {sender} 敬上\n 聯絡方式：{contact}',
      en:
        'Dear Councilor {name},\n\nI live in {city}, and I would like to ask you to raise two things in the council.\n\n1. The {nextYear} electric-scooter subsidy. Please press the {city} government and the central government to publish the program before the end of the year. Please also ask them to set out the amounts and deadlines for several years at a time, so that people thinking of switching can work out the cost in time.\n\n2. The air at red lights. The Institute of Transportation has measured the air in the pedestrian waiting areas of {sites} intersections. The ScooterAir site uses those readings to estimate the air beside the scooters at a red light, and publishes all of its calculations. An estimate needs a measurement to confirm it. Please ask the {city} environmental protection bureau to commission one, and to publish the raw data. It should be taken at adult and stroller height, by red and green, recording benzene, toluene, ethylbenzene and xylenes (BTEX) and ultrafine particles.\n\nI would be grateful for a reply.\n\nYours sincerely,\n{sender}, a resident of {city}\nContact: {contact}',
    },
    copy: { 'zh-TW': '複製這封信', en: 'Copy the letter' },
  },
  /**
   * SPEC-FACTS §2 (idling-school, SPEC-PAGES N-P9 now sourced): a letter asking the school for a
   * switch-off sign where children are picked up, citing the idling rule (idling-regulation,
   * apca-school-heavier-fines). {min} {hot} from idling-regulation; {poster} the poster's address.
   * It says what the rule does not cover, and never that idling at a red light breaks a rule.
   */
  school: {
    title: { 'zh-TW': '給學校的信：請在接送的地方立熄火提醒牌', en: 'A letter to the school: a switch-off sign where children are picked up' },
    lead: {
      'zh-TW': '寄給校長或家長會。信裡引用的規定，管的是停著等超過 {min} 分鐘的車，不是等紅燈的車。',
      en: 'Send it to the principal or the parents’ association. The rule it cites covers vehicles parked and waiting for more than {min} minutes, not vehicles at a red light.',
    },
    fields: { 'zh-TW': '填上學校和你的名字', en: 'Fill in the school and your name' },
    schoolName: { 'zh-TW': '學校名稱', en: 'School' },
    schoolHint: { 'zh-TW': '例如：○○國小', en: 'In Chinese if you can, for example ○○國小' },
    sender: { 'zh-TW': '你的名字', en: 'Your name' },
    subject: { 'zh-TW': '請在校門口接送處設立熄火提醒牌', en: 'A switch-off reminder sign where children are picked up' },
    body: {
      'zh-TW':
        '{school}校長、家長會 鈞鑒：\n\n 我是貴校的家長。想請學校在校門口接送孩子的地方，立一塊提醒牌，請騎機車或開車來接送的家長，停著等孩子的時候把引擎熄火。\n\n 依環境部的規定，在道路、停車場和其他接送的地方，車子停著等、引擎開著超過 {min} 分鐘，就要關閉引擎；這裡的車包括燃油機車。依空氣污染防制法，對學校有影響的，要從重處罰。（預報超過攝氏 {hot} 度、下雨，或有人正在上下車的時候，這條規定不適用。）\n\n 一塊牌子，可以提醒等候的家長熄火。也可以一起貼上這張校門口海報：{poster}\n\n 謝謝撥空考慮，也請告訴我學校的決定。\n\n 家長 {sender} 敬上',
      en:
        'Dear Principal and Parents’ Association of {school},\n\nI am a parent at the school. I would like to ask the school to put up a sign where children are picked up at the gate, asking parents who come by scooter or car to switch off their engines while they wait.\n\nUnder the Ministry of Environment’s rules, a vehicle parked and waiting with its engine running on a road, in a parking lot or at another pick-up place for more than {min} minutes must switch it off, and gasoline scooters count as vehicles. Under the Air Pollution Control Act, fines must be heavier where a school is affected. (The rule does not apply on days forecast above {hot} °C, in rain, or while someone is getting on or off.)\n\nA sign helps waiting parents remember to switch off. The school-gate poster could go up beside it: {poster}\n\nThank you for considering this; please let me know what the school decides.\n\nWith thanks,\n{sender}, a parent',
    },
    copy: { 'zh-TW': '複製這封信', en: 'Copy the letter' },
    /** /en/act/ only (SPEC-PAGES §T5). */
    readingTitle: { 'zh-TW': '中文信的內容', en: 'What the Chinese letter says' },
    copyZh: { 'zh-TW': '複製中文版的信', en: 'Copy the Chinese letter' },
    mailZh: { 'zh-TW': '用我的電子郵件寄（中文版）', en: 'Open in my email (Chinese letter)' },
  },
  note: {
    title: { 'zh-TW': '給管委會的信', en: 'A note to the building committee' },
    honest: {
      'zh-TW': '先講清楚：這封信幫得到有車位的住戶；沒有車位的人，這封信幫不上。',
      en: 'To be clear: this note helps residents who have a parking space. It does nothing for people who do not.',
    },
    fields: { 'zh-TW': '填上大樓和你的名字', en: 'Fill in your building and your name' },
    building: { 'zh-TW': '大樓或社區名稱', en: 'Building or complex' },
    name: { 'zh-TW': '你的名字或戶號', en: 'Your name or apartment number' },
    subject: { 'zh-TW': '請管委會討論開放電動機車在停車場充電', en: 'Request to discuss electric scooter charging in the parking garage' },
    body: {
      'zh-TW':
        '{building}管理委員會 公鑒：\n\n 我是本社區的住戶。想請管委會把下面的提案，排進下次會議。提案是：開放住戶在停車場的機車位，幫電動機車充電。\n\n 一、評估停車場的用電容量，以及裝設插座或充電設備的費用。\n 二、訂出使用和分攤電費的規則，例如分表計費。\n 三、請電機或消防專業人員確認安全。\n\n 能在家充電，住戶換電動機車的時候，就多一個選擇。謝謝各位委員撥空討論，也請告知討論結果。\n\n 住戶 {name} 敬上',
      en:
        'To the management committee of {building}:\n\nI am a resident here. I would like to ask the committee to put the following proposal on the agenda of its next meeting. The proposal is to allow residents to charge electric scooters at their scooter spaces in the parking garage.\n\n1. Assess the parking garage’s electrical capacity and the cost of installing sockets or chargers.\n2. Agree on rules for use and for sharing the electricity cost, for example with sub-metering.\n3. Ask a qualified electrician or fire-safety professional to confirm it is safe.\n\nBeing able to charge at home gives residents one more option when they change scooters. Thank you for taking the time to discuss it; please let me know what is decided.\n\nWith thanks,\n{name}',
    },
    copy: { 'zh-TW': '複製這封信', en: 'Copy the note' },
    /** /en/act/ only (SPEC-PAGES §T5). */
    readingTitle: { 'zh-TW': '中文信的內容', en: 'What the Chinese note says' },
    copyZh: { 'zh-TW': '複製中文版的信', en: 'Copy the Chinese note' },
    mailZh: { 'zh-TW': '用我的電子郵件寄（中文版）', en: 'Open in my email (Chinese note)' },
  },
  composer: {
    subject: { 'zh-TW': '主旨：', en: 'Subject: ' },
    copied: { 'zh-TW': '已複製。', en: 'Copied.' },
    failed: { 'zh-TW': '這個瀏覽器不讓我們複製，請自己選取上面的文字。', en: 'This browser would not let us copy. Please select the text above yourself.' },
    mail: { 'zh-TW': '用我的電子郵件寄', en: 'Open in my email' },
    noStore: {
      'zh-TW': '你填的字只留在你的瀏覽器裡。我們不會收到，也不會存下來。',
      en: 'What you type stays in your browser. We do not receive it and nothing is stored.',
    },
  },

  /** Words drawn in lane J's pictures (Picture.astro). */
  pictures: {
    waitingToo: { 'zh-TW': '他也在等', en: 'They’re waiting too' },
    kerbAlt: {
      'zh-TW': '路邊的近景。推嬰兒車的大人、用手摀住鼻子的小學生和阿嬤，站在左邊。最近一輛機車的車尾在右邊，騎士也在等。',
      en: 'A close-up of the curb. A parent with a stroller, a schoolchild covering their nose and an older woman stand on the left. The tail of the nearest scooter is on the right, its rider waiting too.',
    },
    kerbElectricAlt: {
      'zh-TW': '同一個路邊，機車換成電動的。沒有排氣管，只剩街上原本就有的空氣，和一輛汽車自己的一小團廢氣。',
      en: 'The same curb with electric scooters: no tailpipes, only the air the street already holds and one car’s own small plume.',
    },
    heightsAlt: {
      'zh-TW': '一把以公分為單位的尺，和站在同一條地面線上的四個人。他們是嬰兒車裡的寶寶、小學生、大人，和坐在機車上的騎士。排氣管和嬰兒車都在一公尺以下。廢氣從地面到大人頭上，都一樣畫。',
      en: 'A ruler in centimeters and four figures on one ground line: a baby in a stroller, a schoolchild, an adult and a rider seated on a scooter. The tailpipe and the stroller are both under a meter; the exhaust is drawn evenly from the ground to above the adult’s head.',
    },
    oneMetre: { 'zh-TW': '1 公尺', en: '1 meter' },
    band: { 'zh-TW': '嬰兒車 {lo}–{hi} 公分', en: 'Stroller {lo}–{hi} cm' },
    tailpipe: { 'zh-TW': '排氣管', en: 'Tailpipe' },
    unit: { 'zh-TW': '公分', en: 'cm' },
  },

  /** /print/poster/ — the school-gate poster, one A4 page, portrait (SPEC-HOME §E1). */
  poster: {
    metaTitle: { 'zh-TW': '校門口海報', en: 'School-gate poster' },
    metaDescription: {
      'zh-TW': '可以列印的 A4 海報：等紅燈時，我們吸進機車的廢氣，排氣管離孩子只有一兩步；換一輛電動的，就少一根排氣管。',
      en: 'A printable A4 poster: at a red light, we breathe scooter exhaust, and the tailpipes are a step or two from your child. Every electric scooter means one fewer tailpipe.',
    },
    screenNote: { 'zh-TW': '這一頁是為了列印做的：A4 直印一頁。', en: 'This page is made for printing: one A4 page, portrait.' },
    printButton: { 'zh-TW': '列印', en: 'Print' },
    back: { 'zh-TW': '回到「我能做什麼」', en: 'Back to What you can do' },
    kicker: { 'zh-TW': '給每天在這個路口等紅燈的人', en: 'For everyone who waits at this intersection' },
    /**
     * The title rests on site.sentence's own facts (a step or two; under a meter). A notice board keeps a sober
     * headline: home's old opener (那個味道，你也聞過) gave way to the plain statement of the poster's subject
     * when home screen 1 became the perfume-billboard joke (SPEC-HERO §2.2); the joke stays off print.
     */
    title: { 'zh-TW': '等紅燈時，我們吸進機車的廢氣：|排氣管離孩子只有一兩步', en: 'At a red light, we breathe scooter exhaust. |The tailpipes are a step or two from your child.' },
    /** The request, a bold band right under the picture: the second-largest text on the page. A request, not a claim about the idling rule. */
    engine: {
      'zh-TW': '騎車接送的家長：在校門口停著等孩子的時候，請把引擎熄火。',
      en: 'Parents on scooters: waiting at the school gate? Please turn off your engine.',
    },
    /** Three lines with no number: smell-comes-with-benzene, home screen 2's first line (推估, the "if"), no-smell-not-clean with alwaysCarry plus[2]. */
    smell: { 'zh-TW': '聞到的不是苯，但苯跟著一起來。', en: 'What you smell is not benzene, but benzene comes with it.' },
    clean: {
      'zh-TW': '聞不到，不代表空氣乾淨。成分比例來自舊型機車，新型機車可能不一樣。',
      en: 'No smell does not mean clean air. The mix of chemicals comes from tests of older scooters; newer ones may differ.',
    },
    /** The poster's own mask and stand-back line (CP brief-no-distance-rule's instead), so /act/ keeps act.walk.mask for itself. */
    tip: {
      'zh-TW': '口罩擋不住廢氣裡的氣體；等紅燈時，離機車遠一點，別站在車陣正後方。',
      en: 'A mask does not stop the gases in exhaust. At a red light, stand farther from the scooters, not right behind them.',
    },
    qr: { 'zh-TW': '掃 QR Code，看完整的說明', en: 'Scan the QR code for the whole story' },
    qrAlt: { 'zh-TW': 'QR Code，連到：{url}', en: 'QR code linking to {url}' },
  },

  /** /print/brief/ — one A4 page for a borough chief or a councilor (SPEC-HOME §E2). */
  brief: {
    metaTitle: { 'zh-TW': '一頁說明：紅燈旁的機車廢氣', en: 'One-page brief: scooter exhaust at red lights' },
    metaDescription: {
      'zh-TW': '給里長和議員的一頁說明：聞得到的味道、跟著來的苯、離排氣管最近的寶寶、在路口待一小時的人，還有我們的兩個請求。',
      en: 'A one-page brief for borough chiefs and councilors: the smell, the benzene that comes with it, the baby nearest the tailpipe, the people who stay an hour at the intersection, and our two requests.',
    },
    screenNote: { 'zh-TW': '這一頁是為了列印做的：A4 直印一頁。', en: 'This page is made for printing: one A4 page, portrait.' },
    printButton: { 'zh-TW': '列印', en: 'Print' },
    back: { 'zh-TW': '回到「我能做什麼」', en: 'Back to What you can do' },
    kicker: { 'zh-TW': '給里長和議員的一頁說明', en: 'A one-page brief for borough chiefs and councilors' },
    title: { 'zh-TW': '紅燈時機車旁邊的空氣，|請來實際量一量', en: 'The air beside scooters at a red light: |please have it measured' },
    /** Block 1: home screen 2's headline and body lines (smell-comes-with-benzene, no-smell-not-clean), then alwaysCarry plus[2] with the car-only rows. No number. */
    smellHead: { 'zh-TW': '聞到的不是苯（ㄅㄣˇ），但苯跟著一起來', en: 'What you smell is not benzene, but benzene comes with it' },
    smellOlder: {
      'zh-TW': '成分比例來自台灣、印度、尼泊爾的舊型機車，有兩種成分只有汽車的資料；新型機車可能不一樣。',
      en: 'The mix of chemicals comes from older scooters in Taiwan, India and Nepal, and for two of them only from cars; newer scooters may differ.',
    },
    /** Block 2's head is home.s8.headline (home screen 4), printed from its key. child-air-per-kg. */
    heightsBody: {
      'zh-TW': '排氣管和嬰兒車裡的寶寶，都不到一公尺高。小孩每公斤體重吸進的空氣，是大人的 {lo} 到 {hi} 倍。',
      en: 'The tailpipe and a baby in a stroller are both less than a meter off the ground. For each kilogram they weigh, children breathe {lo} to {hi} times as much air as adults.',
    },
    askHead: { 'zh-TW': '我們的請求', en: 'What we ask' },
    /** Ask 1. K2 is not quoted (CP brief-k-sentence-only). */
    ask: {
      'zh-TW': '請委託量測，並公開原始資料：選機車多的路口，在大人和嬰兒車的高度，紅燈、綠燈分開量苯系物（苯、甲苯、乙苯、二甲苯，BTEX）和超細微粒。',
      en: 'Please commission a measurement and publish the raw data: at a busy intersection, at adult and stroller height, recorded separately for red and green lights, for benzene, toluene, ethylbenzene and xylenes (BTEX) and ultrafine particles.',
    },
    /** Ask 2, line 1: ev-share-2025 (`share`, its period's year) and netzero-ev-sales-targets (`target{year}`); the PTS attribution is required (the fact is secondary). Line 2 is /act/'s first policy ask, printed from its key. */
    ask2: {
      'zh-TW': '{year} 年新領牌的機車，電動的只有 {share}%；公視報導，淨零路徑訂的目標是 {target}%。',
      en: 'In {year} only {share}% of newly registered scooters were electric; the net-zero plan’s target for that year, as reported by Public Television Service (PTS), was {target}%.',
    },
    promise: { 'zh-TW': '量出來的結果，不管高低，我們都會登出來。', en: 'Whatever the result, high or low, we will publish it.' },
    /** The label is SPEC-GLOSSARY §5's (`brief.more`); the URL follows it in print/brief.astro. */
    more: { 'zh-TW': '完整算法和出處：', en: 'The full method and the sources:' },
    /** {date} = the simulation's signed date in reader style (not simStamp, which already begins with 推估). */
    refs: {
      'zh-TW': '出處：本站用電腦模擬一個紅燈算出的推估（{date}）；美國加州的 1 小時參考值；舊型機車的成分量測。算法全部公開。',
      en: 'Sources: this site’s estimate from one simulated red light ({date}); California’s 1-hour reference level; composition measurements of older scooters. All the calculations are published.',
    },
  },
});
