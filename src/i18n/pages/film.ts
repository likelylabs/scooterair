// /90/: the film (redesign brief, section 8 and amendment 12.2; Update 5 SPEC-MEDIA), and the home page's button to it.
//
// The film is called 短片 / the film, never "the 90-second film": its length is read from the
// timeline (src/components/pages/film/timeline.ts → DURATION), never typed.
//
// Rules that bind these strings:
//   - one caption is at most 14 Chinese characters or 8 English words; its quiet line at most
//     20 characters or 10 words; its foot line at most 20 characters or 14 words. Each cue stays on
//     screen 0.3 s per character, 0.4 s per English word; a foot line adds 1.0 s; never under
//     2.2 s. checkTimeline() fails the build otherwise;
//   - a Chinese caption of more than 9 characters breaks between phrases only: it holds one of
//     ，、：；？！ before its last character (film-data.ts checks it). U+00A0 holds a number to its
//     unit and a two-word name together (it counts as a space when the words are counted);
//   - {tokens} are filled in src/components/pages/film/film-data.ts from the estimate slots
//     (src/data/estimate.ts) and the money module. No digit that is a finding is typed here;
//   - chip names, the illustration tag and the K sentences are in ../ui.ts; the signed IARC
//     sentence and its mix line (home.s6.hazard, home.s6.hazardFoot) and the end button
//     (home.s15.start) are read from home.ts by key, never copied here;
//   - the film is on the main path (src/lib/main-path.ts 'film.'): carbon monoxide, its
//     guideline and ppm never appear in a caption, still, transcript line or sheet;
//   - the smell and the hazard never share a sentence, caption, frame or paragraph (D6): the
//     hazard sentence is only in the transcript paragraph under the health line and in the
//     health sheet;
//   - nothing says or implies that the amount changes through the red, that a child's height
//     has a number, or that riders breathe "the most" (brief 4.6).

import { copy } from './_copy.ts';

