// /questions/ and its seven pages (redesign brief 7.5, section 2 and amendment 12.2).
//
// The index is a grid of seven picture cards. Each question page is the question, one picture,
// a one-sentence answer in large type, at most two body sentences, one quiet line (the caveat),
// a sheet behind 怎麼知道的？, and at most two more pictures built the same way.
//
// RULES FOR THIS FILE
//   - Chinese is written first, as people in Taiwan talk, for an upper-primary reader (brief
//     6.6). English follows it sentence for sentence and never says more than the Chinese.
//   - No number is typed here. A `{token}` is filled when the page is built, from the estimate
//     (src/data/estimate.ts) or the fact registry (src/data/facts*.ts): the table of tokens is
//     `questionNumbers()` in src/components/pages/questions/q.ts, which stops the build on a
//     token it cannot fill. Words that are not measurements (一公尺, 一小時, 三個路牌) stay words.
//   - A headline holds at most 22 Chinese characters, a body 45, a quiet line 30: <Screen>
//     stops the build otherwise. Anything longer belongs in the sheet.
//   - The only "not yet known" wording allowed is the K sentences of src/i18n/ui.ts (K4 on
//     /questions/my-child/, K5 on /questions/one-red-light/). They are not retyped here.
//   - Riders are never blamed and never ordered about. Advice about distance has no metres
//     (brief 12.3). Masks: only what research/masks/VERIFIED.json supports, and nothing on its
//     must-not-say list.
//   - The words of the estimate itself (這是算的，不是量的…, 街上原本就有, the recipe flow) are
//     read from src/data/estimate.ts, and the mask names from src/i18n/art.ts.

import { copy } from './_copy.ts';

