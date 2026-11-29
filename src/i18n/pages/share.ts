// Share cards (brief 7.9, 8.3; Update 5 SPEC-MEDIA §C): the words on the generated images, their alt
// text, and the title and one-sentence description a link preview prints under the image.
//
// A card is a poster seen at thumbnail size: one picture that fills it, one short headline
// (Chinese: 10 characters or fewer; English: 6 words or fewer), and the small 示意圖 plate. No
// numbers on a card: the page carries the numbers, their 推估 marks and their caveats.
// Exception: the countdown on the drawn pedestrian signal shows est.signal.redLength_s as part of
// the picture; it is read from src/data, never typed.
// No card names a chemical: a view that names one owes the older-engines caveat (statements-smell
// alwaysCarry), and a card has no room for it. A headline states a finding only where the site has
// a signed headline for it (my-child, rider); where the finding is an estimate it stays a question.
// '|' marks where a headline may break.
//
// og: every description is one sentence, and no og title repeats its card's headline
// (src/components/art/__tests__/card-art.test.ts). {length} is the film's length in the words the home
// film button prints (「2 分 20 秒」 / "2 min 20 s", filmLengthWords from the timeline), filled by ogText().

import { copy } from './_copy.ts';

export default copy({
  /** The headline on each card (src/lib/share-cards.ts maps card ids to these). */
  title: {
    // home screen 1's opener (SPEC-HERO §2.2); the card also carries its turn (share.line.home), never the joke alone
    home: { 'zh-TW': '民主的味道', en: 'The smell of |democracy' },
    brief: { 'zh-TW': '排氣管|離小孩一兩步', en: 'Tailpipes, just |steps from kids' },
    act: { 'zh-TW': '不換車，|也有事可以做', en: 'Not switching? |You can still help' },
    film: { 'zh-TW': '紅燈時，|廢氣飄到哪？', en: 'Where does |the exhaust go?' },
    money: { 'zh-TW': '換電動，|要花多少？', en: 'What does going |electric cost?' },
    smell: { 'zh-TW': '那個味道|是什麼？', en: 'What is |that smell?' },
    // the home screen 4 finding (STROLLER_BAND is under 1 m); never "as low as the tailpipe"
    'my-child': { 'zh-TW': '寶寶最低，|不到一公尺', en: 'Babies sit lowest, |under a meter' },
    // "this" is the drawn cloud (home's word 這一團)
    app: { 'zh-TW': '空品 App |為什麼|看不到這團？', en: 'Why don’t |air apps |see this?' },
    // not the page's question said again in the link preview (MERGE-RULINGS M74): the page's own answer in four words
    'one-red-light': { 'zh-TW': '一個紅燈，|天天等？', en: 'One red light, |every day?' },
    // the home rider headline
    rider: { 'zh-TW': '騎車的人，|也在這一團裡', en: 'Riders are in |the cloud too' },
    'beside-me': { 'zh-TW': '站遠一點|有用嗎？', en: 'Does standing |back help?' },
    // not the page's og title said again (「口罩擋得住機車廢氣嗎？」; MERGE-RULINGS M42): the media
    // review's second choice
    mask: { 'zh-TW': '口罩，|擋得住嗎？', en: 'A mask against |exhaust?' },
    // /estimate/ opens on how long you can smell it; 怎麼算的 is the page's nav name; no chemical (§A.3)
    estimate: { 'zh-TW': '聞得到多久？|怎麼算的', en: 'How long can |you smell it?' },
  },
  /**
   * A second line under the headline, inside the card: only the home card has one. The billboard's joke
   * travels with its turn (home screen 1's deck), so no crop of the card or its preview says the joke alone.
   */
  line: {
    home: { 'zh-TW': '要繼續聞，還是換掉，|我們自己選', en: 'Keep breathing it, or trade it in? |Our call.' },
  },
  /**
   * What each picture shows, plainly, for the image's alt text (og:image:alt). Every one says
   * it is an illustration.
   */
  picture: {
    billboard: {
      'zh-TW': '示意圖：紅燈亮著，阿嬤、推嬰兒車的家長，和用手摀住口鼻的小學生站在路邊，旁邊三排機車排出的廢氣飄到他們身邊。樓上掛著一面開玩笑的香水看板：瓶子裡裝的是和廢氣一樣的橘色，瓶身寫著「民主」，看板寫著「民主之香」和「不滿意可換貨」。',
      en: 'Illustration: the light is red. A grandmother, a parent with a stroller and a schoolchild covering their nose and mouth wait at the curb, and the exhaust of three rows of scooters drifts around them. Above them hangs a joke perfume billboard: the bottle holds the same orange as the exhaust and is labeled “DEMOCRACY,” beside the words “Eau de Scooter” and “Not satisfied? Exchanges welcome.”',
    },
    smell: {
      'zh-TW': '示意圖：小學生用手摀住口鼻，站在路邊，旁邊機車排出的廢氣飄過來。',
      en: 'Illustration: a schoolchild at the curb covers their nose and mouth with a hand as exhaust drifts over from the scooter beside them.',
    },
    child: {
      'zh-TW': '示意圖：從嬰兒車的高度看過去，家長推著嬰兒車，停在機車排氣管旁邊，小學生站在後面；寶寶的臉和廢氣差不多高。',
      en: 'Illustration, seen from stroller height: a parent stops a stroller beside a scooter’s tailpipe, with a schoolchild behind. The baby’s face is about level with the exhaust.',
    },
    station: {
      'zh-TW': '示意圖：空氣品質測站的進氣口在高高的桿子上；機車的廢氣在下面，在行人和嬰兒車的高度。',
      en: 'Illustration: an air-quality station’s inlet sits high on a mast; the scooters’ exhaust stays down low, around the people and the stroller.',
    },
    signal: {
      'zh-TW': '示意圖：行人號誌是紅燈，倒數 {red} 秒。大人、小孩和長輩在路邊等，旁邊是一排機車。',
      en: 'Illustration: the pedestrian signal is red, counting down from {red}. An adult, a child and an older woman wait at the curb beside a row of scooters.',
    },
    rider: {
      'zh-TW': '示意圖：兩輛機車一前一後等紅燈。前面那輛的廢氣，飄到後面騎車的人腳邊和身上。',
      en: 'Illustration: two scooters wait at the light, one behind the other. The exhaust of the one in front drifts around the legs and body of the rider behind.',
    },
    distance: {
      'zh-TW': '示意圖：一位長輩站在排氣管旁邊，廢氣很濃；一個大人牽著小孩，站得遠一點，飄到他們那裡的廢氣比較淡。',
      en: 'Illustration: an older woman stands next to a tailpipe in thick exhaust; an adult holding a child’s hand stands farther back, where the exhaust that reaches them is thinner.',
    },
    mask: {
      'zh-TW': '示意圖：一個戴醫用口罩的人。排氣管排出的氣體穿過口罩，也從口罩邊緣鑽進去；一些微粒停在口罩上。',
      en: 'Illustration: a person in a surgical mask. Gases from a tailpipe pass through the mask and slip in around its edges; some particles stop on it.',
    },
    pack: {
      'zh-TW': '示意圖：路邊停滿三排機車，廢氣飄到旁邊等紅燈的長輩、家長、嬰兒車和小學生身邊；小學生用手摀住口鼻。',
      en: 'Illustration: three rows of scooters fill the stop box, and their exhaust drifts around an older woman, a parent with a stroller and a schoolchild waiting at the curb; the schoolchild covers their nose and mouth.',
    },
    electric: {
      'zh-TW': '示意圖：同一個路口，機車都換成電動的，沒有排氣管。行人號誌是綠燈，畫面裡沒有廢氣。',
      en: 'Illustration: the same intersection with every scooter electric and no tailpipes. The pedestrian light is green, and there is no exhaust in the picture.',
    },
    fix: {
      'zh-TW': '示意圖：一排機車等紅燈，其中一輛沒保養好，排氣管冒出的廢氣比旁邊的多很多。',
      en: 'Illustration: a row of scooters at the light. One of them is badly maintained, and its tailpipe puts out far more exhaust than the others.',
    },
    film: {
      'zh-TW': '短片的畫面（示意圖）：紅燈倒數 {red} 秒，三排機車停在家長、嬰兒車和小學生旁邊；上方有播放鍵。',
      en: 'A still from the film (illustration): the red light counts down from {red}, with three rows of scooters beside a parent, a stroller and a schoolchild; a play button sits above them.',
    },
    heights: {
      'zh-TW': '示意圖：從機車往外，依序是嬰兒車裡的寶寶、小學生和家長。排氣管和寶寶都不到一公尺高。',
      en: 'Illustration: from the scooter outward, a baby in a stroller, a schoolchild and a parent. The tailpipe and the baby are both under a meter off the ground.',
    },
  },
  /** The alt text: the headline (and the card's second line, where it has one), then the picture. */
  alt: { 'zh-TW': '{title}{picture}', en: '{title} {picture}' },
  /**
   * The title and one-sentence description of a link to each page (og:title, og:description).
   * A question page uses its own question and one-sentence answer instead.
   */
  og: {
    home: {
      title: { 'zh-TW': '等紅燈的時候，我們吸進了什麼', en: 'What we breathe at a red light' },
      description: {
        'zh-TW': '等紅燈時，旁邊的機車排出什麼、長年吸車子的廢氣和哪些病有關、換電動要多少錢，一張圖講一件事。',
        en: 'What the scooters beside you give off at a red light, what years of traffic exhaust are linked to, and what going electric costs, one picture at a time.',
      },
    },
    about: {
      title: { 'zh-TW': '關於這個網站', en: 'About this site' },
      description: { 'zh-TW': '誰做的、數字旁的標記是什麼意思、推估怎麼來的，還有修改紀錄。', en: 'Who made it, what the labels beside the numbers mean, where the estimate comes from, and the corrections log.' },
    },
    act: {
      // the link preview names the topic; the nav item, page title and eyebrow stay 我能做什麼 / "What you can do" (LEAD-RULINGS 4)
      title: { 'zh-TW': '等紅燈的機車廢氣：每個人做得到的事', en: 'Scooter exhaust at red lights: what each of us can do' },
      description: {
        'zh-TW': '走路的人、家長和老師、騎車的人、在路口工作的人、學校和社區、民意代表：各自先做的一件事，還有寫好的信。',
        en: 'One first thing each for people who walk, parents and teachers, riders, people who work at intersections, schools and neighborhoods, and officials, with letters ready to send.',
      },
    },
    electric: {
      // one English wording with the /electric/ H1 (LEAD-RULINGS 3)
      title: { 'zh-TW': '換電動，把帳攤開', en: 'Going electric: all the numbers' },
      description: {
        'zh-TW': '選你的縣市，補助、電費、換電費和油錢一行一行算：扣完補助的車價、每個月要花多少、五年下來的總數；不一定比較省，划不划算你自己看。',
        en: 'Pick your city or county and see subsidies, electricity, swap fees and gasoline line by line: the price after subsidies, the cost each month and the five-year total; it isn’t always cheaper, so you decide.',
      },
    },
    estimate: {
      // names no chemical (LEAD-RULINGS 7, MERGE-RULINGS M41): it says what the page is, as estimate.meta.description
      title: { 'zh-TW': '機車廢氣的數字：我們這樣算', en: 'The numbers on scooter exhaust: how we worked them out' },
      description: {
        'zh-TW': '等紅燈時，機車旁邊聞得到多久、一年在路邊等紅燈加起來多久：哪些是本站的推估、哪些是實際量到的，一步一步的算法，還有每個數字的出處。',
        en: 'How long you can smell scooter exhaust at a red light and how many hours a year you wait at red lights: which numbers are our estimates and which were measured, worked out step by step, with the source of every input.',
      },
    },
    evidence: {
      title: { 'zh-TW': '證據鏈，一環一環看', en: 'The evidence, link by link' },
      description: { 'zh-TW': '機車廢氣和路口行人之間的每一環：誰量了什麼，量到多少。', en: 'Every link between scooter exhaust and the people at the intersection: who measured what, and what they found.' },
    },
    sources: {
      title: { 'zh-TW': '資料來源', en: 'Sources' },
      description: { 'zh-TW': '網站用到的每一個來源，都有原文連結，和我們拿它來說明什麼。', en: 'Every source the site uses, with a link to the original and what we use it for.' },
    },
    questions: {
      title: { 'zh-TW': '常見問題：等紅燈時的機車廢氣', en: 'Common questions: scooter exhaust at a red light' },
      description: { 'zh-TW': '那個味道是什麼、小孩呢、口罩擋得住嗎：每一題一張圖，一句話回答。', en: 'What the smell is, what about a child, whether a mask helps: one picture and a one-line answer each.' },
    },
    film: {
      title: { 'zh-TW': '約 {length}的短片：紅燈時，廢氣飄到哪', en: 'A film of about {length}: where the exhaust goes at a red light' },
      description: {
        'zh-TW': '機車停下來，廢氣排在膝蓋的高度，小孩就在旁邊；長年吸車子的廢氣，和氣喘、心臟病、肺癌有關；換成電動，那一層就沒有了（沒有聲音，有字幕）。',
        en: 'The scooters stop, their exhaust comes out at knee height and a child stands right there; years of breathing traffic exhaust are linked to asthma, heart disease and lung cancer; make them electric and that layer is gone (no sound, captioned).',
      },
    },
  },
  /** The small plate on every card. */
  tag: { 'zh-TW': '示意圖', en: 'Illustration' },
});