export default copy({
  meta: {
    title: { 'zh-TW': '短片：一個紅燈', en: 'The film: one red light' },
    description: {
      'zh-TW': '一個紅燈，用動畫演一次：機車停下來，廢氣排在膝蓋的高度；誰站得最近；換成電動機車，差在哪裡；要花多少錢。沒有聲音，每一句都有字幕，可以暫停，也可以拖動進度條。',
      en: 'One red light as an animation: the scooters pull up, the exhaust comes out at knee height, who stands closest, what changes when they are electric, and what switching costs. No sound, every line captioned; pause or jump to any point.',
    },
  },

  // The button on the home page (brief 3.2, screen 1). `playLong` carries the length.
  hero: {
    play: { 'zh-TW': '看短片', en: 'Watch the film' },
    playLong: { 'zh-TW': '看短片（約 {length}）', en: 'Watch the film (about {length})' },
  },

  player: {
    kicker: { 'zh-TW': '短片', en: 'The film' },
    title: { 'zh-TW': '一個紅燈', en: 'One red light' },
    /** On the poster, under the play button. */
    length: { 'zh-TW': '全片 {min} 分 {sec} 秒‧沒有聲音‧有字幕', en: '{min} min {sec} s · no sound · captioned' },
    play: { 'zh-TW': '播放', en: 'Play' },
    pause: { 'zh-TW': '暫停', en: 'Pause' },
    restart: { 'zh-TW': '從頭再看', en: 'Start again' },
    seek: { 'zh-TW': '短片進度', en: 'Position in the film' },
    /** aria-valuetext of the scrubber. */
    position: { 'zh-TW': '{time}，全片 {total}', en: '{time} of {total}' },
    speed: {
      label: { 'zh-TW': '播放速度', en: 'Playback speed' },
      normal: { 'zh-TW': '正常', en: 'Normal' },
      slow: { 'zh-TW': '慢一點', en: 'Slower' },
    },
    keys: {
      'zh-TW': '鍵盤：空白鍵播放或暫停；左方向鍵退回 5 秒，右方向鍵跳過 5 秒；Home 鍵回到開頭。',
      en: 'Keyboard: Space plays or pauses; the Left arrow goes back 5 seconds and the Right arrow skips ahead 5 seconds; Home goes to the start.',
    },
    /** The note under the player: the cold open, what is time-lapse, what follows the estimate, what is drawn for the eye. {pause} = hud.ts PAUSE_MARK. */
    notes: {
      'zh-TW': '片裡的紅燈是 {red} 秒。開頭幾秒，是片中稍後的畫面。畫面右上角出現「快轉」記號的時候，倒數走得比實際快；出現「{pause}」的時候，倒數先停住，等你看完字幕再繼續。人站的地方廢氣畫得多濃，照本站的推估；排氣管後面的深色只是讓你看清楚，不照比例。',
      en: 'The red light in the film lasts {red} seconds. The first seconds show a moment from later in the film. While the time-lapse mark shows at the top right, the countdown runs faster than real time; while the pause mark ({pause}) shows, the countdown stops so you can finish reading. How thick the exhaust is drawn where people stand follows this site’s estimate; the dark patches at the tailpipes are only there so you can see the exhaust, and are not to scale.',
    },
    how: { 'zh-TW': '怎麼算的', en: 'How we worked it out' },
    line: { 'zh-TW': '傳給家人（LINE）', en: 'Send to family (LINE)' },
    lineText: { 'zh-TW': '等紅燈的時候，旁邊機車的廢氣排在哪裡？約 {length}的短片：', en: 'Where does the exhaust go at a red light? A film of about {length}:' },
    download: { 'zh-TW': '下載影片', en: 'Download the video' },
    downloadNote: { 'zh-TW': '直式影片，字幕在畫面裡，{size} MB', en: 'Vertical video with captions in the picture, {size} MB' },
  },

  // Words drawn inside the picture.
  hud: {
    scooters: { 'zh-TW': '機車 {n} 輛', en: 'Scooters: {n}' },
    fast: { 'zh-TW': '快轉', en: 'time-lapse' },
    cm: { 'zh-TW': '公分', en: 'cm' },
    gasoline: { 'zh-TW': '燃油機車', en: 'Gasoline scooters' },
    electric: { 'zh-TW': '電動機車', en: 'Electric scooters' },
    /** The word labels of the body picture, lit in the order the health caption names them (no numbers, no ranking). */
    body: {
      asthma: { 'zh-TW': '氣喘', en: 'asthma' },
      heart: { 'zh-TW': '心臟病', en: 'heart disease' },
      lung: { 'zh-TW': '肺癌', en: 'lung cancer' },
    },
    /**
     * The two price tags of the money beat (SPEC-MEDIA B5): one case (the home page's default county and
     * scrapping answer), as it is when you can only swap batteries (tag A) and when you can charge at home
     * (tag B, a different scooter, named). Every figure is moneyAnswer()'s; each tag says "after subsidies"
     * on its price line, so a screenshot of one tag stays true. {amount} is unsigned; the words say which way.
     */
    tag: {
      heading: { 'zh-TW': '電動機車比燃油機車', en: 'Electric vs. gasoline scooter' },
      plate: {
        light: { 'zh-TW': '綠牌', en: 'Green plate' },
        heavy: { 'zh-TW': '白牌', en: 'White plate' },
        small: { 'zh-TW': '白底紅字牌', en: 'Red-on-white plate' },
      },
      headSwap: { 'zh-TW': '{plate}‧只能換電池', en: '{plate} · battery swaps only' },
      headHome: { 'zh-TW': '{plate}‧能在家充電（{model}）', en: '{plate} · can charge at home ({model})' },
      day_less: { 'zh-TW': '扣完補助，車價少 {amount}', en: '{amount} less to buy, after subsidies' },
      day_more: { 'zh-TW': '扣完補助，車價多 {amount}', en: '{amount} more to buy, after subsidies' },
      day_same: { 'zh-TW': '扣完補助，車價差不多', en: 'About the same to buy, after subsidies' },
      five_less: { 'zh-TW': '五年下來少花約 {amount}', en: 'about {amount} less over five years' },
      five_more: { 'zh-TW': '五年下來多花約 {amount}', en: 'about {amount} more over five years' },
      five_same: { 'zh-TW': '五年下來差不多', en: 'about the same over five years' },
      /** Under the tags when the home-charging scooter's class is not verified (SPEC-MONEY §8.1). */
      confirmPlate: { 'zh-TW': '{model} 的車種請向車行確認', en: 'Confirm the {model}’s vehicle class with the dealer' },
      /** Under the tags when no subsidy is confirmed for the year. */
      nothingConfirmed: { 'zh-TW': '{year} 年的補助還沒有確定', en: '{year} subsidies are not confirmed yet' },
    },
    /** Under the tags, plain small text: whose sum it is, the distance and the day the prices were checked. */
    checked: { 'zh-TW': '{kind}‧每月騎 {km} 公里‧車價 {prices}、其他 {date}查過', en: '{kind} · {km} km a month · scooter prices checked {prices}, the rest {date}' },
    /** The heading of the three monthly bars (SPEC-MONEY §4.4). */
    perMonth: { 'zh-TW': '每月騎 {km} 公里：只算油錢、電費或換電費', en: 'At {km} km a month: gasoline, electricity or swap fees only' },
    /** The three bars, in this order, with the figures home's monthly screen prints. */
    bars: {
      gasoline: { 'zh-TW': '加油（{gas}）', en: 'Gasoline ({gas})' },
      swap: { 'zh-TW': '換電池（最便宜的方案）', en: 'Battery swaps (cheapest plan)' },
      home: { 'zh-TW': '在家充電（{model}）', en: 'Charging at home ({model})' },
      /** when the home range spans several scooters of one maker: the maker, said to be a maker of electric scooters */
      homeMaker: { 'zh-TW': '在家充電（{maker} 電動機車）', en: 'Charging at home ({maker} scooters)' },
      about: { 'zh-TW': '約 {amount}', en: 'about {amount}' },
      range: { 'zh-TW': '約 {lo} 到 {hi}', en: 'about {lo}–{hi}' },
    },
  },

  /**
   * The captions, in order. `main` is the caption; `note` the quiet line under it; `foot` a small
   * line under that, which carries a signed condition on the frame itself (and so into the MP4).
   * Chinese first; English follows it.
   */
  cues: {
    /** The cold open says home screen 1's headline (SPEC-HERO §2.2) over the opening street with its perfume
     *  billboard, and its turn (home's deck, the home card's line) in the same frame: the cold open shows the
     *  child in the fume before the billboard, and no frame may carry the joke without the turn (SPEC-HERO §4,
     *  the hostile crop; the MP4's first frame is its thumbnail). The red light's length is on the drawn signal.
     *  Chinese: the whole headline is the caption (13 characters) and the turn is the quiet line (three lines at
     *  most at 320 px, site check 13). English: the headline is ten words and a caption holds eight, so its
     *  second phrase is the quiet line, word for word, and the turn is the foot line (film-data.ts). */
    smell: {
      main: { 'zh-TW': '民主的味道，每個紅燈免費試香。', en: 'The smell of democracy.' },
      note: { 'zh-TW': '繼續聞還是換掉？我們自己選。', en: 'Free samples at every red light.' },
      /** the turn; Chinese carries it as the quiet line above, English as the foot line */
      turn: { 'zh-TW': '繼續聞還是換掉？我們自己選。', en: 'Keep breathing it, or trade it in? Our call.' },
    },
    arrive: { main: { 'zh-TW': '機車一輛一輛停下來。', en: 'Scooters pull up, one after another.' } },
    waiting: { main: { 'zh-TW': '騎士在等，引擎沒熄火。', en: 'The riders wait. Engines stay on.' } },
    knee: { main: { 'zh-TW': '廢氣排出來，就在膝蓋高度。', en: 'The exhaust comes out at knee height.' } },
    keeps: { main: { 'zh-TW': '車停著，廢氣一直冒出來。', en: 'The scooters stay put. The exhaust keeps coming.' } },
    /** statements-smell how-often-wind, every carry on the frame: most of a red light, the wind held from the
     *  scooters (downwind), at most about 1 rush-hour light in 8, 推估 (quiet line), one simulated red light per
     *  case and its confidence (foot line). The zh quiet line is home's wording. No percentage in the film. */
    howMuch: {
      main: { 'zh-TW': '風從機車吹來，大半個紅燈聞得到。', en: 'Downwind, you smell it most of the wait.' },
      note: { 'zh-TW': '推估。這種風，尖峰時八個紅燈最多約一個', en: 'Estimate. Downwind: at most about 1 rush-hour light in 8.' },
      foot: { 'zh-TW': '電腦模擬的一個紅燈‧可信程度：低到中低', en: 'One simulated red light · confidence: low to low-moderate' },
    },
    nose: { main: { 'zh-TW': '聞得到，就在廢氣裡。', en: 'Smell it? You’re in it.' } },
    fuel: {
      /** statements-smell smell-comes-with-benzene (short form). Its condition (the smell is the scooters' exhaust)
       *  is the caption's subject, 機車的廢氣味 / Exhaust smell (the frame shows only scooters); 推估 and
       *  no-smell-not-clean are the quiet line, in the same frame; the foot line is home.s6.hazardFoot, read by key
       *  in film-data.ts (alwaysCarry plus[2]); the condition in full is the transcript's line under it
       *  (transcript.drawn.fuelShares). No cancer word in the film's frames. */
      main: { 'zh-TW': '機車的廢氣味不是苯，但苯跟著來。', en: 'Exhaust smell isn’t benzene. Benzene comes with it.' },
      note: { 'zh-TW': '推估。聞不到也不代表乾淨', en: 'Estimate. No smell does not mean clean air.' },
    },
    specks: { main: { 'zh-TW': '還有微粒，小到看不見。', en: 'And particles too small to see.' } },
    mask: {
      main: { 'zh-TW': '一般口罩，擋不住廢氣裡的氣體。', en: 'A regular mask doesn’t stop exhaust gases.' },
      note: { 'zh-TW': '微粒擋得住一些', en: 'It does stop some particles.' },
    },
    under: { main: { 'zh-TW': '排氣管和嬰兒車，都不到一公尺高。', en: 'Tailpipe and stroller: both under a meter high.' } },
    child: { main: { 'zh-TW': '小孩個子矮，呼吸又快。', en: 'Children are shorter and breathe faster.' } },
    rider: { main: { 'zh-TW': '騎士也在這團廢氣裡。', en: 'The riders are in this layer too.' } },
    /** The people who work at the curb, in the site's own list (home, questions). No hour figure: the site
     *  holds no fact on how long they stay. */
    hour: { main: { 'zh-TW': '導護、攤販、警察，整班都站在路口。', en: 'Crossing guards, vendors and police: light after light.' } },
    daily: {
      main: { 'zh-TW': '紅燈很短，天天都等。', en: 'Each wait is short. But it’s every day.' },
      // (U+2060 after the dash keeps a range on one line) home screen 8's default (four lights a day, time.hoursPerYear[4])
      // (the assumption, ui.ts redHoursSentence, is printed under this line in the transcript, in the same words as home)
      note: { 'zh-TW': '一天 4 個紅燈，一年 {lo}–⁠{hi} 小時', en: 'Four red lights a day: {lo}–⁠{hi} hours a year' },
    },
    years: {
      main: { 'zh-TW': '長年吸車子的廢氣，', en: 'Years of breathing traffic exhaust…' },
      note: { 'zh-TW': '研究看的是所有車輛，不只機車', en: 'Long-term studies of all traffic, not just scooters' },
    },
    // its lead line (above the caption) is cues.years.main; its quiet line is the K sentence K5film in ../ui.ts
    linked: {
      main: { 'zh-TW': '和氣喘、心臟病、肺癌有關。', en: '…are linked to asthma, heart disease, lung cancer.' },
      /** the whole sentence, for the stills, their alt text and the transcript */
      full: { 'zh-TW': '長年吸車子的廢氣，和氣喘、心臟病、肺癌有關。', en: 'Years of breathing traffic exhaust are linked to asthma, heart disease and lung cancer.' },
    },
    nearly: { main: { 'zh-TW': '快綠燈了。', en: 'Nearly green.' } },
    green: { main: { 'zh-TW': '綠燈。', en: 'Green.' } },
    thins: { main: { 'zh-TW': '機車騎走了，廢氣慢慢散開。', en: 'The scooters ride off. The exhaust thins out.' } },
    again: { main: { 'zh-TW': '同一個紅燈，再來一次。', en: 'The same red light, once more.' } },
    electric: { main: { 'zh-TW': '這次，全部換成電動機車。', en: 'This time, every scooter is electric.' } },
    noLayer: {
      main: { 'zh-TW': '沒有排氣管，就沒那團廢氣。', en: 'No tailpipes, so no layer of exhaust.' },
      note: { 'zh-TW': '其他車輛還是會排廢氣', en: 'Other vehicles still give off exhaust.' },
    },
    cost: { main: { 'zh-TW': '換電動機車，要花多少？', en: 'What does switching to electric cost?' } },
    /**
     * Chosen by rule from the two tags (SPEC-MEDIA B5.2): when the two five-year verdicts differ, the
     * caption follows the one for charging at home; otherwise the shared one. It says only what a tag shows.
     */
    tags: {
      homeLess: { 'zh-TW': '能在家充電的話，五年下來比較省。', en: 'Charging at home? Cheaper over five years.' },
      homeSame: { 'zh-TW': '能在家充電的話，五年下來差不多。', en: 'Charging at home? About even over five years.' },
      homeMore: { 'zh-TW': '能在家充電的話，五年下來比較貴。', en: 'Charging at home? Costlier over five years.' },
      bothLess: { 'zh-TW': '這個例子，五年下來電動比較省。', en: 'Here, electric costs less over five years.' },
      bothMore: { 'zh-TW': '這個例子，五年下來電動比較貴。', en: 'Here, electric costs more over five years.' },
      bothSame: { 'zh-TW': '這個例子，五年下來兩種差不多。', en: 'Over five years, the two come out even.' },
      /** the quiet line: the case. {scrapShort} is the /electric/ opening's words, read by key */
      where: { 'zh-TW': '{county}‧{scrapShort}', en: '{county} · {scrapShort}' },
    },
    /** No quiet line and no chip: the bars beside it carry the other figures. */
    monthly: {
      main: { 'zh-TW': '在家充電，一個月約 {lo} 到 {hi} 元。', en: 'Charging at home: about NT${lo}–⁠{hi} a month.' },
      /** when the low and high end are the same figure */
      mainOne: { 'zh-TW': '在家充電，一個月約 {lo} 元。', en: 'Charging at home: about NT${lo} a month.' },
    },
    end: { main: { 'zh-TW': '算算看，你換一輛要花多少錢。', en: 'Figure out what switching costs you.' } },
  },

  /** Chapters: marks on the scrubber, headings of the transcript, labels of the stills. */
  beats: {
    smell: { 'zh-TW': '紅燈亮了', en: 'The light turns red' },
    arrive: { 'zh-TW': '機車停下來', en: 'The scooters pull up' },
    idle: { 'zh-TW': '引擎沒熄火', en: 'Engines running' },
    kerb: { 'zh-TW': '聞得到多久', en: 'How long you smell it' },
    inside: { 'zh-TW': '裡面有什麼', en: 'What is in it' },
    mask: { 'zh-TW': '口罩擋得住嗎', en: 'Does a mask stop it?' },
    closest: { 'zh-TW': '誰離得最近', en: 'Who is closest' },
    /** who the beat is about, in the site's own words (og.act); no duration: the site holds no fact on how long
     *  they stay (SPEC-MEDIA §A.4, N2), and the home chapter name 待一小時 would read as their hours here */
    hour: { 'zh-TW': '在路口工作的人', en: 'People who work at the curb' },
    health: { 'zh-TW': '吸進去以後', en: 'After you breathe it in' },
    green: { 'zh-TW': '綠燈', en: 'Green' },
    electric: { 'zh-TW': '換成電動，再來一次', en: 'Again, all electric' },
    money: { 'zh-TW': '換電動要花多少', en: 'What switching costs' },
  },

  /** The page's end screen. Its main button is home.s15.start, read by key. */
  end: {
    title: { 'zh-TW': '換一輛電動的，就少一根排氣管。', en: 'Every electric scooter means one fewer tailpipe.' },
    again: { 'zh-TW': '再看一次', en: 'Watch again' },
    evidence: { 'zh-TW': '看完整的證據', en: 'See the full evidence' },
    measure: { 'zh-TW': '爭取實際量測', en: 'Ask for real measurements' },
  },

  /**
   * The MP4's last 3.0 s (export only; scripts/film-export.mjs): end.title, then these two lines around the
   * address. The address is built from absUrl(), never typed; {name} is ui.ts site.name, {handle} the
   * owner's credit (action/owner.ts). Nothing else goes on the card.
   */
  endcard: {
    ask: { 'zh-TW': '你換的話要花多少？上網算算看：', en: 'What would switching cost you? Figure it out at:' },
    credit: { 'zh-TW': '{name}‧made by {handle}', en: '{name} · made by {handle}' },
  },

  still: {
    /** printed with ui.ts illustration.altNote after it (said once here, not in every alt) */
    noteLead: { 'zh-TW': '下面是同一部短片，一格一格攤開：畫面和字幕都一樣，只是不會動。', en: 'Below is the same film laid out frame by frame: the same pictures and captions, without the motion.' },
    optIn: { 'zh-TW': '改用播放的', en: 'Play it instead' },
    frameN: { 'zh-TW': '第 {n} 格', en: 'Frame {n}' },
    alt: { 'zh-TW': '短片第 {n} 格的畫面：{line}', en: 'Frame {n} of the film: {line}' },
    /** the alt of a still that shows a street picture: says it is an illustration in a word (the full note is said once above the stills) */
    altScene: { 'zh-TW': '短片第 {n} 格的畫面（示意圖）：{line}', en: 'Frame {n} of the film (illustration): {line}' },
  },

  transcript: {
    title: { 'zh-TW': '文字版', en: 'Read it as text' },
    intro: {
      'zh-TW': '短片裡的每一句，照出現的順序；每一句後面是它的根據。點時間，短片就跳到那裡。',
      en: 'Every line of the film, in order, each followed by what it rests on. Select a time and the film jumps there.',
    },
    jump: { 'zh-TW': '跳到 {time}', en: 'Jump to {time}' },
    source: { 'zh-TW': '看根據', en: 'What this rests on' },
    how: { 'zh-TW': '怎麼知道的？', en: 'How do we know?' },
    /** What the picture shows where a caption alone would not say it (the transcript must carry every number on screen). */
    drawn: {
      /** Under the first cue: the cold open is a moment from later in the film. */
      cold: { 'zh-TW': '開頭的畫面，是片中稍後、小學生摀住口鼻的那一刻。', en: 'The opening shot is a moment from later in the film: the schoolchild covering their nose and mouth.' },
      pack: { 'zh-TW': '畫面上是「{scenario}」的情況，畫了 {n} 輛。', en: 'The picture shows the “{scenario}” case: {n} scooters.' },
      /** Under the kerb cue: how-often-wind with its condition, its wind, "one simulated red per case" and its confidence. */
      smellWind: {
        'zh-TW': '推估：如果整個紅燈，風都從一群機車吹向人行道，大部分的時間都聞得到。尖峰時段，這種風最多大約八個紅燈有一個。每種情況，電腦都只模擬了一個紅燈。可信程度：低到中低。',
        en: 'Estimate: if the wind blows from a group of scooters toward the sidewalk for the whole red light, you can smell it for most of the red light. At rush hour, the wind blows from the scooters for a whole red light no more than about 1 time in 8. Each case is one simulated red light. Confidence: low to low-moderate.',
      },
      ruler: { 'zh-TW': '尺上標出嬰兒車裡寶寶的高度：{lo} 到 {hi} 公分。', en: 'The ruler marks the height of a baby in a stroller: {lo} to {hi} cm.' },
      /** Under the hour cue. */
      guard: { 'zh-TW': '路口那一頭站著一位導護，整部片都在那裡。', en: 'A crossing guard stands at the far end of the curb for the whole film.' },
      burst: { 'zh-TW': '起步的時候，每輛機車噴出一小團。', en: 'As they pull away, each scooter gives off a small puff.' },
      /** Under the money tags: each tag in full, with its plate class (and for tag B the scooter and its top speed). */
      tagA: { 'zh-TW': '{plate}（{plateClass}）‧只能換電池：扣完補助，車價{day}；五年下來{five}。', en: '{plate} ({plateClass}), battery swaps only: {day}, after subsidies; {five}.' },
      tagB: { 'zh-TW': '{plate}（{plateClass}）‧能在家充電，{model}{speed}：扣完補助，車價{day}；五年下來{five}。{confirm}', en: '{plate} ({plateClass}), can charge at home, {model}{speed}: {day}, after subsidies; {five}.{confirm}' },
      /** the top-speed clause of tagB (left out when the model has none) */
      speed: { 'zh-TW': '，最高時速 {kmh} 公里', en: ', top speed {kmh} km/h' },
      /** the confirm sentence of tagB, when the class is not verified (SPEC-MONEY §8.1) */
      confirm: { 'zh-TW': '車種請向車行確認。', en: ' Confirm the vehicle class with the dealer.' },
      plateClass: {
        light: { 'zh-TW': '普通輕型', en: 'light class' },
        heavy: { 'zh-TW': '普通重型', en: 'heavy class' },
        small: { 'zh-TW': '小型輕型', en: 'small light class' },
      },
      day: {
        less: { 'zh-TW': '少 {amount}', en: '{amount} less to buy' },
        more: { 'zh-TW': '多 {amount}', en: '{amount} more to buy' },
        same: { 'zh-TW': '差不多', en: 'about the same to buy' },
      },
      five: {
        less: { 'zh-TW': '少花約 {amount}', en: 'about {amount} less over five years' },
        more: { 'zh-TW': '多花約 {amount}', en: 'about {amount} more over five years' },
        same: { 'zh-TW': '差不多', en: 'about the same over five years' },
      },
      bar: { 'zh-TW': '{label}：{value}。', en: '{label}: {value}.' },
      /** Under the benzene cue (alwaysCarry: any view that names a chemical says where the shares come from). */
      fuelShares: {
        'zh-TW': '推估：只要聞得到身旁機車的廢氣，同一口空氣裡就有苯。廢氣裡各種成分占多少，是量舊型機車得來的；新型機車可能不一樣。',
        en: 'Estimate: whenever you can smell the exhaust of the scooters beside you, the same breath of air holds benzene. The shares of the exhaust come from tests of older scooters; newer ones may differ.',
      },
      // Under the health line, its own paragraphs: home.s6.hazard and home.s6.hazardFoot, read by key (Film.astro).
    },
  },

  /** The three sheets behind 怎麼知道的？ on this page (brief 4.5). Numbers are filled from the slots and the registry. */
  sheets: {
    /** Behind the kerb cue (statements-smell how-often-wind, with its counterweight for street canyons). The sheet also
     *  prints the caveats of sim-smell-seconds (the 1967 and 1970 smell levels, the wind, 1 red in 8) and
     *  smell-older-engines, so these strings do not repeat them. */
    smell: {
      title: { 'zh-TW': '「大半個紅燈聞得到」|怎麼知道的', en: '“You smell it most of the wait”: |how we know' },
      who: {
        'zh-TW': '我們用電腦，一秒一秒算了紅燈時路邊的風和廢氣；每種情況只算了一個紅燈。',
        en: 'On a computer we worked out the wind and the exhaust at the curb second by second through a red light; each case is one simulated red light.',
      },
      care: {
        'zh-TW': '在兩邊高樓、風順著街吹的街上，很多紅燈根本聞不到，可是苯整個紅燈都在。這種街上算出來的廢氣量可能偏低，聞得到的次數也可能算少了；不是說這種街的空氣比較好（推估）。',
        en: 'In a street between tall buildings, with the wind blowing along it, many red lights bring no smell at all, yet benzene is there through the whole light. On streets like this our numbers are probably too low, both for how much exhaust there is and for how often you could smell it; that does not mean the air there is better (estimate).',
      },
      conf: { 'zh-TW': '可信程度：低到中低。「聞得到」的門檻來自兩個舊研究。', en: 'Confidence: low to low-moderate. The “can smell it” thresholds come from two old studies.' },
    },
    heights: {
      title: { 'zh-TW': '排氣管和嬰兒車|有多高', en: 'How high the tailpipe |and the stroller are' },
      who: {
        'zh-TW': '排氣管的高度，是交通部運輸研究所（運研所）算路口空氣時用的數字；嬰兒車的高度，來自國外對幾十款嬰兒車的整理。',
        en: 'The tailpipe height is the figure Taiwan’s Institute of Transportation used in its intersection modeling. The stroller height comes from a review of dozens of stroller models outside Taiwan.',
      },
      what: {
        'zh-TW': '運研所算的時候，把排氣管設在離地 {pipe} 公分。嬰兒車裡的寶寶，呼吸的高度約 {lo} 到 {hi} 公分。小孩照體重算，吸進的空氣是大人的 {airLo} 到 {airHi} 倍。',
        en: 'The Institute’s model puts a tailpipe {pipe} cm off the ground. A baby in a stroller breathes at about {lo} to {hi} cm. For their body weight, children breathe {airLo} to {airHi} times as much air as adults.',
      },
      care: {
        'zh-TW': '排氣管的高度是算路口空氣時設定的數字，不是一輛一輛量的。小孩吸得比較多，講的是呼吸量，不是哪個高度的廢氣比較多。',
        en: 'The tailpipe height is a typical figure set for modeling; it varies from scooter to scooter. “Children breathe more” means they take in more air for their body weight. It says nothing about how much exhaust there is at any height.',
      },
    },
    health: {
      title: { 'zh-TW': '「和氣喘、心臟病、肺癌有關」|怎麼知道的', en: '“Linked to asthma, heart disease and lung cancer”: |how we know' },
      who: {
        'zh-TW': '美國健康效應研究所（HEI）請專家小組，整理了 {n} 篇長期研究。',
        en: 'A panel convened by the Health Effects Institute in the United States reviewed {n} long-term studies.',
      },
      what: {
        'zh-TW': '長年住在車子廢氣多的地方，新得氣喘的比較多；因為心臟病、肺癌過世的也比較多。這是「有關」，還不能說一定是廢氣的關係。',
        en: 'Where people live for years with more traffic exhaust, more of them develop asthma, and more die of heart disease and lung cancer. These are links; the review did not rule on whether exhaust is the reason.',
      },
      care: {
        'zh-TW': '研究看的是所有車輛的廢氣，不只機車，而且是很多年。{k5}',
        en: 'The studies looked at exhaust from all traffic, not just scooters, over many years. {k5}',
      },
      // then home.s6.hazard and home.s6.hazardFoot, each its own paragraph, read by key (Film.astro)
    },
  },
});
