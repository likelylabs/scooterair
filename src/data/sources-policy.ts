// Sources of the policy record behind the home page's opener (SPEC-HERO §1.3, "Why the joke"):
// the pages the hero research found and an independent check re-opened on 2026-11-28
// (src/data/checked/hero-policy.found.md and hero-policy.checked.md, copied unchanged).
// URLs, dates and titles are copied character for character from those files;
// src/lib/__tests__/hero-policy.test.ts and scripts/compare-hero-policy.mjs hold them to the files.
// Spread into `sources` (sources.ts), so ids share one namespace. The fifth item of the record
// (2025: 6.94%) uses the registry's own ev-share-2025 and its PTS source, already in sources.ts.

import type { SourceInput } from './sources.ts';
import { t } from './types.ts';

const READ = '2026-11-28';
const EY = t('行政院', 'Executive Yuan');
const PTS_NEWS = t('公視新聞網', 'PTS News');
const TECHNEWS = t('科技新報（TechNews）', 'TechNews');

export const policySources = {
  'newtalk-2017-12-21-ev-goals': {
    kind: 'news',
    org: t('新頭殼 Newtalk', 'Newtalk'),
    year: 2017,
    date: '2017-12-21',
    title: '賴揆：2030年公務車輛及公車全面電動化',
    titleTranslated: 'The Premier: all government vehicles and buses electric by 2030',
    url: 'https://newtalk.tw/news/view/2017-12-21/107731',
    accessed: READ,
    language: 'zh-TW',
    readLevel: 'media-report-read',
    readNote: 'Hero research F1 (CONFIRMED): the 2017-12-21 announcement after the cabinet meeting on the air-pollution action plan; the page calls the targets 「指標性政策目標」 (policy goals, not law).',
  },
  'ey-2018-09-04-2035-goal': {
    kind: 'government',
    org: EY,
    year: 2018,
    date: '2018-09-04',
    title: '賴揆：力抗移動性污染源，目標2035年禁售燃油機車',
    titleTranslated: 'The Premier: fighting mobile pollution sources, with the goal of ending gasoline scooter sales in 2035',
    url: 'https://www.ey.gov.tw/Page/9277F759E41CCD91/6069b150-7637-48ca-8c7b-c7559213d3e9',
    accessed: READ,
    language: 'zh-TW',
    readLevel: 'press-release-read',
    readNote: 'Hero research F2 (CONFIRMED), 日期：107-09-04: restates the 2017-12-21 action plan and its 2035 goal as one of four 政策目標 (policy goals).',
  },
  'pts-2019-03-19-2035-turn': {
    kind: 'news',
    org: PTS_NEWS,
    year: 2019,
    date: '2019-03-19',
    title: '「2035年禁售燃油機車」政策 確定轉彎',
    titleTranslated: 'The policy of ending gasoline scooter sales in 2035 changes course',
    url: 'https://news.pts.org.tw/article/426046',
    accessed: READ,
    language: 'zh-TW',
    readLevel: 'media-report-read',
    readNote: 'Hero research F4 (CONFIRMED, with a precision): the minister met the eight big scooter makers and relayed an instruction the Executive Yuan had already given to put the 2035 plan on hold. The page reports both in one sentence; it does not say the meeting caused the instruction.',
  },
  'ey-2019-08-08-scooter-industry': {
    kind: 'government',
    org: EY,
    year: 2019,
    date: '2019-08-08',
    title: '蘇揆：輔導機車產業結合智慧科技升級轉型',
    titleTranslated: 'The Premier: helping the scooter industry upgrade with smart technology',
    url: 'https://www.ey.gov.tw/Page/9277F759E41CCD91/0a7764fb-3f84-4b38-9e96-099761e42785',
    accessed: READ,
    language: 'zh-TW',
    readLevel: 'press-release-read',
    readNote: 'Hero research F12 (CONFIRMED), 日期：108-08-08: from the next year the trade-in subsidy would also pay for phase-7 gasoline scooters; the stated reason was air quality (「考量明年出產的七期燃油車在降低空污的效果上也有相當效果」).',
  },
  'pts-2021-03-22-phase7-subsidy-end': {
    kind: 'news',
    org: PTS_NEWS,
    year: 2021,
    date: '2021-03-22',
    title: '明年停止七期燃油機車補助 望汰換掉高汙染車種',
    titleTranslated: 'Subsidies for phase-7 gasoline scooters to stop next year, to replace high-polluting vehicles',
    url: 'https://news.pts.org.tw/article/518217',
    accessed: READ,
    language: 'zh-TW',
    readLevel: 'media-report-read',
    readNote: 'Hero research F13 (CONFIRMED, with a precision): EPA data via PTS, 2020: more than 267,000 phase-7 gasoline scooters and 32,000 electric ones subsidized; the EPA said it would stop the gasoline subsidy from 2022 because the phase-7 standard becomes mandatory. An announcement of March 2021; no opened page confirms the stop.',
  },
  'technews-2022-03-30-netzero-qa': {
    kind: 'news',
    org: TECHNEWS,
    year: 2022,
    date: '2022-03-30',
    title: '2050 淨零碳排路徑出爐，有哪些重大影響一次看',
    titleTranslated: 'The 2050 net-zero pathway is out: its main effects at a glance',
    url: 'https://technews.tw/2022/03/30/taiwan-2050-net-zero-10-qa/',
    accessed: READ,
    language: 'zh-TW',
    readLevel: 'media-report-read',
    readNote: 'Hero research F10 (CONFIRMED): CNA copy; the government aims for no gasoline vehicles among new sales by 2040 but 「不會採取「禁售」手段」 (no sales ban), using subsidies instead. The page now answers at finance.technews.tw (same path).',
  },
  'technews-2022-03-31-smat-50': {
    kind: 'news',
    org: TECHNEWS,
    year: 2022,
    date: '2022-03-31',
    title: 'SMAT 呼應淨零目標，籲 2030 電動機車市售比拉高至 50%',
    titleTranslated: 'Answering the net-zero goal, the electric scooter makers’ association asks for a 50% share of sales by 2030',
    url: 'https://technews.tw/2022/03/31/2030-electric-scooter-market-sales-ratio/',
    accessed: READ,
    language: 'zh-TW',
    readLevel: 'media-report-read',
    readNote: 'Hero research F9 (CONFIRMED): CNA copy; the NDC published the 2050 net-zero pathway on 30 March 2022, with a 35% electric share of new scooter sales in 2030 and 100% in 2040. Cited here for the 2040 goal and the date only.',
  },
} satisfies Record<string, SourceInput>;