export default copy({
  index: {
    title: { 'zh-TW': '常見問題：|等紅燈時的機車廢氣', en: 'Common questions: |scooter exhaust at a red light' },
    description: {
      'zh-TW': '等紅燈時會想問的七個問題：那個味道是什麼、我的小孩呢、口罩擋得住嗎。每一題一張圖，一句話回答。',
      en: 'Seven questions people ask at a red light: what the smell is, what about my child, whether a mask helps. One picture and a one-line answer each.',
    },
    lead: { 'zh-TW': '先挑你想問的；每一題都有一張圖和一句話的回答。', en: 'Pick your question: each one has a picture and a one-line answer.' },
    listLabel: { 'zh-TW': '七個問題', en: 'The seven questions' },
    answerLabel: { 'zh-TW': '一句話回答', en: 'In one line' },
    /** One line under the cards: the smell and mask cards name benzene, so the view carries statements-smell alwaysCarry plus[2]. */
    cardsFoot: { 'zh-TW': '成分比例來自舊型機車，新型可能不同。', en: 'The mix of chemicals comes from tests of older scooters; newer ones may differ.' },
    more: {
      title: { 'zh-TW': '還想知道', en: 'Want to know more?' },
      act: { 'zh-TW': '不換車，現在能做什麼？', en: 'Not buying a new scooter? What you can do now' },
      older: { 'zh-TW': '長輩，或心臟、肺不好的人呢？', en: 'And older people, or people with heart or lung disease?' },
      cars: { 'zh-TW': '汽車、工廠、發電廠，不是更嚴重嗎？', en: 'Aren’t cars, factories and power stations worse?' },
      estimate: { 'zh-TW': '這些數字是怎麼算的？', en: 'How were these numbers worked out?' },
      electric: { 'zh-TW': '換一輛電動機車，要多少錢？', en: 'What would an electric scooter cost me?' },
    },
  },

  page: {
    back: { 'zh-TW': '全部七個問題', en: 'All seven questions' },
    questionLabel: { 'zh-TW': '問題', en: 'Question' },
    next: { 'zh-TW': '下一題：{q}', en: 'Next: {q}' },
    afterLast: { 'zh-TW': '換一輛電動機車，要多少錢？', en: 'What would an electric scooter cost me?' },
    share: {
      title: { 'zh-TW': '傳給家人看', en: 'Send it to your family' },
      lead: { 'zh-TW': '把這一題傳給家人、鄰居，或是家長群組。', en: 'Send this question to family, neighbors or a parents’ group.' },
      line: { 'zh-TW': '傳到 LINE', en: 'Send on LINE' },
      copy: { 'zh-TW': '複製連結', en: 'Copy the link' },
      copied: { 'zh-TW': '連結複製好了', en: 'Link copied' },
      picture: { 'zh-TW': '看分享的圖', en: 'See the share picture' },
      /** Shown only where the browser has a share sheet (navigator.share): the phone's own list of apps. */
      other: { 'zh-TW': '用其他 App 傳', en: 'Share another way' },
    },
    /**
     * The "What you can do now" box (QAct, SPEC-PAGES §Q0.3), after the page's content and before
     * 下一題. Its line is the stand-back line (CP:brief-no-distance-rule); the parents' and riders'
     * lines are act.parents.top and act.ride.top, and the measuring link is how.toMeasure, all
     * rendered from their own keys.
     */
    act: {
      title: { 'zh-TW': '現在就能做的事', en: 'What you can do now' },
      line: { 'zh-TW': '等紅燈時，離機車遠一點，別站在車陣正後方。', en: 'At a red light, stand farther from the scooters, not right behind them.' },
      /** The smell is the cue; the step is the stand-back line. No claim. */
      lineSmell: { 'zh-TW': '聞到機車廢氣味的時候，就離機車遠一點，別站在車陣正後方。', en: 'When you smell scooter exhaust at a red light, step farther from the scooters, not right behind them.' },
      walk: { 'zh-TW': '走路的人能做的事', en: 'What you can do on foot' },
      parents: { 'zh-TW': '家長和老師能做的事', en: 'What parents and teachers can do' },
      ride: { 'zh-TW': '騎車的人能做的事', en: 'What riders can do' },
      work: { 'zh-TW': '在路口工作的人能做的事', en: 'What people who work at intersections can do' },
      electric: { 'zh-TW': '換一輛電動的，要多少錢？', en: 'What would an electric scooter cost me?' },
    },
    /** Link text of the two pages that moved (shown only if the browser does not follow the redirect). */
    moved: {
      howMuch: { 'zh-TW': '這一題搬到「那個味道是什麼？」', en: 'This question moved to “What is that smell?”' },
      electric: { 'zh-TW': '這一題搬到「換電動」', en: 'This question moved to “Going electric”' },
    },
  },

  /** The question (with '|' where a line may break) and the one line an index card prints. */
  items: {
    smell: {
      q: { 'zh-TW': '那個味道|是什麼？', en: 'What is |that smell?' },
      card: { 'zh-TW': '聞到機車廢氣時，苯也跟著一起來（推估）；聞不到，不代表空氣乾淨。', en: 'When you smell scooter exhaust, benzene comes with it (estimate). No smell does not mean clean air.' },
      /** The share text (LINE and the system share sheet), filled by filler(); no K wording (check 2's budget). */
      share: { 'zh-TW': '等紅燈時那股機車廢氣味，是什麼？聞到的不是苯；可是只要那是身旁機車的廢氣，苯就跟著一起來（推估；成分比例來自舊型機車）。聞不到，也不代表空氣乾淨。', en: 'That scooter-exhaust smell at a red light: what is it? What you smell is not benzene, but if it is the exhaust of the scooters beside you, benzene comes with it (estimate; the mix of chemicals comes from tests of older scooters). No smell does not mean clean air.' },
      /** <title> (Base adds the site name) and the description, also og:description and twitter:description: each says 機車 / scooter. No K wording. */
      meta: {
        title: { 'zh-TW': '等紅燈聞到的機車廢氣味，是什麼？', en: 'What is that scooter-exhaust smell at a red light?' },
        description: { 'zh-TW': '等紅燈時那股機車廢氣味：聞到的不是苯；可是只要那是身旁機車的廢氣，苯就跟著一起來（推估；成分比例來自舊型機車）。聞不到，也不代表空氣乾淨。', en: 'That scooter-exhaust smell at a red light: what you smell is not benzene, but if it is the exhaust of the scooters beside you, benzene comes with it (estimate; the mix of chemicals comes from tests of older scooters). No smell does not mean clean air.' },
      },
    },
    'beside-me': {
      q: { 'zh-TW': '站遠一點|有用嗎？', en: 'Does standing back |help?' },
      card: { 'zh-TW': '離排氣管遠一點，通常比較淡；差多少要看風，沒有準確的數字。', en: 'Farther from the tailpipe, the exhaust is usually thinner. How much depends on the wind; there is no exact figure.' },
      /** The share text (LINE and the system share sheet), filled by filler(); no K wording (check 2's budget). */
      share: { 'zh-TW': '等紅燈站遠一點有用嗎？離排氣管遠一點，廢氣通常比較淡；差多少要看風。不花錢就做得到：離機車遠一點，別站在車陣正後方。', en: 'Does standing back at a red light help? Farther from the tailpipe the exhaust is usually thinner; how much depends on the wind. Something free you can do: stand farther from the scooters, not right behind them.' },
      /** <title> (Base adds the site name) and the description, also og:description and twitter:description: each says 機車 / scooter. No K wording. */
      meta: {
        title: { 'zh-TW': '等紅燈站遠一點，機車廢氣會比較淡嗎？', en: 'At a red light, does standing back from scooter exhaust help?' },
        description: { 'zh-TW': '離排氣管遠一點，廢氣通常比較淡；差多少要看風，沒有準確的數字。不花錢就做得到：等紅燈時，離機車遠一點，別站在車陣正後方。', en: 'Farther from the tailpipe the exhaust is usually thinner; how much depends on the wind, and there is no exact figure. Something free you can do: at a red light, stand farther from the scooters, not right behind them.' },
      },
    },
    app: {
      q: { 'zh-TW': '空氣品質 App |為什麼看不出機車廢氣？', en: 'Why doesn’t the |air-quality app show scooter exhaust?' },
      card: {
        'zh-TW': '測站在高處，一小時報一次；紅燈只有 {red} 秒，廢氣排在腳邊。',
        en: 'Stations sit high up and report once an hour. A red light lasts {red} seconds, and the exhaust comes out by your feet.',
      },
      /** The share text (LINE and the system share sheet), filled by filler(); no K wording (check 2's budget). */
      share: { 'zh-TW': '空氣品質 App 為什麼看不出機車廢氣？台北的交通測站，進氣口在 {inletLo} 到 {inletHi} 公尺高，一小時報一次；紅燈只有 {red} 秒，廢氣排在腳邊。', en: 'Why doesn’t the air-quality app show scooter exhaust? Taipei’s traffic stations draw in air {inletLo} to {inletHi} m up and report once an hour; a red light lasts {red} seconds, and the exhaust comes out by your feet.' },
      /** <title> (Base adds the site name) and the description, also og:description and twitter:description: each says 機車 / scooter. No K wording. */
      meta: {
        title: { 'zh-TW': '空氣品質 App 為什麼看不出機車廢氣？', en: 'Why doesn’t the air-quality app show scooter exhaust?' },
        description: { 'zh-TW': '台北的交通測站，進氣口在 {inletLo} 到 {inletHi} 公尺高、一小時報一次；紅燈 {red} 秒，排氣管不到一公尺高。所以 App 看不出路口腳邊那一陣廢氣。', en: 'Taipei’s traffic stations draw in air {inletLo} to {inletHi} m up and report once an hour; a red light lasts {red} seconds and a tailpipe is under a meter high, so the app cannot show the exhaust at your feet.' },
      },
    },
    'one-red-light': {
      q: { 'zh-TW': '等一個紅燈|有差嗎？', en: 'Does one red light |make a difference?' },
      /** The index card prints home.s7.body[4] (four a day, a year at the curb) after this line, from its key. */
      card: { 'zh-TW': '一個紅燈很短，可是天天都要等。', en: 'One red light is short, but you wait at red lights every day.' },
      /** The share text: this line, then home.s7.body[4] (four a day, a year at the curb), from its key, as on the index card. No K wording (check 2's budget). */
      share: { 'zh-TW': '一個紅燈很短，可是天天都要等。', en: 'One red light is short, but you wait at red lights every day.' },
      /** <title> (Base adds the site name) and the description, also og:description and twitter:description: each says 機車 / scooter. No K wording. */
      meta: {
        title: { 'zh-TW': '等一個紅燈，吸到機車廢氣有差嗎？', en: 'Does one red light of scooter exhaust matter?' },
        description: { 'zh-TW': '一個紅燈很短，可是天天都要等。長年吸車子的廢氣，和氣喘、心臟病、肺癌有關；講的是所有車輛的廢氣，不只機車。', en: 'One red light is short, but you wait at red lights every day. Years of breathing traffic exhaust are linked to asthma, heart disease and lung cancer: exhaust from all traffic, not scooters alone.' },
      },
    },
    'my-child': {
      q: { 'zh-TW': '我的小孩呢？', en: 'What about |my child?' },
      card: { 'zh-TW': '排氣管和嬰兒車裡的寶寶，都不到一公尺高。', en: 'The tailpipe and a baby in a stroller are both under a meter off the ground.' },
      /** The share text (LINE and the system share sheet), filled by filler(); no K wording (check 2's budget). */
      share: { 'zh-TW': '排氣管和嬰兒車裡的寶寶，都不到一公尺高；照體重算，小孩吸進的空氣是大人的 {childLo} 到 {childHi} 倍。', en: 'The tailpipe and a baby in a stroller are both under a meter off the ground, and for their weight children breathe {childLo} to {childHi} times as much air as adults.' },
      /** <title> (Base adds the site name) and the description, also og:description and twitter:description: each says 機車 / scooter. No K wording. */
      meta: {
        title: { 'zh-TW': '嬰兒車和機車排氣管，都不到一公尺高', en: 'A stroller and a scooter tailpipe: both under a meter high' },
        description: { 'zh-TW': '同一個路口，最低的是嬰兒車裡的寶寶，和排氣管一樣不到一公尺高。照體重算，小孩吸進的空氣是大人的 {childLo} 到 {childHi} 倍。', en: 'At the same intersection, the lowest of all is the baby in the stroller, under a meter like the tailpipe. For their weight, children breathe {childLo} to {childHi} times as much air as adults.' },
      },
    },
    rider: {
      q: { 'zh-TW': '騎車的人呢？', en: 'What about |the rider?' },
      card: { 'zh-TW': '騎車的人，也在這一團裡。這不是誰的錯。', en: 'The rider is in the cloud too. This is nobody’s fault.' },
      /** The share text (LINE and the system share sheet), filled by filler(); no K wording (check 2's budget). */
      share: { 'zh-TW': '騎機車等紅燈，也在前車的廢氣裡。這不是誰的錯；換一輛電動的，排在你後面的人，前面就少一根排氣管。', en: 'Waiting on a scooter at a red light, you are in the exhaust of the one in front. It is nobody’s fault, and if you switch to electric, the person waiting behind you has one tailpipe fewer in front of them.' },
      /** <title> (Base adds the site name) and the description, also og:description and twitter:description: each says 機車 / scooter. No K wording. */
      meta: {
        title: { 'zh-TW': '騎機車等紅燈，也在前車的廢氣裡', en: 'Waiting on a scooter, you are in the exhaust too' },
        description: { 'zh-TW': '騎機車等紅燈，前面就是別人的排氣管。這不是誰的錯；台北量過，騎機車和走路吸到的 PM2.5，都比搭捷運多。', en: 'Waiting on a scooter, you sit right behind someone else’s tailpipe. It is nobody’s fault. Measured in Taipei: people on scooters and on foot both breathed more PM2.5 than people on the MRT.' },
      },
    },
    mask: {
      q: { 'zh-TW': '口罩擋得住|廢氣嗎？', en: 'Does a mask |stop exhaust?' },
      card: { 'zh-TW': '一般口罩擋得住一些微粒。廢氣裡的苯這類氣體，擋不住。', en: 'An everyday mask stops some particles. Gases in exhaust, such as benzene, pass through.' },
      /** The share text (LINE and the system share sheet), filled by filler(); no K wording (check 2's budget). */
      share: { 'zh-TW': '口罩擋得住機車廢氣嗎？一般口罩擋得住一些微粒，擋不住廢氣裡的苯這類氣體。等紅燈時，離機車遠一點，別站在車陣正後方。', en: 'Does a mask stop scooter exhaust? An everyday mask stops some particles, but not gases in exhaust such as benzene. At a red light, stand farther from the scooters, not right behind them.' },
      /** <title> (Base adds the site name) and the description, also og:description and twitter:description: each says 機車 / scooter. No K wording. */
      meta: {
        title: { 'zh-TW': '口罩擋得住機車廢氣嗎？', en: 'Does a mask stop scooter exhaust?' },
        description: { 'zh-TW': '一般口罩擋得住一些微粒，擋不住廢氣裡的苯這類氣體。想少吸一點微粒，頭帶式、戴得密合的 N95 比較好；最有用的，是離機車遠一點。', en: 'An everyday mask stops some particles, but not gases in exhaust such as benzene. To breathe fewer particles, a headband N95 that seals well does better; what helps most is standing farther from the scooters.' },
      },
    },
  },

  // ---------------------------------------------------------------------------------------
  // 那個味道是什麼？ (SPEC-PAGES §Q1)
  // ---------------------------------------------------------------------------------------
  smell: {
    /** Screen 1 (#answer): what the smell is (not-unburnt-petrol) and what comes with it (smell-comes-with-benzene, with its condition), with no-smell-not-clean in the same view, then what-is-in-it. No cancer word on this screen or in its sheet (D6: that is #labels). */
    s1: {
      chapter: { 'zh-TW': '跟著味道來的', en: 'What comes with the smell' },
      headline: { 'zh-TW': '聞到的不是苯，|但苯跟著一起來', en: 'What you smell is not benzene, |but benzene comes with it' },
      body: {
        'zh-TW': '推估：刺鼻味比較可能來自燃燒產生的醛（ㄑㄩㄢˊ）類，不是沒燒完的汽油。聞得到身旁機車的廢氣，同一口空氣裡就有苯。',
        en: 'Estimate: the sharp smell more likely comes from aldehydes formed by burning than from unburned gasoline. Whenever you can smell the exhaust of the scooters beside you, the same breath of air holds benzene.',
      },
      /** no-smell-not-clean, its first sentence only (its carbon-monoxide sentence never goes on the main path); not-unburnt-petrol's "order of magnitude"; the mix line. */
      quiet: {
        'zh-TW': '聞不到，不代表空氣乾淨。這只能粗估；成分來自舊型機車，新型可能不同。',
        en: 'No smell does not mean clean air. This is only a rough, order-of-magnitude estimate; the mix of chemicals comes from tests of older scooters, and newer ones may differ.',
      },
      /** what-is-in-it, in its signed order (benzene, 1,3-butadiene, formaldehyde, then the largest shares, toluene and xylenes), in one sentence (r3c, the lead on r3b finding 29): toluene and xylenes stay visible because what-is-in-it's mustCarry rules out a list picked by hazard, which the three alone would be; the full share-ordered list is in the sheet and on /estimate/. */
      names: {
        'zh-TW': '廢氣裡除了苯，還有 1,3-丁二烯（ㄒㄧ）、甲醛（ㄑㄩㄢˊ），以及占最多的甲苯和二甲苯。',
        en: 'Besides benzene, the exhaust holds 1,3-butadiene and formaldehyde, and, in the largest shares, toluene and xylenes.',
      },
      sheet: {
        title: { 'zh-TW': '怎麼知道|苯跟著一起來？', en: 'How do we know |benzene comes with it?' },
        b1: {
          'zh-TW': '我們用電腦，一秒一秒算了紅燈時的風和廢氣。廢氣裡每一種成分占多少，用的是台灣、印度、尼泊爾在機車引擎沒熄火、停著不動時量的資料。',
          en: 'On a computer we worked out the wind and the exhaust second by second through a red light. The share of each chemical in the exhaust comes from measurements of idling scooters in Taiwan, India and Nepal.',
        },
        flow: [
          {
            value: { 'zh-TW': '每一種成分占多少', en: 'How much of each chemical' },
            label: { 'zh-TW': '量的：舊型機車停著、引擎沒熄火', en: 'measured: older scooters idling' },
          },
          {
            value: { 'zh-TW': '廢氣怎麼飄到你身邊', en: 'How the exhaust reaches you' },
            label: { 'zh-TW': '電腦模擬的一個紅燈', en: 'one simulated red light' },
          },
        ],
        result: {
          value: { 'zh-TW': '聞得到的時候，苯也在', en: 'When you can smell it, benzene is there' },
          label: { 'zh-TW': '味道和苯來自同一團廢氣', en: 'the smell and the benzene come from the same exhaust' },
        },
        b2: {
          'zh-TW': '在電腦裡，味道和每一種成分都來自同一團廢氣，一起變濃、一起變淡。所以只要那個味道來自身旁的機車，苯就在同一口空氣裡。照在廢氣裡占的比例，由多到少是：甲苯、二甲苯、乙苯、苯（ㄅㄣˇ）、1,3-丁二烯（ㄒㄧ）、正己烷（ㄨㄢˊ）、甲醛（ㄑㄩㄢˊ）、乙醛、萘（ㄋㄞˋ）、苯乙烯和丙烯醛。',
          en: 'In our simulation, the smell and every chemical come from the same exhaust and rise and fall together. So whenever the smell comes from the scooters beside you, benzene is in the same breath of air. In order of their share of the exhaust, largest first: toluene, xylenes, ethylbenzene, benzene, 1,3-butadiene, n-hexane, formaldehyde, acetaldehyde, naphthalene, styrene and acrolein.',
        },
        b3: {
          'zh-TW': '這句話要成立，味道得是身旁機車的廢氣；路上的味道也可能來自別的車或別的地方。新型、有觸媒的機車，成分可能不一樣。每個數字都是推估，都有範圍。',
          en: 'This holds only if the smell is the exhaust of the scooters beside you; a smell in the street can come from other vehicles or other sources. Newer scooters with a catalytic converter may give off a different mix. Every number is an estimate with a range.',
        },
        estimateLink: { 'zh-TW': '數字和範圍', en: 'The numbers and ranges' },
        method: { 'zh-TW': '方法（研究檔案，英文）', en: 'The method (research file)' },
      },
    },
    /** Screen 2 (#what): the benzene you cannot smell (odour-thresholds; not-unburnt-petrol's 很可能). Picture: the SmellBenzene chart (seconds-long benzene only), with its data in the chart's own fold. */
    s2: {
      chapter: { 'zh-TW': '苯聞不出來', en: 'Benzene you can’t smell' },
      headline: { 'zh-TW': '苯也在，|只是太淡，鼻子聞不出來', en: 'Benzene is there too, |just too faint for your nose to pick up' },
      body: {
        'zh-TW': '推估：苯要很濃才聞得到。乙醛很可能是你聞到的一部分；到底是哪幾種，分不出來。',
        en: 'Estimate: your nose picks up benzene only when there is a lot of it. Acetaldehyde is probably part of what you smell, but we can’t tell exactly which gases you are smelling.',
      },
      quiet: {
        'zh-TW': '這只是粗略的推估，可能差到十倍左右。',
        en: 'This is only a rough estimate, which could be off by up to about ten times.',
      },
      sheet: {
        title: { 'zh-TW': '怎麼知道|味道不是苯？', en: 'How do we know |the smell is not benzene?' },
        b1: {
          'zh-TW': '日本的實驗量過，每一種東西至少要多濃，人才聞得到（嗅覺門檻）；美國環保署也整理過這些數字。',
          en: 'Experiments in Japan measured how much of each substance it takes before people can smell it (the odor threshold); the US EPA has compiled these figures too.',
        },
        b2: {
          'zh-TW': '苯要濃很多才聞得到；乙醛只要大約十億分之 {acetaldehyde} 就聞得到。推估：在每一種電腦模擬的情況裡，聞得到的那幾秒，乙醛在六成到全部的情形下，高過這個量。在一群機車的情況裡，苯一次也沒有到它自己聞得到的量。',
          en: 'Benzene can be smelled only at far higher levels; acetaldehyde at only about {acetaldehyde} parts per billion. Estimate: in every simulated case, during the seconds you can smell it, acetaldehyde is above that level in at least six in ten of the simulated runs, and in some cases in all of them. In the cases with a group of scooters, benzene never reaches the level at which it can itself be smelled.',
        },
        // no b3: block 3 is the two facts' own caveats (the other substances above their thresholds,
        // a real smell is a mixture, petrol vapour not worked out, thresholds differ ten- to a
        // hundredfold), printed once by HowSheet (SPEC-PAGES §Q0.6)
      },
    },
    /** Screen 3 (#more): no-smell-not-clean, with how-often-wind; one-red in its sheet, away from the hazard labels (#labels). */
    s3: {
      chapter: { 'zh-TW': '聞不到的時候', en: 'When you cannot smell it' },
      headline: { 'zh-TW': '聞不到，|不代表空氣乾淨', en: 'No smell |does not mean clean air' },
      body: {
        'zh-TW': '推估：沒有味道的時候，也可能有苯。微粒小到看不見。',
        en: 'Estimate: benzene can be there when nothing can be smelled. Particles are too small to see.',
      },
      quiet: {
        'zh-TW': '推估：聞不聞得到要看風。兩邊高樓、風順著街吹時，很多紅燈聞不到。',
        en: 'Estimate: it depends on the wind. Between tall buildings, with the wind blowing along the street, many red lights bring no smell.',
      },
      /** The picture's right-hand card (SmellStrip, art.smell.cannotTitle 聞不到、看不到) names the two things, in words: the screen's body above it already says the two sentences the card would repeat (site check 30, MERGE-RULINGS M23). */
      cannot: { 'zh-TW': '苯、微粒', en: 'Benzene, particles' },
      sheet: {
        /** The street, introduced first; then smell-no-smell-not-clean's own caveat (the registry's canyon sentence, printed by the page right here, so the sheet says it once), then the 1970 threshold and the confidence. */
        b1: {
          'zh-TW': '推估：我們用電腦模擬了一種街：20 公尺寬，兩邊是 12 公尺高的樓，風順著街吹；看的是離最近的機車半公尺、嬰兒車的高度（約 0.7 公尺）的空氣。',
          en: 'Estimate: we simulated one kind of street: 20 m wide, with 12 m buildings on both sides and the wind blowing along it. We looked at the air half a meter from the nearest scooter, at stroller height (about 0.7 m).',
        },
        b1After: {
          'zh-TW': '照 1970 年研究的門檻，大多數次數都有聞得到的秒數。每種情況只算了一個紅燈，可信程度低。',
          en: 'By the 1970 study’s smell threshold, most runs have some seconds when you could smell it. Each case is one simulated red light; confidence is low.',
        },
        /** one-red with its mustCarry (MERGE-RULINGS M18: one wording in four places); never next to the hazard labels. */
        b3: {
          'zh-TW': '推估：只等一個紅燈，依我們的中間推估，這些化學物質都不會因此達到 30 分鐘或 1 小時的公共參考值（衛生單位訂的、用來比的數值）。很少見的情形：幾乎沒有風、站在一根排氣管下風半公尺，最壞的情況可能達到參考值。可信程度低。沒到參考值，不代表「安全」。',
          en: 'Estimate: waiting through one red light does not, on its own, bring any of these chemicals to a 30-minute or 1-hour public reference level (a value health agencies set for comparison), in our central estimate. In rare, almost windless air, half a meter downwind of one tailpipe, the worst case can reach those reference levels. Confidence is low. Being below a reference level does not mean “safe.”',
        },
      },
    },
    /** The card #how-much: seconds-long benzene only (how-much-just-smellable, level-in-smellable-seconds, how-often-wind). Nothing here is a 30-minute, 1-hour or yearly value. The share-of-the-red line stays in view (SPEC-PAGES §A.4). */
    howMuch: {
      q: { 'zh-TW': '聞得到的時候，|有多少苯？', en: 'When you can smell it, |how much benzene is there?' },
      gloss: { 'zh-TW': 'ppb＝十億份空氣裡有幾份。', en: 'ppb = parts in a billion of air.' },
      lines: [
        { 'zh-TW': '推估：剛好聞得到廢氣味的時候，苯是{just}（範圍約 {lo} 到 {hi}）。', en: 'Estimate: at the moment the exhaust is just noticeable, benzene is {just} (range about {lo} to {hi}).' },
        { 'zh-TW': '剛好聞得到時，苯通常是這麼多，不是「至少有這麼多」。兩個數字來自 1967 和 1970 年兩個汽車廢氣的嗅覺研究。', en: 'When you can just smell it, this is a typical amount of benzene, not a minimum: it can be lower. The two numbers come from two smell tests of car exhaust from 1967 and 1970.' },
        { 'zh-TW': '推估：風從一群機車吹向人行道時，在離最近一輛機車半公尺、嬰兒車的高度（約 0.7 公尺），聞得到的那幾秒裡，苯平均大約十億分之 {about}，範圍{seconds}。', en: 'Estimate: with the wind blowing from a group of scooters toward the sidewalk, half a meter from the nearest one at stroller height (about 0.7 m), benzene averages about {about} parts per billion over the seconds you can smell it, with a range of {seconds}.' },
        { 'zh-TW': '這種風，尖峰時段最多大約八個紅燈有一個。這時聞得到的時間，依中間推估約占紅燈的 {a}%（照 1967 年研究的門檻）到 {b}%（照 1970 年研究的門檻）；依中間推估，電腦模擬的 {draws} 次，每次都有聞得到的秒數。', en: 'That kind of wind comes at most about 1 red light in 8 at rush hour. Then the smell is there for about {a}% of the red light by the 1967 study’s smell threshold and {b}% by the 1970 study’s (central estimates). In the central estimate, every one of the {draws} simulated runs has some seconds when you could smell it.' },
        { 'zh-TW': '幾秒鐘的量，沒有官方的數值可以比，所以沒辦法說它高或低。', en: 'There is no official value for exposures of only a few seconds, so this cannot be called high or low.' },
        { 'zh-TW': '這些是機車另外加進空氣裡的量，不含街上原本的空氣。成分比例來自舊型機車，新型可能不同。', en: 'These are amounts the scooters add to the air already there. The mix of chemicals comes from tests of older scooters; newer ones may differ.' },
      ],
      numbersLink: { 'zh-TW': '完整的數字和範圍', en: 'All the numbers and ranges' },
      /** SPEC-GLOSSARY §5.2's link words, then the page's name, so the link does not read as a switch (zh-questions-b-28). */
      hourLink: { 'zh-TW': '看 30 分鐘、1 小時的平均（在「怎麼算的」那一頁）', en: 'See the 30-minute and 1-hour averages (on the “How we worked it out” page)' },
      sheet: {
        b1: {
          'zh-TW': '我們用電腦，一秒一秒算紅燈時路邊的風和廢氣。每種情況算一個紅燈，假設風整個紅燈都從機車吹來；機車排多少、每種成分占多少，換了 {draws} 種組合來算。剛好聞得到的那個數字，是電腦只放一輛機車、換了 {single} 種排放量算出來的，不管風怎麼吹都一樣。',
          en: 'We worked out the wind and the exhaust at the curb second by second on a computer. Each case is one red light, run {draws} times with a different amount of exhaust and a different mix of chemicals each time, and the wind blowing from the scooters for the whole red light. The figure for when you can just smell it was worked out {single} times, for one scooter at a time, and does not depend on the wind.',
        },
        b2: {
          'zh-TW': '照推估範圍低的那一端、用 1967 年研究的門檻，{draws} 次裡有 {lowDraws} 次至少有一秒聞得到。成分比例來自台灣、印度、尼泊爾的舊型機車（化油器或沒有觸媒）；新型機車可能不一樣。',
          en: 'At the low end of the estimate, by the 1967 study’s smell threshold, {lowDraws} of the {draws} runs have at least one second when you could smell it. The shares come from older scooters in Taiwan, India and Nepal (with carburetors or without a catalytic converter); newer scooters may differ.',
        },
        b3: {
          'zh-TW': '可信程度：低到中低。成分比例在不同來源之間差 {shLo} 到 {shHi} 倍。',
          en: 'Confidence: low to low-moderate. The shares of the chemicals differ {shLo}- to {shHi}-fold between sources.',
        },
      },
    },
    /**
     * #labels (SPEC-PAGES §Q1, D6): why the page names benzene, 1,3-butadiene and formaldehyde, in a
     * section of its own after #how-much, away from every smell word. body is statements-smell
     * hazard-labels verbatim (SPEC-GLOSSARY §6.1), the same string as home.s6.hazard (a test holds
     * them equal); foot is the mix line (alwaysCarry plus[2]: the section names three chemicals).
     */
    labels: {
      q: { 'zh-TW': '苯、1,3-丁二烯、甲醛，|為什麼要特別提？', en: 'Why name benzene, |1,3-butadiene and formaldehyde?' },
      body: {
        'zh-TW': '世界衛生組織的癌症研究機構（IARC）把苯、1,3-丁二烯、甲醛列為「確定會讓人致癌」的第1類。這是說「證據有多強」，不是說等一個紅燈會有多少風險。汽油引擎廢氣整體被列為第2B類（「可能致癌」）。',
        en: 'The World Health Organization’s cancer agency (IARC) puts benzene, 1,3-butadiene and formaldehyde in Group 1, “causes cancer in humans.” That describes how strong the evidence is, not the risk from waiting at one red light. Gasoline-engine exhaust as a whole is Group 2B, “possibly causes cancer.”',
      },
      foot: { 'zh-TW': '成分比例來自舊型機車，新型可能不同。', en: 'The mix of chemicals comes from tests of older scooters; newer ones may differ.' },
    },
  },

  // ---------------------------------------------------------------------------------------
  // 站遠一點有用嗎？ (SPEC-PAGES §Q4)
  // ---------------------------------------------------------------------------------------
  besideMe: {
    s1: {
      chapter: { 'zh-TW': '站遠一點', en: 'Standing back' },
      headline: { 'zh-TW': '離排氣管遠一點，|廢氣通常比較淡', en: 'Farther from the tailpipe, |the exhaust is usually thinner' },
      /** The stand-back line, with the smell as the cue (CP:brief-no-distance-rule: no meters). */
      body: {
        'zh-TW': '差多少要看風，沒有準確的數字。聞得到機車廢氣味，就再站遠一點，別站在車陣正後方。',
        en: 'How much depends on the wind; there is no exact figure. If you can smell scooter exhaust, step farther from the scooters, not right behind them.',
      },
      /** no-smell-not-clean: the body uses the smell as a cue, so its absence must not read as "safe". */
      cue: { 'zh-TW': '聞不到，不代表空氣乾淨。', en: 'No smell does not mean clean air.' },
      /** iot-setback-measured, statement and caveat (略高 is its word). */
      quiet: {
        'zh-TW': '交通部運輸研究所把等候區往後移，PM2.5 只少一點點，有一處反而略高。',
        en: 'When the Institute of Transportation moved waiting areas back, PM2.5 fell only a little, and at one intersection it was slightly higher.',
      },
      sheet: {
        b1: {
          'zh-TW': '交通部運輸研究所（運研所）。它把幾個路口的行人等候區往後移，離機車待轉區遠一點。然後在尖峰時段去量。',
          en: 'Taiwan’s Institute of Transportation, part of the transport ministry. At several intersections it moved the pedestrian waiting area farther from the scooter turn box, then measured at rush hour.',
        },
        b2: {
          'zh-TW': '等候區的 PM2.5，平均每立方公尺少了 {a} 和 {b} 微克，少得很少。',
          en: 'PM2.5 in the waiting areas fell by {a} and {b} µg/m³ on average: very small changes.',
        },
        b3: {
          'zh-TW': '這量的是 PM2.5，而機車讓 PM2.5 變多的量本來就不大。離多遠會少多少，要看風；沒有一條算得準的規則，所以這裡沒有距離的數字。',
          en: 'This is PM2.5, and scooters raise PM2.5 only a little to begin with. How much thinner the exhaust gets farther away depends on the wind; there is no simple rule, so there is no distance figure here.',
        },
      },
    },
    /** #more: the quieter street (wu2021-quiet-route), with the /evidence/ link 2 chart. */
    s2: {
      chapter: { 'zh-TW': '還能做的事', en: 'One more thing' },
      headline: { 'zh-TW': '有得選的時候，|走車少一點的路', en: 'When you can, |take the quieter street' },
      body: {
        'zh-TW': '台北一項研究：尖峰時段走巷弄小路，吸到的苯比走大馬路少 {benzene}%。',
        en: 'In a Taipei study, people taking side streets and alleys at rush hour breathed {benzene}% less benzene than on the main road.',
      },
      quiet: { 'zh-TW': '量的是騎腳踏車和電動機車的人，不是走路的人。', en: 'The people measured were riding bicycles and electric scooters, not walking.' },
    },
  },

  // ---------------------------------------------------------------------------------------
  // 空氣品質 App 為什麼看不出來？ (SPEC-PAGES §Q7)
  // ---------------------------------------------------------------------------------------
  app: {
    s1: {
      chapter: { 'zh-TW': '空氣 App', en: 'The air app' },
      headline: { 'zh-TW': '測站量的是高處的平均，|不是路口那 {red} 秒', en: 'A station measures an hourly average high up, |not {red} seconds at the curb' },
      /** taipei-roadside-co-2024: the three traffic stations' inlet heights only (no carbon-monoxide figure). */
      body: {
        'zh-TW': '台北的交通測站，進氣口在 {inletLo} 到 {inletHi} 公尺高，一小時報一次。排氣管不到一公尺高，紅燈只有 {red} 秒，App 看不出腳邊這一陣廢氣。',
        en: 'Taipei’s traffic stations draw in air {inletLo} to {inletHi} m up and report once an hour. A tailpipe is under a meter high and a red light lasts {red} seconds, so the app cannot show that burst of exhaust at your feet.',
      },
      quiet: {
        'zh-TW': 'App 沒有錯，它報的是測站量到的一小時平均，不是你腳邊那一團。',
        en: 'The app is not wrong: it reports the station’s 1-hour average, not the cloud at your feet.',
      },
      sheet: {
        b1: {
          'zh-TW': '一是台北市環保局的交通測站（{coYear} 年年報）。二是交通部運輸研究所（運研所）放在路口行人等候區的感測器（2024 年 7 月）。三是環境部的全台一般測站（2025 年平均）。',
          en: 'First, the Taipei City Department of Environmental Protection’s traffic air-quality stations (its {coYear} annual report). Second, the sensors Taiwan’s Institute of Transportation put in pedestrian waiting areas (July 2024). Third, the environment ministry’s general stations across Taiwan (2025 average).',
        },
        b2: {
          'zh-TW': '測站的進氣口離地 {lo} 到 {hi} 公尺，報的是每小時的平均。運研所在路口等候區量到的 PM2.5，大多是每立方公尺 {pmLo} 到 {pmHi} 微克。環境部的全台一般測站，2025 年的平均是 {pmBg} 微克，大小差不多。不過年份和季節都不同，只能看大小。',
          en: 'Station inlets are {lo} to {hi} m above the ground and report hourly averages. The Institute’s waiting-area PM2.5 was mostly {pmLo} to {pmHi} µg/m³. The environment ministry’s general stations across Taiwan averaged {pmBg} µg/m³ in 2025, about the same level. The years and seasons differ, so only the rough level can be compared.',
        },
        b3: {
          'zh-TW': 'App 上最常看到的數字是 PM2.5。機車在紅燈時排的，主要是氣體和油氣，App 的 PM2.5 看不出來。',
          en: 'The number apps show most is PM2.5. What scooters give off at a red light is mostly gases and fuel vapor, which an app’s PM2.5 figure does not show.',
        },
      },
    },
    /** #more: what the scooters add has to be measured at the intersection; until then the site's own simulation estimates it (no K wording). No box, no sheet: the button goes to /estimate/#smell. */
    s2: {
      chapter: { 'zh-TW': '要另外量', en: 'Measured separately' },
      headline: { 'zh-TW': '機車旁邊多出來的廢氣，|要在路口另外量', en: 'The extra exhaust beside the scooters |has to be measured at the intersection' },
      body: {
        'zh-TW': '測站告訴你街上平常有多少。機車旁邊多出來的廢氣，要在路口另外量；在那之前，本站用電腦模擬推估。',
        en: 'A station tells you what the street usually holds. The extra exhaust beside the scooters has to be measured at the intersection itself; until then, this site estimates it with its own computer simulation.',
      },
      quiet: { 'zh-TW': '推估的算法和數字，都在「怎麼算的」那一頁。', en: 'Our method and figures are on the “How we worked it out” page.' },
    },
  },

  // ---------------------------------------------------------------------------------------
  // 等一個紅燈有差嗎？ (SPEC-PAGES §Q2)
  // ---------------------------------------------------------------------------------------
  oneRedLight: {
    s1: {
      chapter: { 'zh-TW': '天天等', en: 'Every day' },
      // headline: kSentences.K5 (src/i18n/ui.ts), rendered with a line break after its question mark; not retyped here
      stepper: { 'zh-TW': '一天等幾個紅燈？', en: 'How many red lights a day?' },
      stepperOption: { 'zh-TW': '{n} 個', en: '{n}' },
      body: {
        /** = the index card's line (items.one-red-light.card). */
        lead: { 'zh-TW': '一個紅燈很短，可是天天都要等。', en: 'One red light is short, but you wait at red lights every day.' },
        reds2: {
          'zh-TW': '一天等兩個紅燈，一年就在路邊站了約 {lo} 到 {hi} 小時。',
          en: 'Two red lights a day add up to about {lo} to {hi} hours a year at the curb.',
        },
        reds4: {
          'zh-TW': '一天等四個紅燈，一年就在路邊站了約 {lo} 到 {hi} 小時。',
          en: 'Four red lights a day add up to about {lo} to {hi} hours a year at the curb.',
        },
        reds6: {
          'zh-TW': '一天等六個紅燈，一年就在路邊站了約 {lo} 到 {hi} 小時。',
          en: 'Six red lights a day add up to about {lo} to {hi} hours a year at the curb.',
        },
      },
      /** True by construction of time.hoursPerYear; = home.s7.sheet.only (a test holds them equal). */
      quiet: { 'zh-TW': '這只算等紅燈的時間，走在車多的路上沒有算進去。', en: 'This counts only the time waiting at red lights, not the time walking along busy streets.' },
      /** One signpost (D4): many years, all traffic; = home.s7.posts.years (a test holds them equal). */
      posts: {
        years: {
          when: { 'zh-TW': '很多年', en: 'Many years' },
          text: { 'zh-TW': '所有車輛的廢氣：氣喘、心臟病、肺癌比較多（{studies} 篇研究）', en: 'Exhaust from all traffic: more asthma, heart disease and lung cancer ({studies} studies)' },
        },
      },
      sheet: {
        title: { 'zh-TW': '一年站多久，|是怎麼算的', en: 'How the hours a year |are worked out' },
        b1: {
          'zh-TW': '一個紅燈算 {secLo} 到 {secHi} 秒，一年算 {days} 天。一天等幾個，你自己選。',
          en: 'One red light is counted as {secLo} to {secHi} seconds, and a year as {days} days. You choose how many a day.',
        },
        /**
         * Merge ruling M68 (who is named: a street vendor and a police officer on duty) and M71 (the
         * vendor hours by token, street-vendor-hours-2023 {vendor} {vendorYear}; its caveat prints in the sheet).
         */
        b3: {
          'zh-TW': '整天在路邊工作的人就不一樣，像攤販、執勤的交通警察。主計總處 {vendorYear} 年的調查，攤販平均一天做 {vendor} 小時，連準備和收攤都算進去。一個紅燈接一個紅燈，加起來就像一直待在路邊。',
          en: 'It is different for people who work at the curb all day, such as street vendors and police officers on duty. In a {vendorYear} government survey, street vendors worked {vendor} hours a day on average, counting setting up and packing up. For them, red light after red light adds up to being at the roadside all day.',
        },
        /**
         * After b3: statement 8 of the simulation with its carries. stayers[0] is the estimate ({times}
         * is the EstimateValue of sim.benzene.stay1hTimes); the page prints sim-benzene-stayers-1h's own
         * caveat (the 6-hour basis and the five- to ten-fold doubt) right after it, from the registry, and
         * stayers[1] adds the rest: the held wind (rare), not proof of harm, not one red light.
         */
        stayers: [
          { 'zh-TW': '推估：待上一小時、風一直從機車吹來的人，苯（ㄅㄣˇ）的一小時平均，可能是美國加州 1 小時參考值的{times}。', en: 'Estimate: for people who stay at an intersection for an hour while the wind blows from the scooters the whole time, the 1-hour benzene average can be {times} California’s 1-hour reference level.' },
          { 'zh-TW': '風要整整一小時都這樣吹，很少見；超過參考值，不等於證明有害。這不是在說等一個紅燈的人。', en: 'The wind must hold for the whole hour, which is rare; being above a reference level is not proof of harm. This is not about someone waiting at one red light.' },
        ],
        studiesTitle: { 'zh-TW': '時間短的研究，和很多年的研究', en: 'Short studies, and studies over many years' },
        /** [1] is followed in the same item by mccreanor2007-london-walk's own caveat, from the registry. */
        studies: [
          {
            'zh-TW': '高雄：{people} 個人戴著感測器過日子。PM2.5 突然升高的那 {minutes} 分鐘，心跳的節奏小小變了一下；這是身體的訊號，不是生病。高雄找到的高峰，主要來自工廠、蚊香、燒稻草和燒香。',
            en: 'Kaohsiung: {people} people wore sensors through their days. In the {minutes} minutes after PM2.5 jumped, the heart’s rhythm shifted a little: a signal, not an illness. The peaks found in Kaohsiung came mainly from factories, mosquito coils, straw burning and incense.',
          },
          {
            'zh-TW': '倫敦：{asthma} 個有氣喘的大人，在柴油車很多的街上走了 {hours} 小時，肺功能小幅下降。',
            en: 'London: {asthma} adults with asthma walked for {hours} hours along a street full of diesel traffic, and their lung function fell a little.',
          },
          {
            'zh-TW': '{studies} 篇長期研究：長年吸車子廢氣的人，氣喘、心臟病、肺癌比較多。這是「有關」，研究沒有判定因果。',
            en: '{studies} long-term studies: people who breathe traffic exhaust for years have more asthma, heart disease and lung cancer. This is an association the studies found, not proof that the exhaust is behind it.',
          },
        ],
      },
    },
    s2: {
      chapter: { 'zh-TW': '吸進去以後', en: 'Once breathed in' },
      headline: {
        'zh-TW': '長年吸車子的廢氣，|和氣喘、|心臟病、|肺癌有關',
        en: 'Years of breathing traffic exhaust |are linked to asthma, heart disease |and lung cancer',
      },
      /** = home.s6.body (a test holds them equal). */
      body: {
        'zh-TW': '{studies} 篇長期研究，看的是長年住在車多地方的人。講的是所有車輛的廢氣，不只機車。',
        en: '{studies} long-term studies looked at people who lived near heavy traffic for years. The exhaust was from all traffic, not scooters alone.',
      },
      /** hei-sr23-trap-associations, CP:associations-not-causes-tw. K5 is this page's first headline (once a page). */
      quiet: { 'zh-TW': '這是「有關」，研究沒有判定因果。', en: 'This is an association the studies found, not proof that the exhaust is behind it.' },
      /** = home.s6.pins (a test holds them equal). Each prints only while its registry fact (route-…) is verified. */
      pins: {
        nose: { 'zh-TW': '鼻子、喉嚨：廢氣裡有些氣體，吸得夠多會刺激眼睛、鼻子和喉嚨。', en: 'Nose and throat: some gases in exhaust irritate the eyes, nose and throat when breathed in large enough amounts.' },
        lungs: { 'zh-TW': '肺：微粒（PM2.5、PM10）可以深入肺部。', en: 'Lungs: particles (PM2.5 and PM10) can reach deep into the lungs.' },
        blood: { 'zh-TW': '血液：PM2.5 甚至能進到血液裡。', en: 'Blood: PM2.5 can even get into the blood.' },
      },
      sheet: {
        b1: {
          'zh-TW': '美國的健康效應研究所（HEI），{heiYear} 年把 {studies} 篇長期研究整理在一起。',
          en: 'The Health Effects Institute in the United States, which reviewed {studies} long-term studies in {heiYear}.',
        },
        b2: {
          'zh-TW': '新得氣喘的比較多；因為心臟病、肺癌過世的也比較多。',
          en: 'More people newly developed asthma; more died of heart disease and of lung cancer.',
        },
        b3: {
          'zh-TW': '這是「有關」，研究沒有判定因果。研究大多在歐洲和北美做，講的是所有車輛的廢氣，不只機車。',
          en: 'This is an association the studies found, not proof that the exhaust is behind it. Most were done in Europe and North America, and they cover exhaust from all traffic, not scooters alone.',
        },
        /** = home.s6.sheet.routes and routesNote (a test holds them equal). */
        routes: {
          'zh-TW': '圖上三個地方，是這些東西進到身體以後去的地方。',
          en: 'The three places in the picture show where these things go in the body.',
        },
        routesNote: {
          'zh-TW': '肺和血液那兩點，是世界衛生組織說的；它說的是所有來源的微粒，不是專指機車廢氣，也沒有說要多少量。',
          en: 'The points about the lungs and the blood come from the World Health Organization, which is describing particles from every source, not scooter exhaust alone, and gives no amount.',
        },
      },
    },
    /**
     * #older (SPEC-PAGES §Q2, D11; §A.3 for D4): sinharay2018-london-walk. The visible part carries the
     * finding and the care line without study figures (age, 26 hours); those are in its sheet, how-3.
     */
    older: {
      q: { 'zh-TW': '長輩，或心臟、|肺不好的人呢？', en: 'And older people, |or people with heart or lung disease?' },
      answer: {
        'zh-TW': '倫敦一項試驗，找了長者來走路：在車很多的大街上走兩小時，散步對肺和血管的好處就沒了；在公園走，就有這些好處。有肺阻塞（慢性阻塞性肺病）的人，呼吸道症狀也比較多。',
        en: 'A London trial had older people walk for two hours: on a street full of traffic, the walk’s benefits for their lungs and arteries were lost; in a park, they got those benefits. Those with COPD (a long-term lung disease) had more breathing symptoms.',
      },
      care: {
        'zh-TW': '這是整體交通的污染，不是機車；是連續走兩小時，不是等一個紅燈；是好處沒了，不是突然發病。',
        en: 'This was traffic pollution in general, not scooters, and two hours of walking, not one red light. Losing a benefit is not the same as suddenly falling ill.',
      },
      do: {
        'zh-TW': '繼續走路，我們沒有要你少走。有得選的時候，走車少一點的路或公園。',
        en: 'Keep walking: we are not asking you to walk less. When you can choose, take quieter streets or a park.',
      },
      sheet: {
        /** After the registry statement (block 1): the two diseases in plain words (lead ruling 6: narrowed, not blocked). */
        words: {
          'zh-TW': '肺阻塞，就是慢性阻塞性肺病；缺血性心臟病，是心臟的血管變窄、血流不夠的心臟病。',
          en: 'COPD is chronic obstructive pulmonary disease; ischemic heart disease is heart disease in which narrowed arteries let too little blood reach the heart.',
        },
      },
    },
  },

  // ---------------------------------------------------------------------------------------
  // 我的小孩呢？ (SPEC-PAGES §Q3)
  // ---------------------------------------------------------------------------------------
  myChild: {
    s1: {
      chapter: { 'zh-TW': '誰最低', en: 'Who is lowest' },
      /** = home.s8.headline (a test holds them equal). */
      headline: { 'zh-TW': '最低的，是嬰兒車裡的寶寶：|和排氣管一樣不到一公尺', en: 'Lowest of all: the baby in the stroller, |under a meter, like the tailpipe' },
      /** child-air-per-kg; = home.s8.body (a test holds them equal). */
      body: {
        'zh-TW': '小孩每公斤體重吸進的空氣，是大人的 {lo} 到 {hi} 倍；年紀越小，倍數越大。',
        en: 'For each kilogram they weigh, children breathe {lo} to {hi} times as much air as adults, and the younger the child, the bigger the difference.',
      },
      /** Statement 5 (replaces K4, which the simulation has answered): the short home form of home.s8.quiet (SPEC-GLOSSARY §6.2), {lo}/{hi} from sim.height.ratio. */
      quiet: { 'zh-TW': '推估：風從機車吹來，嬰兒車高度的廢氣是大人鼻子的 {lo} 到 {hi} 倍；換風向不一定。', en: 'Estimate: when the wind blows from the scooters, the air at stroller height has about as much exhaust as at an adult’s nose, or up to about twice as much. It depends on the wind.' },
      sheet: {
        b1: {
          'zh-TW': '美國環保署的《暴露參數手冊》，整理了每個年紀的人，一天吸進多少空氣。',
          en: 'The US Environmental Protection Agency’s Exposure Factors Handbook, which sets out how much air people of each age breathe in a day.',
        },
      },
    },
    backSeat: {
      q: { 'zh-TW': '坐在機車後座的|小孩呢？', en: 'And a child |on the back seat?' },
      answer: {
        'zh-TW': '有研究在印尼萬隆和尼泊爾加德滿都量過：小孩上學、放學的路上，坐機車和走路的那一段，吸到的 PM2.5 最高。我們的推論是：坐在後座的小孩，吸到的應該和騎士差不多。',
        en: 'A study abroad looked at this: in Bandung, Indonesia, and Kathmandu, Nepal, the parts of a child’s school journey spent on a scooter or on foot had the highest PM2.5. Our inference: a child on the back seat probably breathes about what the rider breathes.',
      },
      sheet: {
        b1: {
          'zh-TW': '一項 {year} 年發表的研究，找了印尼萬隆和尼泊爾加德滿都的小孩。他們自己背著感測器上學、放學。',
          en: 'A study published in {year} gave children in Bandung and Kathmandu sensors to carry to school and back.',
        },
        b2: {
          'zh-TW': '上學、放學的路上，坐機車和走路的那一段，PM2.5 最高。',
          en: 'On the way to and from school, the stretches on a scooter or on foot had the highest PM2.5.',
        },
      },
    },
    /**
     * #pregnancy (SPEC-PAGES §Q3, D11; §A.3 for D4): yang2003-preterm-freeway with its caveat (HEI: low
     * confidence). No figure in view; the 500 m, the odds ratio and what 1 means are in its sheet, how-3.
     */
    pregnancy: {
      q: { 'zh-TW': '懷孕的時候呢？', en: 'And during pregnancy?' },
      answer: {
        'zh-TW': '高雄一項 {pregYear} 年發表的研究發現：住在高速公路旁的媽媽，生早產兒的機會高一點。這說的是住在高速公路旁，不是等一個紅燈；國際回顧認為，這方面證據的可信程度低。',
        en: 'A Kaohsiung study published in {pregYear} found that mothers living beside a freeway were a little more likely to give birth early. This is about living beside a freeway, not one red light, and an international review rates this evidence as low confidence.',
      },
      do: { 'zh-TW': '能做的事和大家一樣，就在下面。', en: 'What you can do is the same as for everyone else; it’s in the box just below.' },
    },
  },

  // ---------------------------------------------------------------------------------------
  // 騎車的人呢？ (SPEC-PAGES §Q6)
  // ---------------------------------------------------------------------------------------
  rider: {
    s1: {
      chapter: { 'zh-TW': '騎士也在裡面', en: 'The rider too' },
      headline: { 'zh-TW': '騎車的人，|也在這一團裡', en: 'The rider |is in the cloud too' },
      body: {
        'zh-TW': '排在後面的騎士，前面就是別人的排氣管。這不是誰的錯，大家都泡在同一團廢氣裡。',
        en: 'A rider in the second row sits right behind someone else’s tailpipe. This is nobody’s fault: everyone at the intersection is in the same cloud.',
      },
      /** site.sentence's claim (the Taipei commute line it replaces is screen 2's headline). */
      quiet: {
        'zh-TW': '換一輛電動的，排在你後面的人，前面就少一根排氣管。',
        en: 'Switch to electric, and the person waiting behind you has one tailpipe fewer in front of them.',
      },
      sheet: {
        b1: {
          'zh-TW': '台北一項研究（Chuang 等，{year} 年發表），讓健康的年輕人用不同的方式通勤。他們早上量一小時，儀器帶在身上。',
          en: 'A Taipei study (Chuang et al., published {year}) had healthy young adults commute in different ways for one morning hour, each carrying a PM2.5 monitor.',
        },
        b2: {
          'zh-TW': '一小時的 PM2.5 平均，每立方公尺：騎燃油機車 {scooter} 微克、走路 {walking}、搭公車 {bus}、坐汽車 {car}、搭捷運 {metro}。',
          en: 'Mean PM2.5 over the hour, in µg/m³: gasoline scooter {scooter}, walking {walking}, bus {bus}, car {car}, MRT {metro}.',
        },
        b3: {
          'zh-TW': '這是各種來源的 PM2.5，只量早上一小時。騎機車和走路都明顯比搭捷運、坐汽車多；這兩種之間差多少，統計上分不出來。量的是每個人自己吸到的；這項研究只量 PM2.5，不包括苯和其他氣體。',
          en: 'This is PM2.5 from all sources, over one morning hour only. Scooter and walking were clearly higher than MRT and car. The gap between scooter and walking could be chance (not statistically significant). It is what each person breathed; the study covered PM2.5 only, not benzene or other gases.',
        },
      },
    },
    s2: {
      chapter: { 'zh-TW': '五種通勤', en: 'Five ways to commute' },
      headline: { 'zh-TW': '騎機車和走路，|吸到的都比搭捷運多', en: 'On a scooter or on foot, |you breathe more PM2.5 than on the MRT' },
      body: {
        'zh-TW': '這是台北一項研究，早上通勤一小時量到的 PM2.5 平均，各種來源都算。騎機車和走路的差別，統計上分不出來。',
        en: 'This is the mean PM2.5 from all sources over a one-hour morning commute in a Taipei study. The gap between scooter and walking could be chance (not statistically significant).',
      },
      quiet: {
        'zh-TW': '量的是通勤的人自己吸到的，不是紅燈時機車旁邊的空氣。',
        en: 'It is what each commuter breathed on the way, not the air beside the scooters at a red light.',
      },
      chart: {
        title: { 'zh-TW': '通勤一小時吸到的 PM2.5', en: 'PM2.5 breathed over a one-hour commute' },
        sub: { 'zh-TW': '平均‧各種來源‧早上一小時', en: 'Average · all sources · one morning hour' },
        unitLine: { 'zh-TW': '單位：微克／立方公尺', en: 'In µg/m³' },
        modes: {
          scooter: { 'zh-TW': '騎燃油機車', en: 'Gasoline scooter' },
          walking: { 'zh-TW': '走路', en: 'Walking' },
          bus: { 'zh-TW': '搭公車', en: 'Bus' },
          car: { 'zh-TW': '坐汽車', en: 'Car' },
          metro: { 'zh-TW': '搭捷運', en: 'MRT' },
        },
        summary: {
          'zh-TW': '台北通勤一小時，平均吸到多少 PM2.5？單位是微克／立方公尺。由多到少：{rows}。騎機車和走路的差別，統計上分不出來。',
          en: 'Mean PM2.5 breathed over a one-hour commute in Taipei, highest first: {rows}. The gap between scooter and walking could be chance (not statistically significant).',
        },
        row: { 'zh-TW': '{mode} {value}', en: '{mode} {value} µg/m³' },
        tableMode: { 'zh-TW': '通勤方式', en: 'Way of commuting' },
        tableValue: { 'zh-TW': 'PM2.5 平均（微克／立方公尺）', en: 'Mean PM2.5 (µg/m³)' },
      },
    },
    /**
     * Three sections after screen 2 (SPEC-PAGES §Q6), each with a chip and a sheet. None names carbon
     * monoxide or ppm (site check 27(a) reads question pages, sheets included).
     * #inspection: idle-test-limits and inspection-2025. The answer has no 怠速 (CP:no-arcade-or-idling-
     * measurements) and does not read the pass rate as clean air (CP:inspection-not-96-percent-clean).
     */
    inspection: {
      q: { 'zh-TW': '我的車定檢都過了，|還是有廢氣嗎？', en: 'My scooter passed inspection. |Does it still give off exhaust?' },
      answer: {
        'zh-TW': '有。定檢是在引擎發動、車停著的時候量排氣讀數，看有沒有超過上限；合格，不等於沒有廢氣。每一輛燃油機車，等紅燈的時候都在排。',
        en: 'Yes. The inspection reads the exhaust with the engine running and the scooter standing still, and checks that it is under the limit; passing does not mean no exhaust. Every gasoline scooter gives off exhaust while it waits at a red light.',
      },
      sheet: {
        b1: { 'zh-TW': '環境部的機車排氣標準，和 2025 年的定檢統計。', en: 'The environment ministry’s emission standards for scooters, and its 2025 inspection figures.' },
        b2: { 'zh-TW': '2025 年接到定檢通知的四行程機車，有 {attend}% 來檢驗，其中 {fail}% 不合格。', en: 'In 2025, {attend}% of the four-stroke scooters called for inspection came in, and {fail}% of those failed.' },
        /**
         * The caveats of idle-test-limits and inspection-2025 without their carbon-monoxide sentence and
         * without 怠速 / "idle" (SPEC-PAGES §Q6). inspection-2025 is marked requiresCaveat: its registry
         * caveat says the second and third sentences here word for word, so HowSheet prints only what
         * it adds (the failure rate's base, the attendance base, the 96%).
         */
        b3: {
          'zh-TW': '這是合不合格的上限，不是一般機車排多少。只有出廠滿 {age} 年的機車要定檢，而且只在車停著、引擎發動時測。沒來檢驗的車沒有測，排多少不知道。',
          en: 'These are pass limits, not what a typical scooter gives off. Only scooters {age} or more years old are inspected, and only standing still with the engine running. Scooters that did not come in were not tested, so nothing is known about what they give off.',
        },
      },
    },
    /** #engine: idle-stop-mixed-evidence (its statement without the Poland carbon-monoxide figure; its caveat prints and is CO-free). The school-gate request is SPEC-HOME's poster request. */
    engine: {
      q: { 'zh-TW': '紅燈要不要熄火？', en: 'Should I switch off |at a red light?' },
      answer: {
        'zh-TW': '我們不要求你在紅燈時熄火：熄火再發動，廢氣是多是少，研究結果不一致。在校門口停著等孩子的時候，就請熄火。',
        en: 'We don’t ask you to: studies disagree on whether restarting gives off more than switching off saves. When you are parked at the school gate waiting for a child, please do switch off.',
      },
      sheet: {
        b2: {
          'zh-TW': '工研院測了兩款會自動熄火的機車：重新發動多排的，比熄火省下的還多。越南的測試發現，停超過 {viet} 秒再熄火才省油。',
          en: 'Taiwan’s Industrial Technology Research Institute (ITRI) tested two scooters that switch off by themselves: restarting gave off more than switching off saved. A test in Vietnam found switching off saves fuel only for stops longer than {viet} seconds.',
        },
      },
    },
    /**
     * #cars: TEDS 13.0 shares labeled as emissions with the emissions-vs-breathed sentence
     * (CP:r7-emission-shares-labelled); 非甲烷 kept where the 9.99% is printed (SPEC-PAGES §A.5); no
     * ranking of sources; never 「主要來源」 (CP:no-scooters-main-source); the power stations' 2.3% share
     * of ambient PM2.5 is not printed. lines[2] is followed by ev-vs-gasoline-ef-hsieh2018's statement.
     */
    cars: {
      q: { 'zh-TW': '汽車、工廠、發電廠，|不是更嚴重嗎？', en: 'Aren’t cars, factories |and power stations worse?' },
      lines: [
        {
          'zh-TW': '它們也排放，也都要管。可是等紅燈的時候，離你最近的，是旁邊那排機車不到一公尺高的排氣管。',
          en: 'They pollute too, and they all need to be dealt with. But at a red light, the exhaust nearest to you comes from the row of scooters beside you, from tailpipes under a meter off the ground.',
        },
        {
          'zh-TW': '照環境部的排放清冊，燃油機車排出的非甲烷碳氫化合物（大多是油氣），約占全台灣排放量的一成（{nmhc}）；直接排出的 PM2.5，只占 {pm25share}。排放量占多少，不等於你在路口吸到的占多少。',
          en: 'By the environment ministry’s emissions inventory, gasoline scooters give off about a tenth ({nmhc}) of Taiwan’s emissions of non-methane hydrocarbons (mostly fuel vapor), and only {pm25share} of the PM2.5 released directly. A share of emissions is not a share of what you breathe at the intersection.',
        },
        { 'zh-TW': '把發電廠算進去呢？', en: 'And counting the power stations?' },
        {
          'zh-TW': '電動機車也不是完全沒有污染：輪胎、煞車和路上的粉塵還在。',
          en: 'Electric scooters are not pollution-free either: dust from tires, brakes and the road remains.',
        },
      ],
      sheet: {
        b3: {
          'zh-TW': '排放清冊只算台灣境內直接排出來的污染。排放量占多少，不等於你吸進去的空氣裡占多少。電動機車的排放，算在發電廠，會隨發電方式改變；那項研究是研討會論文裡的電腦模擬推估。',
          en: 'The inventory counts only pollution released directly inside Taiwan. A share of emissions is not a share of what you breathe. An electric scooter’s pollution is counted at the power stations and changes with how the power is made; that study is a computer simulation in a conference paper.',
        },
      },
    },
  },

  // ---------------------------------------------------------------------------------------
  // 口罩擋得住廢氣嗎？ (research/masks/VERIFIED.json; SPEC-PAGES §Q5)
  // ---------------------------------------------------------------------------------------
  mask: {
    s1: {
      chapter: { 'zh-TW': '口罩', en: 'Masks' },
      headline: { 'zh-TW': '口罩|擋不住廢氣裡的氣體', en: 'A mask |won’t stop the gases in exhaust' },
      body: {
        'zh-TW': '口罩擋的是微粒，而且會從邊緣漏。廢氣裡的苯這類氣體和油氣，連密合的 N95 都擋不住。',
        en: 'A mask stops particles, but it leaks around the edges. Gases and fuel vapor in exhaust, such as benzene, get through even a fitted N95.',
      },
      quiet: { 'zh-TW': '口罩防感冒、流感還是有用。', en: 'A mask still helps against colds and flu.' },
      /**
       * Which mask, for particles (owner item O-P4, built as its default): mask-ilosh-taiwan (headband
       * 12.2 against ear-loop 5.2; 1 of 70 sealed), mask-asworn-vandersande (FFP2 on children far worse;
       * surgical and cloth masks barely differ, so the line names N95-type only), mask-niosh-no-gas. Adults
       * only: no advice for children (VERIFIED.mustNotSay).
       */
      which: {
        'zh-TW': '想少吸一點微粒：選頭帶式的 N95，戴得密合。台灣測 {iloshPeople} 個大人，戴耳掛式 N95 能密合的只有 {fitPassed} 個。同樣的 N95 這類口罩，小孩戴起來效果差很多。日常的口罩，都擋不住廢氣裡的氣體。',
        en: 'To breathe fewer particles, choose a headband N95 mask and make sure it seals. In a Taiwanese test of {iloshPeople} adults, only {fitPassed} got an ear-loop N95 to seal. The same N95-type mask works much less well on children. No everyday mask stops the gases in exhaust.',
      },
      switch: { 'zh-TW': '換一種口罩看看', en: 'Try another mask' },
      sheet: {
        b1: {
          'zh-TW': '美國國家職業安全衛生研究所（NIOSH），就是負責認證 N95 口罩的機關。',
          en: 'The US National Institute for Occupational Safety and Health (NIOSH), the agency that certifies N95 masks.',
        },
        b2: {
          'zh-TW': 'N95 這類口罩擋不住氣體，也擋不住汽油、溶劑的蒸氣，因為它只過濾微粒。醫用口罩和布口罩也一樣：裡面沒有能吸住氣體的材料。',
          en: 'N95-type masks filter particles only: they do not stop gases, or gasoline and solvent vapor. Surgical and cloth masks are the same: nothing in them can hold a gas.',
        },
        b3: {
          'zh-TW': '這講的是口罩材料的性質，不是在台灣街頭量的。醫用口罩和布口罩的部分，是我們照同樣的道理推論的。工業用的防毒面具加上合適的濾罐，可以處理某些氣體。可是平常戴的口罩，都不是這種。',
          en: 'This is about what the filter is, not a reading taken on a Taiwanese street; the part about surgical and cloth masks is our reasoning from the same principle. An industrial gas mask with the right canister can deal with some gases, but no everyday mask is one.',
        },
      },
    },
    s2: {
      chapter: { 'zh-TW': '四種口罩', en: 'Four masks' },
      headline: { 'zh-TW': '四種口罩，|沒有一種擋得住氣體', en: 'Four kinds of mask. |None of them stops gases' },
      body: {
        'zh-TW': '活性碳口罩能吸住一點油氣，可是常常幾分鐘就滿了。密合的 N95 能擋住大部分微粒，可是擋不住氣體。',
        en: 'An activated-carbon mask holds a little fuel vapor, but is often full within minutes. A fitted N95 stops most particles, but not gases.',
      },
      /** The stand-back line (s1.quiet keeps the colds-and-flu line, so it is not said twice). */
      quiet: { 'zh-TW': '想少吸一點廢氣：等紅燈時，離機車遠一點，別站在車陣正後方。', en: 'To breathe less exhaust: at a red light, stand farther from the scooters, not right behind them.' },
      /** After the table: a hand is no mask (mask-niosh-no-gas; if no everyday mask, then no hand). */
      hand: {
        'zh-TW': '用手摀住口鼻呢？日常的口罩都擋不住廢氣裡的氣體，手也擋不住。',
        en: 'What about covering your nose and mouth with your hand? No everyday mask stops the gases in exhaust, and a hand does not either.',
      },
      table: {
        caption: { 'zh-TW': '四種口罩，各擋住什麼', en: 'What four kinds of mask stop' },
        mask: { 'zh-TW': '口罩', en: 'Mask' },
        gases: { 'zh-TW': '氣體和油氣', en: 'Gases and fuel vapor' },
        ultrafine: { 'zh-TW': '最小的微粒（超細微粒）', en: 'The smallest particles (ultrafine)' },
        pm25: { 'zh-TW': '細懸浮微粒（PM2.5）', en: 'Fine particles (PM2.5)' },
        /** The same three columns, in a word or two: the label beside each line on a phone. */
        short: {
          gases: { 'zh-TW': '氣體', en: 'Gases' },
          ultrafine: { 'zh-TW': '超細微粒', en: 'Ultrafine' },
          pm25: { 'zh-TW': 'PM2.5', en: 'PM2.5' },
        },
        /** One row per entry of research/masks/VERIFIED.json → tableRows, in the same order.
         *  The English is that file's own wording (MaskTable stops the build if it differs), with one
         *  word changed on purpose and checked there: the research file's English name for the N95 row
         *  ends in a different word, printed here as "mask" (SPEC-GLOSSARY: "N95 mask"); MaskTable checks
         *  that this is the only change. */
        rows: [
          {
            name: { 'zh-TW': '布口罩', en: 'Cloth mask' },
            gases: { 'zh-TW': '擋不住', en: 'None' },
            ultrafine: { 'zh-TW': '幾乎擋不住（大多穿過布，或從邊緣進去）', en: 'Very little (most passes through the cloth and around the edges)' },
            pm25: { 'zh-TW': '擋住一點，漏很多', en: 'A little, leaks a lot' },
          },
          {
            name: { 'zh-TW': '醫用口罩', en: 'Surgical / medical mask' },
            gases: { 'zh-TW': '擋不住', en: 'None' },
            ultrafine: { 'zh-TW': '擋住一些，邊緣會漏', en: 'Some, leaks at the edges' },
            pm25: { 'zh-TW': '擋住一些，邊緣會漏', en: 'Some, leaks at the edges' },
          },
          {
            name: { 'zh-TW': '活性碳口罩', en: 'Activated-carbon mask' },
            gases: {
              'zh-TW': '苯和其他油氣：吸住一點，撐不久（常常只有幾分鐘）',
              en: 'Benzene and other vapors: a little, briefly (often minutes)',
            },
            ultrafine: {
              'zh-TW': '和它底下那層醫用口罩一樣：擋住一些，邊緣會漏',
              en: 'Same as the mask it is built on (surgical-type: some, leaks at the edges)',
            },
            pm25: {
              'zh-TW': '和它底下那層醫用口罩一樣：擋住一些，邊緣會漏',
              en: 'Same as the mask it is built on (surgical-type: some, leaks at the edges)',
            },
          },
          {
            name: { 'zh-TW': '密合的 N95／FFP2 口罩', en: 'Fitted N95 / FFP2 mask' },
            gases: { 'zh-TW': '擋不住', en: 'None' },
            ultrafine: { 'zh-TW': '戴得密合的話，擋住大部分', en: 'Most, if it fits' },
            pm25: { 'zh-TW': '戴得密合的話，擋住大部分', en: 'Most, if it fits' },
          },
        ],
      },
      sheet: {
        title: { 'zh-TW': '這張表|是怎麼來的', en: 'Where this table |comes from' },
        b1: {
          'zh-TW': '荷蘭、美國、英國的口罩實驗。還有台灣勞動部勞動及職業安全衛生研究所（勞安所）的兩次測試。',
          en: 'Mask experiments in the Netherlands, the United States and Britain, and two tests by the research institute of Taiwan’s labor ministry.',
        },
        tests: [
          {
            'zh-TW': '荷蘭讓真人戴著測：醫用口罩和布口罩，都有不少最小的微粒進得去。大人戴歐規的 N95（FFP2）好很多，小孩戴的效果差很多。',
            en: 'A Dutch study tested masks on real people: with surgical and cloth masks a good share of the smallest particles still got in. An FFP2 (the European N95) did far better on adults, but much less well on children.',
          },
          {
            'zh-TW': '台灣，{molYear} 年：當時勞委會的勞工安全衛生研究所，測了 {molTested} 款拋棄式活性碳口罩。國家標準要求撐 {molMinutes} 分鐘，沒有一款撐得過。',
            en: 'Taiwan, {molYear}: the labor ministry’s institute tested {molTested} disposable activated-carbon masks, and none lasted the {molMinutes} minutes the national standard asks for.',
          },
          {
            'zh-TW': '台灣，{iloshYear} 年：勞安所找 {iloshPeople} 位大人實測。比的是防護效果的分數，不是百分比：頭帶式 N95 是 {headband}，耳掛式 N95 是 {earloop}，一般醫用口罩是 {medical}。{iloshPeople} 位裡，只有 {fitPassed} 位戴耳掛式 N95 能戴得密合。',
            en: 'Taiwan, {iloshYear}: the labor ministry’s institute tested {iloshPeople} adults. These are scores for comparing masks, not percentages: headband N95 {headband}, ear-loop N95 {earloop}, an ordinary surgical mask {medical}. Only {fitPassed} of the {iloshPeople} got a proper seal with an ear-loop N95.',
          },
        ],
        b3: {
          'zh-TW': '口罩對微粒不是沒有用。北京一項試驗裡，心臟病患者戴密合的防塵口罩走路，血壓低了一點。這些測試用的是鹽粒、蠟燭煙或柴油廢氣，不是台灣路口的機車廢氣。',
          en: 'Masks do help a little against particles: in a Beijing trial, heart patients who walked wearing a well-fitting dust mask had slightly lower blood pressure. These tests used salt particles, candle smoke or diesel exhaust, not scooter exhaust at a Taiwanese intersection.',
        },
      },
    },
  },
});
